<?php

namespace App\Domain\Finance\Services;

use App\Domain\Accounting\Services\AccountingService;
use App\Domain\Influencers\Services\CommissionSettlementService;
use App\Models\Influencer;
use App\Models\LedgerEntry;
use App\Models\Setting;
use App\Models\Store;
use App\Models\StorePlatformCommission;
use App\Models\SubOrder;
use App\Models\User;
use App\Models\WithdrawalRequest;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\LedgerEntryType;
use App\Support\Commerce\Money;
use App\Support\Commerce\WithdrawalStatus;
use App\Support\Notifications\NotificationService;
use App\Support\Notifications\NotificationType;
use Closure;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

/**
 * الدفتر المالي الموحّد (S1) — كل حركة مالية قيد موقّع غير قابل للتعديل.
 *
 * المبادئ:
 * - الرصيد = مجموع قيود الحساب وقت القراءة (لا يوجد عمود رصيد مخزّن) —
 *   لذلك لا يمكن أن ينحرف الرصيد عن الدفتر إطلاقًا.
 * - كل قيد له `idempotency_key` فريد يمنع التكرار (إعادة معالجة دفع/استرجاع).
 * - كل عملية قراءة-ثم-كتابة على حساب تمرّ داخل transaction مع قفل
 *   `lockForUpdate` على قيود الحساب لمنع سباق الرصيد.
 * - التسوية (settle) تلقائيًا عند أول دفع لطلب فرعي: عمولة المنصة ثم حصّة
 *   التاجر الصافية، وتُسترد تلقائيًا عند الاسترداد.
 */
final class LedgerService
{
    /**
     * عمولة المنصة بنقاط أساسية (1000 = 10.00%) — الخاصة بالمتجر أو الافتراضية.
     */
    /** مفتاح عمولة المنصة (افتراضي: مفعّل). عند الإيقاف تُسجَّل التسويات بعمولة صفر. */
    public static function platformCommissionEnabled(): bool
    {
        return (bool) Setting::get('commission.platform_enabled', true);
    }

    /** مفتاح عمولة المسوّقين (افتراضي: مفعّل). */
    public static function affiliateCommissionEnabled(): bool
    {
        return (bool) Setting::get('commission.affiliate_enabled', true);
    }

    public static function commissionBps(Store $store): int
    {
        if (! self::platformCommissionEnabled()) {
            return 0;
        }

        // الأولوية: استثناء المتجر ثم عمولة باقته الفعّالة (عند تشغيل الباقات) ثم الافتراضي.
        return (int) (StorePlatformCommission::query()
            ->where('store_id', $store->id)
            ->value('percent_bps')
            ?? \App\Domain\Packages\Services\SubscriptionService::planCommissionBps($store)
            ?? Setting::get('platform.commission_default_bps', 1000));
    }

    /**
     * رصيد حساب في لحظة (مجموعة قيوده، موقّعة). قراءة عادية دون transaction خارجي.
     */
    public static function balance(LedgerAccount $account, Model $accountable): int
    {
        return (int) LedgerEntry::forAccount($account, $accountable)->sum('amount_minor');
    }

    /**
     * رصيد حساب مع قفل (يُستعمل داخل transaction قبل أي خصم).
     */
    public static function lockedBalance(LedgerAccount $account, Model $accountable): int
    {
        return (int) LedgerEntry::forAccount($account, $accountable)
            ->lockForUpdate()
            ->sum('amount_minor');
    }

    /**
     * آخر $limit قيدًا لحساب (الأحدث أولًا) — بلا صلاحيات (الـ Controller يملك الحساب).
     */
    public static function entriesFor(LedgerAccount $account, Model $accountable, int $limit = 20): Collection
    {
        return LedgerEntry::forAccount($account, $accountable)
            ->latest('id')
            ->take($limit)
            ->get();
    }

    /**
     * صفحة من قيود حساب.
     */
    public static function entriesPage(LedgerAccount $account, Model $accountable, int $perPage = 20, int $page = 1): LengthAwarePaginator
    {
        return LedgerEntry::forAccount($account, $accountable)
            ->latest('id')
            ->forPage($page, min($perPage, 100))
            ->paginate(min($perPage, 100));
    }

