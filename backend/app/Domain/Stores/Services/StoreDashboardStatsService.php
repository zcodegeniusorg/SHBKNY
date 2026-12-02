<?php

namespace App\Domain\Stores\Services;

use App\Models\AnalyticsEvent;
use App\Models\Commission;
use App\Models\Influencer;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductReview;
use App\Models\Store;
use App\Models\SubOrder;
use App\Support\Analytics\AnalyticsEventType;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\StoreScope;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;

/**
 * إحصائيات لوحة تحكم المتجر (الفترة: 7|30|month) — كل الأرقام من قاعدة البيانات
 * الفعلية: الطلبات الفرعية (sub_orders)، العمولات (commissions)، أحداث
 * التحليلات (analytics_events) المقيّدة بـ `payload.store_id`/`payload.product_id`.
 *
 * الأرقام المالية تُعاد بالوحدة الرئيسية (string) عبر `Money::toMajor`،
 * والقيم العددية الكبيرة (مشاهدات/طلبات) أعدادًا.
 */
final class StoreDashboardStatsService
{
    /** حالات الطلب الفرعي التي تُحسب ضمن مبيعات المتجر (بعد الدفع، لا الملغي/المُردَّد). */
    private const array SALES_STATUSES = [
        OrderStatus::Paid->value,
        OrderStatus::Processing->value,
        OrderStatus::Shipped->value,
        OrderStatus::Delivered->value,
        OrderStatus::Completed->value,
        OrderStatus::PartiallyRefunded->value,
    ];

    /**
     * @return array<string, mixed>
     */
    public function stats(Store $store, string $period = '30'): array
    {
        $days = $this->periodDays($period);
        $now = Carbon::now();
        $start = $now->copy()->startOfDay()->subDays($days - 1);
        $prevStart = $start->copy()->subDays($days);
        $prevEnd = $start->copy()->subSecond();

        $storeId = $store->id;

        return [
            'period' => $period,
            'currency' => Money::code(),
            'generated_at' => $now->toIso8601String(),

            // ── بطاقات المؤشرات الست ──
            'net_profit' => $this->toMajorString($this->salesMinor($storeId, $start, $now) - $this->commissionsMinor($storeId, $start, $now)),
            'commissions' => $this->toMajorString($this->commissionsMinor($storeId, $start, $now)),
            'sales' => $this->toMajorString($this->salesMinor($storeId, $start, $now)),
            'orders_count' => $this->ordersCount($storeId, $start, $now),
            // شارة الطلبات في القائمة: طلبات بانتظار المعالجة الآن (بغض النظر عن الفترة).
            'open_orders_count' => $this->openOrdersCount($storeId),
            'visitors' => $this->eventCount($storeId, AnalyticsEventType::StoreView->value, $start, $now),
            'views' => $this->storeViewEvents($storeId, $start, $now)['count'] + $this->productViewEvents($storeId, $start, $now)['count'],

            // ── نسب التغير عن الفترة السابقة ──
            'trends' => [
                'sales' => $this->percentChange($this->salesMinor($storeId, $start, $now), $this->salesMinor($storeId, $prevStart, $prevEnd)),
                'orders' => $this->percentChange($this->ordersCount($storeId, $start, $now), $this->ordersCount($storeId, $prevStart, $prevEnd)),
                'visitors' => $this->percentChange($this->eventCount($storeId, AnalyticsEventType::StoreView->value, $start, $now), $this->eventCount($storeId, AnalyticsEventType::StoreView->value, $prevStart, $prevEnd)),
                'views' => $this->percentChange(
                    $this->viewEventsCount($storeId, $start, $now),
                    $this->viewEventsCount($storeId, $prevStart, $prevEnd),
                ),
            ],

            // ── سلاسل الرسم الخطي (يومي عبر الفترة) ──
            'daily' => $this->dailySeries($storeId, $start, $now, $days),

            // ── مصادر الزيارات ──
            'traffic' => $this->trafficSources($storeId, $start, $now),

            // ── جداول ──
            'top_promoters' => $this->topPromoters($storeId, $start, $now),
            'top_products' => $this->topProducts($storeId, $start, $now),

            // ── الصف السفلي ──
            'countries' => $this->countryDistribution($storeId, $start, $now),
            'funnel' => $this->funnel($storeId, $start, $now),
            'rating' => $this->ratingSummary($storeId),
        ];
    }

