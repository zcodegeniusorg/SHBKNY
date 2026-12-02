<?php

namespace App\Domain\Products\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Catalog\Services\BestSellerService;
use App\Domain\Products\Http\Resources\ProductResource;
use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Setting;
use App\Support\Analytics\Analytics;
use App\Support\Analytics\AnalyticsEventType;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Commerce\Money;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    private const array SORTS = ['id', 'latest', 'price-asc', 'price-desc', 'best-sellers', 'offers'];

    /**
     * @group Products
     *
     * قائمة المنتجات النشطة (عامة) مع فلاتر وترتيب.
     *
     * @queryParam store_id int تصفية حسب المتجر.
     * @queryParam category_id int تصفية حسب التصنيف.
     * @queryParam brand_id int تصفية حسب العلامة التجارية.
     * @queryParam search string بحث في الاسم أو الرابط أو الوصف.
     * @queryParam min_price string أدنى سعر بالوحدة الرئيسية (مثل 5.000).
     * @queryParam max_price string أقصى سعر بالوحدة الرئيسية.
     * @queryParam sort string id|latest|price-asc|price-desc|best-sellers.
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     *
     * @response status=200 scenario="success" {
     *  "data": [
     *    {"public_id": "01JZX000000000000000000000", "id": 3, "name": "منتج تجريبي", "slug": "demo-product", "short_description": "وصف قصير", "full_description": "وصف كامل", "sku": "KB-001", "price": "120.500", "price_minor": 120500, "price_prev": "120.500", "price_prev_minor": 120500, "discount_percent": 0, "currency": "KWD", "stock": 10, "available_stock": 13, "stock_alert": 2, "status": "active", "store": {"id": 1, "name": "متجر", "slug": "store"}, "variants": [], "images": [], "videos": [], "categories": []}
     *  ],
     *  "meta": {"pagination": {"current_page": 1, "per_page": 20, "total": 1, "last_page": 1, "from": 1, "to": 1}},
     *  "errors": []
     * }
     *
     * @responseField data[] Price المنتج مع عقد النقود (price/price_minor/currency/discount_percent).
     * @responseField data.price string السعر بالوحدة الرئيسية (X.XXX حسب العملة الافتراضية).
     * @responseField data.price_minor int السعر بأصغر وحدة عملة (Integer Minor Units).
     * @responseField data.currency string رمز العملة الافتراضية (KWD/SAR/USD).
     * @responseField data.discount_percent int نسبة الخصم محسوبة Backend.
     * @responseField meta.pagination.from int|null فهرس أول عنصر (null عند فارغ).
     * @responseField meta.pagination.to int|null فهرس آخر عنصر (null عند فارغ).
     */
    public function index(Request $request): JsonResponse
    {
        $query = Product::query()
            ->active()
            ->with(['store', 'brand', 'categories', 'images', 'variants', 'promoters.influencer.user'])
            ->withCount('activeReviews as reviews_count')
            ->withAvg('activeReviews as rating', 'rating')
            ->whereHas('store', fn (Builder $store) => $store->where('status', 'active'));

        if (is_numeric($request->query('store_id'))) {
            $query->where('store_id', (int) $request->query('store_id'));
        }

        if (is_numeric($request->query('brand_id'))) {
            $query->where('brand_id', (int) $request->query('brand_id'));
        }

        if (is_numeric($request->query('category_id'))) {
            $query->whereHas('categories', fn (Builder $q) => $q->where('categories.id', (int) $request->query('category_id')));
        }

        AdminFilters::search($query, $request->query('search'), ['name', 'slug', 'description']);

        if ($request->filled('min_price')) {
            $query->where('products.price_minor', '>=', Money::toMinor($request->input('min_price')));
        }

        if ($request->filled('max_price')) {
            $query->where('products.price_minor', '<=', Money::toMinor($request->input('max_price')));
        }

        $this->applySort($query, $request->query('sort'));

        // ترقيم بمؤشر اختياري للقوائم الكبيرة: ?pagination=cursor (والصفحة التالية ?cursor=...).
        if ($request->query('pagination') === 'cursor' || $request->filled('cursor')) {
            $query->orderByDesc('products.id');

            return ApiResponse::cursor(
                ProductResource::collection($query->cursorPaginate(Pagination::perPage($request)))
            );
        }

        $products = $query->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(ProductResource::collection($products));
    }

    /**
     * @group Products
     *
     * عرض منتج نشط بالرابط العام (public_id) (عام).
     *
     * @urlParam public_id string required المعرّف العام للمنتج.
     *
     * @response status=200 scenario="success" {
     *  "data": {
     *    "public_id": "01JZX000000000000000000000",
     *    "id": 3,
     *    "name": "منتج تجريبي",
     *    "slug": "demo-product",
     *    "short_description": "وصف قصير",
     *    "full_description": "وصف كامل",
     *    "sku": "KB-001",
     *    "price": "15.500",
     *    "price_minor": 15500,
     *    "price_prev": "20.000",
     *    "price_prev_minor": 20000,
     *    "discount_percent": 23,
     *    "currency": "KWD",
     *    "stock": 10,
     *    "available_stock": 13,
     *    "stock_alert": 2,
     *    "status": "active",
     *    "store": {"id": 1, "name": "متجر", "slug": "store"},
     *    "variants": [],
     *    "images": [],
     *    "videos": [],
     *    "categories": []
     *  },
     *  "meta": {},
     *  "errors": []
     * }
     *
     * @responseField data.price string السعر بالوحدة الرئيسية (X.XXX حسب العملة الافتراضية).
     * @responseField data.price_minor int السعر بأصغر وحدة عملة (Integer Minor Units).
     * @responseField data.currency string رمز العملة الافتراضية (KWD/SAR/USD).
     * @responseField data.discount_percent int نسبة الخصم محسوبة Backend.
     */
    public function show(Request $request, Product $product): JsonResponse
    {
        abort_unless($product->isActive() && $product->store->isActive(), 404);

        $product
            ->loadMissing(['store', 'brand', 'categories', 'variants', 'images', 'videos', 'promoters.influencer.user'])
            ->loadCount('activeReviews as reviews_count')
            ->loadAvg('activeReviews as rating', 'rating');

        // تتبع مشاهدة المنتج (قسم 97) — يُعدّ على «المشاهدات» وتُقيّد بطرف المتجر.
        Analytics::track(
            AnalyticsEventType::ProductView->value,
            [
                'product_id' => $product->id,
                'public_id' => $product->public_id,
                'store_id' => $product->store_id,
            ],
            $request->header('X-Session-Id'),
            'web',
            $request->ip(),
            $request->user(),
        );

        return ApiResponse::success(new ProductResource($product));
    }

    /**
     * @group Products
     *
     * منتجات مشابهة لنفس المنتج النشط (نفس تصنيف أو متجر)، بلا وهمية.
     *
     * @urlParam public_id string required المعرّف العام للمنتج.
     *
     * @response status=200 scenario="success" {
     *  "data": [
     *    {
     *      "public_id": "01JZX111111111111111111111",
     *      "id": 9,
     *      "name": "منتج مشابه",
     *      "slug": "similar-product",
     *      "price": "12.000",
     *      "price_minor": 12000,
     *      "discount_percent": 0,
     *      "currency": "KWD",
     *      "stock": 5,
     *      "available_stock": 5,
     *      "status": "active",
     *      "store": {"id": 1, "name": "متجر", "slug": "store"},
     *      "categories": []
     *    }
     *  ],
     *  "meta": {},
     *  "errors": []
     * }
     */
    public function related(Request $request, Product $product): JsonResponse
    {
        abort_unless($product->isActive() && $product->store->isActive(), 404);

        $limit = (int) Setting::get('catalog.related_per_product', 8);

        $categoryIds = $product->categories()->pluck('categories.id');

        $query = Product::query()
            ->active()
            ->with(['store', 'brand', 'categories', 'images', 'variants', 'promoters.influencer.user'])
            ->withCount('activeReviews as reviews_count')
            ->withAvg('activeReviews as rating', 'rating')
            ->whereHas('store', fn (Builder $store) => $store->where('status', 'active'))
            ->where('products.id', '!=', $product->id)
            ->where(function (Builder $q) use ($product, $categoryIds): void {
                if ($categoryIds->isNotEmpty()) {
                    $q->whereHas('categories', fn (Builder $c) => $c->whereIn('categories.id', $categoryIds->all()));
                }

                $q->orWhere('products.store_id', $product->store_id);
            })
            ->limit(max(1, $limit))
            ->get();

        return ApiResponse::success(ProductResource::collection($query));
    }

    /**
     * @param  list<string>  $columns
     */
    private function applySort(Builder $query, mixed $sort): void
    {
        if (! is_string($sort) || ! in_array($sort, self::SORTS, true)) {
            $sort = 'latest';
        }

        match ($sort) {
            'id' => $query->orderByDesc('products.id'),
            'price-asc' => $query->orderBy('products.price_minor'),
            'price-desc' => $query->orderByDesc('products.price_minor'),
            'best-sellers' => app(BestSellerService::class)->applyToQuery($query),
            'offers' => $query
                ->whereNotNull('products.price_prev_minor')
                ->whereColumn('products.price_prev_minor', '>', 'products.price_minor')
                ->orderByDesc('products.price_prev_minor'),
            default => $query->latest('products.id'),
        };
    }
}
