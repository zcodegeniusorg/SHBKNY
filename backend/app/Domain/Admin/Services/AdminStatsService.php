<?php

namespace App\Domain\Admin\Services;

use App\Models\AnalyticsEvent;
use App\Models\Commission;
use App\Models\Influencer;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductReview;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Analytics\AnalyticsEventType;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\StoreScope;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;

/**
 * إحصائيات لوحة تحكم الإدارة (الفترة: 7|30|month) — نسخة «منصّة» من
 * `StoreDashboardStatsService`: كل الأرقام هنا مجمّعة عبر **كل متاجر المنصة**
 * (بدون تقييد بـ store_id) بنفس منطق حساب المتجر الفردي، لتظهر للوحة الإدارة
 * الصفحة نفسها تماماً بلوحة تحكم التاجر (إحصائيات) لكن على مستوى المنصة كلها.
 *
 * الأرقام المالية تُعاد بالوحدة الرئيسية (string) عبر `Money::toMajor`.
 */
final class AdminStatsService
{
    /** حالات الطلب الفرعي التي تُحسب ضمن المبيعات (بعد الدفع، لا الملغي/المُردَّ). */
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
    public function stats(string $period = '30'): array
    {
        $ttl = (int) config('scale.stats_cache_ttl');

        if ($ttl <= 0) {
            return $this->computeStats($period);
        }

        return \Illuminate\Support\Facades\Cache::remember(
            'admin.stats.'.$period.'.'.now()->format('YmdH'),
            $ttl,
            fn (): array => $this->computeStats($period),
        );
    }

