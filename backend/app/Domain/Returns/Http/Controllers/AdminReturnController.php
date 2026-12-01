<?php

namespace App\Domain\Returns\Http\Controllers;

use App\Domain\Returns\Http\Resources\ReturnRequestResource;
use App\Http\Controllers\Controller;
use App\Models\ReturnRequest;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * S5 — مرتجعات (أدمن، إشراف).
 */
class AdminReturnController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = ReturnRequest::query()
            ->with('subOrder:id,store_id,status', 'subOrder.store:id,name,slug', 'user:id,name');

        if ($request->filled('status')) {
            $query->where('status', (string) $request->query('status'));
        }
        if ($request->filled('type')) {
            $query->where('type', (string) $request->query('type'));
        }
        if ($request->filled('store_id')) {
            $storeId = (int) $request->query('store_id');
            $query->whereHas('subOrder', fn ($q) => $q->where('store_id', $storeId));
        }

        $rows = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(ReturnRequestResource::collection($rows));
    }

    public function show(ReturnRequest $returnRequest): JsonResponse
    {
        return ApiResponse::success(new ReturnRequestResource($returnRequest->load('subOrder.store', 'user')));
    }
}
