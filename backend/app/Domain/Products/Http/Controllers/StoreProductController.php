<?php

namespace App\Domain\Products\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Products\Actions\ArchiveProductAction;
use App\Domain\Products\Actions\ChangeStockAction;
use App\Domain\Products\Actions\CopyProductAction;
use App\Domain\Products\Actions\CreateProductAction;
use App\Domain\Products\Actions\PublishProductAction;
use App\Domain\Products\Actions\RestoreProductAction;
use App\Domain\Products\Actions\UpdateProductAction;
use App\Domain\Products\Http\Requests\StoreProductRequest;
use App\Domain\Products\Http\Requests\UpdateProductRequest;
use App\Domain\Products\Http\Requests\UpdateProductVariantsRequest;
use App\Domain\Products\Http\Requests\UpdateStockRequest;
use App\Domain\Products\Http\Resources\ProductResource;
use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use App\Support\Commerce\ProductStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use InvalidArgumentException;

class StoreProductController extends Controller
{
    public function __construct(
        private readonly CreateProductAction $createProduct,
        private readonly UpdateProductAction $updateProduct,
        private readonly CopyProductAction $copyProduct,
        private readonly ArchiveProductAction $archiveProduct,
        private readonly RestoreProductAction $restoreProduct,
        private readonly PublishProductAction $publishProduct,
        private readonly ChangeStockAction $changeStock,
    ) {}

    /**
     * @group Products
     *
     * منتجات متجر المستخدم الحالي بكل حالاتها (مع فلاتر).
     *
     * @authenticated
     *
     * @queryParam status string فلترة aحالة: draft|active|paused|archived|trashed.
     * @queryParam search string بحث في الاسم أو الرابط أو SKU.
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     *
     * @response status=200 scenario="success" {
     *  "data": [
     *    {"public_id": "01JZX000000000000000000000", "id": 3, "name": "منتج تجريبي", "slug": "demo-product", "price": "15.500", "price_minor": 15500, "price_prev": "20.000", "price_prev_minor": 20000, "discount_percent": 23, "currency": "KWD", "stock": 10, "available_stock": 13, "stock_alert": 2, "status": "active", "store": {"id": 1, "name": "متجر", "slug": "store"}, "variants": [], "images": [], "videos": [], "categories": []}
     *  ],
     *  "meta": {"pagination": {"current_page": 1, "per_page": 20, "total": 1, "last_page": 1, "from": 1, "to": 1}},
     *  "errors": []
     * }
     */
    /**
     * Resolve the store the current user is operating on.
     * Supports multi-store: an optional `store_id` query/body param selects
     * one of the user's owned/membership stores; falls back to the primary store.
     */
    private function resolveStore(Request $request): ?Store
    {
        $user = $request->user();
        $storeId = $request->input('store_id') ?? $request->query('store_id');

        if ($storeId !== null) {
            $store = Store::query()->find($storeId);
            if ($store === null) {
                return null;
            }
            $owns = $user->stores()->where('stores.id', $store->id)->exists()
                || $user->storeMemberships()->where('store_id', $store->id)->exists();
            if (! $owns) {
                return null;
            }

            return $store;
        }

        return $user->store;
    }

    public function index(Request $request): JsonResponse
    {
        $store = $this->resolveStore($request);

        abort_unless($store !== null, 404);

        $query = $store->products()->getQuery()->with(['store', 'images']);

        $status = $request->query('status');

        if ($status === 'trashed') {
            $query->onlyTrashed();
        } elseif (is_string($status) && $status !== '' && ProductStatus::tryFrom($status) !== null) {
            $query->where('status', ProductStatus::from($status));
        }

        AdminFilters::search($query, $request->query('search'), ['name', 'slug', 'sku']);

        $products = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(ProductResource::collection($products));
    }

