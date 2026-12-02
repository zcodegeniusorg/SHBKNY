<?php

namespace App\Domain\Search\Services;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Setting;
use App\Models\Store;
use App\Support\Commerce\ProductStatus;
use App\Support\Commerce\StoreStatus;
use App\Support\Search\ArabicText;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Pagination\LengthAwarePaginator as Paginator;
use Illuminate\Support\Collection;

/**
 * بحث مركّب عبر Scout (Product/Store/Category/Brand).
 *
 * يعمل بمسار واحد قابل للاختبار على كل محركات Scout:
 * - Meilisearch: ينفّذ تحسين الأخطاء الإملائية (typo tolerance) وترتيب الصلة على
 *   الخادم، ثم تعالج هذه الطبقة الفلاتر/الترتيب في PHP فوق أفق الصلة.
 * - Collection (التطوير/الاختبار): نفس السلوك النهائي دون خادم خارجي.
 * القيمة cap_per_request تحدّ أفق النتائج الملتقطة حمايةً للأداء.
 */
final class SearchService
{
    public const TYPE_ALL = 'all';

    public const TYPES = ['products', 'stores', 'categories', 'brands'];

    public const SORTS = ['relevance', 'price_asc', 'price_desc', 'newest'];

    private function cap(): int
    {
        return (int) Setting::get('search.cap_per_request', 250);
    }

    private function allPerType(): int
    {
        return (int) Setting::get('search.all_items_per_type', 6);
    }

    private function suggestPerType(): int
    {
        return (int) Setting::get('search.suggest_per_type', 5);
    }

    /**
     * @return array<string, mixed>
     */
    public function grouped(string $q): array
    {
        $per = $this->allPerType();
        $products = $this->resolve(Product::class, $q, [], 'relevance', 1, $per, false);
        $stores = $this->resolve(Store::class, $q, [], 'relevance', 1, $per, false);
        $categories = $this->resolve(Category::class, $q, [], 'relevance', 1, $per, false);
        $brands = $this->resolve(Brand::class, $q, [], 'relevance', 1, $per, false);

        return [
            'products' => [
                'items' => $products['items'],
                'count' => $products['total'],
            ],
            'stores' => [
                'items' => $stores['items'],
                'count' => $stores['total'],
            ],
            'categories' => [
                'items' => $categories['items'],
                'count' => $categories['total'],
            ],
            'brands' => [
                'items' => $brands['items'],
                'count' => $brands['total'],
            ],
        ];
    }

    public function products(string $q, array $filters, string $sort, int $page, int $perPage): LengthAwarePaginator
    {
        $result = $this->resolve(Product::class, $q, $filters, $sort, $page, $perPage, true);

        return new Paginator($result['items'], $result['total'], $perPage, $page, [
            'path' => Paginator::resolveCurrentPath(),
            'query' => request()->query(),
        ]);
    }

    public function stores(string $q, int $page, int $perPage): LengthAwarePaginator
    {
        $result = $this->resolve(Store::class, $q, [], 'relevance', $page, $perPage, true);

        return new Paginator($result['items'], $result['total'], $perPage, $page, [
            'path' => Paginator::resolveCurrentPath(),
            'query' => request()->query(),
        ]);
    }

    public function categories(string $q, int $page, int $perPage): LengthAwarePaginator
    {
        $result = $this->resolve(Category::class, $q, [], 'relevance', $page, $perPage, true);

        return new Paginator($result['items'], $result['total'], $perPage, $page, [
            'path' => Paginator::resolveCurrentPath(),
            'query' => request()->query(),
        ]);
    }

    public function brands(string $q, int $page, int $perPage): LengthAwarePaginator
    {
        $result = $this->resolve(Brand::class, $q, [], 'relevance', $page, $perPage, true);

        return new Paginator($result['items'], $result['total'], $perPage, $page, [
            'path' => Paginator::resolveCurrentPath(),
            'query' => request()->query(),
        ]);
    }

    /**
     * اتصالات الإكمال التلقائي عبر الأنواع (محدودة وخفيفة).
     *
     * @return array<int, array<string, mixed>>
     */
    public function suggest(string $q): array
    {
        $per = $this->suggestPerType();
        $items = [];

        foreach (self::TYPES as $type) {
            $model = match ($type) {
                'products' => Product::class,
                'stores' => Store::class,
                'categories' => Category::class,
                'brands' => Brand::class,
            };

            $result = $this->resolve($model, $q, [], 'relevance', 1, $per, false);

            foreach ($result['items'] as $item) {
                $items[] = $this->toSuggestion($type, $item);
            }
        }

        return $items;
    }

