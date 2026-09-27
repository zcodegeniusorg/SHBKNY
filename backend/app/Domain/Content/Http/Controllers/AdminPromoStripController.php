<?php

namespace App\Domain\Content\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Content\Http\Requests\PromoStripRequest;
use App\Domain\Content\Http\Resources\PromoStripResource;
use App\Http\Controllers\Controller;
use App\Models\PromoStrip;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminPromoStripController extends Controller
{
    /**
     * @group Admin Content
     *
     * قائمة شرائط ترويج المنصة (التي لا تخص متجرًا — تظهر أعلى الصفحة الرئيسية).
     *
     * @queryParam search string بحث في النص العربي/الإنجليزي.
     * @queryParam is_active int 0|1 تصفية حسب الحالة.
     * @queryParam sort string ترتيب: newest|oldest (افتراضي newest).
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $query = PromoStrip::query()->platform();

        AdminFilters::search($query, $request->query('search'), ['text_ar', 'text_en']);
        AdminFilters::boolean($query, $request, 'home_promo_strips.is_active');

        $sort = $request->query('sort', 'newest');
        match ($sort) {
            'oldest' => $query->oldest('id'),
            default => $query->latest('id'),
        };

        $strips = $query->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(PromoStripResource::collection($strips));
    }

    /**
     * @group Admin Content
     *
     * إنشاء شريط ترويجي للمنصة (أعلى الصفحة الرئيسية).
     *
     * @bodyParam text_ar string required نص الرسالة بالعربية.
     * @bodyParam text_en string نص الرسالة بالإنجليزية.
     * @bodyParam icon string اسم أيقونة MDI (مثال: mdi-truck-fast-outline).
     * @bodyParam link string الرابط عند الضغط (مسار داخلي أو رابط خارجي).
     * @bodyParam is_active boolean إظهار الشريط.
     * @bodyParam sort_order integer ترتيب العرض.
     * @bodyParam starts_at datetime|null تاريخ بداية العرض (اختياري).
     * @bodyParam ends_at datetime|null تاريخ نهاية العرض (اختياري).
     *
     * @response 201 scenario="تم" {"data":{"id":3,"store_id":null,"text_ar":"توصيل مجاني للطلبات فوق 500 ج.م","text_en":"Free shipping over 500","icon":"mdi-truck-fast-outline","link":"/products","is_active":true,"sort_order":1,"starts_at":"2026-09-27T09:00:00+03:00","ends_at":"2026-10-04T09:00:00+03:00","created_at":"2026-09-20T09:00:00+03:00","updated_at":"2026-09-27T09:00:00+03:00"},"meta":{},"errors":[]}
     */
    public function store(PromoStripRequest $request): JsonResponse
    {
        $data = $request->validated();

        $strip = PromoStrip::create([
            'store_id' => null,
            'text_ar' => $data['text_ar'],
            'text_en' => $data['text_en'] ?? null,
            'icon' => $data['icon'] ?? null,
            'link' => $data['link'] ?? null,
            'is_active' => (bool) ($data['is_active'] ?? true),
            'sort_order' => (int) ($data['sort_order'] ?? 0),
            'starts_at' => $data['starts_at'] ?? null,
            'ends_at' => $data['ends_at'] ?? null,
        ]);

        AuditService::log('admin.home_promo_strips.create', $strip, [], $strip->toArray(), 'admin');

        return ApiResponse::success(new PromoStripResource($strip), [], 201);
    }

    /**
     * @group Admin Content
     *
     * تعديل شريط ترويجي للمنصة.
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
     * @response 200 scenario="تم" {"data":{"id":3,"store_id":null,"text_ar":"توصيل مجاني للطلبات فوق 500 ج.م","text_en":"Free shipping over 500","icon":"mdi-truck-fast-outline","link":"/products","is_active":true,"sort_order":1,"starts_at":"2026-09-27T09:00:00+03:00","ends_at":"2026-10-04T09:00:00+03:00","created_at":"2026-09-20T09:00:00+03:00","updated_at":"2026-09-27T09:00:00+03:00"},"meta":{},"errors":[]}
     */
    public function update(PromoStripRequest $request, PromoStrip $promoStrip): JsonResponse
    {
        abort_unless($promoStrip->store_id === null, 404);

        $data = $request->validated();
        $original = $promoStrip->only(array_keys($data));

        $promoStrip->fill(collect($data)->only([
            'text_ar', 'text_en', 'icon', 'link', 'is_active', 'sort_order', 'starts_at', 'ends_at',
        ])->toArray());

        $promoStrip->save();

        AuditService::log('admin.home_promo_strips.update', $promoStrip, $original, $promoStrip->toArray(), 'admin');

        return ApiResponse::success(new PromoStripResource($promoStrip));
    }

    /**
     * @group Admin Content
     *
     * حذف شريط ترويجي للمنصة.
     *
     * @urlParam promoStrip int required معرّف الشريط.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{},"errors":[]}
     */
    public function destroy(PromoStrip $promoStrip): JsonResponse
    {
        abort_unless($promoStrip->store_id === null, 404);

        AuditService::log('admin.home_promo_strips.delete', $promoStrip, $promoStrip->toArray(), [], 'admin');

        $promoStrip->delete();

        return ApiResponse::success();
    }

    /**
     * @group Admin Content
     *
     * نسخ شريط ترويجي إلى مسودة (is_active=false).
     *
     * @urlParam promoStrip int required معرّف الشريط.
     *
     * @response 201 scenario="تم" {"data":{"id":4,"store_id":null,"text_ar":"توصيل مجاني للطلبات فوق 500 ج.م","text_en":"Free shipping over 500","icon":"mdi-truck-fast-outline","link":"/products","is_active":false,"sort_order":1,"starts_at":"2026-09-27T09:00:00+03:00","ends_at":"2026-10-04T09:00:00+03:00","created_at":"2026-09-20T09:00:00+03:00","updated_at":"2026-09-27T09:00:00+03:00"},"meta":{},"errors":[]}
     */
    public function duplicate(PromoStrip $promoStrip): JsonResponse
    {
        abort_unless($promoStrip->store_id === null, 404);

        $copy = PromoStrip::create([
            'store_id' => null,
            'text_ar' => $promoStrip->text_ar,
            'text_en' => $promoStrip->text_en,
            'icon' => $promoStrip->icon,
            'link' => $promoStrip->link,
            'is_active' => false,
            'sort_order' => (int) $promoStrip->sort_order,
            'starts_at' => $promoStrip->starts_at,
            'ends_at' => $promoStrip->ends_at,
        ]);

        AuditService::log('admin.home_promo_strips.copy', $copy, [], [
            'source_promo_strip_id' => $promoStrip->id,
            'text_ar' => $copy->text_ar,
            'is_active' => false,
        ], 'admin');

        return ApiResponse::success(new PromoStripResource($copy), [], 201);
    }
}