    private function computeStats(string $period): array
    {
        $days = $this->periodDays($period);
        $now = Carbon::now();
        $start = $now->copy()->startOfDay()->subDays($days - 1);
        $prevStart = $start->copy()->subDays($days);
        $prevEnd = $start->copy()->subSecond();

        return [
            'period' => $period,
            'currency' => Money::code(),
            'generated_at' => $now->toIso8601String(),

            // ── بطاقات المؤشرات الست ──
            'net_profit' => $this->toMajorString($this->salesMinor($start, $now) - $this->commissionsMinor($start, $now)),
            'commissions' => $this->toMajorString($this->commissionsMinor($start, $now)),
            'sales' => $this->toMajorString($this->salesMinor($start, $now)),
            'orders_count' => $this->ordersCount($start, $now),
            'visitors' => $this->eventCount(AnalyticsEventType::StoreView->value, $start, $now),
            'views' => $this->storeViewEvents($start, $now)['count'] + $this->productViewEvents($start, $now)['count'],

            // ── نسب التغير عن الفترة السابقة ──
            'trends' => [
                'sales' => $this->percentChange($this->salesMinor($start, $now), $this->salesMinor($prevStart, $prevEnd)),
                'orders' => $this->percentChange($this->ordersCount($start, $now), $this->ordersCount($prevStart, $prevEnd)),
                'visitors' => $this->percentChange(
                    $this->eventCount(AnalyticsEventType::StoreView->value, $start, $now),
                    $this->eventCount(AnalyticsEventType::StoreView->value, $prevStart, $prevEnd),
                ),
                'views' => $this->percentChange(
                    $this->viewEventsCount($start, $now),
                    $this->viewEventsCount($prevStart, $prevEnd),
                ),
            ],

            // ── سلاسل الرسم الخطي (يومي عبر الفترة) ──
            'daily' => $this->dailySeries($start, $now, $days),

            // ── مصادر الزيارات ──
            'traffic' => $this->trafficSources($start, $now),

            // ── جداول ──
            'top_promoters' => $this->topPromoters($start, $now),
            'top_products' => $this->topProducts($start, $now),

            // ── الصف السفلي ──
            'countries' => $this->countryDistribution($start, $now),
            'funnel' => $this->funnel($start, $now),
            'rating' => $this->ratingSummary(),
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

    private function salesMinor(Carbon $from, Carbon $to): int
    {
        return (int) SubOrder::query()
            ->withoutGlobalScope(StoreScope::class)
            ->whereIn('status', self::SALES_STATUSES)
            ->whereBetween('sub_orders.created_at', [$from, $to])
            ->sum('total_minor');
    }

    private function ordersCount(Carbon $from, Carbon $to): int
    {
        return (int) SubOrder::query()
            ->withoutGlobalScope(StoreScope::class)
            ->whereIn('status', self::SALES_STATUSES)
            ->whereBetween('sub_orders.created_at', [$from, $to])
            ->count();
    }

    private function commissionsMinor(Carbon $from, Carbon $to): int
    {
        return (int) Commission::query()
            ->join('sub_orders', 'sub_orders.id', '=', 'commissions.sub_order_id')
            ->whereBetween('commissions.created_at', [$from, $to])
            ->sum('commissions.value_minor');
    }

    // ───────────────────────── أحداث التحليلات ─────────────────────────

    /** عدد أحداث من نوع محدد عبر الفترة (كل المتاجر). */
    private function eventCount(string $type, Carbon $from, Carbon $to): int
    {
        return (int) AnalyticsEvent::query()
            ->where('type', $type)
            ->whereBetween('created_at', [$from, $to])
            ->count();
    }

    /** عدد مشاهدات المتاجر: [عدد الأحداث، عدد الجلسات الفريدة]. */
    private function storeViewEvents(Carbon $from, Carbon $to): array
    {
        return [
            'count' => (int) AnalyticsEvent::query()
                ->where('type', AnalyticsEventType::StoreView->value)
                ->whereBetween('created_at', [$from, $to])
                ->count(),
            'unique' => (int) AnalyticsEvent::query()
                ->where('type', AnalyticsEventType::StoreView->value)
                ->whereBetween('created_at', [$from, $to])
                ->whereNotNull('ip')
                ->selectRaw('COUNT(DISTINCT COALESCE(session_id, ip)) as c')
                ->value('c'),
        ];
    }

    private function productViewEvents(Carbon $from, Carbon $to): array
    {
        $query = AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::ProductView->value)
            ->whereBetween('created_at', [$from, $to]);

        return [
            'count' => (int) $query->count(),
            'unique' => (int) $query->whereNotNull('ip')
                ->selectRaw('COUNT(DISTINCT COALESCE(session_id, ip)) as c')
                ->value('c'),
        ];
    }

    private function viewEventsCount(Carbon $from, Carbon $to): int
    {
        return $this->storeViewEvents($from, $to)['count']
            + $this->productViewEvents($from, $to)['count'];
    }

    /**
     * توزيع مصادر الزيارات عبر كل المتاجر:
     * - «داخل المنصة»: مشاهدات المتاجر التي لا تتبعها نقرة تسويقية.
     * - «روابط المسوقين»: نقرات affiliate_click.
     * - «إعلانات مدفوعة»: نقرات banner_click.
     * - «التواصل الاجتماعي»: مشاهدات قادمة من social.
     *
     * @return array<int, array{name: string, value: int, percent: int, color: string}>
     */
    private function trafficSources(Carbon $from, Carbon $to): array
    {
        $affiliate = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::AffiliateClick->value)
            ->whereBetween('created_at', [$from, $to])
            ->count();

        $ads = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::BannerClick->value)
            ->whereBetween('created_at', [$from, $to])
            ->count();

