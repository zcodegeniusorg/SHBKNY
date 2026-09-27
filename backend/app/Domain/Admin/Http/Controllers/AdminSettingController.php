<?php

namespace App\Domain\Admin\Http\Controllers;

use App\Domain\Admin\Http\Requests\UpdateSettingsRequest;
use App\Domain\Admin\Http\Resources\SettingResource;
use App\Domain\Admin\Support\AdminFilters;
use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminSettingController extends Controller
{
    /**
     * @group Admin
     *
     * قائمة الإعدادات مع فلاتر (للوحات الإدارية فقط).
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     * @queryParam group string تصفية حسب المجموعة (general|billing|...).
     * @queryParam is_public boolean تصفية حسب الظهور العام (0|1).
     *
     * @response 200 scenario="تم" {"data":[{"key":"site.name","value":"SHBKNY","group":"general","is_public":true}],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $query = Setting::query();

        if ($request->query('group')) {
            $query->where('group', $request->query('group'));
        }

        AdminFilters::boolean($query, $request, 'is_public', 'is_public');

        $settings = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(SettingResource::collection($settings));
    }

    /**
     * @group Admin
     *
     * تحديث أو إنشاء الإعدادات بشكل مجمّع (upsert بالمفتاح) (للوحات الإدارية فقط).
     *
     * @bodyParam settings object[] required قائمة الإعدادات.
     * @bodyParam settings[].key string required مفتاح فريد بصيغة (a-z, 0-9, ._-).
     * @bodyParam settings[].value mixed|null القيمة.
     * @bodyParam settings[].group string|null المجموعة.
     * @bodyParam settings[].is_public boolean|null الظهور العام.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{"keys":["site.name"],"updated":1},"errors":[]}
     */
    public function update(UpdateSettingsRequest $request): JsonResponse
    {
        $keys = [];

        foreach ($request->validated('settings') as $item) {
            Setting::set(
                $item['key'],
                $item['value'] ?? null,
                $item['group'] ?? 'general',
                (bool) ($item['is_public'] ?? false),
            );

            $keys[] = $item['key'];
        }

        AuditService::log('admin.settings.update', Setting::class, [], ['keys' => $keys], 'admin');

        return ApiResponse::success(null, ['keys' => $keys, 'updated' => count($keys)]);
    }
}
