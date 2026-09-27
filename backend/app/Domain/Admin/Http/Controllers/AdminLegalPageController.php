<?php

namespace App\Domain\Admin\Http\Controllers;

use App\Domain\Admin\Http\Requests\UpdateLegalPagesRequest;
use App\Domain\Admin\Http\Resources\LegalPageResource;
use App\Domain\Admin\Support\AdminFilters;
use App\Http\Controllers\Controller;
use App\Models\LegalPage;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminLegalPageController extends Controller
{
    /**
     * @group Admin
     *
     * قائمة الصفحات القانونية (للوحات الإدارية فقط).
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     * @queryParam is_active boolean تصفية حسب التفعيل (0|1).
     * @queryParam search string بحث في المفتاح أو العنوان.
     *
     * @response 200 scenario="تم" {"data":[{"key":"terms","title":"الشروط والأحكام","content":"...","is_active":true,"updated_at":"2026-09-15T00:00:00+00:00"}],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $query = LegalPage::query();

        AdminFilters::boolean($query, $request, 'is_active');
        AdminFilters::search($query, $request->query('search'), ['key', 'title']);

        $pages = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(LegalPageResource::collection($pages));
    }

    /**
     * @group Admin
     *
     * تحديث أو إنشاء الصفحات القانونية بشكل مجمّع (upsert بالمفتاح) (للوحات الإدارية فقط).
     *
     * @bodyParam legal_pages object[] required قائمة الصفحات.
     * @bodyParam legal_pages[].key string required مفتاح فريد (terms|privacy-policy|...).
     * @bodyParam legal_pages[].title string required العنوان.
     * @bodyParam legal_pages[].content string required المحتوى.
     * @bodyParam legal_pages[].is_active boolean required حالة النشر.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{"keys":["terms"],"updated":1},"errors":[]}
     */
    public function update(UpdateLegalPagesRequest $request): JsonResponse
    {
        $keys = [];

        foreach ($request->validated('legal_pages') as $item) {
            LegalPage::set(
                $item['key'],
                $item['title'],
                $item['content'],
                (bool) $item['is_active'],
                (int) ($item['version'] ?? 1),
                (bool) ($item['is_mandatory'] ?? false),
            );

            $keys[] = $item['key'];
        }

        AuditService::log('admin.legal_pages.update', LegalPage::class, [], ['keys' => $keys], 'admin');

        return ApiResponse::success(null, ['keys' => $keys, 'updated' => count($keys)]);
    }
}
