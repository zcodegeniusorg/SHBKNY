<?php

namespace App\Support\Commerce;

use App\Domain\Accounting\Services\AccountingService;
use App\Domain\Billing\Services\InvoiceService;
use App\Domain\Finance\Services\LedgerService;
use App\Domain\Influencers\Services\CommissionSettlementService;
use App\Domain\Loyalty\Services\LoyaltyService;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderStatusHistory;
use App\Models\Product;
use App\Models\Setting;
use App\Models\ProductVariant;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use App\Support\Notifications\NotificationService;
use App\Support\Notifications\NotificationType;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

/**
 * آلة الحالات المشتركة للطلب والطلب الفرعي (قسم 37) [2.8].
 *
 * - كل انتقال يُكتب في order_status_history (append-only) + Audit.
 * - تنتقل الـ sub_orders فراديًا (لكل متجر)، ويبقى الطلب الأب نافذة لعرض الكل.
 */
final class OrderStatusMachine
{
    /**
     * خريطة الانتقالات المسموحة (from => to[]).
     */
    private const array TRANSITIONS = [
        OrderStatus::Draft->value => [
            OrderStatus::PendingPayment->value,
        ],
        OrderStatus::PendingPayment->value => [
            OrderStatus::Paid->value,
            OrderStatus::Cancelled->value,
        ],
        OrderStatus::Paid->value => [
            OrderStatus::Processing->value,
            OrderStatus::Cancelled->value,
            OrderStatus::Refunded->value,
        ],
        OrderStatus::Processing->value => [
            OrderStatus::Shipped->value,
            OrderStatus::Cancelled->value,
        ],
        OrderStatus::Shipped->value => [
            OrderStatus::Delivered->value,
        ],
        OrderStatus::Delivered->value => [
            OrderStatus::Completed->value,
            OrderStatus::Disputed->value,
            OrderStatus::Refunded->value,
        ],
        OrderStatus::Disputed->value => [
            OrderStatus::Completed->value,
            OrderStatus::Refunded->value,
        ],
        OrderStatus::Refunded->value => [],
        OrderStatus::Cancelled->value => [],
        OrderStatus::Completed->value => [
            OrderStatus::Refunded->value,
        ],
    ];

    /**
     * ترتيب تقدم الطلبات لاشتقاق حالة الطلب الأب من طلباته الفرعية.
     */
    private const array PROGRESSION = [
        OrderStatus::PendingPayment->value => 0,
        OrderStatus::Paid->value => 1,
        OrderStatus::Processing->value => 2,
        OrderStatus::Shipped->value => 3,
        OrderStatus::Delivered->value => 4,
        OrderStatus::Disputed->value => 4,
        OrderStatus::Completed->value => 5,
    ];

    public static function canTransition(OrderStatus $to, Model $entity): bool
    {
        $from = $entity->status;

        if (! $from instanceof OrderStatus) {
            return false;
        }

        return in_array($to->value, self::TRANSITIONS[$from->value] ?? [], true);
    }

    public static function assertCanTransition(OrderStatus $to, Model $entity): void
    {
        if (! self::canTransition($to, $entity)) {
            $from = $entity->status instanceof OrderStatus ? $entity->status->value : 'unknown';

            throw new ApiException(
                ErrorCode::CONFLICT,
                "Cannot transition this order from \"{$from}\" to \"{$to->value}\".",
            );
        }
    }

