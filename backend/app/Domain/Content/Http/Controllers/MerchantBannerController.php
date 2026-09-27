<?php

namespace App\Domain\Content\Http\Controllers;

use App\Domain\Content\Http\Requests\BannerRequest;
use App\Domain\Content\Http\Resources\BannerResource;
use App\Domain\Content\Services\BannerStorage;
use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * إدارة بانرات متجر التاجر الحالي (تظهر في صفحة المتجر العامة).
 */
class MerchantBannerController extends Controller
{
    private function currentStore(Request $request): Store
    {
        $store = $request->user()->store;

        abort_unless($store !== null, 404);

        return $store;
    }

    /**
     * @group Store Banners
     *
     * قائمة بانرات متجر التاجر الحالي.
     *
     * @authenticated
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $store = $this->currentStore($request);

        $query = $store->banners()->getQuery();

        $sort = $request->query('sort', 'newest');
        match ($sort) {
            'oldest' => $query->oldest('id'),
            default => $query->latest('id'),
        };

        $banners = $query->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(BannerResource::collection($banners));
    }

    /**
     * @group Store Banners
     *
     * عرض بانر واحد من متجر التاجر الحالي.
     *
     * @authenticated
     *
     * @urlParam banner int required معرّف البانر.
     *
     * @response 200 scenario="تم" {"data":[],"meta":{},"errors":[]}
     */
    public function show(Request $request, int $banner): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var Banner|null $banner */
        $banner = $store->banners()->findOrFail($banner);

        return ApiResponse::success(new BannerResource($banner));
    }

    /**
     * @group Store Banners
     *
     * إنشاء بانر لمتجر التاجر الحالي.
     *
     * @authenticated
     *
     * @bodyParam name_ar string required اسم البانر بالعربية.
     * @bodyParam name_en string اسم البانر بالإنجليزية.
     * @bodyParam image_desktop file صورة الشاشات الكبيرة.
     * @bodyParam image_mobile file صورة الموبايل.
     * @bodyParam link string الرابط عند الضغط.
     * @bodyParam is_active boolean إظهار البانر.
     *
     * @response 201 scenario="تم" {"data":[],"meta":{},"errors":[]}
     */
    public function store(BannerRequest $request, BannerStorage $storage): JsonResponse
    {
        $store = $this->currentStore($request);
        $data = $request->validated();

        $banner = Banner::create([
            'store_id' => $store->id,
            'name_ar' => $data['name_ar'],
            'name_en' => $data['name_en'] ?? null,
            'image_desktop_path' => $request->hasFile('image_desktop') ? $storage->store($request->file('image_desktop')) : null,
            'image_mobile_path' => $request->hasFile('image_mobile') ? $storage->store($request->file('image_mobile')) : null,
            'link' => $data['link'] ?? null,
            'is_active' => (bool) ($data['is_active'] ?? true),
            'sort_order' => (int) ($data['sort_order'] ?? 0),
        ]);

        return ApiResponse::success(new BannerResource($banner), [], 201);
    }

    /**
     * @group Store Banners
     *
     * تعديل بانر من متجره.
     *
     * @authenticated
     *
     * @urlParam banner int required معرّف البانر.
     *
     * @response 200 scenario="تم" {"data":[],"meta":{},"errors":[]}
     */
    public function update(BannerRequest $request, int $banner, BannerStorage $storage): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var Banner|null $banner */
        $banner = $store->banners()->findOrFail($banner);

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

        return ApiResponse::success(new BannerResource($banner));
    }

    /**
     * @group Store Banners
     *
     * حذف بانر من متجره.
     *
     * @authenticated
     *
     * @urlParam banner int required معرّف البانر.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{},"errors":[]}
     */
    public function destroy(Request $request, int $banner, BannerStorage $storage): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var Banner|null $banner */
        $banner = $store->banners()->findOrFail($banner);

        $storage->deleteMany([$banner->image_desktop_path, $banner->image_mobile_path]);

        $banner->delete();

        return ApiResponse::success();
    }

    /**
     * @group Store Banners
     *
     * نسخ بانر من متجره إلى مسودة (is_active=false) دون الصور.
     *
     * @authenticated
     *
     * @urlParam banner int required معرّف البانر.
     *
     * @response 201 scenario="تم" {"data":{"id":3,"name_ar":"...","is_active":false},"meta":{},"errors":[]}
     */
    public function duplicate(Request $request, int $banner): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var Banner|null $banner */
        $banner = $store->banners()->findOrFail($banner);

        $copy = Banner::create([
            'store_id' => $store->id,
            'name_ar' => $banner->name_ar,
            'name_en' => $banner->name_en,
            'image_desktop_path' => null,
            'image_mobile_path' => null,
            'link' => $banner->link,
            'is_active' => false,
            'sort_order' => (int) $banner->sort_order,
        ]);

        return ApiResponse::success(new BannerResource($copy), [], 201);
    }
}