    /**
     * صفحة من قيود عدة حسابات من نفس النوع (مثال: متاجر المستخدم) — استعلام واحد.
     *
     * @param  array<int, int>  $accountableIds
     */
    public static function entriesPageForMany(LedgerAccount $account, Model $prototype, array $accountableIds, int $perPage = 20, int $page = 1): LengthAwarePaginator
    {
        return LedgerEntry::query()
            ->where('account', $account)
            ->where('accountable_type', $prototype->getMorphClass())
            ->whereIn('accountable_id', $accountableIds)
            ->latest('id')
            ->forPage($page, min($perPage, 100))
            ->paginate(min($perPage, 100));
    }

    /**
     * قيد جديد — لا يعيد إنشاء قيد بنفس `idempotencyKey` (يرجعه بدلًا من ذلك).
     * يُستدعى ضمن transaction عند الحاجة للقراءة-الكتابة.
     *
     * @param  int  $amountMinor  مبلغ موقّع: موجب = إيداع، سالب = خصم.
     */
    public static function record(
        LedgerAccount $account,
        ?Model $accountable,
        LedgerEntryType $type,
        int $amountMinor,
        string $idempotencyKey,
        ?int $orderId = null,
        ?int $subOrderId = null,
        ?Model $actor = null,
        ?string $note = null,
    ): LedgerEntry {
        $existing = LedgerEntry::query()
            ->where('idempotency_key', $idempotencyKey)
            ->first();

        if ($existing !== null) {
            return $existing;
        }

        return LedgerEntry::create([
            'idempotency_key' => $idempotencyKey,
            'account' => $account,
            'accountable_type' => $accountable?->getMorphClass(),
            'accountable_id' => $accountable?->getKey(),
            'type' => $type,
            'amount_minor' => $amountMinor,
            'currency' => Money::code(),
            'order_id' => $orderId,
            'sub_order_id' => $subOrderId,
            'created_by' => $actor?->getKey(),
            'note' => $note,
            'created_at' => now(),
        ]);
    }

    /**
     * ينفّذ العملية داخل transaction لحصر كل قيودها.
     */
    public static function guarded(Closure $callback): mixed
    {
        return DB::transaction(static function () use ($callback): mixed {
            return $callback();
        });
    }

    /**
     * إيداع/خصم بحماية من السالب: إن كان الخصم سيمرّر الحساب برصيد سالب يرفض.
     */
    public static function deposit(
        LedgerAccount $account,
        Model $accountable,
        LedgerEntryType $type,
        int $amountMinor,
        string $idempotencyKey,
        ?int $orderId = null,
        ?int $subOrderId = null,
        ?Model $actor = null,
        ?string $note = null,
    ): LedgerEntry {
        return self::guarded(function () use (
            $account,
            $accountable,
            $type,
            $amountMinor,
            $idempotencyKey,
            $orderId,
            $subOrderId,
            $actor,
            $note,
        ): LedgerEntry {
            if ($amountMinor < 0) {
                $balance = self::lockedBalance($account, $accountable);

                if ($balance + $amountMinor < 0) {
                    throw new ApiException(
                        ErrorCode::CONFLICT,
                        'الرصيد غير كافٍ لتسجيل هذه الحركة.',
                    );
                }
            }

            return self::record(
                $account,
                $accountable,
                $type,
                $amountMinor,
                $idempotencyKey,
                $orderId,
                $subOrderId,
                $actor,
                $note,
            );
        });
    }

    /**
     * تسوية طلب فرعي عند الدفع: عمولة المنصة + حصّة التاجر.
     * تُستدعى مرة واحدة لكل طلب فرعي (idempotent عبر sub_order ID).
     *
     * @return array{merchant: int, platform: int}
     */
    public static function settleSubOrder(SubOrder $subOrder, ?Model $actor = null): array
    {
        $store = $subOrder->store;

        return self::guarded(function () use ($subOrder, $store, $actor): array {
            $total = $subOrder->total_minor;
            $bps = self::commissionBps($store);
            $platform = (int) round($total * $bps / 10000);
            $merchant = $total - $platform;

            self::record(
                LedgerAccount::Platform,
                null,
                LedgerEntryType::PlatformCommission,
                $platform,
                "settle:{$subOrder->id}:platform",
                $subOrder->order_id,
                $subOrder->id,
                $actor,
                'عمولة المنصة ('.$bps.' bps) على الطلب الفرعي #'.$subOrder->id,
            );

            self::record(
                LedgerAccount::Store,
                $store,
                LedgerEntryType::MerchantPayout,
                $merchant,
                "settle:{$subOrder->id}:merchant",
                $subOrder->order_id,
                $subOrder->id,
                $actor,
                'حصّة المتجر الصافية — الطلب الفرعي #'.$subOrder->id,
            );

            AuditService::log(
                'ledger.sub_order_settled',
                $subOrder,
                [],
                ['platform' => $platform, 'merchant' => $merchant],
                'ledger',
            );

            return ['merchant' => $merchant, 'platform' => $platform];
        });
    }

