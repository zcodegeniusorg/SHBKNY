<?php

namespace App\Domain\Products\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Products\Actions\UpdateProductAction;
use App\Domain\Products\Http\Resources\ProductResource;
use App\Domain\Products\Support\ProductStateMachine;
use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use App\Support\Commerce\ProductStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * إدارة كل منتجات المنصة للأدمن (كل المتاجر): قائمة، تعديل، إخفاء بسبب، حذف، استعادة، وعمليات جماعية.
 * تغيير الحالة يمر دائمًا عبر ProductStateMachine.
 */
class AdminProductController extends Controller
{
    public function __construct(
        private readonly UpdateProductAction $updateProduct,
        private readonly ProductStateMachine $stateMachine,
    ) {}

    /**
     * @group Admin
     *
     * قائمة منتجات كل المتاجر.
     *
     * @queryParam store_id int متجر محدد.
     * @queryParam status string draft|active|paused|archived.
     * @queryParam hidden bool المخفي بقرار الأدمن فقط.
     * @queryParam trashed string with|only لإظهار المحذوف.
     * @queryParam search string اسم أو SKU أو الرابط.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Product::query()->with(['store', 'images']);

        if ($request->query('trashed') === 'only') {
            $query->onlyTrashed();
        } elseif ($request->query('trashed') === 'with') {
            $query->withTrashed();
        }

        if ($request->filled('store_id')) {
            $query->where('store_id', (int) $request->query('store_id'));
        }

        AdminFilters::inList($query, $request->query('status'), ProductStatus::values(), 'status');

        if ($request->boolean('hidden')) {
            $query->whereNotNull('admin_hidden_at');
        }

        AdminFilters::search($query, $request->query('search'), ['name', 'sku', 'slug']);

        $products = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(ProductResource::collection($products));
    }

    /**
     * @group Admin
     *
     * تفاصيل منتج.
     */
    public function show(int $product): JsonResponse
    {
        $model = Product::withTrashed()->with(['store', 'variants', 'images', 'videos', 'categories', 'brand'])->findOrFail($product);

        return ApiResponse::success(new ProductResource($model));
    }

    /**
     * @group Admin
     *
     * تعديل الحقول الأساسية لأي منتج (الاسم، السعر، المخزون، الوصف، SKU...). التركيبات والصور لا تُمس.
     */
    public function update(Request $request, int $product): JsonResponse
    {
        $model = Product::query()->with('store')->findOrFail($product);

        $data = $request->validate([
            'name' => ['sometimes', 'string', 'min:2', 'max:120'],
            'slug' => ['sometimes', 'string', 'max:80', Rule::unique('products', 'slug')->ignore($model->id)],
            'short_description' => ['sometimes', 'nullable', 'string', 'max:500'],
            'full_description' => ['sometimes', 'nullable', 'string', 'max:20000'],
            'sku' => ['sometimes', 'nullable', 'string', 'max:64'],
            'barcode' => ['sometimes', 'nullable', 'string', 'max:64'],
            'price' => ['sometimes', 'numeric', 'min:0', 'max:9999999999.99'],
            'cost_price' => ['sometimes', 'nullable', 'numeric', 'min:0', 'max:9999999999.99'],
            'price_prev' => ['sometimes', 'nullable', 'numeric', 'min:0', 'max:9999999999.99'],
            'stock' => ['sometimes', 'integer', 'min:0'],
            'stock_alert' => ['sometimes', 'integer', 'min:0'],
            'warranty' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'lead_time_days' => ['sometimes', 'integer', 'min:0', 'max:365'],
        ]);

        $before = $model->only(array_keys($data));

        $updated = $this->updateProduct->run($model, $data);

        AuditService::log('admin.product.update', $updated, $before, $data, 'admin');

        return ApiResponse::success(new ProductResource($updated->loadMissing('store')));
    }

    /**
     * @group Admin
     *
     * إخفاء منتج بقرار الأدمن (يتحول إلى paused) مع سبب. التاجر لا يستطيع إعادة نشره.
     *
     * @bodyParam reason string required سبب الإخفاء.
     */
    public function hide(Request $request, int $product): JsonResponse
    {
        $data = $request->validate(['reason' => ['required', 'string', 'min:3', 'max:1000']]);
        $model = Product::query()->with('store')->findOrFail($product);

        return ApiResponse::success(new ProductResource($this->hideOne($model, $data['reason'])));
    }

