<?php

namespace App\Domain\Admin\Http\Controllers;

use App\Domain\Admin\Http\Resources\AuditLogResource;
use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminAuditController extends Controller
{
    /**
     * @group Admin
     *
     * سجل التدقيق (للوحات الإدارية فقط).
     *
     * @queryParam action string تصفية حسب الحدث (مثل user.register).
     * @queryParam entity_type string تصفية حسب نوع الكيان.
     * @queryParam ref string تصفية حسب المرجع.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"action":"user.register","ref":null}],"meta":{},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $logs = AuditLog::query()
            ->when($request->query('action'), fn ($query, string $action) => $query->where('action', $action))
            ->when($request->query('entity_type'), fn ($query, string $type) => $query->where('entity_type', $type))
            ->when($request->query('ref'), fn ($query, string $ref) => $query->where('ref', $ref))
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(AuditLogResource::collection($logs));
    }
}
