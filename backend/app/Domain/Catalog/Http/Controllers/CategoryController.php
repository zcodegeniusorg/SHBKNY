<?php

namespace App\Domain\Catalog\Http\Controllers;

use App\Domain\Catalog\Http\Resources\CatalogProductResource;
use App\Domain\Catalog\Http\Resources\CategoryResource;
use App\Domain\Catalog\Services\CategoryStorage;
use App\Domain\Catalog\Support\CategoryTree;
use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Commerce\Money;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * @group Catalog
     *
     * شجرة التصنيفات النشطة (عامة).
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"name":"...","slug":"...","children":[]}],"meta":{},"errors":[]}
     */
    public function index(): JsonResponse
    {
        $tree = CategoryTree::active(maxDepth: 3);

        return ApiResponse::success(CategoryResource::collection($tree));
    }

    /**
     * @group Catalog
     *
     * تصفّح منتجات التصنيف المحدّد (شامل المنتجات في التصنيفات الفرعية النشطة).
     *
     * @urlParam slug string required رابط التصنيف.
     *
     * @queryParam sort string الترتيب: relevance (أجدد) | price_asc | price_desc | newest.
     * @queryParam min_price numeric أدنى سعر.
     * @queryParam max_price numeric أقصى سعر.
     * @queryParam brand_id int تصفية بعلامة تجارية.
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{},"category":{"id":1}},"errors":[]}
     * @response 404 scenario="غير موجود أو معطّل"
     */
    public function show(Request $request, string $slug): JsonResponse
    {
        $category = Category::query()
            ->active()
            ->where('slug', $slug)
            ->firstOrFail();

        $descendantIds = $this->descendantIds($category);

        $sort = $request->input('sort', 'newest');

        $query = Product::query()
            ->active()
            ->with(['store', 'images', 'variants'])
            ->withCount('activeReviews as reviews_count')
            ->withAvg('activeReviews as rating', 'rating')
            ->whereHas('store', fn ($q) => $q->where('status', 'active'))
            ->whereIn(
                'products.id',
                function ($sub) use ($descendantIds) {
                    $sub->selectRaw('DISTINCT product_id')
                        ->from('category_product')
                        ->whereIn('category_id', $descendantIds);
                }
            );

        if ($request->filled('min_price')) {
            $query->where('price_minor', '>=', Money::toMinor($request->input('min_price')));
        }

        if ($request->filled('max_price')) {
            $query->where('price_minor', '<=', Money::toMinor($request->input('max_price')));
        }

        if ($request->filled('brand_id')) {
            $query->where('brand_id', (int) $request->input('brand_id'));
        }

        $query = match ($sort) {
            'price_asc' => $query->orderBy('price_minor'),
            'price_desc' => $query->orderByDesc('price_minor'),
            default => $query->latest('id'),
        };

        $products = $query->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(
            CatalogProductResource::collection($products),
            [
                'category' => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'slug' => $category->slug,
                    'image_url' => app(CategoryStorage::class)->url($category->image_path),
                    'description' => $category->description,
                    'meta_title' => $category->meta_title,
                    'meta_description' => $category->meta_description,
                ],
            ],
        );
    }

    /**
     * @return array<int, int>
     */
    private function descendantIds(Category $category): array
    {
        $ids = [$category->id];

        $children = $category->children()->active()->get();

        foreach ($children as $child) {
            $ids = array_merge($ids, $this->descendantIds($child));
        }

        return $ids;
    }
}