    /**
     * @group Admin
     *
     * رفع الإخفاء. يبقى المنتج paused حتى يعيد التاجر نشره.
     */
    public function unhide(int $product): JsonResponse
    {
        $model = Product::query()->with('store')->findOrFail($product);

        return ApiResponse::success(new ProductResource($this->unhideOne($model)));
    }

    /**
     * @group Admin
     *
     * حذف منتج (حذف ناعم، يمكن استعادته).
     */
    public function destroy(int $product): JsonResponse
    {
        $model = Product::query()->findOrFail($product);
        $this->deleteOne($model);

        return ApiResponse::success(['id' => $model->id, 'deleted' => true]);
    }

    /**
     * @group Admin
     *
     * استعادة منتج محذوف.
     */
    public function restore(int $product): JsonResponse
    {
        $model = Product::onlyTrashed()->findOrFail($product);
        $model->restore();
        AuditService::log('admin.product.restore', $model, [], ['name' => $model->name], 'admin');

        return ApiResponse::success(new ProductResource($model->loadMissing('store')));
    }

    /**
     * @group Admin
     *
     * عملية جماعية: hide|unhide|delete|archive. النتيجة لكل منتج على حدة.
     *
     * @bodyParam ids int[] required معرفات المنتجات (حتى 200).
     * @bodyParam action string required hide|unhide|delete|archive.
     * @bodyParam reason string السبب (إلزامي مع hide).
     */
    public function bulk(Request $request): JsonResponse
    {
        $data = $request->validate([
            'ids' => ['required', 'array', 'min:1', 'max:200'],
            'ids.*' => ['integer'],
            'action' => ['required', Rule::in(['hide', 'unhide', 'delete', 'archive'])],
            'reason' => ['required_if:action,hide', 'nullable', 'string', 'min:3', 'max:1000'],
        ]);

        $results = [];

        foreach (array_unique($data['ids']) as $id) {
            $model = Product::query()->with('store')->find($id);

            if ($model === null) {
                $results[] = ['id' => $id, 'ok' => false, 'error' => 'not_found'];

                continue;
            }

            try {
                match ($data['action']) {
                    'hide' => $this->hideOne($model, (string) $data['reason']),
                    'unhide' => $this->unhideOne($model),
                    'delete' => $this->deleteOne($model),
                    'archive' => $this->stateMachine->transitionTo($model, ProductStatus::Archived, 'admin'),
                };
                $results[] = ['id' => $id, 'ok' => true];
            } catch (\InvalidArgumentException $e) {
                $results[] = ['id' => $id, 'ok' => false, 'error' => $e->getMessage()];
            }
        }

        AuditService::log('admin.product.bulk', 'product', [], [
            'action' => $data['action'],
            'ids' => array_values(array_unique($data['ids'])),
        ], 'admin');

        return ApiResponse::success([
            'results' => $results,
            'succeeded' => count(array_filter($results, fn (array $r): bool => $r['ok'])),
            'failed' => count(array_filter($results, fn (array $r): bool => ! $r['ok'])),
        ]);
    }

    private function hideOne(Product $product, string $reason): Product
    {
        if ($product->status === ProductStatus::Active) {
            $this->stateMachine->transitionTo($product, ProductStatus::Paused, 'admin');
        }

        $product->forceFill(['admin_hidden_at' => now(), 'admin_hidden_reason' => $reason])->save();
        AuditService::log('admin.product.hide', $product, [], ['reason' => $reason], 'admin');

        return $product->refresh()->loadMissing('store');
    }

    private function unhideOne(Product $product): Product
    {
        if ($product->admin_hidden_at === null) {
            throw new \InvalidArgumentException('not_hidden');
        }

        $product->forceFill(['admin_hidden_at' => null, 'admin_hidden_reason' => null])->save();
        AuditService::log('admin.product.unhide', $product, [], [], 'admin');

        return $product->refresh()->loadMissing('store');
    }

    private function deleteOne(Product $product): void
    {
        $name = $product->name;
        $product->delete();
        AuditService::log('admin.product.delete', $product, [], ['name' => $name], 'admin');
    }
}