    public static function transition(
        Model $entity,
        OrderStatus $to,
        ?string $note = null,
        ?Model $actor = null,
    ): void {
        if (! ($entity instanceof Order || $entity instanceof SubOrder)) {
            throw new \InvalidArgumentException('OrderStatusMachine supports Order and SubOrder entities only.');
        }

        self::assertCanTransition($to, $entity);

        $from = $entity->status instanceof OrderStatus ? $entity->status : null;

        $updates = ['status' => $to];

        if ($entity instanceof SubOrder) {
            $paymentStatus = match ($to) {
                OrderStatus::Paid => PaymentStatus::Paid,
                OrderStatus::Refunded, OrderStatus::PartiallyRefunded => PaymentStatus::Refunded,
                default => null,
            };

            /* الدفع عند الاستلام: يُحصَّل الدفع لحظة التسليم أو الإكمال. */
            if ($paymentStatus === null
                && $entity->order->payment_method === PaymentMethod::COD
                && ! (bool) Setting::get('cod.require_cash_confirmation', false)
                && in_array($to->value, [OrderStatus::Delivered->value, OrderStatus::Completed->value], true)) {
                $paymentStatus = PaymentStatus::Paid;
            }

            if ($paymentStatus !== null && $paymentStatus !== $entity->payment_status) {
                $updates['payment_status'] = $paymentStatus;
            }

            /*
             * التسوية المالية (S1):
             * - تحوّل الدفع إلى paid لأول مرة (بطاقة، أو COD عند التسليم)
             *   → قيدَا عمولة المنصة + حصّة المتجر.
             * - إلغاء/استرداد لمدفوع → عكس القيدَين.
             * القيود idempotent عبر مفتاح الطلب الفرعي فلا تتكرر.
             */
            $fromPayment = $entity->payment_status;
            $toPayment = $updates['payment_status'] ?? $fromPayment;
            $wasSettled = in_array($fromPayment, [PaymentStatus::Paid, PaymentStatus::PartiallyRefunded], true);

            if ($toPayment === PaymentStatus::Paid
                && ! $wasSettled
            ) {
                self::settleOnPayment($entity, $actor);
            }

            if ($wasSettled && in_array($to, [OrderStatus::Cancelled, OrderStatus::Refunded, OrderStatus::PartiallyRefunded], true)) {
                LedgerService::reverseSubOrderSettlement($entity, $actor, "عكس التسوية — {$to->value}");
                InvoiceService::issueCreditNoteForRefund($entity, $actor);
                AccountingService::onSubOrderReversed($entity, $actor);
                self::analytics('refund', $entity);
            }

            // Affiliate commissions: payable/paid -> reversed + negative entry;
            // pending (never credited) -> rejected. Idempotent internally.
            if (in_array($to, [OrderStatus::Cancelled, OrderStatus::Refunded, OrderStatus::PartiallyRefunded], true)) {
                CommissionSettlementService::reverseForSubOrder($entity, $actor, "عكس التسوية — {$to->value}");
            }

            // Loyalty: reverse earned points + restore redeemed points on refund/cancel.
            if (in_array($to, [OrderStatus::Cancelled, OrderStatus::Refunded, OrderStatus::PartiallyRefunded], true)) {
                $customer = $entity->order?->user;
                if ($customer instanceof User) {
                    LoyaltyService::reverseEarnForSubOrder($customer, $entity);
                    LoyaltyService::restoreRedemptionForSubOrder($customer, $entity);
                }
            }
        }

        /* تاريخ التسليم على الطلب الأب عند بلوغ delivered/completed — يُثبَّت مرة واحدة. */
        if ($entity instanceof Order
            && in_array($to->value, [OrderStatus::Delivered->value, OrderStatus::Completed->value], true)
            && $entity->delivered_at === null
        ) {
            $updates['delivered_at'] = now();
        }

        $entity->update($updates);

        $actor ??= auth()->user();

        OrderStatusHistory::create([
            'order_id' => $entity instanceof Order ? $entity->id : $entity->order_id,
            'sub_order_id' => $entity instanceof SubOrder ? $entity->id : null,
            'from_status' => $from?->value,
            'to_status' => $to->value,
            'actor_type' => $actor?->getMorphClass(),
            'actor_id' => $actor?->getKey(),
            'note' => $note,
        ]);

        AuditService::log('order.status_changed', $entity, ['status' => $from?->value], ['status' => $to->value], 'orders');

        /* S8 — إشعار العميل بتحديث حالة الطلب الفرعي. */
        if ($entity instanceof SubOrder) {
            $customer = $entity->order?->user;
            if ($customer instanceof User) {
                $type = match ($to) {
                    OrderStatus::Paid => NotificationType::ORDER_PAID,
                    OrderStatus::Shipped => NotificationType::ORDER_SHIPPED,
                    OrderStatus::Delivered => NotificationType::ORDER_DELIVERED,
                    OrderStatus::Completed => NotificationType::ORDER_COMPLETED,
                    OrderStatus::Cancelled => NotificationType::ORDER_CANCELLED,
                    OrderStatus::Refunded => NotificationType::ORDER_REFUNDED,
                    OrderStatus::PartiallyRefunded => NotificationType::ORDER_PARTIALLY_REFUNDED,
                    default => null,
                };
                if ($type !== null) {
                    NotificationService::send(
                        $customer,
                        $type,
                        'تحديث حالة الطلب',
                        'الطلب #'.$entity->order->order_number.' — '.self::statusLabelAr($to),
                        ['order_id' => $entity->order_id, 'sub_order_id' => $entity->id],
                    );
                }
            }

            /* إشعار التاجر عند إلغاء/استرداد طلب متجره (الطلب الجديد يُشعَر به عند الإنشاء). */
            if (in_array($to, [OrderStatus::Cancelled, OrderStatus::Refunded, OrderStatus::PartiallyRefunded], true)) {
                $merchant = $entity->store?->owner;
                if ($merchant instanceof User && $merchant->id !== $actor?->getKey()) {
                    NotificationService::send(
                        $merchant,
                        $to === OrderStatus::Cancelled ? NotificationType::ORDER_CANCELLED : NotificationType::ORDER_REFUNDED,
                        'تحديث على طلب في متجرك',
                        'الطلب #'.$entity->order->order_number.' — '.self::statusLabelAr($to),
                        ['order_id' => $entity->order_id, 'sub_order_id' => $entity->id, 'store_id' => $entity->store_id],
                    );
                }
            }
        }

        /* إعادة المخزون عند الإلغاء أو الاسترداد — إغلاق دورة حياة الطلب الفرعي [3.2 تكميل]. */
        if ($entity instanceof SubOrder && in_array($to, [OrderStatus::Cancelled, OrderStatus::Refunded], true)) {
            self::restoreStock($entity);
        }

        if ($entity instanceof SubOrder) {
            self::reconcileParentOrder($entity->order, $actor);
        }
    }