    /**
     * @group Products
     *
     * إنشاء منتج كامل لمتجر المستخدم الحالي (قسم 23 + 24).
     *
     * @authenticated
     *
     * @response status=201 scenario="created" {
     *  "data": {"public_id": "01JZX000000000000000000000", "id": 3, "name": "منتج تجريبي", "slug": "demo-product", "price": "15.500", "price_minor": 15500, "price_prev": "20.000", "price_prev_minor": 20000, "discount_percent": 23, "currency": "KWD", "stock": 10, "available_stock": 13, "stock_alert": 2, "status": "active", "store": {"id": 1, "name": "متجر", "slug": "store"}, "variants": [], "images": [], "videos": [], "categories": []},
     *  "meta": {},
     *  "errors": []
     * }
     */
    public function store(StoreProductRequest $request): JsonResponse
    {
        $store = $this->resolveStore($request);

        abort_unless($store !== null, 422);

        $limit = app(\App\Domain\Packages\Services\SubscriptionService::class)->limitFor($store, 'products');
        if ($limit !== null && $store->products()->count() >= $limit) {
            throw new \App\Support\Api\ApiException(
                \App\Support\Api\ErrorCode::FORBIDDEN,
                'وصلت للحد الأقصى للمنتجات في باقتك ('.$limit.'). رقِّ باقتك لإضافة المزيد.',
            );
        }

        $validated = $request->validated();

        $product = $this->createProduct->run(
            store: $store,
            data: $validated,
            variants: $validated['variants'] ?? [],
            images: $validated['images'] ?? [],
            videos: $validated['videos'] ?? [],
            categoryIds: $validated['category_ids'] ?? [],
            mainImage: $validated['main_image'] ?? null,
        );

        return ApiResponse::success(new ProductResource($product->loadMissing([
            'store', 'variants', 'images', 'videos', 'categories', 'brand',
        ])), [], 201);
    }

    /**
     * @group Products
     *
     * عرض منتج تابع لمتجر المستخدم الحالي.
     *
     * @urlParam product int required معرّف المنتج.
     *
     * @authenticated
     *
     * @response status=200 scenario="success" {
     *  "data": {"public_id": "01JZX000000000000000000000", "id": 3, "name": "منتج تجريبي", "slug": "demo-product", "price": "15.500", "price_minor": 15500, "price_prev": "20.000", "price_prev_minor": 20000, "discount_percent": 23, "currency": "KWD", "stock": 10, "available_stock": 13, "stock_alert": 2, "status": "active", "store": {"id": 1, "name": "متجر", "slug": "store"}, "variants": [], "images": [], "videos": [], "categories": []},
     *  "meta": {},
     *  "errors": []
     * }
     */
    public function show(Request $request, Product $product): JsonResponse
    {
        $this->authorize('view', $product);

        return ApiResponse::success(new ProductResource($product->loadMissing([
            'store', 'variants', 'images', 'videos', 'categories', 'brand',
        ])));
    }

    /**
     * @group Products
     *
     * تعديل منتج تابع لمتجر المستخدم الحالي.
     *
     * @urlParam product int required معرّف المنتج.
     *
     * @authenticated
     *
     * @response status=200 scenario="success" {
     *  "data": {"public_id": "01JZX000000000000000000000", "id": 3, "name": "منتج تجريبي", "slug": "demo-product", "price": "15.500", "price_minor": 15500, "price_prev": "20.000", "price_prev_minor": 20000, "discount_percent": 23, "currency": "KWD", "stock": 10, "available_stock": 13, "stock_alert": 2, "status": "active", "store": {"id": 1, "name": "متجر", "slug": "store"}, "variants": [], "images": [], "videos": [], "categories": []},
     *  "meta": {},
     *  "errors": []
     * }
     */
    public function update(UpdateProductRequest $request, Product $product): JsonResponse
    {
        $this->authorize('update', $product);

        $validated = $request->validated();

        $updated = $this->updateProduct->run(
            product: $product,
            data: $validated,
            variants: $validated['variants'] ?? [],
            images: $validated['images'] ?? [],
            videos: $validated['videos'] ?? [],
            categoryIds: $validated['category_ids'] ?? [],
        );

        return ApiResponse::success(new ProductResource($updated->loadMissing([
            'store', 'variants', 'images', 'videos', 'categories', 'brand',
        ])));
    }

