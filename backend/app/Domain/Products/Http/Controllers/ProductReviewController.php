<?php

namespace App\Domain\Products\Http\Controllers;

use App\Domain\Products\Http\Requests\StoreProductReviewRequest;
use App\Domain\Products\Http\Resources\ProductReviewResource;
use App\Events\CacheInvalidated;
use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductReview;
use App\Models\User;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use App\Support\Cache\CacheTags;
use App\Support\Commerce\PaymentStatus;
use App\Support\Notifications\NotificationService;
use App\Support\Notifications\NotificationType;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductReviewController extends Controller
{
    /**
     * @group Product Reviews
     *
     * قائمة تقييمات منتج عامة (مرتبة الأحدث أولًا) مع ملخص التقييم.
     *
     * @urlParam public_id string required المعرّف العام للمنتج.
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int حجم الصفحة.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"rating":5,"comment":"ممتاز","user":{"id":2,"name":"عميل"},"created_at":"2026-11-01T10:00:00+03:00"}],"meta":{"pagination":{"current_page":1,"per_page":15,"total":3,"last_page":1,"from":1,"to":3},"rating":4.7,"reviews_count":3},"errors":[]}
     */
    public function index(Request $request, Product $product): JsonResponse
    {
        abort_unless($product->isActive() && $product->store->isActive(), 404);

        $reviews = ProductReview::query()
            ->where('product_id', $product->id)
            ->active()
            ->with('user:id,name')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(
            ProductReviewResource::collection($reviews),
            $this->aggregateMeta($product->id),
        );
    }

    /**
     * @group Product Reviews
     *
     * إنشاء تقييم المستخدم للمنتج أو تعديل تقييمه السابق (تقييم واحد لكل مستخدم).
     *
     * @urlParam public_id string required المعرّف العام للمنتج.
     *
     * @bodyParam rating int required التقييم (1..5).
     * @bodyParam comment string|null تعليق اختياري (حتى 2000 حرف).
     *
     * @response 201 scenario="تقييم جديد" {"data":{"id":1,"rating":5,"comment":"ممتاز"},"meta":{"rating":5,"reviews_count":1},"errors":[]}
     * @response 200 scenario="تعديل تقييم سابق" {"data":{"id":1,"rating":4,"comment":"جيد"},"meta":{"rating":4,"reviews_count":1},"errors":[]}
     * @response 422 scenario="بيانات غير صالحة"
     */
    public function store(StoreProductReviewRequest $request, Product $product): JsonResponse
    {
        abort_unless($product->isActive() && $product->store->isActive(), 404);

        $userId = $request->user()->id;

        // التقييم مسموح فقط لمن اشترى المنتج (طلب مدفوع).
        $purchased = OrderItem::query()
            ->where('product_id', $product->id)
            ->whereHas('subOrder', function ($q) use ($userId) {
                $q->where('payment_status', PaymentStatus::Paid)
                    ->whereHas('order', fn ($o) => $o->where('user_id', $userId));
            })
            ->exists();

        if (! $purchased) {
            return ApiResponse::error(ErrorCode::FORBIDDEN, 'يجب شراء المنتج قبل تقييمه.', 403);
        }

        $existed = ProductReview::query()
            ->where('product_id', $product->id)
            ->where('user_id', $userId)
            ->exists();

        $review = ProductReview::query()->updateOrCreate(
            ['product_id' => $product->id, 'user_id' => $userId],
            [
                'rating' => $request->integer('rating'),
                'comment' => $request->input('comment'),
                'status' => ProductReview::STATUS_ACTIVE,
            ],
        );

        // تقييم جديد يغيّر متوسط المتجر في القوائم المخزّنة (stores.index).
        CacheInvalidated::dispatch([CacheTags::STORES, CacheTags::PRODUCTS]);

        // إشعار تاجر المتجر بتقييم جديد (فقط للتقييمات الجديدة).
        if (! $existed) {
            $owner = $product->store?->owner;
            if ($owner instanceof User) {
                NotificationService::send(
                    $owner,
                    NotificationType::REVIEW_RECEIVED,
                    'تقييم جديد',
                    'حصل منتجك «'.$product->name.'» على تقييم '.$request->integer('rating').' نجوم.',
                    ['product_id' => $product->id, 'rating' => $request->integer('rating')],
                );
            }
        }

        return ApiResponse::success(
            new ProductReviewResource($review->load('user:id,name')),
            $this->aggregateMeta($product->id),
            $existed ? 200 : 201,
        );
    }

    /**
     * @group Product Reviews
     *
     * حذف تقييم المستخدم الحالي من المنتج.
     *
     * @urlParam public_id string required المعرّف العام للمنتج.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{"rating":null,"reviews_count":0},"errors":[]}
     * @response 404 scenario="لا يوجد تقييم للمستخدم"
     */
    public function destroy(Request $request, Product $product): JsonResponse
    {
        $deleted = ProductReview::query()
            ->where('product_id', $product->id)
            ->where('user_id', $request->user()->id)
            ->delete();

        if ($deleted === 0) {
            return ApiResponse::error(ErrorCode::NOT_FOUND, 'Review not found.', 404);
        }

        CacheInvalidated::dispatch([CacheTags::STORES, CacheTags::PRODUCTS]);

        return ApiResponse::success(null, $this->aggregateMeta($product->id));
    }

    /**
     * ملخص تقييمات المنتج: متوسط التقييم (خانة عشرية) وعدد التقييمات.
     *
     * @return array{rating: float|null, reviews_count: int}
     */
    private function aggregateMeta(int $productId): array
    {
        $row = ProductReview::query()
            ->where('product_id', $productId)
            ->active()
            ->selectRaw('AVG(rating) as rating, COUNT(*) as reviews_count')
            ->first();

        return [
            'rating' => $row?->rating !== null ? round((float) $row->rating, 1) : null,
            'reviews_count' => (int) ($row?->reviews_count ?? 0),
        ];
    }
}
