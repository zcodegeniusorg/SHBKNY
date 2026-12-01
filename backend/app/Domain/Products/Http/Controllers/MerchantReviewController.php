<?php

namespace App\Domain\Products\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\ProductReview;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** تقييمات منتجات متجري مع إمكانية رد التاجر (رد واحد يُعدَّل أو يُحذف). */
class MerchantReviewController extends Controller
{
    public function index(Request $request, Store $store): JsonResponse
    {
        $this->authorize('update', $store);

        $page = ProductReview::query()->whereHas('product', fn ($q) => $q->where('store_id', $store->id))
            ->with(['user:id,name', 'product:id,public_id,name'])->latest('id')->paginate(Pagination::perPage($request));

        $rows = $page->getCollection()->map(fn (ProductReview $r) => [
            'id' => $r->id, 'rating' => (int) $r->rating, 'comment' => $r->comment, 'status' => $r->status,
            'user' => $r->user?->name, 'product' => $r->product?->name,
            'store_reply' => $r->store_reply, 'store_replied_at' => $r->store_replied_at?->toIso8601String(),
            'created_at' => $r->created_at?->toIso8601String(),
        ])->all();

        return ApiResponse::success($rows, ['pagination' => ['current_page' => $page->currentPage(), 'last_page' => $page->lastPage(), 'per_page' => $page->perPage(), 'total' => $page->total()]]);
    }

    public function reply(Request $request, Store $store, int $review): JsonResponse
    {
        $this->authorize('update', $store);
        $data = $request->validate(['reply' => ['nullable', 'string', 'max:1000']]);

        $r = ProductReview::query()->whereHas('product', fn ($q) => $q->where('store_id', $store->id))->findOrFail($review);
        $text = trim((string) ($data['reply'] ?? ''));
        $r->update(['store_reply' => $text === '' ? null : $text, 'store_replied_at' => $text === '' ? null : now()]);

        return ApiResponse::success(['id' => $r->id, 'store_reply' => $r->store_reply]);
    }
}
