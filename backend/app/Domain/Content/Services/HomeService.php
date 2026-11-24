<?php

namespace App\Domain\Content\Services;

use App\Domain\Catalog\Services\BestSellerService;
use App\Domain\Catalog\Services\CategoryStorage;
use App\Domain\Products\Services\ProductImageStorage;
use App\Domain\Stores\Services\StoreStorage;
use App\Models\Category;
use App\Models\HomeSection;
use App\Models\HomeSectionItem;
use App\Models\Product;
use App\Models\Store;
use App\Support\Cache\CacheTags;
use App\Support\Cache\TaggedCache;
use App\Support\Commerce\Money;
use App\Support\Commerce\ProductStatus;
use App\Support\Commerce\StoreStatus;
use App\Support\Content\HomeSectionItemType;
use App\Support\Content\HomeSectionType;
use App\Support\Influencers\PromoterCard;
use Illuminate\Support\Collection;

final class HomeService
{
    public const CACHE_KEY = 'home.sections';

    public function __construct(
        private readonly ProductImageStorage $imageStorage,
        private readonly StoreStorage $storeStorage,
        private readonly BestSellerService $bestSellers,
    ) {}

    /**
     * قائمة الأقسام النشطة مرتّبة إلى عناصر مُنضّبة (Entities موجودة فقط).
     *
     * @return list<array<string, mixed>>
     */
    public function getSections(): array
    {
        return TaggedCache::tags([
            CacheTags::HOME,
            CacheTags::PRODUCTS,
            CacheTags::STORES,
            CacheTags::CATEGORIES,
        ])->remember(
            self::CACHE_KEY,
            (int) config('home.cache_ttl', 300),
            fn (): array => $this->build(),
        );
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function build(): array
    {
        return HomeSection::query()
            ->where('is_visible', true)
            ->with('items')
            ->orderBy('order')
            ->orderBy('id')
            ->get()
            ->map(fn (HomeSection $section): array => $this->serialize($section))
            ->all();
    }

    /**
     * @return array<string, mixed>
     */
    private function serialize(HomeSection $section): array
    {
        return [
            'slug' => $section->slug,
            'title' => $section->title,
            'type' => $section->type->value,
            'order' => $section->order,
            'is_visible' => $section->is_visible,
            'content' => $section->content,
            'items' => $this->resolveItems($section),
        ];
    }

    /**
     * عناصر القسم.
     *
     * للأقسام التلقائية تُتجاهل العناصر اليدوية تمامًا. لغيرها تُفضَّل العناصر
     * المخصصة (admin) على التعبئة التلقائية.
     *
     * @return list<array<string, mixed>>
     */
    private function resolveItems(HomeSection $section): array
    {
        if (! HomeSectionType::isAutomatic($section->type->value) && $section->items->isNotEmpty()) {
            return $section->items
                ->map(fn (HomeSectionItem $item): ?array => $this->serializeItem($item, $this->loadEntities($section->items)))
                ->filter()
                ->values()
                ->all();
        }

        return $this->autoItems($section->type);
    }

    /**
     * @param  list<array<string, mixed>>  $items
     * @return array<string, mixed>
     */
    private function loadEntities(Collection $items): array
    {
        $productIds = $items->where('type', HomeSectionItemType::Product)->pluck('entity_id')->all();
        $storeIds = $items->where('type', HomeSectionItemType::Store)->pluck('entity_id')->all();
        $categoryIds = $items->where('type', HomeSectionItemType::Category)->pluck('entity_id')->all();

        return [
            'products' => Product::query()
                ->whereIn('id', $productIds)
                ->where('status', ProductStatus::Active)
                ->whereHas('store', fn ($q) => $q->where('status', StoreStatus::Active))
                ->with(['store', 'images', 'promoters.influencer.user'])
                ->get()
                ->keyBy('id'),
            'stores' => Store::query()
                ->whereIn('id', $storeIds)
                ->where('status', StoreStatus::Active)
                ->withCount(['products', 'followers'])
                ->with('promoters.influencer.user')
                ->get()
                ->keyBy('id'),
            'categories' => Category::query()
                ->whereIn('id', $categoryIds)
                ->where('is_active', true)
                ->get()
                ->keyBy('id'),
        ];
    }

    /**
     * @param  array{products: Collection<int, Product>, stores: Collection<int, Store>, categories: Collection<int, Category>}  $entities
     * @return array<string, mixed>|null
     */
    private function serializeItem(HomeSectionItem $item, array $entities): ?array
    {
        $base = ['type' => $item->type->value, 'order' => $item->order];

        return match ($item->type) {
            HomeSectionItemType::Product => isset($entities['products'][$item->entity_id])
                ? [...$base, 'product' => $this->product($entities['products'][$item->entity_id])]
                : null,
            HomeSectionItemType::Store => isset($entities['stores'][$item->entity_id])
                ? [...$base, 'store' => $this->store($entities['stores'][$item->entity_id])]
                : null,
            HomeSectionItemType::Category => isset($entities['categories'][$item->entity_id])
                ? [...$base, 'category' => $this->category($entities['categories'][$item->entity_id])]
                : null,
            HomeSectionItemType::Custom => [...$base, 'custom' => $item->content ?? []],
        };
    }

    /**
     * @return array<string, mixed>
     */
    private function product(Product $product): array
    {
        $promoters = [];
        if ($product->relationLoaded('promoters')) {
            $promoters = $product->promoters
                ->filter(fn ($link) => $link->influencer !== null)
                ->unique('influencer_id')
                ->values()
                ->map(fn ($link) => PromoterCard::make($link))
                ->all();
        }

        return [
            'id' => $product->id,
            'public_id' => $product->public_id,
            'slug' => $product->slug,
            'name' => $product->name,
            'price' => (float) $product->price,
            'price_minor' => (int) $product->price_minor,
            'price_prev' => $product->pricePrev(),
            'price_prev_minor' => $product->price_prev_minor !== null ? (int) $product->price_prev_minor : null,
            'discount_percent' => (int) $product->discount_percent,
            'currency' => Money::code(),
            'stock' => $product->stock,
            'store' => $product->store ? [
                'id' => $product->store->id,
                'name' => $product->store->name,
                'slug' => $product->store->slug,
            ] : null,
            'main_image' => ($path = $product->mainImagePath()) !== null ? $this->imageStorage->url($path) : null,
            'sold_count' => $product->sold_count,
            'views_count' => $product->views_count,
            'promoters' => $promoters,
            // تركيبات مختصرة «لإضافة سريعة» من أرفف الرئيسية إلى السلة
            // (نفس عقدة CatalogProductResource::variants).
            'variants' => $product->relationLoaded('variants')
                ? $product->variants->sortBy('id')->values()->map(fn ($variant) => [
                    'id' => $variant->id,
                    'is_active' => (bool) $variant->is_active,
                    'stock' => (int) $variant->stock,
                    'price_minor' => (int) $variant->price_minor,
                    'has_stock' => $variant->hasStock(),
                ])->all()
                : null,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function store(Store $store): array
    {
        return [
            'id' => $store->id,
            'slug' => $store->slug,
            'name' => $store->name,
            'description' => $store->description,
            'country' => $store->country,
            'region' => $store->region,
            'products_count' => $store->products_count,
            'followers_count' => $store->followers_count,
            'logo_path' => $store->logo_path,
            'cover_path' => $store->cover_path,
            'logo_url' => $this->storeStorage->url($store->logo_path),
            'cover_url' => $this->storeStorage->url($store->cover_path),
            'promoters' => $this->storePromoters($store),
        ];
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function storePromoters(Store $store): array
    {
        if (! $store->relationLoaded('promoters')) {
            return [];
        }

        return $store->promoters
            ->filter(fn ($link) => $link->influencer !== null)
            ->unique('influencer_id')
            ->values()
            ->map(fn ($link) => PromoterCard::make($link))
            ->all();
    }

    /**
     * @return array<string, mixed>
     */
    private function category(Category $category): array
    {
        return [
            'id' => $category->id,
            'slug' => $category->slug,
            'name' => $category->name,
            'icon' => $category->icon,
            'image_url' => app(CategoryStorage::class)->url($category->image_path),
        ];
    }

    /**
     * تعبئة تلقائية لأقسام التصنيفات والمتاجر وأرفف المنتجات عند عدم وجود
     * عناصر مخصصة — كي لا تبقى الصفحة الرئيسية فارغة قبل إعداد الإدارة.
     *
     * @return list<array<string, mixed>>
     */
    private function autoItems(HomeSectionType $type): array
    {
        return match ($type) {
            HomeSectionType::Categories => $this->autoCategories(),
            HomeSectionType::FeaturedStores => $this->autoStores(),
            HomeSectionType::BestSellers => $this->autoBestSellers(),
            HomeSectionType::PopularProducts,
            HomeSectionType::NewProducts,
            HomeSectionType::Recommended,
            HomeSectionType::Offers => $this->autoProducts($type),
            default => [],
        };
    }

    /**
     * الأكثر مبيعًا حسب مبيعات آخر 30 يومًا — لا بـ`sold_count` التراكمي.
     *
     * عند عدم وجود مبيعات تُرجع قائمة فارغة، فيعرض القسم رسالة الفراغ بدل
     * أن يختفي أو يُملأ بمنتجات قديمة.
     *
     * @return list<array<string, mixed>>
     */
    private function autoBestSellers(): array
    {
        return $this->bestSellers
            ->top()
            ->values()
            ->map(fn (Product $product, int $index): array => [
                'type' => HomeSectionItemType::Product->value,
                'order' => $index,
                'product' => $this->product($product),
            ])
            ->all();
    }

    /**
     * التصنيفات النشطة (أقصى 12) — أبجدياً.
     *
     * الـHero يأخذ أول 8 والشريط السريع يأخذ حتى 12، فالحد من جهة الـAPI
     * يجب أن يغطي كليهما وإلا بقي الشريط مقصوصًا عند 8 دائمًا.
     *
     * @return list<array<string, mixed>>
     */
    private function autoCategories(): array
    {
        return Category::query()
            ->active()
            ->orderBy('name')
            ->limit(12)
            ->get()
            ->values()
            ->map(fn (Category $category, int $index): array => [
                'type' => HomeSectionItemType::Category->value,
                'order' => $index,
                'category' => $this->category($category),
            ])
            ->all();
    }

    /**
     * أحدث المتاجر النشطة (أقصى 10).
     *
     * @return list<array<string, mixed>>
     */
    private function autoStores(): array
    {
        return Store::query()
            ->where('status', StoreStatus::Active)
            ->withCount(['products', 'followers'])
            ->with('promoters.influencer.user')
            ->orderByDesc('id')
            ->limit(10)
            ->get()
            ->values()
            ->map(fn (Store $store, int $index): array => [
                'type' => HomeSectionItemType::Store->value,
                'order' => $index,
                'store' => $this->store($store),
            ])
            ->all();
    }

    /**
     * منتجات نشطة من متاجر نشطة (أقصى 12); قسم العروض يقتصر على المخفّضة.
     *
     * @return list<array<string, mixed>>
     */
    private function autoProducts(HomeSectionType $type): array
    {
        $query = Product::query()
            ->active()
            ->whereHas('store', fn ($q) => $q->where('status', StoreStatus::Active))
            ->with(['store', 'images', 'promoters.influencer.user', 'variants']);

        if ($type === HomeSectionType::Offers) {
            $query
                ->whereNotNull('price_prev_minor')
                ->whereColumn('price_prev_minor', '>', 'price_minor');
        }

        // Sorting based on section type using new metrics fields
        switch ($type) {
            case HomeSectionType::PopularProducts:
                $query->orderByDesc('views_count');
                break;
            case HomeSectionType::NewProducts:
            case HomeSectionType::Recommended:
            default:
                $query->orderByDesc('id');
                break;
        }

        return $query
            ->limit(12)
            ->get()
            ->values()
            ->map(fn (Product $product, int $index): array => [
                'type' => HomeSectionItemType::Product->value,
                'order' => $index,
                'product' => $this->product($product),
            ])
            ->all();
    }
}
