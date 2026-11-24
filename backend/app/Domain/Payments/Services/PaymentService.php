<?php

namespace App\Domain\Payments\Services;

use App\Domain\Finance\Services\LedgerService;
use App\Models\Order;
use App\Models\Payment;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\LedgerEntryType;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\OrderStatusMachine;
use App\Support\Commerce\PaymentGateway;
use App\Support\Commerce\PaymentMethod;
use App\Support\Commerce\PaymentResult;
use App\Support\Commerce\PaymentState;
use App\Support\Commerce\PaymentStatus;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * S3 — خدمة دفع الطلب (بوابة المحاكاة الآن — تيارًا بوابات حقيقية بنفس الواجهة).
 *
 * تُستدعى من `PlaceOrderAction` داخل ترانزاكشن إنشاء الطلب نفسه:
 *
 * - **wallet**: يُلزم رصيد المحفظة (قيد `order_paid` سالب idempotent).
 *   العجز → استثناء → رجوع ترانزاكشن الطلب كله (لا يُلغى شيء، لا يوجد طلب).
 * - **card**: تحصيل محاكي عبر البوابة — لا قيد محفظة (لا أموال فعلية).
 *
 * نجاح المعاملة ← الطلب الفرعي `paid` عبر آلة الحالات (التحوّل
 * `payment_status` من unpaid → paid هو الذي يحرّك تسوية الدفتر تلقائيًا —
 * لهذا لا نضبط `payment_status` يدويًا قبل الانتقال).
 * فشل المعاملة ← إلغاء الفرع (آلة الحالات تعيد المخزون) + توثيق
 * `payment.status = failed` + `payment_failed_at` على الفرع.
 * الطلب الأب يُمزَوج من فروعه (آلة الحالات).
 *
 * `cod` لا يمرّ من هنا أصلاً (يُحصَّل عند التسليم).
 */
final class PaymentService
{
    public function __construct(
        private readonly PaymentGateway $gateway,
        private readonly StockHoldService $stockHolds,
    ) {}

    /**
     * تحصيل كل الطلبات الفرعية المعلَّقة للطلب عبر البوابة.
     *
     * يُمثَّل كل فرع بمعاملة `payments` واحدة:
     * - نجاح ← الفرع `paid` عبر آلة الحالات (التحوّل يدفع `payment_status`
     *   إلى paid فيتحرَّك تسوية الدفتر تلقائيًا) + إغلاق الحجز `paid`.
     * - فشل ← الفرع يُلغى عبر آلة الحالات (إعادة المخزون + مزج الأب)
     *   + توثيق `payments.status = failed` + إغلاق الحجز `failed`.
     *
     * `wallet`: فحص الرصيد **قبل** أي تحصيل — العجز يرمي استثناء فيُرجَع
     * ترانزاكشن الطلب كله (لا يُنشأ أي شيء). القيد سالب `order_paid`
     * بمفتاح idempotent لكل فرع.
     *
     * @param  array<string, mixed>  $context  خيارات المحاكاة (simulate_failure...).
     *
     * @return array{order: Order, failed: bool, failure: string|null}
     */
    public function payOrder(Order $order, User $user, array $context = []): array
    {
        if ($order->payment_method === PaymentMethod::COD) {
            return ['order' => $order, 'failed' => false, 'failure' => null];
        }

        $subs = $order->subOrders()
            ->withoutGlobalScopes()
            ->lockForUpdate()
            ->where('status', OrderStatus::PendingPayment->value)
            ->get();

        if ($subs->isEmpty()) {
            return ['order' => $order, 'failed' => false, 'failure' => null];
        }

        /* محفظة: الرصيد يكفي **كل** الفروع قبل أي تحصيل — غير ذلك رجوع كلي. */
        if ($order->payment_method === PaymentMethod::Wallet) {
            $total = $subs->sum('total_minor');
            $balance = LedgerService::lockedBalance(LedgerAccount::Customer, $user);

            if ($balance < (int) $total) {
                throw new ApiException(
                    ErrorCode::PAYMENT_FAILED,
                    'رصيد المحفظة غير كافٍ لإتمام الطلب كاملًا.',
                );
            }
        }

        $failed = false;
        $failure = null;

        $isWallet = $order->payment_method === PaymentMethod::Wallet;

        foreach ($subs as $sub) {
            /*
             * البوابة تُستدعى لبطاقة فقط. المحفظة دفع داخلي: معاملة
             * توثيقية `gateway = wallet` + قيد دفتر — بلا تحصيل خارجي.
             */
            $result = $isWallet
                ? PaymentResult::success('wallet_'.Str::ulid())
                : $this->gateway->charge((int) $sub->total_minor, $sub->currency, $context);

            /** @var Payment $payment */
            $payment = Payment::query()->create([
                'user_id' => $user->id,
                'order_id' => $order->id,
                'sub_order_id' => $sub->id,
                'gateway' => $isWallet ? 'wallet' : $this->gateway->name(),
                'status' => PaymentState::Pending->value,
                'amount_minor' => (int) $sub->total_minor,
                'currency' => $sub->currency,
                'pending_since' => now(),
            ]);

            $payment->gateway_reference = $result->gatewayReference;
            $payment->gateway_payload = $context === [] ? null : $context;

            if ($result->isSuccess) {
                /* محفظة: قيد الخصم **قبل** تحوّل الفرع (داخل نفس الترانزاكشن). */
                if ($isWallet) {
                    $this->debitWallet($user, $order, $sub);
                }

                $payment->status = PaymentState::Succeeded;
                $payment->succeeded_at = now();
                $payment->save();

                $this->stockHolds->closeHold($sub, StockHoldService::RELEASED_PAID);

                /* التحول → paid هو الذي يحرّك تسوية الدفتر (لا نضبط payment_status يدويًا قبله). */
                OrderStatusMachine::transition($sub, OrderStatus::Paid, 'اكتمل الدفع', $user);

                $sub->fresh()->forceFill(['paid_at' => now()])->save();

                AuditService::log('payment.succeeded', $sub, [], [
                    'gateway' => $payment->gateway,
                    'gateway_reference' => $payment->gateway_reference,
                    'amount_minor' => (int) $payment->amount_minor,
                ], 'payments');
            } else {
                $failed = true;
                $failure = $result->failureMessage;

                $payment->status = PaymentState::Failed;
                $payment->failed_at = now();
                $payment->failure_reason = $result->failureMessage ?? 'فشل الدفع.';
                $payment->save();

                $this->stockHolds->closeHold($sub, StockHoldService::RELEASED_FAILED);

                /* إلغاء الفرع → آلة الحالات تعيد المخزون وتُمزج الأب. */
                OrderStatusMachine::transition($sub, OrderStatus::Cancelled, 'فشل الدفع', $user);

                $sub->fresh()->forceFill(['payment_failed_at' => now()])->save();
            }
        }

        if ($failed) {
            AuditService::log('payment.failed', $order, [], [
                'failure' => $failure,
            ], 'payments');
        }

        return [
            'order' => $order->fresh(),
            'failed' => $failed,
            'failure' => $failure,
        ];
    }

