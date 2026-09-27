<?php

namespace App\Domain\Content\Http\Controllers;

use App\Domain\Catalog\Http\Resources\BrandResource;
use App\Domain\Content\Http\Resources\BannerResource;
use App\Domain\Content\Http\Resources\PromoStripResource;
use App\Domain\Content\Services\HomeService;
use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\Brand;
use App\Models\PromoStrip;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;

class HomeController extends Controller
{
    /**
     * @group Content
     *
     * الصفحة الرئيسية: الأقسام + بانرات المنصة + الشرائط الترويجية + العلامات التجارية (عام — بدون مصادقة).
     *
     * `data` يحمل الأقسام النشطة فقط مرتّبة حسب إعداد الإدارة؛ كل قسم يحمل نوعه
     * وعناصره المُنضّبة (المنتجات/المتاجر/التصنيفات النشطة فقط، والمحتوى
     * المخصص للأقسام مثل المزايا). `meta.banners` يضم بانرات المنصة النشطة،
     * و `meta.promo_strips` شرائط المنصة النشطة داخل نافذة العرض الزمنية
     * (`starts_at`/`ends_at`) مرتّبة بـ`sort_order`، و `meta.brands` أبرز العلامات
     * التجارية. نتيجة `data` مُخزَّنة بتاغات `home`/`products`/`stores`/`categories`
     * وتُفرَّغ تلقائيًا عند تعديل أي منها؛ أما `meta` فتُقرأ مباشرة من قاعدة البيانات.
     *
     * @response 200 scenario="تم" {"data":[{"slug":"categories"}],"meta":{"banners":[],"promo_strips":[],"brands":[]},"errors":[]}
     */
    public function index(HomeService $home): JsonResponse
    {
        $banners = Banner::query()
            ->active()
            ->platform()
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get();

        $promoStrips = PromoStrip::query()
            ->active()
            ->platform()
            ->current()
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get();

        $brands = Brand::query()
            ->active()
            ->orderBy('name')
            ->limit(30)
            ->get();

        return ApiResponse::success(
            $home->getSections(),
            [
                'banners' => BannerResource::collection($banners)->resolve(),
                'promo_strips' => PromoStripResource::collection($promoStrips)->resolve(),
                'brands' => BrandResource::collection($brands)->resolve(),
            ],
        );
    }
}