        $totalStoreViews = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::StoreView->value)
            ->whereBetween('created_at', [$from, $to])
            ->count();

        $social = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::StoreView->value)
            ->whereBetween('created_at', [$from, $to])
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
     * سلسلة يومية (كل المتاجر): مبيعات (major) وأوامر لكل يوم في الفترة.
     *
     * @return array<int, array{date: string, sales: string, orders: int}>
     */
    private function dailySeries(Carbon $from, Carbon $to, int $days): array
    {
        $rows = SubOrder::query()
            ->withoutGlobalScope(StoreScope::class)
            ->whereIn('status', self::SALES_STATUSES)
            ->whereBetween('sub_orders.created_at', [$from, $to])
            ->get(['sub_orders.created_at', 'sub_orders.total_minor']);

        $sales = $rows
            ->groupBy(fn (SubOrder $so) => $so->created_at?->toDateString())
            ->map(fn ($group) => (int) $group->sum('total_minor'));

        $orders = $rows
            ->groupBy(fn (SubOrder $so) => $so->created_at?->toDateString());

        $series = [];

        for ($i = 0; $i < $days; $i++) {
            $key = $from->copy()->addDays($i)->toDateString();
            $series[] = [
                'date' => $key,
                'sales' => Money::toMajor($sales[$key] ?? 0),
                'orders' => $orders->get($key)?->count() ?? 0,
            ];
        }

        return $series;
    }

    /**
     * أعلى المسوقين أداءً عبر كل المتاجر (بإجمالي العمولة).
     *
     * @return array<int, array{influencer_id: int, name: string, avatar: string|null, commission: string, sales: string, orders: int}>
     */
    private function topPromoters(Carbon $from, Carbon $to): array
    {
        $rows = Commission::query()
            ->selectRaw(
                'commissions.influencer_id as influencer_id,
                 COUNT(DISTINCT commissions.sub_order_id) as orders,
                 SUM(commissions.value_minor) as commission_minor',
            )
            ->whereBetween('commissions.created_at', [$from, $to])
            ->groupBy('commissions.influencer_id')
            ->orderByDesc('commission_minor')
            ->limit(5)
            ->get();

        $influencers = Influencer::query()->whereIn('id', $rows->pluck('influencer_id')->all())->get()->keyBy('id');
        $users = User::query()->whereIn('id', $influencers->pluck('user_id')->filter()->all())->get()->keyBy('id');

        return $rows->map(function ($row) use ($influencers, $users, $from, $to): array {
            $influencer = $influencers[$row->influencer_id] ?? null;
            $user = $influencer?->user_id !== null ? ($users[$influencer->user_id] ?? null) : null;
            $avatar = $influencer?->avatar_path
                ? Storage::disk('public')->url($influencer->avatar_path)
                : ($user?->avatar_path ? Storage::disk('public')->url($user->avatar_path) : null);

            $sales = (int) SubOrder::query()
                ->withoutGlobalScope(StoreScope::class)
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
     * أعلى المنتجات مبيعًا عبر كل المتاجر (بإجمالي الكميات).
     *
     * @return array<int, array{product_id: int, name: string, image: string|null, quantity: int, sales: string}>
     */
    private function topProducts(Carbon $from, Carbon $to): array
    {
        $rows = OrderItem::query()
            ->join('sub_orders', 'sub_orders.id', '=', 'order_items.sub_order_id')
            ->whereIn('sub_orders.status', self::SALES_STATUSES)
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
     * توزيع العملاء حسب دولة الشحن (عناوين كل الطلبات عبر الفترة).
     *
     * @return array<int, array{code: string, name: string, count: int, percent: int}>
     */
    private function countryDistribution(Carbon $from, Carbon $to): array
    {
        $orderIds = SubOrder::query()
            ->withoutGlobalScope(StoreScope::class)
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
     * قمع سلوك العملاء (كل المتاجر): مشاهدات → سلة → شراء → طلب.
     *
     * @return array{views: int, carts: int, checkouts: int, purchases: int, rates: array<int, float>}
     */
    private function funnel(Carbon $from, Carbon $to): array
    {
        $views = $this->viewEventsCount($from, $to);
        $carts = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::AddToCart->value)
            ->whereBetween('created_at', [$from, $to])
            ->count();
        $checkouts = (int) AnalyticsEvent::query()
            ->where('type', AnalyticsEventType::CheckoutStarted->value)
            ->whereBetween('created_at', [$from, $to])
            ->count();
        $purchases = $this->ordersCount($from, $to);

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
     * ملخص تقييم المنصة (إجمالي، لا يقيّد بالفترة).
     *
     * @return array{rating: float|null, count: int, bars: array<int, array{rating: int, count: int, percent: int}>}
     */
    private function ratingSummary(): array
    {
        $rows = ProductReview::query()
            ->where('status', ProductReview::STATUS_ACTIVE)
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
