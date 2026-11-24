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
        $rows = ReturnRequest::query()
            ->with('subOrder:id,store_id,status', 'subOrder.store:id,name,slug', 'user:id,name')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(ReturnRequestResource::collection($rows));
    }

    public function show(ReturnRequest $returnRequest): JsonResponse
    {
        return ApiResponse::success(new ReturnRequestResource($returnRequest->load('subOrder.store', 'user')));
    }
}