    /**
     * عكس تسوية طلب فرعي (استرداد كامل/إلغاء بعد الدفع) — قيدان عكسان بمفاتيح reversal.
     */
    public static function reverseSubOrderSettlement(SubOrder $subOrder, ?Model $actor = null, ?string $note = null): void
    {
        $store = $subOrder->store;

        self::guarded(function () use ($subOrder, $store, $actor, $note): void {
            $total = $subOrder->total_minor;
            $bps = self::commissionBps($store);
            $platform = (int) round($total * $bps / 10000);
            $merchant = $total - $platform;

            $base = ($note ?? 'استرداد').' — عكس تسوية الطلب الفرعي #'.$subOrder->id;

            self::record(
                LedgerAccount::Platform,
                null,
                LedgerEntryType::Refund,
                -$platform,
                "reversal:settle:{$subOrder->id}:platform",
                $subOrder->order_id,
                $subOrder->id,
                $actor,
                $base,
            );

            self::record(
                LedgerAccount::Store,
                $store,
                LedgerEntryType::Refund,
                -$merchant,
                "reversal:settle:{$subOrder->id}:merchant",
                $subOrder->order_id,
                $subOrder->id,
                $actor,
                $base,
            );
        });
    }

    /**
     * إيداع عمولة مسوّق (بعد اعتمادها) في حسابه.
     */
    public static function creditAffiliate(Influencer $influencer, int $amountMinor, ?int $subOrderId = null, ?Model $actor = null, ?string $note = null): LedgerEntry
    {
        $entry = self::deposit(
            LedgerAccount::Influencer,
            $influencer,
            LedgerEntryType::AffiliateCommission,
            $amountMinor,
            'affiliate:'.$influencer->id.':'.($subOrderId ?? 'ad-hoc').':credit',
            null,
            $subOrderId,
            $actor,
            $note,
        );

        AccountingService::onAffiliateCredited($influencer, $amountMinor, $subOrderId, $actor);

        return $entry;
    }

    /**
     * إنشاء طلب سحب مع حجز الرصيد (قيد سالب) — لا يترتب عليه تنفيذ فعلي حتى موافقة الأدمن.
     *
     * @param  Store|Influencer  $accountable
     */
    public static function requestWithdrawal(
        Model $accountable,
        LedgerAccount $account,
        int $amountMinor,
        User $requester,
        ?string $method = null,
        ?string $notes = null,
    ): WithdrawalRequest {
        return self::guarded(function () use ($accountable, $account, $amountMinor, $requester, $method, $notes): WithdrawalRequest {
            $balance = self::lockedBalance($account, $accountable);

            if ($balance < $amountMinor) {
                throw new ApiException(
                    ErrorCode::CONFLICT,
                    'المبلغ المطلوب يتجاوز الرصيد المتاح.',
                );
            }

            $minBps = (int) Setting::get('withdrawals.min_amount_bps', 100000); // = 10.000 افتراضيًا (بips من الوحدة الرئيسية)

            if ($amountMinor < self::minAmountMinor($minBps)) {
                throw new ApiException(
                    ErrorCode::VALIDATION_ERROR,
                    'المبلغ أقل من الحد الأدنى للسحب.',
                );
            }

            $request = new WithdrawalRequest([
                'account' => $account,
                'accountable_type' => $accountable->getMorphClass(),
                'accountable_id' => $accountable->getKey(),
                'requested_by' => $requester->id,
                'amount_minor' => $amountMinor,
                'currency' => Money::code(),
                'method' => $method,
                'status' => WithdrawalStatus::Pending,
                'min_amount_bps' => $minBps,
                'notes' => $notes,
            ]);
            $request->save();

            self::record(
                $account,
                $accountable,
                LedgerEntryType::Withdrawal,
                -$amountMinor,
                'withdrawal:'.$request->id,
                null,
                null,
                $requester,
                'حجز طلب سحب (بانتظار الموافقة)',
            );

            return $request;
        });
    }