    /**
     * @group Products
     *
     * حذف (soft delete) منتج تابع لمتجر المستخدم الحالي.
     *
     * @urlParam product int required معرّف المنتج.
     *
     * @authenticated
     *
     * @response status=200 scenario="deleted" {"data": {}, "meta": {}, "errors": []}
     */
    public function destroy(Request $request, Product $product): JsonResponse
    {
        $this->authorize('delete', $product);

        $product->delete();

        AuditService::log('store.product.delete', $product, [], ['name' => $product->name], 'store');

        return ApiResponse::success();
    }

    /**
     * @group Products
     *
     * نسخة كاملة من منتج مجردة بحالة draft.
     *
     * @urlParam product int required معرّف المنتج.
     *
     * @authenticated
     *
     * @response status=201 scenario="copied" {
     *  "data": {"public_id": "01JZX222222222222222222222", "id": 12, "name": "منتج تجريبي", "slug": "demo-product-copy-ab12cd", "price": "15.500", "price_minor": 15500, "price_prev": "20.000", "price_prev_minor": 20000, "discount_percent": 23, "currency": "KWD", "status": "draft", "store": {"id": 1, "name": "متجر", "slug": "store"}, "variants": [], "images": [], "videos": [], "categories": []},
     *  "meta": {},
     *  "errors": []
     * }
     */
    public function copy(Request $request, Product $product): JsonResponse
    {
        $this->authorize('update', $product);

        $copy = $this->copyProduct->run($product, 'store');

        return ApiResponse::success(new ProductResource($copy->loadMissing([
            'store', 'variants', 'images', 'videos', 'categories', 'brand',
        ])), [], 201);
    }

    /**
     * @group Products
     *
     * أرشفة منتج (draft|active → archived).
     *
     * @urlParam product int required معرّف المنتج.
     *
     * @authenticated
     *
     * @response status=200 scenario="success" {
     *  "data": {"public_id": "01JZX000000000000000000000", "id": 3, "name": "منتج تجريبي", "slug": "demo-product", "price": "15.500", "price_minor": 15500, "price_prev": "20.000", "price_prev_minor": 20000, "discount_percent": 23, "currency": "KWD", "stock": 10, "available_stock": 13, "status": "archived", "store": {"id": 1, "name": "متجر", "slug": "store"}},
     *  "meta": {},
     *  "errors": []
     * }
     */
    public function archive(Request $request, Product $product): JsonResponse
    {
        $this->authorize('update', $product);

        return ApiResponse::success(new ProductResource($this->guardTransition(
            fn (): Product => $this->archiveProduct->run($product, 'store'),
            'archive',
        )->loadMissing('store')));
    }

    /**
     * @group Products
     *
     * استعادة منتج مُؤرشف (archived → active).
     *
     * @urlParam product int required معرّف المنتج.
     *
     * @authenticated
     *
     * @response status=200 scenario="success" {
     *  "data": {"public_id": "01JZX000000000000000000000", "id": 3, "name": "منتج تجريبي", "slug": "demo-product", "price": "15.500", "price_minor": 15500, "price_prev": "20.000", "price_prev_minor": 20000, "discount_percent": 23, "currency": "KWD", "stock": 10, "available_stock": 13, "status": "active", "store": {"id": 1, "name": "متجر", "slug": "store"}},
     *  "meta": {},
     *  "errors": []
     * }
     */
    public function restore(Request $request, Product $product): JsonResponse
    {
        $this->authorize('update', $product);

        return ApiResponse::success(new ProductResource($this->guardTransition(
            fn (): Product => $this->restoreProduct->run($product, 'store'),
            'restore',
        )->loadMissing('store')));
    }