    /**
     * @param  class-string<Product|Store|Category|Brand>  $model
     * @param  array<string, mixed>  $filters
     * @return array{items: array<int, mixed>, total: int}
     */
    private function resolve(
        string $model,
        string $q,
        array $filters,
        string $sort,
        int $page,
        int $perPage,
        bool $filterByActiveScope,
    ): array {
        $items = $this->hits($model, $q)
            ->filter(fn (Product|Store|Category|Brand $item): bool => $this->matches($model, $item, $filters))
            ->values();

        if ($sort !== 'relevance') {
            $items = $items->sortBy(fn ($item) => $this->sortKey($sort, $item), SORT_REGULAR, $sort === 'price_desc');
        }

        $items = $items->values()->all();

        if ($filterByActiveScope) {
            $items = collect($items)->filter(fn ($item): bool => $item->isActive())
                ->values()
                ->all();
        }

        $total = count($items);
        $slice = collect($items)->forPage($page, $perPage)->values()->all();

        if ($model === Product::class && $slice !== []) {
            // The result card falls back to the gallery image; load it once for the page.
            (new \Illuminate\Database\Eloquent\Collection($slice))->loadMissing('images');
        }

        return ['items' => $slice, 'total' => $total];
    }

    /**
     * Meilisearch: البحث عبر Scout. غيره (collection/database): استعلام SQL مباشر بمطابقة
     * عربية مطبّعة (همزة/تاء مربوطة/ألف مقصورة) مع تحميل العلاقات مسبقًا بدل N+1.
     *
     * @param  class-string<Product|Store|Category|Brand>  $model
     * @return Collection<int, Product|Store|Category|Brand>
     */
    private function hits(string $model, string $q): Collection
    {
        if (config('scout.driver') === 'meilisearch') {
            return $model::search($q)->take($this->cap())->get();
        }

        $columns = match ($model) {
            Product::class => ['name', 'slug', 'short_description', 'full_description', 'sku'],
            Store::class => ['name', 'slug', 'description'],
            Category::class => ['name', 'slug', 'description'],
            default => ['name', 'slug'],
        };

        $query = $model::query();
        ArabicText::whereLike($query, $columns, $q);

        if ($model === Product::class) {
            $query->with(['store', 'categories']);
        }

        return $query->orderBy('id')->limit($this->cap())->get();
    }

    /**
     * @param  class-string<Product|Store|Category|Brand>  $model
     * @param  array<string, mixed>  $filters
     */
    private function matches(string $model, Product|Store|Category|Brand $item, array $filters): bool
    {
        if ($model === Product::class) {
            if ($item->status !== ProductStatus::Active) {
                return false;
            }

            if ($item->store === null || $item->store->status !== StoreStatus::Active) {
                return false;
            }

            if (isset($filters['min_price']) && (float) $item->price < (float) $filters['min_price']) {
                return false;
            }

            if (isset($filters['max_price']) && (float) $item->price > (float) $filters['max_price']) {
                return false;
            }

            if (! empty($filters['brand_id']) && (int) $item->brand_id !== (int) $filters['brand_id']) {
                return false;
            }

            if (! empty($filters['category_id'])) {
                $categoryIds = $item->categories->pluck('id')->all();
                $allowed = $this->categoryIds((int) $filters['category_id']);

                if (empty(array_intersect($categoryIds, $allowed))) {
                    return false;
                }
            }

            return true;
        }

        return $item->isActive();
    }

    private function sortKey(string $sort, mixed $item): mixed
    {
        return match ($sort) {
            'price_asc', 'price_desc' => (float) $item->price,
            'newest' => $item->id,
            default => $item->id,
        };
    }

    /**
     * @return array<int, int>
     */
    private function categoryIds(int $categoryId): array
    {
        $category = Category::query()->find($categoryId);

        if ($category === null) {
            return [];
        }

        return [$category->id, ...$category->children()->active()->pluck('id')->all()];
    }

    /**
     * @return array<string, mixed>
     */
    private function toSuggestion(string $type, Product|Store|Category|Brand $item): array
    {
        return match ($type) {
            'products' => [
                'type' => $type,
                'id' => $item->id,
                'name' => $item->name,
                'slug' => $item->slug,
                'subtitle' => (string) $item->store?->name,
            ],
            'stores' => [
                'type' => $type,
                'id' => $item->id,
                'name' => $item->name,
                'slug' => $item->slug,
                'subtitle' => 'متجر',
            ],
            'categories' => [
                'type' => $type,
                'id' => $item->id,
                'name' => $item->name,
                'slug' => $item->slug,
                'subtitle' => (string) $item->parent?->name ?: 'تصنيف',
            ],
            'brands' => [
                'type' => $type,
                'id' => $item->id,
                'name' => $item->name,
                'slug' => $item->slug,
                'subtitle' => 'علامة تجارية',
            ],
        };
    }
}
