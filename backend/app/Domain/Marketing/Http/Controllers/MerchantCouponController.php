<?php

namespace App\Domain\Marketing\Http\Controllers;

use App\Domain\Marketing\Http\Resources\CouponResource;
use App\Http\Controllers\Controller;
use App\Models\Coupon;
use App\Models\Product;
use App\Models\Store;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * كوبونات التاجر: تُقيَّد دائمًا بمتجره (store_id)، ولا يرى ولا يعدّل كوبونات غيره.
 * لا كوبونات شخصية ولا نطاق فئة. نطاق المنتج لمنتجات متجره فقط.
 */
class MerchantCouponController extends Controller
{
    private function owned(Store $store, int $id): Coupon
    {
        return Coupon::query()->where('store_id', $store->id)->findOrFail($id);
    }

    public function index(Request $request, Store $store): JsonResponse
    {
        $this->authorize('update', $store);

        $coupons = Coupon::query()->where('store_id', $store->id)->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(CouponResource::collection($coupons));
    }

    public function store(Request $request, Store $store): JsonResponse
    {
        $this->authorize('update', $store);

        return ApiResponse::success(new CouponResource($this->save($request, $store, null)), [], 201);
    }

    public function update(Request $request, Store $store, int $coupon): JsonResponse
    {
        $this->authorize('update', $store);

        return ApiResponse::success(new CouponResource($this->save($request, $store, $this->owned($store, $coupon))));
    }

    public function toggle(Request $request, Store $store, int $coupon): JsonResponse
    {
        $this->authorize('update', $store);
        $data = $request->validate(['is_active' => ['required', 'boolean']]);
        $c = $this->owned($store, $coupon);
        $c->update(['is_active' => (bool) $data['is_active']]);

        return ApiResponse::success(new CouponResource($c));
    }

    public function destroy(Store $store, int $coupon): JsonResponse
    {
        $this->authorize('update', $store);
        $this->owned($store, $coupon)->delete();

        return ApiResponse::success(['deleted' => true]);
    }

    private function save(Request $request, Store $store, ?Coupon $coupon): Coupon
    {
        $data = $request->validate([
            'code' => ['required', 'string', 'min:3', 'max:40', 'regex:/^[A-Za-z0-9_-]+$/', Rule::unique('coupons', 'code')->ignore($coupon?->id)],
            'type' => ['required', Rule::in(Coupon::TYPES)],
            'value' => ['required', 'integer', 'min:1', 'max:1000000000'],
            'min_subtotal' => ['nullable', 'numeric', 'min:0', 'max:1000000'],
            'max_uses' => ['nullable', 'integer', 'min:1', 'max:1000000'],
            'uses_per_user' => ['nullable', 'integer', 'min:1', 'max:1000'],
            'product_id' => ['nullable', 'integer'],
            'starts_at' => ['nullable', 'date'],
            'ends_at' => ['nullable', 'date', 'after:starts_at'],
            'description' => ['nullable', 'string', 'max:500'],
        ]);

        $type = $data['type'];
        $value = (int) $data['value'];

        if ($type === Coupon::TYPE_PERCENTAGE && ($value < 1 || $value > 5000)) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'النسبة يجب أن تكون بين 0.1% و50%.');
        }

        if (! empty($data['product_id']) && ! Product::query()->where('store_id', $store->id)->whereKey($data['product_id'])->exists()) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'المنتج ليس من منتجات متجرك.');
        }

        $attributes = [
            'code' => strtoupper(trim($data['code'])),
            'type' => $type,
            'value_bps' => $type === Coupon::TYPE_PERCENTAGE ? $value : null,
            'value_minor' => $type === Coupon::TYPE_FIXED ? $value : 0,
            'min_subtotal_minor' => ((string) ($data['min_subtotal'] ?? '')) !== '' ? (int) round(((float) $data['min_subtotal']) * 1000) : 0,
            'max_uses' => $data['max_uses'] ?? null,
            'uses_per_user' => $data['uses_per_user'] ?? null,
            'store_id' => $store->id,
            'category_id' => null,
            'product_id' => $data['product_id'] ?? null,
            'user_id' => null,
            'starts_at' => $data['starts_at'] ?? null,
            'ends_at' => $data['ends_at'] ?? null,
            'description' => $data['description'] ?? null,
        ];

        if ($coupon === null) {
            return Coupon::create($attributes + ['is_active' => true]);
        }
        $coupon->update($attributes);

        return $coupon->refresh();
    }
}
