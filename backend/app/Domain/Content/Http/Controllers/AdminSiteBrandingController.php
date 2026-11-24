<?php

namespace App\Domain\Content\Http\Controllers;

use App\Domain\Content\Http\Requests\UpdateSiteBrandingRequest;
use App\Domain\Content\Support\SiteBrandingStorage;
use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\Api\ApiResponse;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

/**
 * هوية المنصة (الصور + النصوص العامة): يُدار من لوحة الإشراف ويظهر
 * للعملاء عبر `GET /api/v1/settings` (كل مفاتيحها `is_public = true`).
 *
 * المفاتيح الثابتة: `site.logo_url` (الشعار)، `site.hero_background_url`
 * (خلفية الـHero)، `site.deals_banner_url` (صورة بانر العروض)،
 * `site.cta_store_image_url` و`site.cta_marketer_image_url` (بطاقتا
 * الدعوة) + مفاتيح نصية لبطاقات/Banner العروض.
 */
class AdminSiteBrandingController extends Controller
{
    /**
     * المفتاح → اسم حقل الصورة المرفوع.
     *
     * @var array<string, string>
     */
    private const array IMAGE_KEYS = [
        'site.logo_url' => 'logo',
        'site.hero_background_url' => 'hero_background_image',
        'site.deals_banner_url' => 'deals_banner_image',
        'site.cta_store_image_url' => 'cta_store_image',
        'site.cta_marketer_image_url' => 'cta_marketer_image',
    ];

    /**
     * المفاتيح النصية القابلة للتعديل من نفس النموذج.
     *
     * @var string[]
     */
    private const array TEXT_KEYS = [
        'site.deals_title',
        'site.deals_subtitle',
        'site.cta_store_title',
        'site.cta_store_subtitle',
        'site.cta_store_action',
        'site.cta_marketer_title',
        'site.cta_marketer_subtitle',
        'site.cta_marketer_action',
    ];

    /**
     * @group Admin
     *
     * عرض هوية المنصة الحالية (للوحات الإدارية فقط) — صور ونصوص.
     *
     * @response 200 scenario="تم" {"data":{"logo_url":null,"hero_background_url":null,"deals_banner_url":null,"cta_store_image_url":null,"cta_marketer_image_url":null,"deals_title":null,"meta":{},"errors":[]}
     */
    public function show(): JsonResponse
    {
        return ApiResponse::success($this->publicPayload());
    }

    /**
     * @group Admin
     *
     * تحديث هوية المنصة (للوحات الإدارية فقط): شعار المنصة، خلفية الـHero،
     * بانر العروض، وبطاقتا الدعوة (متجر/مسوّق) — صور + نصوص.
     *
     * بعد الحفظ تظهر القيم مباشرة في `GET /api/v1/settings`
     * (cache tag `settings` يُفرَّغ تلقائيًا عند أي تعديل).
     *
     * @bodyParam logo file شعار المنصة (PNG شفاف مفضَّل).
     * @bodyParam logo_remove boolean حذف الشعار (تعود الواجهة للـfallback).
     * @bodyParam hero_background_image file خلفية الـHero الرئيسية.
     * @bodyParam hero_background_image_remove boolean حذف خلفية الـHero.
     * @bodyParam deals_banner_image file صورة بانر عروض اليوم.
     * @bodyParam deals_banner_image_remove boolean حذف صورة بانر العروض.
     * @bodyParam cta_store_image file صورة بطاقة «أنشئ متجرك».
     * @bodyParam cta_store_image_remove boolean حذف صورة بطاقة المتجر.
     * @bodyParam cta_marketer_image file صورة بطاقة «انضم كمسوّق».
     * @bodyParam cta_marketer_image_remove boolean حذف صورة بطاقة المسوّق.
     * @bodyParam deals_title string|null عنوان بانر العروض.
     * @bodyParam deals_subtitle string|null وصف بانر العروض.
     * @bodyParam cta_store_title string|null عنوان بطاقة المتجر.
     * @bodyParam cta_store_subtitle string|null وصف بطاقة المتجر.
     * @bodyParam cta_store_action string|null نص زر بطاقة المتجر.
     * @bodyParam cta_marketer_title string|null عنوان بطاقة المسوّق.
     * @bodyParam cta_marketer_subtitle string|null وصف بطاقة المسوّق.
     * @bodyParam cta_marketer_action string|null نص زر بطاقة المسوّق.
     *
     * @response 200 scenario="تم" {"data":{"logo_url":"...","meta":{},"errors":[]}
     * @response 422 scenario="البيانات غير صحيحة"
     */
    public function update(UpdateSiteBrandingRequest $request): JsonResponse
    {
        $changedKeys = [];

        // الصور: ملف جديد → مسار تخزين + حذف القديم. طلب حذف → حذف الملف.
        foreach (self::IMAGE_KEYS as $key => $fileKey) {
            $removeKey = $fileKey.'_remove';

            if ($request->hasFile($fileKey)) {
                $oldPath = Setting::allCached()->get($key)?->value;
                Setting::set($key, SiteBrandingStorage::replace($request->file($fileKey), $oldPath), 'general', true);
            } elseif ($request->boolean($removeKey)) {
                $oldPath = Setting::allCached()->get($key)?->value;
                SiteBrandingStorage::delete($oldPath);
                Setting::set($key, null, 'general', true);
            } else {
                continue; // بلا ملف وبلا طلب حذف → اترك القيمة الحالية
            }

            $changedKeys[] = $key;
        }

        // النصوص: غير موجودة → بلا تغيير. فارغة → احذف المفتاح
        // (الواجهة ترجع نصّها الافتراضي). غير فارغة → احفظ.
        foreach (self::TEXT_KEYS as $key) {
            if (! array_key_exists($key, $request->validated())) {
                continue;
            }

            $value = trim((string) $request->input($key));

            if ($value === '') {
                Setting::query()->where('key', $key)->delete();
            } else {
                Setting::set($key, $value, 'general', true);
            }

            $changedKeys[] = $key;
        }

        AuditService::log('admin.site_branding.update', Setting::class, [], [
            'keys' => $changedKeys,
        ], 'admin');

        return ApiResponse::success($this->publicPayload());
    }

    /**
     * كل القيم العامة بهوية المنصة (صور كـURLs + نصوص) بنفس الأسماء
     * التي تقرأها الواجهة (logo_url, hero_background_url, ...).
     *
     * @return array<string, mixed>
     */
    private function publicPayload(): array
    {
        $all = Setting::allCached();
        $data = [];

        foreach (self::IMAGE_KEYS as $key => $fileKey) {
            $data[Str::after($key, '.')] = SiteBrandingStorage::url($all->get($key)?->value);
        }

        foreach (self::TEXT_KEYS as $key) {
            $data[Str::after($key, '.')] = $this->stringValue($all->get($key)?->value);
        }

        return $data;
    }

    private function stringValue(mixed $value): ?string
    {
        // cast النموذج يجعل `value` array عند الـhydration — نأخذ أول قيمة.
        if (is_array($value)) {
            $value = reset($value);
        }

        if ($value === null || $value === '') {
            return null;
        }

        return (string) $value;
    }
}
