<?php

namespace App\Domain\Finance\Http\Controllers;

use App\Domain\Finance\Services\ProfitReportService;
use App\Http\Controllers\Controller;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProfitReportController extends Controller
{
    public function __construct(private readonly ProfitReportService $service) {}

    /**
     * @group Merchant Reports
     *
     * تقرير الربح لمتجر المستخدم (إيراد - تكلفة) حسب المنتج.
     *
     * @authenticated
     *
     * @queryParam from date من تاريخ (Y-m-d).
     * @queryParam to date إلى تاريخ (Y-m-d).
     */
    public function store(Request $request, Store $store): JsonResponse
    {
        $this->authorize('viewFinance', $store);

        $v = $request->validate(['from' => ['nullable', 'date'], 'to' => ['nullable', 'date']]);

        return ApiResponse::success($this->service->report($store->id, $v['from'] ?? null, $v['to'] ?? null));
    }

    /**
     * @group Admin
     *
     * تقرير الربح على مستوى المنصة أو متجر محدد.
     *
     * @queryParam store_id int متجر محدد.
     * @queryParam from date
     * @queryParam to date
     */
    public function admin(Request $request): JsonResponse
    {
        $v = $request->validate([
            'store_id' => ['nullable', 'integer'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date'],
        ]);

        return ApiResponse::success($this->service->report(
            isset($v['store_id']) ? (int) $v['store_id'] : null,
            $v['from'] ?? null,
            $v['to'] ?? null,
        ));
    }
}