    /**
     * @group Products
     *
     * نشر منتج (draft|paused|archived → active) عبر الـ State Machine [2.8].
     *
     * @urlParam product int required معرّف المنتج.
     *
     * @authenticated
     *
     * @response status=200 scenario="success" {
     *  "data": {"public_id": "01JZX000000000000000000000", "id": 3, "name": "منتج تجريبي", "slug": "demo-product", "price": "15.500", "price_minor": 15500, "price_prev": "20.000", "price_prev_minor": 20000, "discount_percent": 23, "currency": "KWD", "stock": 10, "available_stock": 13, "status": "active", "store": {"id": 1, "name": "متجر", "slug": "store"}},
     *  "meta": {},
     *  "errors": []
     * }
     */
    public function publish(Request $request, Product $product): JsonResponse
    {
        $this->authorize('update', $product);

        return ApiResponse::success(new ProductResource($this->guardTransition(
            fn (): Product => $this->publishProduct->run($product, 'store'),
            'publish',
        )->loadMissing('store')));
    }

    /**
     * @group Products
     *
     * تحديث مخزون المنتج أو تركيبته بقيمة مطلقة (ChangeStockAction).
     *
     * @authenticated
     *
     * @bodyParam stock int required المخزون الجديد.
     * @bodyParam variant_id int|null معرّف تركيبة (إن وُجد).
     *
     * @authenticated
     *
     * @response status=200 scenario="success" {
     *  "data": {"public_id": "01JZX000000000000000000000", "id": 3, "name": "منتج تجريبي", "slug": "demo-product", "price": "15.500", "price_minor": 15500, "currency": "KWD", "stock": 25, "available_stock": 25, "status": "active", "store": {"id": 1, "name": "متجر", "slug": "store"}, "variants": [], "images": [], "videos": [], "categories": []},
     *  "meta": {},
     *  "errors": []
     * }
     */
    public function updateStock(UpdateStockRequest $request, Product $product): JsonResponse
    {
        $this->authorize('update', $product);

        if ($request->filled('variant_id')) {
            $variant = $product->variants()->find($request->integer('variant_id'));

            if ($variant === null) {
                throw ValidationException::withMessages([
                    'variant_id' => 'التركيبة غير تابعة لهذا المنتج.',
                ]);
            }

            $this->changeStock->run($variant, $request->integer('stock'), 'store');

            return ApiResponse::success(new ProductResource($product->loadMissing([
                'store', 'variants', 'images', 'videos', 'categories', 'brand',
            ])));
        }

        $this->changeStock->run($product, $request->integer('stock'), 'store');

        return ApiResponse::success(new ProductResource($product->loadMissing([
            'store', 'variants', 'images', 'videos', 'categories', 'brand',
        ])));
    }

    /**
     * @group Products
     *
     * استبدال تركيبات المنتج بالكامل (مزامنة كاملة: id → تعديل، بلا id → إنشاء، غير وارد → حذف).
     *
     * @urlParam product int required معرّف المنتج.
     *
     * @authenticated
     *
     * @response status=200 scenario="success" {
     *  "data": {"public_id": "01JZX000000000000000000000", "id": 3, "name": "منتج تجريبي", "slug": "demo-product", "price": "15.500", "price_minor": 15500, "currency": "KWD", "status": "active", "store": {"id": 1, "name": "متجر", "slug": "store"}, "variants": [{"id": 5, "attributes": {"color": "أسود"}, "price": "15.500", "price_minor": 15500, "stock": 5, "stock_alert": 0, "is_active": true, "has_stock": true}], "images": [], "videos": [], "categories": []},
     *  "meta": {},
     *  "errors": []
     * }
     */
    public function updateVariants(UpdateProductVariantsRequest $request, Product $product): JsonResponse
    {
        $this->authorize('update', $product);

        $updated = $this->updateProduct->run(
            product: $product,
            data: [],
            variants: $request->validated('variants') ?? [],
        );

        return ApiResponse::success(new ProductResource($updated->loadMissing([
            'store', 'variants', 'images', 'videos', 'categories', 'brand',
        ])));
    }

    private function guardTransition(callable $callback, string $label): Product
    {
        try {
            return $callback();
        } catch (InvalidArgumentException) {
            throw ValidationException::withMessages([
                'status' => sprintf('Transition to %s is not allowed for the current product status.', $label),
            ]);
        }
    }
}