    /**
     * موافقة أدمن + دفع: يحرّك الطلب إلى paid (لا قيد إضافي — الحجز كان سالبًا بالفعل).
     */
    public static function approveWithdrawal(WithdrawalRequest $request, User $approver, ?string $note = null): WithdrawalRequest
    {
        return self::guarded(function () use ($request, $approver, $note): WithdrawalRequest {
            if ($request->status !== WithdrawalStatus::Pending) {
                throw new ApiException(ErrorCode::CONFLICT, 'طلب السحب معالَج مسبقًا.');
            }

            $request->update([
                'status' => WithdrawalStatus::Approved,
                'approved_by' => $approver->id,
                'approved_at' => now(),
            ]);

            AuditService::log('withdrawal.approved', $request, ['status' => 'pending'], ['status' => 'approved'], 'withdrawals', $approver);

            if ($note !== null) {
                AuditService::log('withdrawal.note', $request, [], ['note' => $note], 'withdrawals', $approver);
            }

            $result = self::payWithdrawal($request, $approver);

            $requester = $request->requester;
            if ($requester instanceof User) {
                NotificationService::send(
                    $requester,
                    NotificationType::WITHDRAWAL_PAID,
                    'تم صرف سحبك',
                    'طلب السحب #'.$request->id.' — '.Money::toMajor($request->amount_minor).' '.$request->currency,
                    ['withdrawal_id' => $request->id],
                );
            }

            return $result;
        });
    }

    /**
     * تحويل طلب معتمد إلى paid.
     */
    public static function payWithdrawal(WithdrawalRequest $request, User $actor, ?string $note = null): WithdrawalRequest
    {
        return self::guarded(function () use ($request, $actor): WithdrawalRequest {
            if (! in_array($request->status, [
                WithdrawalStatus::Approved,
                WithdrawalStatus::Pending,
            ], true)) {
                throw new ApiException(ErrorCode::CONFLICT, 'طلب السحب غير قابل للدفع الآن.');
            }

            $request->update([
                'status' => WithdrawalStatus::Paid,
                'paid_at' => now(),
            ]);

            AuditService::log('withdrawal.paid', $request, [], ['status' => 'paid'], 'withdrawals', $actor);
            AccountingService::onWithdrawalPaid($request, $actor);

            // Affiliate: عند صرف سحب مسوّق، تحويل العمولات payable -> paid (FIFO).
            if ($request->account === LedgerAccount::Influencer && $request->accountable instanceof Influencer) {
                CommissionSettlementService::markPaidForWithdrawal(
                    $request->accountable,
                    $request->amount_minor,
                );
            }

            return $request;
        });
    }

    /**
     * رفض طلب سحب — يعيد المبلغ المحجوز إلى الحساب (قيد عكسي).
     */
    public static function rejectWithdrawal(WithdrawalRequest $request, User $actor, string $reason): WithdrawalRequest
    {
        return self::guarded(function () use ($request, $actor, $reason): WithdrawalRequest {
            if ($request->status !== WithdrawalStatus::Pending) {
                throw new ApiException(ErrorCode::CONFLICT, 'لا يمكن رفض طلب مسدَّد أو معالج.');
            }

            self::record(
                $request->account,
                $request->accountable,
                LedgerEntryType::WithdrawalReversed,
                $request->amount_minor,
                'reversal:withdrawal:'.$request->id,
                null,
                null,
                $actor,
                'رفض طلب سحب: '.$reason,
            );

            $request->update([
                'status' => WithdrawalStatus::Rejected,
                'approved_by' => $actor->id,
                'rejected_at' => now(),
                'rejection_reason' => $reason,
            ]);

            AuditService::log('withdrawal.rejected', $request, ['status' => 'pending'], ['status' => 'rejected'], 'withdrawals', $actor);

            $requester = $request->requester;
            if ($requester instanceof User) {
                NotificationService::send(
                    $requester,
                    NotificationType::WITHDRAWAL_REJECTED,
                    'تم رفض طلب السحب',
                    'طلب السحب #'.$request->id.' — '.$reason,
                    ['withdrawal_id' => $request->id],
                );
            }

            return $request;
        });
    }

    /**
     * الحد الأدنى للسحب بالوحدة minor من قيمته البips على الوحدة الرئيسية.
     */
    private static function minAmountMinor(int $minBps): int
    {
        $factor = 10 ** Money::decimals();

        return (int) round(($minBps / 10000.0) * $factor);
    }
}
