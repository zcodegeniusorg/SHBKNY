<?php

namespace App\Domain\Stores\Services;

use App\Models\Product;
use App\Models\ProductReview;
use App\Models\Store;
use App\Models\SubOrder;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\StoreScope;
use Illuminate\Database\Eloquent\Collection;

/**
 * إحصائيات المتجر العامة المعروضة في الواجهة:
 *
 * - `rating` / `reviews_count`: متوسط وعدد تقييمات منتجات المتجر النشطة.
 * - `orders_count`: عدد طلبات المتجر المكتملة (completed أو delivered).
 * - `max_discount_percent`: أعلى نسبة خصم بين منتجاته (شارة العروض).
 *
 * تُرفق كسمات (attributes) على نماذج المتاجر قبل تحويلها إلى `StoreResource`
 * حتى لا يُعاد تنفيذ الاستعلام لكل متجر (N+1) في القوائم.
 */
final class StoreStatsService
{
    /** حالات الطلب التي تعني اكتمال الطلب من قبل المتجر. */
    private const array FULFILLED_STATUSES = [
        OrderStatus::Completed->value,
        OrderStatus::Delivered->value,
    ];

    public function attach(Store $store): void
    {
        $this->attachMany(collect([$store]));
    }

    /**
     * @param  Collection<int, Store>|array<int, Store>  $stores
     */
    public function attachMany(iterable $stores): void
    {
        $stores = collect($stores);

        if ($stores->isEmpty()) {
            return;
        }

        $ids = $stores->pluck('id')->all();
        $reviews = $this->reviewAggregates($ids);
        $orders = $this->orderCounts($ids);
        $discounts = $this->maxDiscounts($ids);

        foreach ($stores as $store) {
            $store->setAttribute('rating', $reviews[$store->id]['rating'] ?? null);
            $store->setAttribute('reviews_count', $reviews[$store->id]['reviews_count'] ?? 0);
            $store->setAttribute('orders_count', $orders[$store->id] ?? 0);
            $store->setAttribute('max_discount_percent', $discounts[$store->id] ?? 0);
        }
    }

    /**
     * أعلى نسبة خصم بين منتجات المتجر (تغذّي شارة «خصم حتى N%» في بانر العروض).
     *
     * @param  list<int>  $storeIds
     * @return array<int, int>
     */
    private function maxDiscounts(array $storeIds): array
    {
        $rows = Product::query()
            ->whereIn('store_id', $storeIds)
            ->whereNotNull('price_prev_minor')
            ->whereColumn('price_prev_minor', '>', 'price_minor')
            ->groupBy('store_id')
            ->selectRaw(
                'store_id, MAX(ROUND((price_prev_minor - price_minor) * 100 / price_prev_minor)) as max_discount',
            )
            ->get();

        $result = [];

        foreach ($rows as $row) {
            $result[(int) $row->store_id] = (int) $row->max_discount;
        }

        return $result;
    }

    /**
     * متوسط التقييم وعدد التقييمات لكل متجر (تقييمات منتجاته النشطة فقط).
     *
     * @param  list<int>  $storeIds
     * @return array<int, array{rating: float|null, reviews_count: int}>
     */
    private function reviewAggregates(array $storeIds): array
    {
        $rows = ProductReview::query()
            ->join('products', 'products.id', '=', 'product_reviews.product_id')
            ->whereIn('products.store_id', $storeIds)
            ->where('product_reviews.status', ProductReview::STATUS_ACTIVE)
            ->groupBy('products.store_id')
            ->selectRaw(
                'products.store_id as store_id, AVG(product_reviews.rating) as rating, COUNT(*) as reviews_count',
            )
            ->get();

        $result = [];

        foreach ($rows as $row) {
            $result[(int) $row->store_id] = [
                'rating' => $row->rating !== null ? round((float) $row->rating, 1) : null,
                'reviews_count' => (int) $row->reviews_count,
            ];
        }

        return $result;
    }

    /**
     * عدد الطلبات المكتملة لكل متجر.
     *
     * @param  list<int>  $storeIds
     * @return array<int, int>
     */
    private function orderCounts(array $storeIds): array
    {
        $rows = SubOrder::query()
            ->withoutGlobalScope(StoreScope::class)
            ->whereIn('store_id', $storeIds)
            ->whereIn('status', self::FULFILLED_STATUSES)
            ->groupBy('store_id')
            ->selectRaw('store_id, COUNT(*) as orders_count')
            ->get();

        $result = [];

        foreach ($rows as $row) {
            $result[(int) $row->store_id] = (int) $row->orders_count;
        }

        return $result;
    }
}