    private static function statusLabelAr(OrderStatus $s): string
    {
        return match ($s) {
            OrderStatus::Paid => 'تم الدفع',
            OrderStatus::Shipped => 'تم الشحن',
            OrderStatus::Delivered => 'تم التسليم',
            OrderStatus::Completed => 'مكتمل',
            OrderStatus::Cancelled => 'ملغي',
            OrderStatus::Refunded => 'مسترد',
            OrderStatus::PartiallyRefunded => 'مسترد جزئيًا',
            default => $s->value,
        };
    }

    /**
     * التسوية عند تحوّل الدفع إلى paid لأول مرة: قيود الدفتر، الفاتورة، النقاط، عمولات المسوّقين.
     */
    /** أحداث التحليلات من الخادم (شراء/استرداد). فشلها لا يمس الطلب. */
    private static function analytics(string $type, SubOrder $sub): void
    {
        try {
            \App\Support\Analytics\Analytics::track($type, [
                'order_id' => $sub->order_id,
                'sub_order_id' => $sub->id,
                'store_id' => $sub->store_id,
                'total_minor' => (int) $sub->total_minor,
                'currency' => $sub->currency,
            ], null, 'server', null, $sub->order?->user instanceof User ? $sub->order->user : null);
        } catch (\Throwable $e) {
            report($e);
        }
    }

