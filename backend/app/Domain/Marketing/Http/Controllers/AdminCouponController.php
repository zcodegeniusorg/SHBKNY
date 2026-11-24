<?php

namespace App\Domain\Marketing\Http\Controllers;

use App\Domain\Marketing\Http\Requests\UpsertCouponRequest;
use App\Domain\Marketing\Http\Resources\CouponResource;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\Product;
use App\Models\Store;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use App\Support\Commerce\Money;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * إدارة الكوبونات من الأدمن (S2) — إنشاء/تعديل/تفعيل/إيقاف/حذف.
 */
class AdminCouponController extends Controller
{
    /**
     * @group Admin Coupons
     *
     * جميع الكوبونات (بحث بالكود، فلاتر: نوع/نشاط/متجر).
     *
     * @authenticated
     *
     * @queryParam search string nullable كود الكوبون (جزئي).
     * @queryParam type string nullable percentage|fixed|free_shipping.
     * @queryParam active boolean nullable true|false.
     * @queryParam store_id int nullable فلترة بالمتجر.
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $request->validate([
            'search' => ['nullable', 'string', 'max:60'],
            'type' => ['nullable', 'string', Rule::in(Coupon::TYPES)],
            'active' => ['nullable', 'boolean'],
            'store_id' => ['nullable', 'integer', 'exists:stores,id'],
        ]);

        $query = Coupon::query()
            ->with(['owner:id,name', 'store:id,name'])
            ->when($request->query('search'), fn ($q, $s) => $q->where('code', 'like', '%'.str_replace('%', '', $s).'%'))
            ->when($request->query('type'), fn ($q, $t) => $q->where('type', $t))
            ->when(
                $request->has('active'),
                fn ($q) => $q->where('is_active', filter_var($request->query('active'), FILTER_VALIDATE_BOOLEAN)),
            )
            ->when($request->query('store_id'), fn ($q, $id) => $q->where('store_id', (int) $id))
            ->latest('id');

        $coupons = $query->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(CouponResource::collection($coupons));
    }

    /**
     * @group Admin Coupons
     *
     * كوبون واحد بالتفصيل.
     *
     * @authenticated
     *
     * @urlParam coupon int required معرف الكوبون.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{},"errors":[]}
     * @response 404 scenario="غير موجود"
     */
    public function show(Coupon $coupon): JsonResponse
    {
        return ApiResponse::success(new CouponResource($coupon->load(['owner:id,name', 'store:id,name'])));
    }

    /**
     * @group Admin Coupons
     *
     * إنشاء كوبون جديد (عام أو شخصي لمستخدم).
     *
     * @authenticated
     *
     * @bodyParam code string required كود الكوبون (فريد، أحرف/أرقام).
     * @bodyParam type string required percentage|fixed|free_shipping.
     * @bodyParam value int required القيمة: نسبة (bps: 1000 = 10%) أو مبلغ (minor units) حسب النوع.
     * @bodyParam min_subtotal string nullable المجموع الأدنى (قيمة رئيسية، مثل "50.000").
     * @bodyParam max_uses integer nullable إجمالي الاستخدامات.
     * @bodyParam uses_per_user integer nullable استخدامات لكل مستخدم.
     * @bodyParam store_id integer nullable نطاق متجر معيّن.
     * @bodyParam category_id integer nullable نطاق فئة.
     * @bodyParam product_id integer nullable نطاق منتج.
     * @bodyParam user_id integer nullable مخصص لمستخدم (كوبون شخصي).
     * @bodyParam starts_at string nullable تاريخ البداية (Y-m-d).
     * @bodyParam ends_at string nullable تاريخ النهاية (Y-m-d).
     * @bodyParam description string nullable وصف.
     *
     * @response 201 scenario="أُنشئ" {"data":{"id":1,"code":"WELCOME10"},"meta":{},"errors":[]}
     * @response 422 scenario="بيانات غير صالحة"
     */
    public function store(UpsertCouponRequest $request): JsonResponse
    {
        $coupon = $this->saveCoupon($request, null);

        return ApiResponse::success(new CouponResource($coupon->load(['owner:id,name', 'store:id,name'])), [], 201);
    }

