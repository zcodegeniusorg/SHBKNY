<?php

namespace App\Domain\Admin\Http\Controllers;

use App\Domain\Admin\Http\Requests\UpdateFeatureFlagsRequest;
use App\Domain\Admin\Http\Resources\FeatureFlagResource;
use App\Domain\Admin\Support\AdminFilters;
use App\Http\Controllers\Controller;
use App\Models\FeatureFlag;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminFeatureFlagController extends Controller
{
    /**
     * @group Admin
     *
     * قائمة مفاتيح الميزات مع فلاتر (للوحات الإدارية فقط).
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     * @queryParam is_enabled boolean تصفية حسب التفعيل (0|1).
     * @queryParam search string بحث في المفتاح أو الاسم أو الوصف.
     *
     * @response 200 scenario="تم" {"data":[{"key":"user.registration","name":"التسجيل مفتوح","description":null,"is_enabled":true}],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $query = FeatureFlag::query();

        AdminFilters::boolean($query, $request, 'is_enabled', 'is_enabled');
        AdminFilters::search($query, $request->query('search'), ['key', 'name', 'description']);

        $flags = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(FeatureFlagResource::collection($flags));
    }

    /**
     * @group Admin
     *
     * تحديث أو إنشاء مفاتيح الميزات بشكل مجمّع (upsert بالمفتاح) (للوحات الإدارية فقط).
     *
     * @bodyParam feature_flags object[] required قائمة الميزات.
     * @bodyParam feature_flags[].key string required مفتاح فريد بصيغة (a-z, 0-9, ._-).
     * @bodyParam feature_flags[].name string required الاسم المعروض.
     * @bodyParam feature_flags[].description string|null الوصف.
     * @bodyParam feature_flags[].is_enabled boolean required حالة التفعيل.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{"keys":["user.registration"],"updated":1},"errors":[]}
     */
    public function update(UpdateFeatureFlagsRequest $request): JsonResponse
    {
        $keys = [];

        foreach ($request->validated('feature_flags') as $item) {
            FeatureFlag::set(
                $item['key'],
                $item['name'],
                (bool) $item['is_enabled'],
                $item['description'] ?? null,
            );

            $keys[] = $item['key'];
        }

        AuditService::log('admin.feature_flags.update', FeatureFlag::class, [], ['keys' => $keys], 'admin');

        return ApiResponse::success(null, ['keys' => $keys, 'updated' => count($keys)]);
    }
}
