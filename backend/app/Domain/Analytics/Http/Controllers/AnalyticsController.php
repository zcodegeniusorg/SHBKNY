<?php

namespace App\Domain\Analytics\Http\Controllers;

use App\Domain\Analytics\Http\Requests\CollectAnalyticsRequest;
use App\Http\Controllers\Controller;
use App\Support\Analytics\Analytics;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;

class AnalyticsController extends Controller
{
    /**
     * @group Analytics
     *
     * جمع حدث تحليلي (عام — بدون مصادقة إلزامية).
     *
     * نقطة جمع الأحداث من الواجهات (قسم 97). الحدث لا يُدخل مباشرة؛ يُجزَّأ إلى
     * Job غير متزامن [2.5] ثم يُكتب في `analytics_events`، والاستجابة 202 تعني
     * القبول والتأجيل وليس الكتابة الفورية. الأنواع المقبولة: product_view,
     * store_view, influencer_view, search, banner_impression, banner_click,
     * add_to_cart, remove_from_cart, checkout_started, purchase, refund,
     * affiliate_click, follow, unfollow, favorite, review.
     *
     * @bodyParam type string required نوع الحدث من القائمة أعلاه. Example: product_view
     * @bodyParam session_id string اختياري معرّف جلسة العميل (ثابت عبر الجلسة). Example: 9df2a1c4-b12c-4f6e-8a90-1122aa
     * @bodyParam device string اختياري وصف الجهاز/المتصفح. Example: web
     * @bodyParam payload object اختياري بيانات إضافية (حتى 32 مفتاحًا). Example: {"product_slug":"macbook-air","qty":1}
     *
     * @response 202 scenario="تم القبول" {"data":{},"meta":{},"errors":[]}
     * @response 422 scenario="نوع غير معروف" {"data":null,"meta":{},"errors":[{"code":"VALIDATION_ERROR","message":"The given data was invalid.","details":{"type":["نوع الحدث غير معروف."]}}]}
     */
    public function collect(CollectAnalyticsRequest $request): JsonResponse
    {
        Analytics::track(
            $request->string('type')->toString(),
            $request->input('payload', []),
            $request->filled('session_id') ? $request->string('session_id')->toString() : null,
            $request->filled('device') ? $request->string('device')->toString() : null,
            $request->ip(),
            $request->user(),
        );

        return ApiResponse::success(null, [], 202);
    }
}
