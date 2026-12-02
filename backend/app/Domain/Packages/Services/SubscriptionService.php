<?php

namespace App\Domain\Packages\Services;

use App\Domain\Billing\Services\DocumentNumberService;
use App\Models\FeatureFlag;
use App\Models\Package;
use App\Models\Store;
use App\Models\Subscription;
use App\Models\SubscriptionInvoice;
use App\Models\SubscriptionReminder;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Commerce\Money;
use App\Support\Commerce\PaymentGateway;
use App\Support\Commerce\SubscriptionStatus;
use App\Support\Notifications\NotificationService;
use App\Support\Notifications\NotificationType;
use Illuminate\Support\Facades\DB;

/**
 * S10 — إدارة اشتراكات الباقات.
 *
 * - كل التعريفات/الأسعار/المِدد من DB (لا قيم hardcode في المنطق).
 * - التحصيل عبر بوابة الدفع الموحّدة (محاكاة حاليًا).
 * - الترقية/التخفيض بالـ prorating: رصيد الأيام غير المستخدمة يُخصم من سعر الباقة الجديدة.
 * - الانتهاء لا يحذف بيانات المتجر — يعود للأساس فقط (قراءة فقط لبعض الخصائص).
 */
final class SubscriptionService
{
    public function __construct(private readonly PaymentGateway $gateway) {}

    public const string FLAG_KEY = 'subscriptions.enabled';

    /** المفتاح الرئيسي: عند الإيقاف لا تُعرض الباقات ولا يُطبَّق أي حد أو عمولة باقة. */
    public static function enabled(): bool
    {
        return FeatureFlag::isEnabled(self::FLAG_KEY, false);
    }

    public static function setEnabled(bool $enabled): void
    {
        FeatureFlag::set(self::FLAG_KEY, 'الباقات والاشتراكات', $enabled, 'تشغيل/إيقاف نظام الباقات والاشتراكات للمتاجر.');
    }

    /** حد ميزة للمتجر، أو null بلا حد. يُطبَّق فقط عند التشغيل ووجود اشتراك فعّال. */
    public function limitFor(Store $store, string $featureKey): ?int
    {
        if (! self::enabled() || $this->current($store) === null) {
            return null;
        }

        $feature = $this->features($store)[$featureKey] ?? null;

        if ($feature === null || ! $feature['enabled']) {
            return null;
        }

        return $feature['limit'];
    }

    /** عمولة باقة المتجر الفعّالة (bps) أو null. */
    public static function planCommissionBps(Store $store): ?int
    {
        if (! self::enabled()) {
            return null;
        }

        $bps = Subscription::query()
            ->where('store_id', $store->id)
            ->where('status', SubscriptionStatus::ACTIVE)
            ->where('ends_at', '>', now())
            ->latest('id')
            ->with('package')
            ->first()?->package?->commission_bps;

        return $bps === null ? null : (int) $bps;
    }

    public function current(Store $store): ?Subscription
    {
        return Subscription::query()
            ->where('store_id', $store->id)
            ->where('status', SubscriptionStatus::ACTIVE)
            ->where('ends_at', '>', now())
            ->with('package.features')
            ->latest('id')
            ->first();
    }

    /**
     * @return array<string, array{enabled: bool, limit: int|null}>
     */
    public function features(Store $store): array
    {
        $subscription = $this->current($store);

        if ($subscription === null) {
            return [];
        }

        return $subscription->package->features
            ->mapWithKeys(fn ($feature) => [
                $feature->feature_key => [
                    'enabled' => (bool) $feature->enabled,
                    'limit' => $feature->limit_value === null ? null : (int) $feature->limit_value,
                ],
            ])
            ->all();
    }

    public function can(Store $store, string $featureKey, int $usage = 1): bool
    {
        $feature = $this->features($store)[$featureKey] ?? null;

        if ($feature === null || ! $feature['enabled']) {
            return false;
        }

        return $feature['limit'] === null || $usage <= $feature['limit'];
    }

