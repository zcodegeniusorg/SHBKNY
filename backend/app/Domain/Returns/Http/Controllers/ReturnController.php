<?php

namespace App\Domain\Returns\Http\Controllers;

use App\Domain\Returns\Services\ReturnService;
use App\Http\Controllers\Controller;
use App\Models\ReturnRequest;
use App\Models\SubOrder;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * S5 — مرتجعات العميل.
 */
class ReturnController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $rows = ReturnRequest::query()
            ->where('user_id', $request->user()->id)
            ->with('subOrder:id,store_id,status', 'subOrder.store:id,name,slug')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return \App\Support\Api\ApiResponse::paginate(\App\Domain\Returns\Http\Resources\ReturnRequestResource::collection($rows));
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'order_id' => ['required', 'integer'],
            'sub_order_id' => ['required', 'integer'],
            'type' => ['sometimes', 'string', 'in:return,exchange'],
            'reason' => ['nullable', 'string', 'max:2000'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.order_item_id' => ['required', 'integer'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
            'exchange_items' => ['nullable', 'array'],
        ]);

        $sub = SubOrder::query()->findOrFail($data['sub_order_id']);
        if ((int) $sub->order_id !== (int) $data['order_id']) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'الطلب الفرعي لا يتبع هذا الطلب.');
        }

        $rr = ReturnService::create($request->user(), $sub, $data);

        return \App\Support\Api\ApiResponse::success(new \App\Domain\Returns\Http\Resources\ReturnRequestResource($rr->load('subOrder.store')), [], 201);
    }

    public function show(Request $request, ReturnRequest $returnRequest): JsonResponse
    {
        if ((int) $returnRequest->user_id !== (int) $request->user()->id) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكنك الوصول لهذا الطلب.');
        }

        return \App\Support\Api\ApiResponse::success(new \App\Domain\Returns\Http\Resources\ReturnRequestResource($returnRequest->load('subOrder.store')));
    }

    public function cancel(Request $request, ReturnRequest $returnRequest): JsonResponse
    {
        if ((int) $returnRequest->user_id !== (int) $request->user()->id) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكنك إلغاء طلب غيرك.');
        }

        $rr = ReturnService::cancel($returnRequest, $request->user());

        return \App\Support\Api\ApiResponse::success(new \App\Domain\Returns\Http\Resources\ReturnRequestResource($rr));
    }
}
