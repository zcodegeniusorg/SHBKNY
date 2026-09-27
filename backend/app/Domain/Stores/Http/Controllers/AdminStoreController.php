<?php

namespace App\Domain\Stores\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Stores\Actions\UpdateStoreStatusAction;
use App\Domain\Stores\Http\Requests\UpdateStoreStatusRequest;
use App\Domain\Stores\Http\Resources\StoreResource;
use App\Http\Controllers\Controller;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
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

    private function uniqueStoreSlug(string $slug): string
    {
        $candidate = $slug.'-copy-'.Str::lower(Str::random(6));
        $attempt = 0;

        while (Store::withTrashed()->where('slug', $candidate)->exists()) {
            $candidate = $slug.'-copy-'.Str::lower(Str::random(6)).'-'.(++$attempt);
        }

        return $candidate;
    }
}