    private function periodDays(string $period): int
    {
        return match ($period) {
            '7' => 7,
            'month' => now()->day,
            default => 30,
        };
    }

    // ───────────────────────── مبالغ وطلبات ─────────────────────────

    /**
     * إجمالي مبيعات المتجر (صافي الطلبات الفرعية) بالـ minor عبر الفترة.
     */
    private function salesMinor(int $storeId, Carbon $from, Carbon $to): int
    {
        return (int) SubOrder::query()
            ->withoutGlobalScope(StoreScope::class)
            ->where('store_id', $storeId)
            ->whereIn('status', self::SALES_STATUSES)
            ->whereBetween('sub_orders.created_at', [$from, $to])
            ->sum('total_minor');
    }

    /**
     * عدد الطلبات الفرعية النشطة عبر الفترة.
     */
    private function openOrdersCount(int $storeId): int
    {
        return (int) SubOrder::query()
            ->withoutGlobalScope(StoreScope::class)
            ->where('store_id', $storeId)
            ->whereIn('status', [OrderStatus::PendingPayment->value, OrderStatus::Paid->value, OrderStatus::Processing->value])
            ->count();
    }

    private function ordersCount(int $storeId, Carbon $from, Carbon $to): int
    {
        return (int) SubOrder::query()
            ->withoutGlobalScope(StoreScope::class)
            ->where('store_id', $storeId)
            ->whereIn('status', self::SALES_STATUSES)
            ->whereBetween('sub_orders.created_at', [$from, $to])
            ->count();
    }

    /**
     * إجمالي العمولات المرتبطة بطلبات فرعية لمتجر خلال الفترة (بالـ minor).
     */
    private function commissionsMinor(int $storeId, Carbon $from, Carbon $to): int
    {
        return (int) Commission::query()
            ->join('sub_orders', 'sub_orders.id', '=', 'commissions.sub_order_id')
            ->where('sub_orders.store_id', $storeId)
            ->whereBetween('commissions.created_at', [$from, $to])
            ->sum('commissions.value_minor');
    }

    // ───────────────────────── أحداث التحليلات ─────────────────────────

    /**
     * عدد أحداث من نوع محدد مقيّدة بـ `payload.store_id` عبر الفترة.
     */
    private function eventCount(int $storeId, string $type, Carbon $from, Carbon $to): int
    {
        return (int) AnalyticsEvent::query()
            ->where('type', $type)
            ->whereBetween('created_at', [$from, $to])
            ->where('payload->store_id', $storeId)
            ->count();
    }

    /**
     * عدد مشاهدات المتجر: [عدد الأحداث, عدد الجلسات الفريدة].
     */
    private function storeViewEvents(int $storeId, Carbon $from, Carbon $to): array
    {
        return [
            'count' => (int) AnalyticsEvent::query()
                ->where('type', AnalyticsEventType::StoreView->value)
                ->whereBetween('created_at', [$from, $to])
                ->where('payload->store_id', $storeId)
                ->count(),
            'unique' => (int) AnalyticsEvent::query()
                ->where('type', AnalyticsEventType::StoreView->value)
                ->whereBetween('created_at', [$from, $to])
                ->where('payload->store_id', $storeId)
                ->whereNotNull('ip')
                ->selectRaw('COUNT(DISTINCT COALESCE(session_id, ip)) as c')
                ->value('c'),
        ];
    }

    private function productViewEvents(int $storeId, Carbon $from, Carbon $to): array
    {
        $query = AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::ProductView->value)
            ->whereBetween('created_at', [$from, $to])
            ->where('payload->store_id', $storeId);

