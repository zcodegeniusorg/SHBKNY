<?php

namespace App\Domain\Content\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Content\Http\Requests\BannerRequest;
use App\Domain\Content\Http\Resources\BannerResource;
use App\Domain\Content\Services\BannerStorage;
use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminBannerController extends Controller
{
    /**
     * @group Admin Content
     *
     * قائمة بانرات المنصة (التي لا تخص متجرًا — تظهر في الصفحة الرئيسية).
     *
     * @queryParam search string بحث في الاسم العربي/الإنجليزي.
     * @queryParam is_active int 0|1 تصفية حسب الحالة.
     * @queryParam sort string ترتيب: newest|oldest (افتراضي newest).
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $query = Banner::query()->platform();

        AdminFilters::search($query, $request->query('search'), ['name_ar', 'name_en']);
        AdminFilters::boolean($query, $request, 'banners.is_active');

        $sort = $request->query('sort', 'newest');
        match ($sort) {
            'oldest' => $query->oldest('id'),
            default => $query->latest('id'),
        };

        $banners = $query->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(BannerResource::collection($banners));
    }

    /**
     * @group Admin Content
     *
     * إنشاء بانر منصة جديد (الصفحة الرئيسية).
     *
     * @bodyParam name_ar string required اسم البانر بالعربية.
     * @bodyParam name_en string اسم البانر بالإنجليزية.
     * @bodyParam image_desktop file صورة الشاشات الكبيرة (jpeg|png|webp|gif حتى 5MB).
     * @bodyParam image_mobile file صورة الموبايل (jpeg|png|webp|gif حتى 5MB).
     * @bodyParam link string الرابط عند الضغط (مسار داخلي أو رابط خارجي).
     * @bodyParam is_active boolean إظهار البانر.
     * @bodyParam sort_order integer ترتيب العرض.
     *
     * @response 201 scenario="تم" {"data":[],"meta":{},"errors":[]}
     */
    public function store(BannerRequest $request, BannerStorage $storage): JsonResponse
    {
        $data = $request->validated();

        $banner = Banner::create([
            'name_ar' => $data['name_ar'],
            'name_en' => $data['name_en'] ?? null,
            'image_desktop_path' => $request->hasFile('image_desktop') ? $storage->store($request->file('image_desktop')) : null,
            'image_mobile_path' => $request->hasFile('image_mobile') ? $storage->store($request->file('image_mobile')) : null,
            'link' => $data['link'] ?? null,
            'is_active' => (bool) ($data['is_active'] ?? true),
            'sort_order' => (int) ($data['sort_order'] ?? 0),
        ]);

        AuditService::log('admin.home_banners.create', $banner, [], $banner->toArray(), 'admin');

        return ApiResponse::success(new BannerResource($banner), [], 201);
    }

    /**
     * @group Admin Content
     *
     * تعديل بانر منصة.
     *
     * @urlParam banner int required معرّف البانر.
     *
     * @bodyParam name_ar string اسم البانر بالعربية.
     * @bodyParam name_en string اسم البانر بالإنجليزية.
     * @bodyParam image_desktop file استبدال صورة الشاشات الكبيرة.
     * @bodyParam image_mobile file استبدال صورة الموبايل.
     * @bodyParam link string الرابط عند الضغط.
     * @bodyParam is_active boolean إظهار البانر.
     * @bodyParam sort_order integer ترتيب العرض.
     *
     * @response 200 scenario="تم" {"data":[],"meta":{},"errors":[]}
     */
    public function update(BannerRequest $request, Banner $banner, BannerStorage $storage): JsonResponse
    {
        abort_unless($banner->store_id === null, 404);

        $data = $request->validated();
        $original = $banner->only(array_keys($data));

        $oldDesktop = $banner->image_desktop_path;
        $oldMobile = $banner->image_mobile_path;

        $banner->fill(collect($data)->only(['name_ar', 'name_en', 'link', 'is_active', 'sort_order'])->toArray());

        if ($request->hasFile('image_desktop')) {
            $banner->image_desktop_path = $storage->store($request->file('image_desktop'));
        }

        if ($request->hasFile('image_mobile')) {
            $banner->image_mobile_path = $storage->store($request->file('image_mobile'));
        }

        $banner->save();

        if ($banner->image_desktop_path !== $oldDesktop) {
            $storage->deleteMany([$oldDesktop]);
        }

        if ($banner->image_mobile_path !== $oldMobile) {
            $storage->deleteMany([$oldMobile]);
        }

        AuditService::log('admin.home_banners.update', $banner, $original, $banner->toArray(), 'admin');

        return ApiResponse::success(new BannerResource($banner));
    }

    /**
     * @group Admin Content
     *
     * حذف بانر منصة وصوره المخزنة.
     *
     * @urlParam banner int required معرّف البانر.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{},"errors":[]}
     */
    public function destroy(Banner $banner, BannerStorage $storage): JsonResponse
    {
        abort_unless($banner->store_id === null, 404);

        AuditService::log('admin.home_banners.delete', $banner, $banner->toArray(), [], 'admin');

        $storage->deleteMany([$banner->image_desktop_path, $banner->image_mobile_path]);

        $banner->delete();

        return ApiResponse::success();
    }

    /**
     * @group Admin Content
     *
     * نسخ بانر منصة إلى مسودة (is_active=false) دون الصور (للوحات الإدارية فقط).
     *
     * @urlParam banner int required معرّف البانر.
     *
     * @response 201 scenario="تم" {"data":{"id":3,"name_ar":"...","is_active":false},"meta":{},"errors":[]}
     */
    public function duplicate(Banner $banner): JsonResponse
    {
        abort_unless($banner->store_id === null, 404);

        $copy = Banner::create([
            'store_id' => null,
            'name_ar' => $banner->name_ar,
            'name_en' => $banner->name_en,
            'image_desktop_path' => null,
            'image_mobile_path' => null,
            'link' => $banner->link,
            'is_active' => false,
            'sort_order' => (int) $banner->sort_order,
        ]);

        AuditService::log('admin.home_banners.copy', $copy, [], [
            'source_banner_id' => $banner->id,
            'name_ar' => $copy->name_ar,
            'is_active' => false,
        ], 'admin');

        return ApiResponse::success(new BannerResource($copy), [], 201);
    }
}