    private static function settleOnPayment(SubOrder $entity, ?Model $actor): void
    {
        LedgerService::settleSubOrder($entity, $actor);
        InvoiceService::issueForSubOrder($entity);
        InvoiceService::markPaid($entity);
        AccountingService::onSubOrderPaid($entity, $actor);
        self::analytics('purchase', $entity);
        if ($entity->order?->user instanceof User) {
            LoyaltyService::earnForSubOrder($entity->order->user, $entity);
        }
        // Affiliate (influencer) commissions: pending -> payable + credit ledger.
        CommissionSettlementService::settleForSubOrder($entity, $actor);
    }

    /**
     * خطوة "تم استلام الكاش" لطلب COD (التاجر أو الأدمن). تُنفَّذ بعد التسليم، مرة واحدة.
     */
    public static function collectCod(SubOrder $sub, ?Model $actor = null, ?string $note = null): SubOrder
    {
        $sub->loadMissing('order');

        if ($sub->order->payment_method !== PaymentMethod::COD) {
            throw new ApiException(ErrorCode::CONFLICT, 'هذا الطلب ليس دفعًا عند الاستلام.');
        }
        if ($sub->cod_collected_at !== null || $sub->payment_status === PaymentStatus::Paid) {
            throw new ApiException(ErrorCode::CONFLICT, 'تم تسجيل استلام الكاش مسبقًا.');
        }
        if (! in_array($sub->status, [OrderStatus::Shipped, OrderStatus::Delivered, OrderStatus::Completed], true)) {
            throw new ApiException(ErrorCode::CONFLICT, 'لا يمكن تسجيل استلام الكاش قبل شحن الطلب.');
        }

        DB::transaction(function () use ($sub, $actor, $note): void {
            $sub->update([
                'payment_status' => PaymentStatus::Paid,
                'cod_collected_at' => now(),
                'cod_collected_by' => $actor?->getKey(),
            ]);

            self::settleOnPayment($sub, $actor);

            OrderStatusHistory::create([
                'order_id' => $sub->order_id,
                'sub_order_id' => $sub->id,
                'from_status' => $sub->status->value,
                'to_status' => $sub->status->value,
                'actor_type' => $actor?->getMorphClass(),
                'actor_id' => $actor?->getKey(),
                'note' => $note ?? 'تم استلام الكاش',
            ]);

            AuditService::log('order.cod_collected', $sub, [], ['cod_collected_at' => now()->toIso8601String()], 'orders');
        });

        return $sub->refresh();
    }

    /**
     * إعادة المخزون والبيع إلى المنتجات/التركيبات بعد إلغاء أو استرداد طلب فرعي.
     * تُستدعى مرة واحدة (الحالات النهائية) دون اختصاص StoreScope لضمان القيد.
     */
    private static function restoreStock(SubOrder $subOrder): void
    {
        $subOrder->items()->get()->each(function (OrderItem $item): void {
            if ($item->product_id) {
                Product::withoutGlobalScope(StoreScope::class)
                    ->whereKey($item->product_id)
                    ->increment('stock', $item->quantity);

                Product::withoutGlobalScope(StoreScope::class)
                    ->whereKey($item->product_id)
                    ->decrement('sold_count', $item->quantity);
            }

            if ($item->product_variant_id) {
                ProductVariant::query()
                    ->whereKey($item->product_variant_id)
                    ->increment('stock', $item->quantity);
            }
        });
    }