        return [
            'count' => (int) $query->count(),
            'unique' => (int) $query->whereNotNull('ip')
                ->selectRaw('COUNT(DISTINCT COALESCE(session_id, ip)) as c')
                ->value('c'),
        ];
    }

    /** إجمالي مشاهدات المتجر + منتجاته عبر الفترة (بطاقة «المشاهدات»). */
    private function viewEventsCount(int $storeId, Carbon $from, Carbon $to): int
    {
        return $this->storeViewEvents($storeId, $from, $to)['count']
            + $this->productViewEvents($storeId, $from, $to)['count'];
    }

    /**
     * توزيع مصادر الزيارات:
     * - «داخل المنصة»: مشاهدات المتجر التي لا تتبعها نقرة تسويقية.
     * - «روابط المسوقين»: نقرات `affiliate_click` المقيّدة بالمتجر.
     * - «إعلانات مدفوعة»: نقرات `banner_click` المقيّدة بالمتجر.
     * - «التواصل الاجتماعي»: لا حدث مستقل بعد؛ يُحتسب من نقرات الروابط
     *   الاجتماعية إن وُجدت (payload.source = social) وإلا صفر.
     *
     * @return array<int, array{name: string, value: int, percent: int}>
     */
    private function trafficSources(int $storeId, Carbon $from, Carbon $to): array
    {
        $affiliate = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::AffiliateClick->value)
            ->whereBetween('created_at', [$from, $to])
            ->where('payload->store_id', $storeId)
            ->count();

        $ads = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::BannerClick->value)
            ->whereBetween('created_at', [$from, $to])
            ->where('payload->store_id', $storeId)
            ->count();

        $totalStoreViews = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::StoreView->value)
            ->whereBetween('created_at', [$from, $to])
            ->where('payload->store_id', $storeId)
            ->count();

        $social = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::StoreView->value)
            ->whereBetween('created_at', [$from, $to])
            ->where('payload->store_id', $storeId)
            ->where('payload->source', 'social')
            ->count();

        $organic = max(0, $totalStoreViews - $social);

        $total = $organic + $affiliate + $ads + $social;

        $parts = [
            ['name' => 'داخل المنصة', 'value' => $organic, 'color' => '#2563EB'],
            ['name' => 'روابط المسوقين', 'value' => $affiliate, 'color' => '#F59E0B'],
            ['name' => 'إعلانات مدفوعة', 'value' => $ads, 'color' => '#7C3AED'],
            ['name' => 'التواصل الاجتماعي', 'value' => $social, 'color' => '#10B981'],
        ];

        $slices = array_map(fn (array $p): array => [
            'name' => $p['name'],
            'color' => $p['color'],
            'value' => $p['value'],
            'percent' => $total > 0 ? (int) round($p['value'] * 100 / $total) : 0,
        ], $parts);

        // «أخرى» = بقعة توازن التقريب فقط (ليست حدثًا مُسجَّلًا).
        $used = array_sum(array_column($slices, 'percent'));

        $slices[] = [
            'name' => 'أخرى',
            'color' => '#9CA3AF',
            'value' => 0,
            'percent' => $total > 0 ? max(0, 100 - $used) : 0,
        ];

        return $slices;
    }

    // ───────────────────────── السلاسل والجداول ─────────────────────────

    /**
     * سلسلة يومية: كل يوم في الفترة مع مبيعاته (major) وأوامره.
     *
     * @return array<int, array{date: string, sales: string, orders: int}>
     */
    private function dailySeries(int $storeId, Carbon $from, Carbon $to, int $days): array
    {
        $sales = SubOrder::query()
            ->withoutGlobalScope(StoreScope::class)
            ->where('store_id', $storeId)
            ->whereIn('status', self::SALES_STATUSES)
            ->whereBetween('sub_orders.created_at', [$from, $to])
            ->get(['sub_orders.created_at', 'sub_orders.total_minor'])
            ->groupBy(fn (SubOrder $so) => $so->created_at?->toDateString())
            ->map(fn ($rows) => (int) $rows->sum('total_minor'));

        $orders = SubOrder::query()
            ->withoutGlobalScope(StoreScope::class)
            ->where('store_id', $storeId)
            ->whereIn('status', self::SALES_STATUSES)
            ->whereBetween('sub_orders.created_at', [$from, $to])
            ->get(['created_at'])
            ->groupBy(fn (SubOrder $so) => $so->created_at?->toDateString());

        $series = [];

        for ($i = 0; $i < $days; $i++) {
            $day = $from->copy()->addDays($i);
            $key = $day->toDateString();

            $series[] = [
                'date' => $key,
                'sales' => Money::toMajor($sales[$key] ?? 0),
                'orders' => $orders->get($key)?->count() ?? 0,
            ];
        }

        return $series;
    }

    /**
     * أعلى المسوقين أداءً خلال الفترة (بإجمالي العمولة عبر طلبات المتجر الفرعية).
     *
     * @return array<int, array{influencer_id: int, name: string, avatar: string|null, commission: string, sales: string, orders: int}>
     */
    private function topPromoters(int $storeId, Carbon $from, Carbon $to): array
    {
        $rows = Commission::query()
            ->join('sub_orders', 'sub_orders.id', '=', 'commissions.sub_order_id')
            ->where('sub_orders.store_id', $storeId)
            ->whereBetween('commissions.created_at', [$from, $to])
            ->groupBy('commissions.influencer_id')
            ->selectRaw(
                'commissions.influencer_id as influencer_id,
                 COUNT(DISTINCT commissions.sub_order_id) as orders,
                 SUM(commissions.value_minor) as commission_minor',
            )
            ->orderByDesc('commission_minor')
            ->limit(5)
            ->get();

        return $rows->map(function ($row) use ($storeId, $from, $to): array {
            $influencer = Influencer::query()->find($row->influencer_id);
            $avatar = $influencer?->avatar_path !== null && $influencer->avatar_path !== ''
                ? Storage::disk('public')->url($influencer->avatar_path)
                : ($influencer?->user?->avatar_path ? Storage::disk('public')->url($influencer->user->avatar_path) : null);

            $sales = (int) SubOrder::query()
                ->withoutGlobalScope(StoreScope::class)
                ->where('store_id', $storeId)
                ->whereIn('status', self::SALES_STATUSES)
                ->whereBetween('sub_orders.created_at', [$from, $to])
                ->whereHas('commissions', fn ($q) => $q->where('influencer_id', $row->influencer_id))
                ->sum('total_minor');

            return [
                'influencer_id' => (int) $row->influencer_id,
                'name' => $influencer?->display_name ?? '—',
                'avatar' => $avatar,
                'commission' => Money::toMajor((int) $row->commission_minor),
                'sales' => Money::toMajor($sales),
                'orders' => (int) $row->orders,
            ];
        })->all();
    }

    /**
     * أعلى المنتجات مبيعًا خلال الفترة (بإجمالي الكميات عبر الطلبات الفرعية النشطة).
     *
     * @return array<int, array{product_id: int, name: string, image: string|null, quantity: int, sales: string}>
     */
    private function topProducts(int $storeId, Carbon $from, Carbon $to): array
    {
        $productIds = Product::query()
            ->where('store_id', $storeId)
            ->pluck('id');

        if ($productIds->isEmpty()) {
            return [];
        }

        $rows = OrderItem::query()
            ->join('sub_orders', 'sub_orders.id', '=', 'order_items.sub_order_id')
            ->whereIn('sub_orders.status', self::SALES_STATUSES)
            ->where('sub_orders.store_id', $storeId)
            ->whereIn('order_items.product_id', $productIds)
            ->whereBetween('sub_orders.created_at', [$from, $to])
            ->groupBy('order_items.product_id')
            ->selectRaw(
                'order_items.product_id as product_id,
                 MAX(order_items.product_name) as name,
                 SUM(order_items.quantity) as quantity,
                 SUM(order_items.line_total_minor) as sales_minor',
            )
            ->orderByDesc('quantity')
            ->limit(5)
            ->get();

        $images = Product::query()
            ->whereIn('id', $rows->pluck('product_id')->all())
            ->pluck('main_image', 'id');

        return $rows->map(function ($row) use ($images): array {
            $path = $images[$row->product_id] ?? null;

            return [
                'product_id' => (int) $row->product_id,
                'name' => (string) $row->name,
                'image' => $path ? Storage::disk('public')->url($path) : null,
                'quantity' => (int) $row->quantity,
                'sales' => Money::toMajor((int) $row->sales_minor),
            ];
        })->all();
    }

    /**
     * توزيع عملاء المتجر حسب دولة الشحن (عناوين الطلبات عبر الفترة).
     *
     * @return array<int, array{code: string, name: string, count: int, percent: int}>
     */
    private function countryDistribution(int $storeId, Carbon $from, Carbon $to): array
    {
        $orderIds = SubOrder::query()
            ->withoutGlobalScope(StoreScope::class)
            ->where('store_id', $storeId)
            ->whereIn('status', self::SALES_STATUSES)
            ->whereBetween('sub_orders.created_at', [$from, $to])
            ->distinct()
            ->pluck('order_id');

        if ($orderIds->isEmpty()) {
            return [];
        }

        $orders = Order::query()
            ->whereIn('orders.id', $orderIds)
            ->get(['shipping_address']);

        $counts = $orders
            ->map(fn ($o) => (string) ($o->shipping_address['country'] ?? 'Other'))
            ->filter()
            ->groupBy(fn (string $c) => $c)
            ->map(fn ($rows) => $rows->count())
            ->sortDesc();

        $total = (int) $counts->sum();

        if ($total === 0) {
            return [];
        }

        return $counts->map(fn (int $count, string $code): array => [
            'code' => $code,
            'name' => $this->countryName($code),
            'count' => $count,
            'percent' => (int) round($count * 100 / $total),
        ])->values()->all();
    }

    private function countryName(string $code): string
    {
        return match (strtoupper($code)) {
            'KW' => 'الكويت',
            'SA' => 'السعودية',
            'AE' => 'الإمارات',
            'QA' => 'قطر',
            'BH' => 'البحرين',
            'OM' => 'عُمان',
            'EG' => 'مصر',
            'JO' => 'الأردن',
            default => $code,
        };
    }

    /**
     * قمع سلوك العملاء: مشاهدات → إضافة للسلة → بدء الشراء → إتمام الطلب.
     *
     * @return array{views: int, carts: int, checkouts: int, purchases: int, rates: array<int, float>}
     */
    private function funnel(int $storeId, Carbon $from, Carbon $to): array
    {
        $views = $this->viewEventsCount($storeId, $from, $to);
        $carts = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::AddToCart->value)
            ->whereBetween('created_at', [$from, $to])
            ->where('payload->store_id', $storeId)
            ->count();
        $checkouts = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::CheckoutStarted->value)
            ->whereBetween('created_at', [$from, $to])
            ->where('payload->store_id', $storeId)
            ->count();
        $purchases = $this->ordersCount($storeId, $from, $to);

        return [
            'views' => $views,
            'carts' => $carts,
            'checkouts' => $checkouts,
            'purchases' => $purchases,
            'rates' => [
                'carts' => $views > 0 ? round($carts * 100 / $views, 1) : 0.0,
                'checkouts' => $carts > 0 ? round($checkouts * 100 / $carts, 1) : 0.0,
                'purchases' => $checkouts > 0 ? round($purchases * 100 / $checkouts, 1) : 0.0,
            ],
        ];
    }

    /**
     * ملخص التقييم (إجمالي، لا يقيّد بالفترة — بطاقات التقييم العامة).
     *
     * @return array{rating: float|null, count: int, bars: array<int, array{rating: int, count: int, percent: int}>}
     */
    private function ratingSummary(int $storeId): array
    {
        $productIds = Product::query()
            ->where('store_id', $storeId)
            ->pluck('id');

        if ($productIds->isEmpty()) {
            return ['rating' => null, 'count' => 0, 'bars' => array_map(fn (int $r) => ['rating' => $r, 'count' => 0, 'percent' => 0], range(5, 1, -1))];
        }

        $rows = ProductReview::query()
            ->where('status', ProductReview::STATUS_ACTIVE)
            ->whereIn('product_id', $productIds)
            ->selectRaw('rating, COUNT(*) as count')
            ->groupBy('rating')
            ->get()
            ->keyBy('rating');

        $total = (int) $rows->values()->sum('count');
        $sum = (int) $rows->values()->sum(fn ($r) => (int) $r->rating * (int) $r->count);

        return [
            'rating' => $total > 0 ? round($sum / $total, 1) : null,
            'count' => $total,
            'bars' => array_map(fn (int $r) => [
                'rating' => $r,
                'count' => (int) ($rows[$r]?->count ?? 0),
                'percent' => $total > 0 ? (int) round(($rows[$r]?->count ?? 0) * 100 / $total) : 0,
            ], range(5, 1, -1)),
        ];
    }

    // ───────────────────────── أدوات ─────────────────────────

    private function toMajorString(int $minor): string
    {
        return Money::toMajor(max(0, $minor));
    }

    private function percentChange(int $current, int $previous): float
    {
        if ($previous === 0) {
            return $current > 0 ? 100.0 : 0.0;
        }

        return round(($current - $previous) * 100 / $previous, 1);
    }
}
