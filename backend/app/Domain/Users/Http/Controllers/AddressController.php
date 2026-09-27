<?php

namespace App\Domain\Users\Http\Controllers;

use App\Domain\Users\Http\Requests\StoreAddressRequest;
use App\Domain\Users\Http\Requests\UpdateAddressRequest;
use App\Domain\Users\Http\Resources\UserAddressResource;
use App\Domain\Users\Models\UserAddress;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AddressController extends Controller
{
    /**
     * @group Users
     *
     * دفتر العناوين الخاص بالمستخدم الحالي.
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     */
    public function index(Request $request): JsonResponse
    {
        $addresses = $request->user()->addresses()
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate($addresses, [], 200);
    }

    /**
     * @group Users
     *
     * إضافة عنوان جديد.
     *
     * @bodyParam label string required نوع العنوان (home|office|other).
     * @bodyParam name string required اسم المستلم.
     * @bodyParam phone string required هاتف المستلم.
     * @bodyParam address_line1 string required العنوان الأول.
     * @bodyParam address_line2 string|null العنوان الثاني.
     * @bodyParam city string required المدينة.
     * @bodyParam region string|null المنطقة.
     * @bodyParam country string|null رمز الدولة.
     * @bodyParam postal_code string|null الرمز البريدي.
     * @bodyParam is_default boolean افتراضي (يُلغي افتراضية غيره).
     *
     * @response 201 scenario="تم" {"data":{"id":1,"label":"home","city":"..."},"meta":{},"errors":[]}
     */
    public function store(StoreAddressRequest $request): JsonResponse
    {
        $user = $request->user();
        $this->authorize('create', UserAddress::class);

        $data = $request->validated() + ['user_id' => $user->id];

        $address = $user->addresses()->create($data);

        if ((bool) ($data['is_default'] ?? false)) {
            $this->makeDefault($address);
        }

        AuditService::log('user.address.create', $address, [], $data, 'users');

        return ApiResponse::success(new UserAddressResource($address), [], 201);
    }

    /**
     * @group Users
     *
     * تعديل عنوان.
     *
     * @urlParam address int required معرف العنوان.
     */
    public function update(UpdateAddressRequest $request, UserAddress $address): JsonResponse
    {
        $this->authorize('update', $address);

        $before = $address->only([
            'label', 'name', 'phone', 'address_line1', 'address_line2',
            'city', 'region', 'country', 'postal_code', 'latitude', 'longitude', 'is_default',
        ]);

        $address->fill($request->validated())->save();

        if ((bool) ($request->validated()['is_default'] ?? false)) {
            $this->makeDefault($address);
        }

        AuditService::log('user.address.update', $address, $before, $address->fresh()->only([
            'label', 'name', 'phone', 'address_line1', 'address_line2',
            'city', 'region', 'country', 'postal_code', 'latitude', 'longitude', 'is_default',
        ]), 'users');

        return ApiResponse::success(new UserAddressResource($address->fresh()));
    }

    /**
     * @group Users
     *
     * حذف عنوان.
     *
     * @urlParam address int required معرف العنوان.
     */
    public function destroy(Request $request, UserAddress $address): JsonResponse
    {
        $this->authorize('delete', $address);

        $before = $address->only([
            'label', 'name', 'phone', 'address_line1', 'city', 'is_default',
        ]);

        AuditService::log('user.address.delete', $address, $before, [], 'users');

        $address->delete();

        return ApiResponse::success();
    }

    private function makeDefault(UserAddress $address): void
    {
        $address->user->addresses()
            ->whereKeyNot($address->id)
            ->where('is_default', true)
            ->update(['is_default' => false]);

        $address->forceFill(['is_default' => true])->save();
    }
}