    /**
     * اشتقاق حالة الطلب الأب وحالة دفعه من طلباته الفرعية بعد أي انتقال.
     *
     * القاعدة [مقررة]: حالة الأب = أقل الطلبات الفرعية تقدمًا (الأكثر تحفظًا)،
     * مع تجاهل الطلبات المفتوحة الملغاة/المردودة ما دام هناك طلبات نشطة؛
     * إن استُكملت جميعها يورَّث الحالة النهائية. الدفع: كل الفروع مستردة = refunded؛
     * وجود مسترد مع فروع أخرى = partially_refunded؛ أي فرع مدفوع = paid؛ وإلا unpaid.
     * عند تعادل delivered/disputed (كلاهما 4) يُفضَّل disputed. لا Audit (اشتقاق نتيجة إجراء التاجر الأصلي).
     */
    private static function reconcileParentOrder(Order $order, ?Model $actor): void
    {
        $subs = $order->subOrders()->withoutGlobalScopes()->get(['status', 'payment_status', 'refunded_minor']);

        if ($subs->isEmpty()) {
            return;
        }

        $active = $subs->filter(fn (SubOrder $subOrder): bool => ! in_array($subOrder->status->value, [
            OrderStatus::Cancelled->value,
            OrderStatus::Refunded->value,
            OrderStatus::PartiallyRefunded->value,
        ], true));

        if ($active->isNotEmpty()) {
            $least = $active
                ->sortBy(fn (SubOrder $subOrder): int => self::PROGRESSION[$subOrder->status->value] ?? 0)
                ->first();

            $new = $least->status->value;

            /* كسر التعادل (delivered = disputed = 4): وجود أي فرع متنازَع أسبق عند اكتمال التسليم. */
            if (self::PROGRESSION[$new] === 4
                && $active->contains(fn (SubOrder $subOrder): bool => $subOrder->status->value === OrderStatus::Disputed->value)) {
                $new = OrderStatus::Disputed->value;
            }
        } elseif ($subs->contains(fn (SubOrder $subOrder): bool => in_array($subOrder->status->value, [
            OrderStatus::Refunded->value,
            OrderStatus::PartiallyRefunded->value,
        ], true))) {
            $new = OrderStatus::Refunded->value;
        } elseif ($subs->contains(fn (SubOrder $subOrder): bool => $subOrder->status->value === OrderStatus::Disputed->value)) {
            $new = OrderStatus::Disputed->value;
        } else {
            $new = OrderStatus::Cancelled->value;
        }

        if ($order->status->value !== $new) {
            $from = $order->status;

            $statusUpdates = ['status' => OrderStatus::from($new)];

            /* تاريخ التسليم للطلب الأب عند اشتقاق delivered/completed — يُثبَّت مرة واحدة. */
            if (in_array($new, [OrderStatus::Delivered->value, OrderStatus::Completed->value], true)
                && $order->delivered_at === null
            ) {
                $statusUpdates['delivered_at'] = now();
            }

            $order->update($statusUpdates);

            /* سجل مشتق للطلب الأب (بدون Audit — يُسجَّل الانتقال الأصلي للتاجر فقط). */
            OrderStatusHistory::create([
                'order_id' => $order->id,
                'sub_order_id' => null,
                'from_status' => $from->value,
                'to_status' => $new,
                'actor_type' => $actor?->getMorphClass(),
                'actor_id' => $actor?->getKey(),
                'note' => 'auto',
            ]);
        }

        $hasPaidSub = $subs->contains(fn (SubOrder $subOrder): bool => $subOrder->payment_status->value === PaymentStatus::Paid->value);

        $allRefunded = $subs->isNotEmpty()
            && $subs->every(fn (SubOrder $subOrder): bool => $subOrder->payment_status->value === PaymentStatus::Refunded->value);

        $someRefunded = $subs->contains(fn (SubOrder $subOrder): bool => $subOrder->payment_status->value === PaymentStatus::Refunded->value
            || (int) $subOrder->refunded_minor > 0);

        $payment = match (true) {
            $allRefunded => PaymentStatus::Refunded,
            $someRefunded => PaymentStatus::PartiallyRefunded,
            $hasPaidSub => PaymentStatus::Paid,
            default => PaymentStatus::Unpaid,
        };

        if ($order->payment_status !== $payment) {
            $paymentUpdates = ['payment_status' => $payment];

            /* تاريخ الدفع للطلب الأب عند اشتقاق paid — يُثبَّت مرة واحدة. */
            if ($payment === PaymentStatus::Paid && $order->paid_at === null) {
                $paymentUpdates['paid_at'] = now();
            }

            $order->update($paymentUpdates);
        }
    }
}
