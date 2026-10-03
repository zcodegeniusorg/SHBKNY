<?php

namespace App\Domain\Influencers\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use App\Support\Influencers\PromoterCard;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * عرض المشاهير الذين روّجوا لمتجر التاجر أو منتجاته (نطاق 5.1 — قسم 50).
 *
 * المصدر: `TrackingLink` — نفس المصدر الذي تعرضه بطاقة المتجر وبطاقة المنتج.
 * التاجر يرى فقط ولا يستطيع الإضافة أو الحذف أو أي تعديل.
 *
 * العزل: `authorize('view', $store)` — صاحب المتجر أو عضو فيه فقط.
 */
class MerchantInfluencerController extends Controller
{
    /**
     * قائمة المشاهير المروّجين: أنشأوا TrackingLink لهذا المتجر أو منتجاته.
     * مكرّر من `Store::promoters()` لكن مع إضافة promoters منتجات المتجر أيضاً.
     */
    public function index(Request $request, Store $store): JsonResponse
    {
        $this->authorize('view', $store);

        /*
         * نجلب كل TrackingLinks المرتبطة بالمتجر مباشرةً أو عبر منتجاته،
         * ثم نُزيل التكرار بـinfluencer_id حتى لا يظهر المشهور مرتين
         * لو أنشأ رابطين (للمتجر + لمنتج).
         */
        $storeLinks = $store->promoters()->with('influencer.user')->get();

        $productLinks = $store->products()
            ->with(['promoters.influencer.user'])
            ->get()
            ->pluck('promoters')
            ->flatten();

        $all = $storeLinks->concat($productLinks)
            ->filter(fn ($link) => $link->influencer !== null)
            ->unique('influencer_id')
            ->values();

        $promoters = $all->map(fn ($link) => PromoterCard::make($link));

        return ApiResponse::success($promoters);
    }
}
