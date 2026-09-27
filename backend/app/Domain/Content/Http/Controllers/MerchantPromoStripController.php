<?php

namespace App\Domain\Content\Http\Controllers;

use App\Domain\Content\Http\Requests\PromoStripRequest;
use App\Domain\Content\Http\Resources\PromoStripResource;
use App\Http\Controllers\Controller;
use App\Models\PromoStrip;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * إدارة شرائط ترويج متجر التاجر الحالي (تظهر في صفحة المتجر العامة).
 */
class MerchantPromoStripController extends Controller
{
    private function currentStore(Request $request): Store
    {
        $store = $request->user()->store;

        abort_unless($store !== null, 404);

        return $store;
    }

    /**
     * @group Store Promo Strips
     *
     * قائمة شرائط ترويج متجر التاجر الحالي.
     *
     * @authenticated
     *
     * @queryParam sort string ترتيب: newest|oldest (افتراضي newest).
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $store = $this->currentStore($request);

        $query = $store->promoStrips()->getQuery();

        $sort = $request->query('sort', 'newest');
        match ($sort) {
            'oldest' => $query->oldest('id'),
            default => $query->latest('id'),
        };

        $strips = $query->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(PromoStripResource::collection($strips));
    }

    /**
     * @group Store Promo Strips
     *
     * عرض شريط ترويجي واحد من متجر التاجر الحالي.
     *
     * @authenticated
     *
     * @urlParam promoStrip int required معرّف الشريط.
     *
     * @response 200 scenario="تم" {"data":{"id":3,"store_id":1,"text_ar":"توصيل مجاني للطلبات فوق 500 ج.م","text_en":"Free shipping over 500","icon":"mdi-truck-fast-outline","link":"/products","is_active":true,"sort_order":1,"starts_at":"2026-09-27T09:00:00+03:00","ends_at":"2026-10-04T09:00:00+03:00","created_at":"2026-09-20T09:00:00+03:00","updated_at":"2026-09-27T09:00:00+03:00"},"meta":{},"errors":[]}
     */
    public function show(Request $request, int $promoStrip): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var PromoStrip|null $promoStrip */
        $promoStrip = $store->promoStrips()->findOrFail($promoStrip);

