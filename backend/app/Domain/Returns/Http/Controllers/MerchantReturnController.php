<?php

namespace App\Domain\Returns\Http\Controllers;

use App\Domain\Returns\Services\ReturnService;
use App\Http\Controllers\Controller;
use App\Models\ReturnRequest;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * S5 — مرتجعات متاجر المستخدم (تاجر/موظف).
 */
class MerchantReturnController extends Controller
{
    private function storeIds(Request $request): array
    {
        $user = $request->user();

        return $user->stores()
            ->pluck('stores.id')
            ->merge($user->storeMemberships()->pluck('store_members.store_id'))
            ->unique()
            ->values()
            ->all();
    }

    public function index(Request $request): JsonResponse
    {
        $rows = ReturnRequest::query()
            ->whereHas('subOrder', fn ($q) => $q->whereIn('store_id', $this->storeIds($request)))
            ->with('subOrder:id,store_id,status', 'subOrder.store:id,name,slug', 'user:id,name')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return \App\Support\Api\ApiResponse::paginate(\App\Domain\Returns\Http\Resources\ReturnRequestResource::collection($rows));
    }

    public function show(Request $request, ReturnRequest $returnRequest): JsonResponse
    {
        if (! in_array((int) $returnRequest->subOrder->store_id, $this->storeIds($request), true)) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكنك الوصول لهذا الطلب.');
        }

        return \App\Support\Api\ApiResponse::success(new \App\Domain\Returns\Http\Resources\ReturnRequestResource($returnRequest->load('subOrder.store', 'user')));
    }

    public function approve(Request $request, ReturnRequest $returnRequest): JsonResponse
    {
        if (! in_array((int) $returnRequest->subOrder->store_id, $this->storeIds($request), true)) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكنك معالجة طلب غير متجرك.');
        }

        $data = $request->validate([
            'refund_amount_minor' => ['required', 'integer', 'min:1'],
            'note' => ['nullable', 'string', 'max:2000'],
        ]);

        $rr = ReturnService::approve($returnRequest, (int) $data['refund_amount_minor'], $request->user(), $data['note'] ?? null);

        return \App\Support\Api\ApiResponse::success(new \App\Domain\Returns\Http\Resources\ReturnRequestResource($rr->load('subOrder.store', 'user')));
    }

    public function reject(Request $request, ReturnRequest $returnRequest): JsonResponse
    {
        if (! in_array((int) $returnRequest->subOrder->store_id, $this->storeIds($request), true)) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكنك معالجة طلب غير متجرك.');
        }

        $data = $request->validate([
            'note' => ['nullable', 'string', 'max:2000'],
        ]);

        $rr = ReturnService::reject($returnRequest, $request->user(), $data['note'] ?? null);

        return \App\Support\Api\ApiResponse::success(new \App\Domain\Returns\Http\Resources\ReturnRequestResource($rr->load('subOrder.store', 'user')));
    }
}
