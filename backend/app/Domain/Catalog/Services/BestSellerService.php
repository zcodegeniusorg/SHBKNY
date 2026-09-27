<?php

namespace App\Domain\Catalog\Services;

use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Store;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\PaymentStatus;
use App\Support\Commerce\StoreStatus;
use Closure;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;

/**
 * ترتيب «الأكثر مبيعًا» بناءً على مبيعات حقيقية خلال نافذة زمنية.
 *
 * كان القسم سابقًا يرتّب بـ`products.sold_count` (عدّاد تراكمي عمره كامل)،
 * فلا يعكس الراهن ويكافئ منتجًا بيع قبل سنة على منتج بيع هذا الأسبوع.
 *
 * التعريف المعتمد للمبيعة هنا:
 * - طلب مدفوع فعليًا (`payment_status = paid`) — لا يُحسب `unpaid`/`failed`/`refunded`.
 * - تقدّم حالة الطلب بعد الدفع (paid/processing/shipped/delivered/completed) —
 *   فيُستبعد draft وpending_payment وcancelled وrefunded وdisputed.
 * - خلال آخر 30 يومًا من **تاريخ الدفع** (`paid_at`)، لا من تاريخ إنشاء الطلب.
 *
 * الصفوف القديمة بلا `paid_at` (قبل إضافة العمود) تسقط على `created_at` كتقريب
 * موثّق، فلا تختفي مبيعات قائمة فجأة.
 *
 * @see OrderStatus
 * @see PaymentStatus
 */
final class BestSellerService
{
    /** عدد الأيام التي تُحتسب فيها المبيعات. */
    public const WINDOW_DAYS = 30;

    /** الحد الأقصى الافتراضي للمنتجات الراجحة. */
    public const DEFAULT_LIMIT = 12;

    /**
     * حالات الطلب التي تُعدّ مبيعة: مدفوعة ومتقدّمة.
     *
     * @var list<OrderStatus>
     */
    private const array SOLD_STATUSES = [
        OrderStatus::Paid,
        OrderStatus::Processing,
        OrderStatus::Shipped,
        OrderStatus::Delivered,
        OrderStatus::Completed,
    ];

    /**
     * أعلى المنتجات مبيعًا خلال النافذة.
     *
     * يُرجع نماذج `Product` نفسها (نشطة ومن متاجر نشطة) مع سمة محسوبة
     * `sold_units_30d` بعدد الوحدات المبيعة — فيبقى بقية عرض الصفحة (صور،
     * سعر، متجر) كما هو دون استعلام إضافي لكل منتج.
     *
     * @return Collection<int, Product>
     */
    public function top(int $limit = self::DEFAULT_LIMIT): Collection
    {
        $ranked = $this->rankedIds($limit);

        if ($ranked === []) {
            return new Collection;
        }

        $products = Product::query()
            ->active()
            ->whereHas('store', fn (Builder $q) => $q->where('status', StoreStatus::Active->value))
            ->whereIntegerInRaw('id', array_keys($ranked))
            ->with(['store', 'images'])
            ->get();

        return $products
            ->sortByDesc(fn (Product $product): int => $ranked[$product->id] ?? 0)
            ->values()
            ->map(function (Product $product) use ($ranked): Product {
                $product->setAttribute('sold_units_30d', $ranked[$product->id] ?? 0);

                return $product;
            });
    }

    /**
     * يرتّب استعلام منتجات موجود بالمبيعات خلال النافذة (الأكثر مبيعًا أولاً).
     *
     * يُستخدم لقائمة المنتجات العامّة المُصفّحة، فلا تُقطَع النتائج بحدّ ثابت.
     * المنتجات بلا مبيعات تظهر في النهاية (LEFT JOIN بقيمة NULL).
     */
    public function applyToQuery(Builder $query): void
    {
        $query
            ->select('products.*')
            ->leftJoinSub($this->salesRanking(), 'shk_best_sellers', 'shk_best_sellers.product_id', '=', 'products.id')
            ->orderByDesc('shk_best_sellers.sold_units');
    }

    /**
     * معرّف المنتج ⇒ عدد الوحدات المبيعة لمتجر معيّن، مرتبًا تنازليًا.
     *
     * يُستخدم لقسم «الأكثر مبيعًا» في صفحة المتجر — فيُقيَّد بالأصناف التي
     * باعها المتجر نفسه (`order_items.store_id`).
     *
     * @return array<int, int>
     */
    public function rankedIdsForStore(Store $store, int $limit): array
    {
        return $this->salesRanking()
            ->where('order_items.store_id', $store->id)
            ->orderByDesc('sold_units')
            ->limit($limit)
            ->get()
            ->mapWithKeys(fn (object $row): array => [(int) $row->product_id => (int) $row->sold_units])
            ->all();
    }

    /**
     * معرّف المنتج ⇒ عدد الوحدات المبيعة، مرتبًا تنازليًا.
     *
     * @return array<int, int>
     */
    private function rankedIds(int $limit): array
    {
        return $this->salesRanking()
            ->orderByDesc('sold_units')
            ->limit($limit)
            ->get()
            ->mapWithKeys(fn (object $row): array => [(int) $row->product_id => (int) $row->sold_units])
            ->all();
    }

    /**
     * استعلام التجميع: منتج ⇒ عدد الوحدات المبيعة خلال النافذة.
     */
    private function salesRanking(): Builder
    {
        return OrderItem::query()
            ->select('order_items.product_id', DB::raw('SUM(order_items.quantity) AS sold_units'))
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->whereNull('orders.deleted_at')
            ->where('orders.payment_status', PaymentStatus::Paid->value)
            ->whereIn('orders.status', array_map(fn (OrderStatus $status): string => $status->value, self::SOLD_STATUSES))
            ->whereNotNull('order_items.product_id')
            ->where($this->salesWindow())
            ->groupBy('order_items.product_id');
    }

    /**
     * نافذة الـ30 يومًا: تاريخ الدفع هو المرجع، و`created_at` للصفوف القديمة.
     */
    private function salesWindow(): Closure
    {
        $since = now()->subDays(self::WINDOW_DAYS);

        return fn (Builder $query): Builder => $query
            ->where('orders.paid_at', '>=', $since)
            ->orWhere(fn (Builder $q): Builder => $q
                ->whereNull('orders.paid_at')
                ->where('orders.created_at', '>=', $since));
    }
}