    /**
     * معالجة webhook من بوابة خارجية (مستقبلًا) — يُستدعى بعد التحقق من التوقيع.
     *
     * أحداث: {type: 'succeeded'|'failed', payment_public_id, failure?}
     * idempotency: الأحداث المكررة (معاملة بحالة نهائية) تُتجاهل.
     *
     * @param  array<int, array<string, mixed>>  $events
     *
     * @return int عدد الأحداث المعالجة.
     */
    public function processWebhookEvents(string $gatewayName, array $events): int
    {
        $processed = 0;

        foreach ($events as $event) {
            $payment = Payment::query()
                ->where('public_id', $event['payment_public_id'] ?? null)
                ->where('gateway', $gatewayName)
                ->first();

            if ($payment === null) {
                continue;
            }

            if (in_array($payment->status->value, [PaymentState::Succeeded->value, PaymentState::Failed->value], true)) {
                continue;
            }

            $sub = $payment->subOrder;

            if ($sub === null) {
                continue;
            }

            DB::transaction(function () use ($payment, $sub, $event): void {
                if (($event['type'] ?? '') === 'succeeded') {
                    $payment->status = PaymentState::Succeeded;
                    $payment->succeeded_at = now();
                    $payment->save();

                    OrderStatusMachine::transition($sub, OrderStatus::Paid, 'اكتمل الدفع (webhook)');

                    $sub->fresh()?->forceFill(['paid_at' => $payment->succeeded_at])->save();

                    $this->stockHolds->closeHold($sub, StockHoldService::RELEASED_PAID);

                    AuditService::log('payment.succeeded', $sub, [], [
                        'gateway' => $payment->gateway,
                        'gateway_reference' => $payment->gateway_reference,
                        'source' => 'webhook',
                    ], 'payments');
                } else {
                    $payment->status = PaymentState::Failed;
                    $payment->failed_at = now();
                    $payment->failure_reason = $event['failure'] ?? 'فشل الدفع.';
                    $payment->save();

                    $this->stockHolds->closeHold($sub, StockHoldService::RELEASED_FAILED);
                    OrderStatusMachine::transition($sub, OrderStatus::Cancelled, 'فشل الدفع (webhook)', null);

                    $sub->fresh()?->forceFill(['payment_failed_at' => $payment->failed_at])->save();

                    AuditService::log('payment.failed', $sub, [], [
                        'gateway' => $payment->gateway,
                        'gateway_reference' => $payment->gateway_reference,
                        'failure' => $payment->failure_reason,
                        'source' => 'webhook',
                    ], 'payments');
                }
            });

            $processed++;
        }

        return $processed;
    }

    /**
     * خصم من محفظة العميل بقيد idempotent — العجز يُلغِي ترانزاكشن الطلب كله.
     */
    private function debitWallet(User $user, Order $order, SubOrder $sub): void
    {
        $balance = LedgerService::lockedBalance(LedgerAccount::Customer, $user);

        if ($balance < (int) $sub->total_minor) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'رصيد المحفظة غير كافٍ لإتمام الطلب.');
        }

        LedgerService::record(
            LedgerAccount::Customer,
            $user,
            LedgerEntryType::OrderPaid,
            -1 * (int) $sub->total_minor,
            'wallet_pay_'.$sub->id,
            (int) $order->id,
            (int) $sub->id,
            $user,
            'دفع من المحفظة',
        );
    }
}
