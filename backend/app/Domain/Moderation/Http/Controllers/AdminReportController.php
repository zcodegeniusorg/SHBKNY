<?php

namespace App\Domain\Moderation\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Moderation\Http\Requests\UpdateReportStatusRequest;
use App\Domain\Moderation\Http\Resources\ReportResource;
use App\Http\Controllers\Controller;
use App\Models\Report;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use App\Support\Moderation\ReportCategory;
use App\Support\Moderation\ReportStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminReportController extends Controller
{
    private const array STATUS_FILTERS = ['open', 'under_review', 'resolved', 'dismissed'];

    /**
     * @group Admin
     *
     * قائمة البلاغات مع فلاتر (للوحات الإدارية فقط).
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     * @queryParam status string تصفية حسب الحالة (open|under_review|resolved|dismissed).
     * @queryParam category string تصفية حسب التصنيف (spam|fraud|abuse|illegal|other).
     * @queryParam entity_type string تصفية حسب نوع الكيان (user).
     * @queryParam search string بحث في الوصف والتعديل التوضيحي.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"entity_type":"user","status":"open","reporter":{"id":1,"name":"..."}}],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $query = Report::query()->with('reporter');

        AdminFilters::inList($query, $request->query('status'), self::STATUS_FILTERS, 'status');
        AdminFilters::inList($query, $request->query('category'), ReportCategory::values(), 'category');

        if ($request->query('entity_type')) {
            $query->where('entity_type', $request->query('entity_type'));
        }

        AdminFilters::search($query, $request->query('search'), ['description', 'moderation_note']);

        $reports = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(ReportResource::collection($reports));
    }

    /**
     * @group Admin
     *
     * عرض بلاغ واحد (للوحات الإدارية فقط).
     *
     * @urlParam report int required معرف البلاغ.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"status":"open","reporter":{"id":1,"name":"..."}},"meta":{},"errors":[]}
     */
    public function show(Report $report): JsonResponse
    {
        $report->load(['reporter', 'resolver', 'reportable']);

        return ApiResponse::success(new ReportResource($report));
    }

    /**
     * @group Admin
     *
     * تحديث حالة البلاغ (للوحات الإدارية فقط).
     *
     * @urlParam report int required معرف البلاغ.
     *
     * @bodyParam status string required الحالة الجديدة (open|under_review|resolved|dismissed).
     * @bodyParam moderation_note string|null ملاحظة توضيحية.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"status":"resolved","moderation_note":"تم الحذف"},"meta":{},"errors":[]}
     */
    public function update(UpdateReportStatusRequest $request, Report $report): JsonResponse
    {
        $before = ['status' => $report->status->value, 'moderation_note' => $report->moderation_note];

        $report->update([
            'status' => $request->validated('status'),
            'moderation_note' => $request->validated('moderation_note') ?? $report->moderation_note,
            'resolved_by' => $request->validated('status') === ReportStatus::Open->value
                ? null
                : $request->user()->id,
        ]);

        AuditService::log('moderation.report.update', $report, $before, [
            'status' => $report->fresh()->status->value,
            'moderation_note' => $report->fresh()->moderation_note,
        ], 'moderation');

        return ApiResponse::success(new ReportResource($report->load('reporter', 'resolver')));
    }
}
