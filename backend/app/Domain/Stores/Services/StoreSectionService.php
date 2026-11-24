<?php

namespace App\Domain\Stores\Services;

use App\Domain\Catalog\Http\Resources\CatalogProductResource;
use App\Domain\Catalog\Services\BestSellerService;
use App\Models\Product;
use App\Models\Store;
use App\Models\StoreSectionSetting;
use App\Support\Commerce\StoreStatus;
use Illuminate\Database\Eloquent\Collection;

/**
 * أقسام صفحة المتجر التلقائية فوق التبويبات.
 *
 * كل قسم يُملأ خوارزميًا من منتجات المتجر نفسه (الأكثر مبيعًا / العروض /
 * وصل حديثًا)، والتاجر يتحكم بالإظهار والإخفاء والترتيب عبر `store_section_settings`.
 *
 * القسم المخفي لا يُعرض حتى لو كان المحتوى متاحًا.
 */
final class StoreSectionService
{
    /** أنواع الأقسام التلقائية المدعومة، بترتيب العرض الافتراضي. */
    public const array SECTION_TYPES = [
        'best_sellers',
        'offers',
        'new_arrivals',
    ];

    public const DEFAULT_LIMIT = 8;

    public function __construct(
        private readonly BestSellerService $bestSellers,
    ) {}

    /**
     * الأقسام الظاهرة لمتجر، مرتبة حسب إعداد التاجر، كل منها بمنتجاته.
     *
     * @return list<array{type: string, title: string, products: list<array<string, mixed>>}>
     */
    public function sectionsFor(Store $store, int $limit = self::DEFAULT_LIMIT): array
    {
        if ($store->status !== StoreStatus::Active) {
            return [];
        }

        $visible = $this->visibleTypes($store);

        if ($visible === []) {
            return [];
        }

        return collect($visible)
            ->map(fn (string $type): array => [
                'type' => $type,
                'title' => self::titles()[$type] ?? $type,
                'products' => $this->productsFor($store, $type, $limit),
            ])
            ->values()
            ->all();
    }

    /**
     * إعدادات الأقسام الكاملة لمتجر (للتاجر) — كل الأنواع بحالة الإظهار والترتيب.
     *
     * تطابق دلالة `visibleTypes()`: بلا إعدادات محفوظة تكون كل الأقسام ظاهرة
     * بترتيبها الافتراضي، وبعد حفظ أي إعداد يُخفى النوع غير المدرج.
     *
     * @return list<array{section_type: string, is_visible: bool, order: int}>
     */
    public function settingsFor(Store $store): array
    {
        $settings = StoreSectionSetting::query()
            ->where('store_id', $store->id)
            ->get(['section_type', 'is_visible', 'order'])
            ->keyBy('section_type');

        $hasSettings = $settings->isNotEmpty();

        return array_map(
            function (string $type, int $index) use ($settings, $hasSettings): array {
                $setting = $settings->get($type);

                return [
                    'section_type' => $type,
                    'is_visible' => $setting instanceof StoreSectionSetting
                        ? (bool) $setting->is_visible
                        : ! $hasSettings,
                    'order' => $setting instanceof StoreSectionSetting
                        ? (int) $setting->order
                        : $index,
                ];
            },
            self::SECTION_TYPES,
            array_keys(self::SECTION_TYPES),
        );
    }

    /**
     * أنواع الأقسام الظاهرة لمتجر مرتبة حسب إعداد التاجر.
     *
     * عند عدم وجود إعدادات (متجر جديد) تُعرض الأقسام الافتراضية كلها.
     *
     * @return list<string>
     */
    private function visibleTypes(Store $store): array
    {
        $settings = StoreSectionSetting::query()
            ->where('store_id', $store->id)
            ->orderBy('order')
            ->orderBy('section_type')
            ->get(['section_type', 'is_visible', 'order']);

        if ($settings->isEmpty()) {
            return self::SECTION_TYPES;
        }

        return $settings
            ->filter(fn (StoreSectionSetting $setting): bool => $setting->is_visible)
            ->map(fn (StoreSectionSetting $setting): string => $setting->section_type)
            ->filter(fn (string $type): bool => in_array($type, self::SECTION_TYPES, true))
            ->values()
            ->all();
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function productsFor(Store $store, string $type, int $limit): array
    {
        return match ($type) {
            'best_sellers' => $this->bestSellers($store, $limit),
            'offers' => $this->offers($store, $limit),
            'new_arrivals' => $this->newArrivals($store, $limit),
            default => [],
        };
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function bestSellers(Store $store, int $limit): array
    {
        $ranked = $this->bestSellers->rankedIdsForStore($store, $limit);

        if ($ranked === []) {
            return [];
        }

        return $this->serialize(
            Product::query()
                ->active()
                ->where('store_id', $store->id)
                ->whereIntegerInRaw('id', array_keys($ranked))
                ->with(['store', 'images', 'variants'])->withCount('activeReviews as reviews_count')->withAvg('activeReviews as rating', 'rating')
                ->get()
                ->sortByDesc(fn (Product $product): int => $ranked[$product->id] ?? 0),
        );
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function offers(Store $store, int $limit): array
    {
        return $this->serialize(
            Product::query()
                ->active()
                ->where('store_id', $store->id)
                ->whereNotNull('price_prev_minor')
                ->whereColumn('price_prev_minor', '>', 'price_minor')
                ->with(['store', 'images', 'variants'])->withCount('activeReviews as reviews_count')->withAvg('activeReviews as rating', 'rating')
                ->orderByDesc('price_prev_minor')
                ->limit($limit)
                ->get(),
        );
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function newArrivals(Store $store, int $limit): array
    {
        return $this->serialize(
            Product::query()
                ->active()
                ->where('store_id', $store->id)
                ->with(['store', 'images', 'variants'])->withCount('activeReviews as reviews_count')->withAvg('activeReviews as rating', 'rating')
                ->latest('id')
                ->limit($limit)
                ->get(),
        );
    }

    /**
     * @param  Collection<int, Product>  $products
     * @return list<array<string, mixed>>
     */
    private function serialize(Collection $products): array
    {
        return array_values(CatalogProductResource::collection($products)->resolve(request()));
    }

    /**
     * @return array<string, string>
     */
    private static function titles(): array
    {
        return [
            'best_sellers' => 'الأكثر مبيعًا',
            'offers' => 'العروض',
            'new_arrivals' => 'وصل حديثًا',
        ];
    }
}
