<?php

namespace App\Domain\Moderation\Http\Controllers;

use App\Domain\Moderation\Http\Requests\StoreReportRequest;
use App\Domain\Moderation\Http\Resources\ReportResource;
use App\Http\Controllers\Controller;
use App\Models\Report;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use App\Support\Moderation\ReportStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    /**
     * @group Moderation
     *
     * بلاغ عن محتوى/كيان (المستخدم الحالي المصادق فقط).
     *
     * @bodyParam entity_type string required نوع الكيان (user).
     * @bodyParam entity_id int required معرف الكيان.
     * @bodyParam category string required التصنيف (spam|fraud|abuse|illegal|other).
     * @bodyParam description string|null تفاصيل إضافية.
     *
     * @response 201 scenario="تم" {"data":{"id":1,"entity_type":"user","entity_id":2,"category":"fraud","status":"open"},"meta":{},"errors":[]}
     * @response 422 scenario="البيانات غير صحيحة"
     */
    public function store(StoreReportRequest $request): JsonResponse
    {
        $report = Report::create([
            ...$request->validated(),
            'user_id' => $request->user()->id,
            'status' => ReportStatus::Open,
        ]);

        AuditService::log('user.report.create', $report, [], [
            'entity_type' => $report->entity_type,
            'entity_id' => $report->entity_id,
            'category' => $report->category,
        ], 'moderation');

        return ApiResponse::success(new ReportResource($report), [], 201);
    }

    /**
     * @group Moderation
     *
     * بلاغات المستخدم الحالي.
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     * @queryParam status string تصفية حسب الحالة (open|under_review|resolved|dismissed).
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"status":"open"}],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $reports = Report::query()
            ->where('user_id', $request->user()->id)
            ->when($request->query('status'), fn ($query, string $status) => $query->where('status', $status))
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(ReportResource::collection($reports));
    }
}
