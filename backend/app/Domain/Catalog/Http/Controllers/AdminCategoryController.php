<?php

namespace App\Domain\Catalog\Http\Controllers;

use App\Domain\Catalog\Http\Requests\StoreCategoryRequest;
use App\Domain\Catalog\Http\Requests\UpdateCategoryRequest;
use App\Domain\Catalog\Http\Resources\CategoryResource;
use App\Domain\Catalog\Services\CategoryStorage;
use App\Domain\Catalog\Support\CategoryTree;
use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;

class AdminCategoryController extends Controller
{
    /**
     * @group Admin Catalog
     *
     * قائمة جميع التصنيفات كشجرة إدارية (تشمل المعطّلة).
     *
     * @response 200 scenario="تم" {"data":[],"meta":{},"errors":[]}
     */
    public function index(): JsonResponse
    {
        $items = collect(CategoryTree::activeForAdmin(maxDepth: 3))
            ->map(fn (array $entry): array => $this->toResource($entry))
            ->all();

        return ApiResponse::success($items);
    }

    /**
     * @bodyParam image file صورة التصنيف (jpeg|png|webp|gif حتى 5MB).
     *
     * @response 201 scenario="تم" {"data":{"id":3,"name":"...","slug":"...","image_path":"categories/.../img.png","image_url":"http://localhost:8000/storage/categories/.../img.png","is_active":false},"meta":{},"errors":[]}
     */
    public function store(StoreCategoryRequest $request, CategoryStorage $storage): JsonResponse
    {
        $data = $request->safe()->except('image');

        $category = Category::create([
            ...$data,
            'image_path' => $request->hasFile('image')
                ? $storage->store($request->file('image'))
                : ($data['image_path'] ?? null),
            // العمود له `default(true)` في قاعدة البيانات، لكن Laravel لا يعكس
            // افتراضيات قاعدة البيانات في الموديل بعد INSERT — بلا هذا يردّ
            // الـAPI بـ`is_active: null` بينما الصف في القاعدة `true`.
            'is_active' => (bool) ($data['is_active'] ?? true),
        ]);

        AuditService::log('admin.category.create', $category, [], $category->toArray());

        return ApiResponse::success(new CategoryResource($category), [], 201);
    }

    public function update(UpdateCategoryRequest $request, Category $category, CategoryStorage $storage): JsonResponse
    {
        $replacingImage = $request->hasFile('image');
        $data = $request->safe()->except('image');

        $original = $category->only([...array_keys($data), ...($replacingImage ? ['image_path'] : [])]);

        $category->fill($data);

        if ($replacingImage) {
            $old = $category->image_path;
            $category->image_path = $storage->store($request->file('image'));

            $storage->delete($old);
        }

        $category->save();

        AuditService::log('admin.category.update', $category, $original, $category->toArray());

        return ApiResponse::success(new CategoryResource($category));
    }

    public function destroy(Category $category, CategoryStorage $storage): JsonResponse
    {
        if ($category->children()->exists()) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'لا يمكن حذف التصنيف وله فرعية.',
                ['category' => ['التصنيف يحتوي على تصنيفات فرعية. حذفه غير مسموح. أعد تعيين الفرعية أولًا.']],
            );
        }

        if ($category->products()->exists()) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'لا يمكن حذف التصنيف ومرتبط بمنتجات.',
                ['category' => ['التصنيف مرتبط بمنتجات. حذفه غير مسموح. أزل الربط أولًا.']],
            );
        }

        $imagePath = $category->image_path;

        AuditService::log('admin.category.delete', $category, $category->toArray(), []);
        $category->delete();

        $storage->delete($imagePath);

        return ApiResponse::success();
    }

    /**
     * @param  array{category: Category, children: array<int, array<string, mixed>>}  $entry
     * @return array<string, mixed>
     */
    private function toResource(array $entry): array
    {
        return [
            'category' => new CategoryResource($entry['category']),
            'children' => collect($entry['children'])
                ->map(fn (array $child): array => $this->toResource($child))
                ->all(),
        ];
    }
}