    /**
     * @group Admin Coupons
     *
     * تحديث كوبون (الكود والقيود الزمنية تُحدَّث، الكود نفسه لا يتغير).
     *
     * @authenticated
     *
     * @urlParam coupon int required معرف الكوبون.
     *
     * @response 200 scenario="حُدِّث" {"data":{},"meta":{},"errors":[]}
     * @response 422 scenario="بيانات غير صالحة"
     */
    public function update(UpsertCouponRequest $request, Coupon $coupon): JsonResponse
    {
        $updated = $this->saveCoupon($request, $coupon);

        return ApiResponse::success(new CouponResource($updated->load(['owner:id,name', 'store:id:name'])));
    }

    /**
     * @group Admin Coupons
     *
     * تفعيل/إيقاف كوبون.
     *
     * @authenticated
     *
     * @urlParam coupon int required معرف الكوبون.
     * @bodyParam is_active boolean required الحالة المطلوبة.
     *
     * @response 200 scenario="حُدِّث" {"data":{},"meta":{},"errors":[]}
     */
    public function toggle(Request $request, Coupon $coupon): JsonResponse
    {
        $data = $request->validate(['is_active' => ['required', 'boolean']]);

        $coupon->update(['is_active' => (bool) $data['is_active']]);

        return ApiResponse::success(new CouponResource($coupon->load(['owner:id,name', 'store:id,name'])));
    }

    /**
     * @group Admin Coupons
     *
     * حذف كوبون (استخداماته السابقة تبقى مرصودة في `orders.coupon_code`).
     *
     * @authenticated
     *
     * @urlParam coupon int required معرف الكوبون.
     *
     * @response 200 scenario="حُذف" {"data":{},"meta":{},"errors":[]}
     */
    public function destroy(Coupon $coupon): JsonResponse
    {
        $coupon->delete();

        return ApiResponse::success(['deleted' => true]);
    }

    /**
     * @return Coupon
     */
    private function saveCoupon(UpsertCouponRequest $request, ?Coupon $coupon): Coupon
    {
        $data = $request->validated();

        $type = $data['type'];
        $value = (int) $data['value'];
        $minSubtotal = ((string) ($data['min_subtotal'] ?? '')) !== ''
            ? (int) round(((float) $data['min_subtotal']) * 1000)
            : 0;

        if ($type === Coupon::TYPE_PERCENTAGE) {
            if ($value < 1 || $value > 5000) {
                throw new ApiException(ErrorCode::VALIDATION_ERROR, 'النسبة يجب أن تكون بين 0.1% و50%.');
            }
        } elseif ($type === Coupon::TYPE_FIXED && $value < 1) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'قيمة الخصم الثابت يجب أن تكون أكبر من صفر.');
        }

        // نطاقات متعارضة: منتج + فئة معًا لا معنى لها.
        if (($data['product_id'] ?? null) !== null && ($data['category_id'] ?? null) !== null) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'لا يمكن التقييد بمنتج وفئة في آنٍ واحد.');
        }

        $attributes = [
            'code' => strtoupper(trim($data['code'])),
            'type' => $type,
            'value_bps' => $type === Coupon::TYPE_PERCENTAGE ? $value : null,
            'value_minor' => $type === Coupon::TYPE_FIXED ? $value : 0,
            'min_subtotal_minor' => $minSubtotal,
            'max_uses' => $data['max_uses'] ?? null,
            'uses_per_user' => $data['uses_per_user'] ?? null,
            'store_id' => $data['store_id'] ?? null,
            'category_id' => $data['category_id'] ?? null,
            'product_id' => $data['product_id'] ?? null,
            'user_id' => $data['user_id'] ?? null,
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
