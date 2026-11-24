<?php

namespace App\Domain\Payments\Services;

use App\Models\StockHold;
use App\Models\SubOrder;
use App\Support\Audit\AuditService;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\OrderStatusMachine;
use Illuminate\Support\Facades\DB;

/**
 * S3 — خدمة حجز المخزون أثناء الدفع.
 *
 * عند الدفع (card/wallet) يكون المخزون **مخصومًا بالفعل** (لحظة إنشاء
 * الطلب داخل ترانزاكشن واحد) — الحجز يوثِّق ذلك بمهلة
 * `payments.payment_hold_minutes`:
 *
 * - نجاح الدفع ← `closeHold(paid)` — الخصم يبقى (فرع مدفوع).
 * - فشل الدفع/الإلغاء ← `closeHold(failed|cancelled)` — **آلة الحالات**
 *   (`OrderStatusMachine::restoreStock`) هي المرجع الوحيد لإعادة الكمية؛
 *   الحجز هنا يتعقَّب فقط، فلا تحدث إعادة مزدوجة للمخزون أبدًا.
 * - انتهاء المهلة (حجز حيّ على فرع مازال `pending_payment`) ←
 *   `releaseExpired()` يلغي الفرع (الآلة تعيد الكمية مرة واحدة) ويغلق
 *   الحجز `expired` — لا يضاف له أي استرجاع مستقل.
 */
final class StockHoldService
{
    public const RELEASED_PAID = 'paid';

    public const RELEASED_FAILED = 'failed';

    public const RELEASED_CANCELLED = 'cancelled';

    public const RELEASED_EXPIRED = 'expired';

    /**
     * فتح حجز لكل صنف في الطلب الفرعي (المخزون مخصوم قبل هذه الخطوة).
     * المهلة من `config(payments.payment_hold_minutes)`.
     */
    public function holdSubOrder(SubOrder $sub): void
    {
        $expires = now()->addMinutes((int) config('payments.payment_hold_minutes', 30));

        $sub->items()->get()->each(function ($item) use ($sub, $expires): void {
            StockHold::query()->firstOrCreate(
                [
                    'sub_order_id' => $sub->id,
                    'order_item_id' => $item->id,
                ],
                [
                    'product_id' => (int) $item->product_id,
                    'product_variant_id' => $item->product_variant_id,
                    'quantity' => (int) $item->quantity,
                    'expires_at' => $expires,
                ],
            );
        });
    }

    /**
     * إغلاق حجز الفرع (توثيق — لا يمسّ المخزون إطلاقًا).
     */
    public function closeHold(SubOrder $sub, string $reason): void
    {
        StockHold::query()
            ->where('sub_order_id', $sub->id)
            ->whereNull('released_at')
            ->update([
                'released_at' => now(),
                'released_by' => $reason,
                'updated_at' => now(),
            ]);
    }

    /**
     * معالجة الحجوزات الحية المنتهية (دفع معلق تجاوز المهلة):
     * إلغاء الفرع — آلة الحالات تعيد المخزون مرة واحدة — ثم إغلاق الحجز.
     *
     * @return int عدد الفروع المُعالَجة.
     */
    public function releaseExpired(): int
    {
        $holds = StockHold::query()
            ->whereNull('released_at')
            ->where('expires_at', '<', now())
            ->with('subOrder:id,order_id,status')
            ->get();

        $processed = 0;

        foreach ($holds as $hold) {
            $sub = $hold->subOrder;

            if ($sub === null) {
                continue;
            }

            if ($sub->status !== OrderStatus::PendingPayment) {
                /* الفرع تحوّل خلال المهلة (دُفع/أُلغي) — نغلق الحجز توثيقيًا فقط. */
                $this->closeHold($sub, $sub->status === OrderStatus::Cancelled
                    ? self::RELEASED_CANCELLED
                    : $sub->status->value);

                continue;
            }

            DB::transaction(function () use ($sub, $hold, &$processed): void {
                $locked = SubOrder::query()
                    ->withoutGlobalScopes()
                    ->whereKey($sub->id)
                    ->lockForUpdate()
                    ->first();

                if ($locked === null || $locked->status !== OrderStatus::PendingPayment) {
                    if ($locked !== null) {
                        /* تغيّرت الحالة أثناء المعالجة — إغلاق توثيقي بالسبب الفعلي. */
                        $this->closeHold($locked, $locked->status === OrderStatus::Cancelled
                            ? self::RELEASED_CANCELLED
                            : $locked->status->value);
                    }

                    return;
                }

                /* الآلة: تعيد المخزون + تحقّق سجل الإلغاء + تمزج الطلب الأب. */
                OrderStatusMachine::transition($locked, OrderStatus::Cancelled, 'انتهت مهلة الدفع', null);

                $this->closeHold($locked, self::RELEASED_EXPIRED);

                AuditService::log('payment.hold_expired', $locked, [], [
                    'order_id' => (int) $locked->order_id,
                ], 'payments');

                $processed++;
            });
        }

        return $processed;
    }
}