    public function subscribe(Store $store, Package $package, array $context = []): Subscription
    {
        self::assertEnabled();

        if (! (bool) $package->is_active) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'هذه الباقة غير متاحة حاليًا.');
        }

        if ($this->current($store) !== null) {
            throw new ApiException(ErrorCode::CONFLICT, 'لدى المتجر اشتراك فعّال بالفعل.');
        }

        return DB::transaction(function () use ($store, $package, $context): Subscription {
            $amount = (int) $package->price_minor;
            $reference = $this->charge($store, $package, $amount, $context);

            $subscription = Subscription::create([
                'store_id' => $store->id,
                'package_id' => $package->id,
                'status' => SubscriptionStatus::ACTIVE,
                'starts_at' => now(),
                'ends_at' => now()->addDays((int) $package->duration_days),
            ]);

            $this->invoice($subscription, $amount, $reference);

            return $subscription->load('package.features');
        });
    }

    public function changePlan(Subscription $subscription, Package $package, array $context = []): Subscription
    {
        self::assertEnabled();

        if ($subscription->status !== SubscriptionStatus::ACTIVE || ! $subscription->isActive()) {
            throw new ApiException(ErrorCode::CONFLICT, 'الاشتراك الحالي غير فعّال.');
        }

        if (! (bool) $package->is_active) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'هذه الباقة غير متاحة حاليًا.');
        }

        if ((int) $subscription->package_id === (int) $package->id) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'المتجر مشترك في هذه الباقة بالفعل.');
        }

        return DB::transaction(function () use ($subscription, $package, $context): Subscription {
            $now = now();
            $totalSeconds = max(1, (int) $subscription->starts_at->diffInSeconds($subscription->ends_at));
            $remainingSeconds = max(0, (int) $now->diffInSeconds($subscription->ends_at));
            $credit = (int) round((int) $subscription->package->price_minor * $remainingSeconds / $totalSeconds);
            $due = max(0, (int) $package->price_minor - $credit);
            $reference = $this->charge($subscription->store, $package, $due, $context);

            $subscription->update([
                'package_id' => $package->id,
                'starts_at' => $now,
                'ends_at' => $now->copy()->addDays((int) $package->duration_days),
                'status' => SubscriptionStatus::ACTIVE,
                'cancelled_at' => null,
            ]);

            $this->invoice($subscription, $due, $reference, 'تغيير باقة');

            return $subscription->load('package.features');
        });
    }

    public function cancel(Subscription $subscription): Subscription
    {
        if ($subscription->status !== SubscriptionStatus::ACTIVE) {
            throw new ApiException(ErrorCode::CONFLICT, 'الاشتراك غير فعّال.');
        }

        $subscription->update([
            'status' => SubscriptionStatus::CANCELLED,
            'cancelled_at' => now(),
        ]);

        return $subscription->load('package.features');
    }

    public static function assertEnabled(): void
    {
        if (! self::enabled()) {
            throw new ApiException(ErrorCode::NOT_FOUND, 'نظام الباقات غير مفعّل حاليًا.');
        }
    }

    public function expireDue(): int
    {
        if (! self::enabled()) {
            return 0;
        }

        $due = Subscription::query()
            ->where('status', SubscriptionStatus::ACTIVE)
            ->where('ends_at', '<=', now())
            ->get();

        foreach ($due as $subscription) {
            DB::transaction(function () use ($subscription): void {
                $subscription->update(['status' => SubscriptionStatus::EXPIRED]);
                NotificationService::send(
                    $subscription->store->owner,
                    NotificationType::SUBSCRIPTION_EXPIRED,
                    'انتهى اشتراك الباقة',
                    'انتهى اشتراك متجرك — عادت الميزات الأساسية دون حذف البيانات.',
                    ['subscription_id' => $subscription->id, 'store_id' => $subscription->store_id],
                );
            });
        }

        return $due->count();
    }

    /**
     * @param  array<int, int>  $days
     */
    public function notifyExpiring(array $days = [30, 7, 3, 1]): int
    {
        if (! self::enabled()) {
            return 0;
        }

        if ($days === []) {
            return 0;
        }

        $sent = 0;
        $maxDay = max($days);
        $subscriptions = Subscription::query()
            ->where('status', SubscriptionStatus::ACTIVE)
            ->whereBetween('ends_at', [now()->startOfDay(), now()->addDays($maxDay)->endOfDay()])
            ->with('store.owner')
            ->get();

        foreach ($subscriptions as $subscription) {
            $remainingDays = (int) floor((int) now()->diffInSeconds($subscription->ends_at) / 86400);

            if (! in_array($remainingDays, $days, true)) {
                continue;
            }

            $first = SubscriptionReminder::firstOrCreate([
                'subscription_id' => $subscription->id,
                'days_before' => $remainingDays,
            ], ['sent_at' => now()]);

            if (! $first->wasRecentlyCreated) {
                continue;
            }

            NotificationService::send(
                $subscription->store->owner,
                NotificationType::SUBSCRIPTION_EXPIRING,
                'اشتراكك يقارب الانتهاء',
                'ينتهي اشتراك متجرك بعد '.$remainingDays.' يومًا. جدّد الآن لتحافظ على ميزات باقتك.',
                ['subscription_id' => $subscription->id, 'store_id' => $subscription->store_id, 'days' => $remainingDays],
            );
            $sent++;
        }

        return $sent;
    }

    private function charge(Store $store, Package $package, int $amount, array $context): ?string
    {
        if ($amount <= 0) {
            return null;
        }

        $result = $this->gateway->charge($amount, Money::code(), array_merge([
            'kind' => 'subscription',
            'store_id' => (int) $store->id,
            'package_id' => (int) $package->id,
        ], $context));

        if (! $result->isSuccess) {
            throw new ApiException(ErrorCode::PAYMENT_FAILED, $result->failureMessage ?? 'فشل تحصيل اشتراك الباقة.');
        }

        return $result->gatewayReference;
    }

    private function invoice(Subscription $subscription, int $amount, ?string $reference, string $label = 'اشتراك باقة'): SubscriptionInvoice
    {
        $year = (int) now()->format('Y');
        $sequence = DocumentNumberService::next(DocumentNumberService::TYPE_SUBSCRIPTION_INVOICE, $year);

        return SubscriptionInvoice::create([
            'subscription_id' => $subscription->id,
            'store_id' => $subscription->store_id,
            'number' => DocumentNumberService::format(DocumentNumberService::TYPE_SUBSCRIPTION_INVOICE, $sequence, $year),
            'amount_minor' => $amount,
            'currency' => Money::code(),
            'status' => 'paid',
            'gateway_reference' => $reference,
            'issued_at' => now(),
            'description' => $label,
        ]);
    }
}
