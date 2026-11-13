<?php

namespace App\Domain\Cart\Http\Controllers;

use App\Domain\Cart\Http\Requests\CartPreviewRequest;
use App\Domain\Cart\Http\Resources\CartResource;
use App\Domain\Cart\Services\CartPreviewService;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;

class CartPreviewController extends Controller
{
    public function __invoke(CartPreviewRequest $request, CartPreviewService $service): JsonResponse
    {
        [$cart, $unavailable] = $service->preview($request->validated('items'));

        return ApiResponse::success([
            ...(new CartResource($cart))->resolve($request),
            'unavailable' => $unavailable,
        ]);
    }
}
