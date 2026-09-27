<?php

namespace App\Domain\Catalog\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Catalog\Http\Requests\StoreBrandRequest;
use App\Domain\Catalog\Http\Requests\UpdateBrandRequest;
use App\Domain\Catalog\Http\Resources\BrandResource;
use App\Domain\Catalog\Services\BrandStorage;
use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminBrandController extends Controller
{
    /**
     * @group Admin Catalog
     *
     * قائمة العلامات التجارية (مع بحث وتصفية).
     *
     * @queryParam search string بحث في الاسم أو الرابط.
     * @queryParam is_active int 0|1 تصفية حسب الحالة.
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $query = Brand::query()->with('category');

        AdminFilters::search($query, $request->query('search'), ['name', 'slug']);
        AdminFilters::boolean($query, $request, 'brands.is_active');

        $brands = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(BrandResource::collection($brands));
    }

    /**
     * @bodyParam logo file شعار العلامة (jpeg|png|webp|gif حتى 5MB).
     *
     * @response 201 scenario="تم" {"data":{"id":3,"name":"...","slug":"...","logo_path":"brands/.../img.png","logo_url":"http://localhost:8000/storage/brands/.../img.png","is_active":false},"meta":{},"errors":[]}
     */
    public function store(StoreBrandRequest $request, BrandStorage $storage): JsonResponse
    {
        $data = $request->safe()->except('logo');

        $brand = Brand::create([
            ...$data,
            'logo_path' => $request->hasFile('logo') ? $storage->store($request->file('logo')) : null,
            // العمود له `default(true)` في قاعدة البيانات، لكن Laravel لا يعكس
            // افتراضيات قاعدة البيانات في الموديل بعد INSERT — بلا هذا يردّ
            // الـAPI بـ`is_active: null` بينما الصف في القاعدة `true`.
            'is_active' => (bool) ($data['is_active'] ?? true),
        ]);

        AuditService::log('admin.brand.create', $brand, [], $brand->toArray());

        return ApiResponse::success(new BrandResource($brand), [], 201);
    }

    public function update(UpdateBrandRequest $request, Brand $brand, BrandStorage $storage): JsonResponse
    {
        $replacingLogo = $request->hasFile('logo');
        $removingLogo = $request->boolean('logo_remove');

        $data = $request->safe()->except(['logo', 'logo_remove']);
        $original = $brand->only([...array_keys($data), ...($replacingLogo || $removingLogo ? ['logo_path'] : [])]);

        $brand->fill($data);

        if ($replacingLogo) {
            $old = $brand->logo_path;
            $brand->logo_path = $storage->store($request->file('logo'));

            $storage->delete($old);
        } elseif ($removingLogo) {
            $storage->delete($brand->logo_path);
            $brand->logo_path = null;
        }

        $brand->save();

        AuditService::log('admin.brand.update', $brand, $original, $brand->toArray());

        return ApiResponse::success(new BrandResource($brand));
    }

    public function destroy(Brand $brand, BrandStorage $storage): JsonResponse
    {
        if ($brand->products()->count() > 0) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'لا يمكن حذف العلامة التجارية ومرتبطة بمنتجات.',
                ['brand' => ['العلامة التجارية مرتبطة بمنتجات. حذفها غير مسموح. أزل الربط أولًا.']],
            );
        }

        $logoPath = $brand->logo_path;

        AuditService::log('admin.brand.delete', $brand, $brand->toArray(), []);
        $brand->delete();

        $storage->delete($logoPath);

        return ApiResponse::success();
    }

    /**
     * @group Admin Catalog
     *
     * نسخ علامة تجارية إلى مسودة (is_active=false) دون الشعار.
     *
     * @urlParam brand int required معرّف العلامة.
     *
     * @response 201 scenario="تم" {"data":{"id":3,"name":"...","slug":"...-copy-xxxxxx","is_active":false},"meta":{},"errors":[]}
     */
    public function duplicate(Brand $brand): JsonResponse
    {
        $copy = Brand::create([
            'store_id' => $brand->store_id,
            'name' => $brand->name,
            'slug' => $this->uniqueBrandSlug($brand->slug),
            'logo_path' => null,
            'category_id' => $brand->category_id,
            'is_active' => false,
        ]);

        AuditService::log('admin.brand.copy', $copy, [], [
            'source_brand_id' => $brand->id,
            'name' => $copy->name,
            'slug' => $copy->slug,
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
}
