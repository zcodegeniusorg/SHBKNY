<?php

namespace App\Domain\Stores\Http\Controllers;

use App\Domain\Stores\Actions\CreateStoreAction;
use App\Domain\Stores\Actions\DeleteStoreAction;
use App\Domain\Stores\Actions\UpdateStoreAction;
use App\Domain\Stores\Http\Requests\StoreApplicationRequest;
use App\Domain\Stores\Http\Requests\UpdateStoreRequest;
use App\Domain\Stores\Http\Resources\StoreResource;
use App\Http\Controllers\Controller;
use App\Models\Store;
use App\Models\User;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MerchantStoreController extends Controller
{
    /**
     * @group Stores
     *
     * متاجر المستخدم الحالي (بصفته owner أو عضو staff) بكل حالاتها.
     *
     * @authenticated
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"public_id":"01H...","name":"...","status":"pending"}],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $query = Store::query()
            ->where(fn ($q) => $q
                ->where('stores.user_id', $user->id)
                ->orWhereHas('members', fn ($m) => $m->where('user_id', $user->id)));

        $stores = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(StoreResource::collection($stores));
    }

    /**
     * @group Stores
     *
     * تقديم طلب إنشاء متجر (حالته pending حتى اعتماد الأدمن).
     *
     * @authenticated
     *
     * @bodyParam name string required اسم المتجر (قسم 12).
     * @bodyParam slug string required رابط فريد لاتيني.
     * @bodyParam description string|null وصف مختصر.
     * @bodyParam full_description string|null وصف كامل.
     * @bodyParam categories array قائمة معرفات التقسيمات.
     *
     * @response 201 scenario="تم" {"data":{"id":1,"public_id":"01H...","name":"...","slug":"...","status":"pending"},"meta":{},"errors":[]}
     * @response 422 scenario="البيانات غير صحيحة أو يملك المستخدم متجرًا"
     */
    public function store(StoreApplicationRequest $request): JsonResponse
    {
        $store = app(CreateStoreAction::class)->run(
            $request->user(),
            $request->validated(),
            $request->input('categories', []),
        );

        return ApiResponse::success(new StoreResource($store), [], 201);
    }

    /**
     * @group Stores
     *
     * عرض متجر يملكه/يعمل فيه المستخدم الحالي.
     *
     * @authenticated
     *
     * @urlParam store string required public_id للمتجر.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"public_id":"01H...","name":"...","status":"active"},"meta":{},"errors":[]}
     * @response 403 scenario="ليس عضوًا في المتجر"
     * @response 404 scenario="المتجر غير موجود"
     */
    public function show(Request $request, Store $store): JsonResponse
    {
        $this->authorize('view', $store);

        return ApiResponse::success(new StoreResource($store->loadMissing('owner', 'categories')));
    }

    /**
     * @group Stores
     *
     * تحديث ملف متجر (البيانات الكاملة لقسم 12).
     *
     * @authenticated
     *
     * @urlParam store string required public_id للمتجر.
     *
     * @bodyParam name string اسم المتجر.
     * @bodyParam slug string رابط فريد لاتيني.
     * @bodyParam description string|null وصف مختصر.
     * @bodyParam full_description string|null وصف كامل.
     * @bodyParam categories array|null قائمة معرفات التقسيمات (null = لا تغيير).
     *
     * @response 200 scenario="تم" {"data":{"id":1,"public_id":"01H...","name":"...","status":"active"},"meta":{},"errors":[]}
     * @response 403 scenario="لا صلاحية للتعديل"
     * @response 404 scenario="المتجر غير موجود"
     */
    public function update(UpdateStoreRequest $request, Store $store): JsonResponse
    {
        $this->authorize('update', $store);

        $store = app(UpdateStoreAction::class)->run(
            $store,
            $request->validated(),
            $request->has('categories') ? $request->input('categories') : null,
        );

        return ApiResponse::success(new StoreResource($store->loadMissing('owner', 'categories')));
    }

    /**
     * @group Stores
     *
     * أرشفة متجر (soft delete) — owner فقط.
     *
     * @authenticated
     *
     * @urlParam store string required public_id للمتجر.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{},"errors":[]}
     * @response 403 scenario="ليس مالك المتجر"
     * @response 404 scenario="المتجر غير موجود"
     */
    public function destroy(Request $request, Store $store): JsonResponse
    {
        $this->authorize('delete', $store);

        app(DeleteStoreAction::class)->run($store);

        return ApiResponse::success();
    }
}
