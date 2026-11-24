<?php

namespace App\Domain\Stores\Http\Controllers;

use App\Domain\Products\Http\Resources\ProductReviewResource;
use App\Http\Controllers\Controller;
use App\Models\ProductReview;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Commerce\StoreStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StoreReviewController extends Controller
{
    /**
     * @group Product Reviews
     *
     * تقييمات منتجات متجر عامة (مرتبة الأحدث أولًا) مع ملخص تقييم المتجر —
     * يغذّي تبويب «التقييمات» في صفحة المتجر.
     *
     * @urlParam slug string required رابط المتجر.
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int حجم الصفحة.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"rating":5,"comment":"ممتاز","user":{"id":2,"name":"عميل"},"product":{"public_id":"01J","name":"عطر","main_image":null},"created_at":"2026-11-01T10:00:00+03:00"}],"meta":{"pagination":{"current_page":1,"per_page":15,"total":3,"last_page":1,"from":1,"to":3},"rating":4.7,"reviews_count":3},"errors":[]}
     * @response 404 scenario="متجر غير موجود"
     */
    public function index(Request $request, string $slug): JsonResponse
    {
        $store = Store::query()
            ->where('slug', $slug)
            ->where('status', StoreStatus::Active)
            ->first();

        abort_if($store === null, 404);

        $reviews = ProductReview::query()
            ->join('products', 'products.id', '=', 'product_reviews.product_id')
            ->where('products.store_id', $store->id)
            ->where('product_reviews.status', ProductReview::STATUS_ACTIVE)
            ->select('product_reviews.*')
            ->with(['user:id,name', 'product:id,public_id,name,main_image'])
            ->latest('product_reviews.id')
            ->paginate(Pagination::perPage($request));

        $summary = ProductReview::query()
            ->join('products', 'products.id', '=', 'product_reviews.product_id')
            ->where('products.store_id', $store->id)
            ->where('product_reviews.status', ProductReview::STATUS_ACTIVE)
            ->selectRaw('AVG(product_reviews.rating) as rating, COUNT(*) as reviews_count')
            ->first();

        return ApiResponse::paginate(ProductReviewResource::collection($reviews), [
            'rating' => $summary?->rating !== null ? round((float) $summary->rating, 1) : null,
            'reviews_count' => (int) ($summary?->reviews_count ?? 0),
        ]);
    }
}
