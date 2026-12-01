<?php

namespace App\Domain\Stores\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Stores\Actions\UpdateStoreAction;
use App\Domain\Stores\Actions\UpdateStoreStatusAction;
use App\Domain\Stores\Http\Requests\UpdateStoreRequest;
use App\Domain\Stores\Services\AdminStoreManagementService;
use App\Models\User;
use App\Domain\Stores\Http\Requests\UpdateStoreBannersRequest;
use App\Domain\Stores\Http\Requests\UpdateStoreStatusRequest;
use App\Domain\Stores\Http\Resources\StoreResource;
use App\Domain\Stores\Services\StoreStorage;
use App\Domain\Stores\Support\StoreBannerImages;
use App\Http\Controllers\Controller;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use App\Support\Commerce\StoreStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminStoreController extends Controller
{
    /**
     * @group Admin
     *
     * قائمة المتاجر بكل الحالات (للوحات الإدارية فقط).
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     * @queryParam status string تصفية حسب الحالة (pending|active|suspended).
     * @queryParam search string بحث في الاسم أو الرابط أو الوصف.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"name":"...","slug":"...","status":"pending","owner":{"id":2,"name":"..."}}],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $query = Store::query()->with('owner');

        AdminFilters::inList($query, $request->query('status'), StoreStatus::values(), 'status');
        AdminFilters::search($query, $request->query('search'), ['name', 'slug', 'description']);

        $stores = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(StoreResource::collection($stores));
    }

    /**
     * @group Admin
     *
     * عرض تفاصيل متجر (للوحات الإدارية فقط).
     *
     * @urlParam store int required معرف المتجر.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"name":"...","status":"pending","owner":{"id":2,"name":"..."}},"meta":{},"errors":[]}
     */
    public function show(Store $store): JsonResponse
    {
        return ApiResponse::success(new StoreResource($store->loadMissing('owner')));
    }

    /**
     * @group Admin
     *
     * تغيير حالة متجر (اعتماد/تعليق) (للوحات الإدارية فقط).
     *
     * @urlParam store int required معرف المتجر.
     *
     * @bodyParam status string required الحالة الجديدة (pending|active|suspended).
     * @bodyParam moderation_note string|null ملاحظة الاعتماد/التعليق.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"name":"...","status":"active","owner":{"id":2,"name":"..."}},"meta":{},"errors":[]}
     * @response 422 scenario="البيانات غير صحيحة"
     */
    public function update(UpdateStoreStatusRequest $request, Store $store): JsonResponse
    {
        $status = $request->enum('status', StoreStatus::class);

        $store = app(UpdateStoreStatusAction::class)
            ->run($store, $status, $request->input('moderation_note'));

        return ApiResponse::success(new StoreResource($store->loadMissing('owner')));
    }

    /**
     * @group Admin
     *
     * نسخ متجر كقالب مسودة (pending) بنفس المالك دون منتجات أو صور (للوحات الإدارية فقط).
     *
     * @urlParam store int required معرّف المتجر.
     *
     * @response 201 scenario="تم" {"data":{"id":2,"name":"... (نسخة)","slug":"...-copy-xxxxxx","status":"pending","owner":{"id":1,"name":"..."}},"meta":{},"errors":[]}
     */
    public function duplicate(Store $store): JsonResponse
    {
        $copy = $store->replicate(['public_id', 'logo_path', 'cover_path', 'commercial_registration']);

        $copy->name = $store->name.' (نسخة)';
        $copy->slug = $this->uniqueStoreSlug($store->slug);
        $copy->status = StoreStatus::Pending;
        $copy->save();

        AuditService::log('admin.store.copy', $copy, [], [
            'source_store_id' => $store->id,
            'name' => $copy->name,
            'slug' => $copy->slug,
            'status' => $copy->status->value,
        ]);

        return ApiResponse::success(new StoreResource($copy->loadMissing('owner')), [], 201);
    }

    /**
     * @group Admin
     *
     * تعديل بانرات صفحة المتجر (عروض + هدية) (للوحات الإدارية فقط).
     *
     * نفس حقول التحكم التي يتحكم بها التاجر، لكنها هنا متاحة للأدمن
     * بغضّ النظر عن ملكية المتجر. الترويسة `permission:stores.manage`.
     *
     * @urlParam store int required معرف المتجر.
     *
     * @bodyParam offers_banner_title string|null عنوان بانر العروض.
     * @bodyParam offers_banner_subtitle string|null وصف بانر العروض.
     * @bodyParam offers_banner_image file صورة بانر العروض.
     * @bodyParam offers_banner_image_remove boolean حذف صورة العروض.
     * @bodyParam gift_banner_title string|null عنوان بانر الهدية.
     * @bodyParam gift_banner_subtitle string|null وصف بانر الهدية.
     * @bodyParam gift_banner_image file صورة بانر الهدية.
     * @bodyParam gift_banner_image_remove boolean حذف صورة الهدية.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"offers_banner":{},"gift_banner":{},"meta":{},"errors":[]}
     * @response 422 scenario="البيانات غير صحيحة"
     */
    public function updateBanners(UpdateStoreBannersRequest $request, Store $store, StoreStorage $storage): JsonResponse
    {
        $data = $request->validated();

        StoreBannerImages::apply($request, $store, $storage, $data, 'offers_banner_image', 'offers_banner_path');
        StoreBannerImages::apply($request, $store, $storage, $data, 'gift_banner_image', 'gift_banner_path');

        $store->update($data);

        AuditService::log('admin.store.banners.update', $store, [], [
            'keys' => array_keys($data),
        ], 'admin');

        return ApiResponse::success(new StoreResource($store->refresh()->loadMissing('owner')));
    }

    private function uniqueStoreSlug(string $slug): string
    {
        $candidate = $slug.'-copy-'.Str::lower(Str::random(6));
        $attempt = 0;

        while (Store::withTrashed()->where('slug', $candidate)->exists()) {
            $candidate = $slug.'-copy-'.Str::lower(Str::random(6)).'-'.(++$attempt);
        }

        return $candidate;
    }

    /**
     * @group Admin
     *
     * تعديل بيانات المتجر كاملة (نصوص وسياسات واتصال). الصور تُرفع من لوحة التاجر.
     *
     * @urlParam store int required معرف المتجر.
     */
    public function edit(UpdateStoreRequest $request, Store $store): JsonResponse
    {
        $data = collect($request->validated())->except([
            'logo', 'logo_remove',
            'offers_banner_image', 'offers_banner_image_remove',
            'gift_banner_image', 'gift_banner_image_remove',
        ])->all();

        $store = app(UpdateStoreAction::class)->run($store, $data);

        return ApiResponse::success(new StoreResource($store->loadMissing('owner')));
    }

    /**
     * @group Admin
     *
     * رفض المتجر بسبب يصل للمالك.
     *
     * @urlParam store int required معرف المتجر.
     *
     * @bodyParam reason string required سبب الرفض.
     */
    public function reject(Request $request, Store $store, AdminStoreManagementService $service): JsonResponse
    {
        $data = $request->validate(['reason' => ['required', 'string', 'min:3', 'max:2000']]);

        return ApiResponse::success(new StoreResource(
            $service->reject($store, $request->user(), $data['reason'])->loadMissing('owner'),
        ));
    }

    /**
     * @group Admin
     *
     * نقل ملكية المتجر.
     *
     * @urlParam store int required معرف المتجر.
     *
     * @bodyParam user_id int required المالك الجديد.
     */
    public function changeOwner(Request $request, Store $store, AdminStoreManagementService $service): JsonResponse
    {
        $data = $request->validate(['user_id' => ['required', 'integer', 'exists:users,id']]);

        return ApiResponse::success(new StoreResource(
            $service->changeOwner($store, $request->user(), User::query()->findOrFail($data['user_id']))->loadMissing('owner'),
        ));
    }

    /**
     * @group Admin
     *
     * حذف المتجر (أرشفة). مرفوض مع وجود طلبات غير منتهية أو رصيد.
     *
     * @urlParam store int required معرف المتجر.
     */
    public function destroy(Request $request, Store $store, AdminStoreManagementService $service): JsonResponse
    {
        $service->delete($store, $request->user());

        return ApiResponse::success(['deleted' => true]);
    }
}
