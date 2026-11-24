<?php

namespace App\Domain\Content\Http\Controllers;

use App\Domain\Content\Http\Resources\PublicSettingResource;
use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicSettingsController extends Controller
{
    /**
     * @group Content
     *
     * الإعدادات العامة المسموح بعرضها للعملاء (عام — بدون مصادقة).
     *
     * تعيد كل إعداد يحمل `is_public = true`، مع تصفية اختيارية بالمجموعة.
     * تُدار قيمها من لوحة الأدمن (Admin → Settings) وتُخزَّن بتاگ `settings`
     * فتُفرَّغ تلقائيًا عند أي تعديل.
     *
     * @queryParam group string المجموعة (general|billing|...).
     *
     * @response 200 scenario="تم" {"data":[{"key":"site.logo_url","value":"storage/site/logo.png","group":"general"}],"meta":{},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $settings = Setting::allCached()
            ->filter(fn (Setting $s): bool => $s->is_public)
            ->when(
                $request->query('group'),
                fn ($collection) => $collection->where('group', $request->query('group')),
            )
            ->sortBy('key')
            ->values();

        return ApiResponse::success(PublicSettingResource::collection($settings)->resolve());
    }
}
