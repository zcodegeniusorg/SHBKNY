<?php

namespace App\Domain\Checkout\Http\Resources;

use App\Models\OrderStatusHistory;
use App\Models\SubOrder;
use App\Models\User;
use Illuminate\Support\Collection;

/**
 * سجل حالة الطلب كما يراه العميل والتاجر — الفاعل يظهر كدور فقط (customer|merchant|admin|system)،
 * ولا يُكشف actor_id ولا actor_type ولا أي بيانات شخصية.
 *
 * اشتقاق الدور في مكان واحد:
 *  - actor_id فارغ                                    → system (سجلات الإنشاء تُكتب بلا فاعل)
 *  - الفاعل هو صاحب الطلب (orders.user_id)              → customer
 *  - الفاعل مالك متجر الطلب الفرعي للسجل أو عضو فيه     → merchant
 *    (سجل الأب sub_order_id = null: أي متجر ضمن الطلبات الفرعية للطلب — يُكتب بفاعل الانتقال الفرعي الأصلي)
 *  - غير ذلك                                          → admin
 */
final class OrderStatusHistoryResource
{
    /**
     * @param  iterable<int, OrderStatusHistory>  $rows
     * @param  int|null  $customerId  orders.user_id لصاحب الطلب
     * @param  iterable<int, SubOrder>  $subOrders  الطلبات الفرعية ذات العلاقة (يلزم تحميل store.members)
     * @return array<int, array<string, mixed>>
     */
    public static function entries(iterable $rows, ?int $customerId, iterable $subOrders): array
    {
        $merchantIdsBySubOrder = [];

        foreach ($subOrders as $subOrder) {
            $merchantIdsBySubOrder[$subOrder->id] = array_values(array_filter(array_merge(
                [$subOrder->store?->user_id],
                $subOrder->store?->members->pluck('user_id')->all() ?? [],
            )));
        }

        return Collection::make($rows)
            ->sortBy([['created_at', 'asc'], ['id', 'asc']])
            ->map(fn (OrderStatusHistory $row): array => [
                'id' => $row->id,
                'sub_order_id' => $row->sub_order_id,
                'from_status' => $row->from_status?->value,
                'to_status' => $row->to_status->value,
                'actor' => self::actorRole($row, $customerId, $merchantIdsBySubOrder),
                /* 'auto' علامة داخلية يكتبها reconcileParentOrder لسجلات الأب المشتقة — ليست ملاحظة للعرض. */
                'note' => $row->note === 'auto' ? null : $row->note,
                'created_at' => $row->created_at?->toIso8601String(),
            ])
            ->values()
            ->all();
    }

    /**
     * @param  array<int, array<int, int>>  $merchantIdsBySubOrder  sub_order_id → معرفات مالك المتجر وأعضائه
     */
    private static function actorRole(OrderStatusHistory $row, ?int $customerId, array $merchantIdsBySubOrder): string
    {
        if ($row->actor_id === null) {
            return 'system';
        }

        /* الفاعلون الفعليون مستخدمون فقط — أي نوع آخر لا يُنسب لعميل/تاجر حتى لا يتصادم المعرّف. */
        if ($row->actor_type !== (new User)->getMorphClass()) {
            return 'admin';
        }

        $actorId = (int) $row->actor_id;

        if ($customerId !== null && $actorId === $customerId) {
            return 'customer';
        }

        $candidates = $row->sub_order_id === null
            ? array_merge([], ...array_values($merchantIdsBySubOrder))
            : ($merchantIdsBySubOrder[$row->sub_order_id] ?? []);

        return in_array($actorId, array_map('intval', $candidates), true) ? 'merchant' : 'admin';
    }
}
