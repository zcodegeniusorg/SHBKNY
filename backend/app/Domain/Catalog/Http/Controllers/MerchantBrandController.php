<?php

namespace App\Domain\Catalog\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Catalog\Http\Requests\MerchantBrandRequest;
use App\Domain\Catalog\Http\Resources\BrandResource;
use App\Domain\Catalog\Services\BrandStorage;
use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Store;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

/**
 * إدارة العلامات التجارية الخاصة بمتجر التاجر الحالي (تظهر في المنصة وفي صفحة المتجر).
 */
class MerchantBrandController extends Controller
{
    private function currentStore(Request $request): Store
    {
        $store = $request->user()->store;

        abort_unless($store !== null, 404);

        return $store;
    }

    /**
     * @group Store Brands
     *
     * قائمة العلامات التجارية لمتجر التاجر الحالي.
     *
     * @authenticated
     *
     * @queryParam search string بحث في الاسم.
     * @queryParam is_active int 0|1 تصفية حسب الحالة.
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $store = $this->currentStore($request);

        $query = $store->brands()->getQuery()->with('category');

        AdminFilters::search($query, $request->query('search'), ['name', 'slug']);

        if ($request->filled('is_active')) {
            $query->where('is_active', (bool) $request->query('is_active'));
        }

        $brands = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(BrandResource::collection($brands));
    }

    /**
     * @group Store Brands
     *
     * عرض علامة تجارية واحدة من متجر التاجر الحالي.
     *
     * @authenticated
     *
     * @urlParam brand int required معرّف العلامة.
     *
     * @response 200 scenario="تم" {"data":[],"meta":{},"errors":[]}
     */
    public function show(Request $request, int $brand): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var Brand|null $brand */
        $brand = $store->brands()->findOrFail($brand);

        return ApiResponse::success(new BrandResource($brand));
    }

    /**
     * @group Store Brands
     *
     * إنشاء علامة تجارية لمتجر التاجر الحالي.
     *
     * @authenticated
     *
     * @bodyParam name string required اسم العلامة (بالعربية أو الإنجليزية).
     * @bodyParam logo file شعار العلامة (jpeg|png|webp|gif حتى 5MB).
     * @bodyParam is_active boolean إظهار العلامة.
     *
     * @response 201 scenario="تم" {"data":[],"meta":{},"errors":[]}
     */
    public function store(MerchantBrandRequest $request, BrandStorage $storage): JsonResponse
    {
        $store = $this->currentStore($request);
        $data = $request->validated();

        $brand = Brand::create([
            'store_id' => $store->id,
            'name' => $data['name'],
            'slug' => $this->uniqueSlug($data['name']),
            'logo_path' => $request->hasFile('logo') ? $storage->store($request->file('logo')) : null,
            'category_id' => $data['category_id'] ?? null,
            'is_active' => (bool) ($data['is_active'] ?? true),
        ]);

        return ApiResponse::success(new BrandResource($brand), [], 201);
    }

    /**
     * @group Store Brands
     *
     * تعديل علامة تجارية من متجره.
     *
     * @authenticated
     *
     * @urlParam brand int required معرّف العلامة.
     *
     * @response 200 scenario="تم" {"data":[],"meta":{},"errors":[]}
     */
    public function update(MerchantBrandRequest $request, int $brand, BrandStorage $storage): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var Brand|null $brand */
        $brand = $store->brands()->findOrFail($brand);

        $data = $request->validated();

        if (isset($data['name']) && $data['name'] !== $brand->name) {
            $brand->slug = $this->uniqueSlug($data['name'], $brand->id);
        }

        $brand->fill($data);

        if (isset($data['is_active'])) {
            $brand->is_active = (bool) $data['is_active'];
        }

        if ($request->hasFile('logo')) {
            $old = $brand->logo_path;
            $brand->logo_path = $storage->store($request->file('logo'));

            $storage->delete($old);
        }

        $brand->save();

        return ApiResponse::success(new BrandResource($brand));
    }

    /**
     * @group Store Brands
     *
     * حذف علامة تجارية من متجره.
     *
     * @authenticated
     *
     * @urlParam brand int required معرّف العلامة.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{},"errors":[]}
     */
    public function destroy(Request $request, int $brand): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var Brand|null $brand */
        $brand = $store->brands()->findOrFail($brand);

        if ($brand->products()->count() > 0) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'لا يمكن حذف العلامة التجارية ومرتبطة بمنتجات.',
                ['brand' => ['العلامة التجارية مرتبطة بمنتجات. حذفها غير مسموح. أزل الربط أولًا.']],
            );
        }

        $brand->delete();

        return ApiResponse::success();
    }

    /**
     * @group Store Brands
     *
     * نسخ علامة تجارية من متجره إلى مسودة (is_active=false) دون الشعار.
     *
     * @authenticated
     *
     * @urlParam brand int required معرّف العلامة.
     *
     * @response 201 scenario="تم" {"data":{"id":3,"name":"...","slug":"...-copy-xxxxxx","is_active":false},"meta":{},"errors":[]}
     */
    public function duplicate(Request $request, int $brand): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var Brand|null $brand */
        $brand = $store->brands()->findOrFail($brand);

        $copy = Brand::create([
            'store_id' => $store->id,
            'name' => $brand->name,
            'slug' => $this->uniqueBrandSlug($brand->slug),
            'logo_path' => null,
            'category_id' => $brand->category_id,
            'is_active' => false,
        ]);

        return ApiResponse::success(new BrandResource($copy), [], 201);
    }

    private function uniqueBrandSlug(string $slug): string
    {
        $candidate = $slug.'-copy-'.Str::lower(Str::random(6));
        $attempt = 0;

        while (Brand::query()->where('slug', $candidate)->exists()) {
            $candidate = $slug.'-copy-'.Str::lower(Str::random(6)).'-'.(++$attempt);
        }

        return $candidate;
    }

    private function uniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name);

        if ($base === '') {
            $base = 'brand';
        }

        $candidate = $base;
        $i = 1;

        while (Brand::query()
            ->where('slug', $candidate)
            ->when($ignoreId !== null, fn ($q) => $q->where('id', '!=', $ignoreId))
            ->exists()) {
            $candidate = $base.'-'.$i++;
        }

        return $candidate;
    }
}