        return ApiResponse::success(new PromoStripResource($promoStrip));
    }

    /**
     * @group Store Promo Strips
     *
     * إنشاء شريط ترويجي لمتجر التاجر الحالي.
     *
     * @authenticated
     *
     * @bodyParam text_ar string required نص الرسالة بالعربية.
     * @bodyParam text_en string نص الرسالة بالإنجليزية.
     * @bodyParam icon string اسم أيقونة MDI (مثال: mdi-sale-outline).
     * @bodyParam link string الرابط عند الضغط.
     * @bodyParam is_active boolean إظهار الشريط.
     * @bodyParam sort_order integer ترتيب العرض.
     * @bodyParam starts_at datetime|null تاريخ بداية العرض (اختياري).
     * @bodyParam ends_at datetime|null تاريخ نهاية العرض (اختياري).
     *
     * @response 201 scenario="تم" {"data":{"id":3,"store_id":1,"text_ar":"توصيل مجاني للطلبات فوق 500 ج.م","text_en":"Free shipping over 500","icon":"mdi-truck-fast-outline","link":"/products","is_active":true,"sort_order":1,"starts_at":"2026-09-27T09:00:00+03:00","ends_at":"2026-10-04T09:00:00+03:00","created_at":"2026-09-20T09:00:00+03:00","updated_at":"2026-09-27T09:00:00+03:00"},"meta":{},"errors":[]}
     */
    public function store(PromoStripRequest $request): JsonResponse
    {
        $store = $this->currentStore($request);
        $data = $request->validated();

        $strip = PromoStrip::create([
            'store_id' => $store->id,
            'text_ar' => $data['text_ar'],
            'text_en' => $data['text_en'] ?? null,
            'icon' => $data['icon'] ?? null,
            'link' => $data['link'] ?? null,
            'is_active' => (bool) ($data['is_active'] ?? true),
            'sort_order' => (int) ($data['sort_order'] ?? 0),
            'starts_at' => $data['starts_at'] ?? null,
            'ends_at' => $data['ends_at'] ?? null,
        ]);

        return ApiResponse::success(new PromoStripResource($strip), [], 201);
    }

    /**
     * @group Store Promo Strips
     *
     * تعديل شريط ترويجي من متجره.
     *
     * @authenticated
     *
     * @urlParam promoStrip int required معرّف الشريط.
     *
     * @bodyParam text_ar string نص الرسالة بالعربية.
     * @bodyParam text_en string نص الرسالة بالإنجليزية.
     * @bodyParam icon string اسم أيقونة MDI.
     * @bodyParam link string الرابط عند الضغط.
     * @bodyParam is_active boolean إظهار الشريط.
     * @bodyParam sort_order integer ترتيب العرض.
     * @bodyParam starts_at datetime|null تاريخ بداية العرض.
     * @bodyParam ends_at datetime|null تاريخ نهاية العرض.
     *
     * @response 200 scenario="تم" {"data":{"id":3,"store_id":1,"text_ar":"توصيل مجاني للطلبات فوق 500 ج.م","text_en":"Free shipping over 500","icon":"mdi-truck-fast-outline","link":"/products","is_active":true,"sort_order":1,"starts_at":"2026-09-27T09:00:00+03:00","ends_at":"2026-10-04T09:00:00+03:00","created_at":"2026-09-20T09:00:00+03:00","updated_at":"2026-09-27T09:00:00+03:00"},"meta":{},"errors":[]}
     */
    public function update(PromoStripRequest $request, int $promoStrip): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var PromoStrip|null $promoStrip */
        $promoStrip = $store->promoStrips()->findOrFail($promoStrip);

        $data = $request->validated();

        $promoStrip->fill(collect($data)->only([
            'text_ar', 'text_en', 'icon', 'link', 'is_active', 'sort_order', 'starts_at', 'ends_at',
        ])->toArray());

        $promoStrip->save();

        return ApiResponse::success(new PromoStripResource($promoStrip));
    }

    /**
     * @group Store Promo Strips
     *
     * حذف شريط ترويجي من متجره.
     *
     * @authenticated
     *
     * @urlParam promoStrip int required معرّف الشريط.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{},"errors":[]}
     */
    public function destroy(Request $request, int $promoStrip): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var PromoStrip|null $promoStrip */
        $promoStrip = $store->promoStrips()->findOrFail($promoStrip);

        $promoStrip->delete();

        return ApiResponse::success();
    }

    /**
     * @group Store Promo Strips
     *
     * نسخ شريط ترويجي من متجره إلى مسودة (is_active=false).
     *
     * @authenticated
     *
     * @urlParam promoStrip int required معرّف الشريط.
     *
     * @response 201 scenario="تم" {"data":{"id":4,"store_id":1,"text_ar":"توصيل مجاني للطلبات فوق 500 ج.م","text_en":"Free shipping over 500","icon":"mdi-truck-fast-outline","link":"/products","is_active":false,"sort_order":1,"starts_at":"2026-09-27T09:00:00+03:00","ends_at":"2026-10-04T09:00:00+03:00","created_at":"2026-09-20T09:00:00+03:00","updated_at":"2026-09-27T09:00:00+03:00"},"meta":{},"errors":[]}
     */
    public function duplicate(Request $request, int $promoStrip): JsonResponse
    {
        $store = $this->currentStore($request);

        /** @var PromoStrip|null $promoStrip */
        $promoStrip = $store->promoStrips()->findOrFail($promoStrip);

        $copy = PromoStrip::create([
            'store_id' => $store->id,
            'text_ar' => $promoStrip->text_ar,
            'text_en' => $promoStrip->text_en,
            'icon' => $promoStrip->icon,
            'link' => $promoStrip->link,
            'is_active' => false,
            'sort_order' => (int) $promoStrip->sort_order,
            'starts_at' => $promoStrip->starts_at,
            'ends_at' => $promoStrip->ends_at,
        ]);

        return ApiResponse::success(new PromoStripResource($copy), [], 201);
    }
}
