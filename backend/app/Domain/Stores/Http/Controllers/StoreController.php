<?php

namespace App\Domain\Stores\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Stores\Actions\StoreSlugRedirectAction;
use App\Domain\Stores\Http\Resources\StoreResource;
use App\Domain\Stores\Services\StoreStatsService;
use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Setting;
use App\Models\Store;
use App\Support\Analytics\Analytics;
use App\Support\Analytics\AnalyticsEventType;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Cache\CacheTags;
use App\Support\Cache\TaggedCache;
use App\Support\Commerce\ProductStatus;
use App\Support\Commerce\StoreStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StoreController extends Controller
{
    /**
     * @group Stores
     *
     * قائمة المتاجر النشطة (عامة).
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     * @queryParam search string بحث في الاسم أو الرابط أو الوصف.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"name":"...","slug":"...","description":null,"status":"active"}],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $key = 'stores.index.'.md5(json_encode($request->query()));
        $ttl = (int) (Setting::get('stores.list.ttl', 600) ?: 600);

        $payload = TaggedCache::tags([CacheTags::STORES, CacheTags::PRODUCTS])
            ->remember($key, $ttl, fn (): array => $this->buildIndexPayload($request));

        return ApiResponse::success($payload['data'], $payload['meta']);
    }

    /**
     * بناء الحمولة المصنّفة للنطاق العام لقوائم المتاجر (بيانات + ترقيم).
     *
     * @return array{data: array<int, mixed>, meta: array<string, mixed>}
     */
    private function buildIndexPayload(Request $request): array
    {
        $query = Store::query()->where('status', StoreStatus::Active)->withCount('products')
            /*
             * نحمّل `promoters` (TrackingLink) مباشرة بدلاً من `influencers` (StoreInfluencer).
             * أي مشهور أنشأ رابط تتبع يظهر تلقائياً دون موافقة التاجر.
             */
            ->with(['promoters' => fn ($q) => $q->with('influencer')
                ->whereHas('influencer', fn ($iq) => $iq->where('is_hidden', false)),
            ]);

        AdminFilters::search($query, $request->query('search'), ['name', 'slug', 'description']);

        // Additional catalog filters
        if ($request->has('country')) {
            $query->where('country', $request->query('country'));
        }

        // Sorting
        $sort = $request->query('sort', 'latest');
        match ($sort) {
            'oldest' => $query->oldest('id'),
            'most_products' => $query->orderByDesc('products_count'),
            default => $query->latest('id'),
        };

        $stores = $query->paginate(Pagination::perPage($request));

        // إحصائيات التقييم والطلبات المكتملة لكل المتاجر في الصفحة (استعلامان فقط).
        app(StoreStatsService::class)->attachMany($stores->items());

        return [
            'data' => StoreResource::collection($stores)->resolve($request),
            'meta' => [
                'pagination' => [
                    'current_page' => $stores->currentPage(),
                    'per_page' => $stores->perPage(),
                    'total' => $stores->total(),
                    'last_page' => $stores->lastPage(),
                    'from' => $stores->firstItem(),
                    'to' => $stores->lastItem(),
                ],
            ],
        ];
    }

    /**
     * @group Stores
     *
     * عرض متجر نشط بالرابط (slug) (عام). الروابط القديمة (من store_slugs_history)
     * تُعاد توجيهها 301 إلى الرابط الحالي.
     *
     * @urlParam slug string required رابط المتجر (حالي أو قديم).
     *
     * يعرض أيضًا `promo_strips`: شرائط الترويج النشطة لهذا المتجر ضمن نافذتها الزمنية
     * (مرتّبة بـsort_order) — شرائط المنصة (store_id = null) لا تظهر هنا.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"name":"...","slug":"...","status":"active","banners":[],"promo_strips":[{"id":1,"store_id":1,"text_ar":"خصم 20% على منتجاتنا","text_en":"20% off our products","icon":"mdi-sale-outline","link":"/products","is_active":true,"sort_order":1,"starts_at":null,"ends_at":null,"created_at":"2026-09-27T10:00:00+03:00","updated_at":"2026-09-27T10:00:00+03:00"}]},"meta":{},"errors":[]}
     * @response 301 scenario="رابط قديم أُعيد توجيهه" {"data":{"redirect_to":"/api/v1/stores/new-slug"},"meta":{},"errors":[]}
     * @response 404 scenario="غير موجود أو غير نشط"
     */
    public function show(Request $request, string $slug): JsonResponse
    {
        $store = app(StoreSlugRedirectAction::class)->resolve($slug);

        abort_unless($store !== null && $store->isActive(), 404);

        if ($store->slug !== $slug) {
            return $this->redirectToCanonical($store);
        }

        $store->loadMissing([
            'owner',
            'categories',
            'badges',
            'banners' => fn ($q) => $q->active()->orderBy('sort_order')->orderByDesc('id'),
            'promoStrips' => fn ($q) => $q->active()->current()->orderBy('sort_order')->orderByDesc('id'),
            'brands' => fn ($q) => $q->active()->orderBy('name'),
            'promoters' => fn ($q) => $q->with('influencer')
                ->whereHas('influencer', fn ($iq) => $iq->where('is_hidden', false)),
        ])
            ->loadCount(['products', 'followers']);

        // إحصائيات التقييم والطلبات المكتملة (StoreStatsService).
        app(StoreStatsService::class)->attach($store);

        // derive categories from active products if the pivot is empty
        $productCategories = Category::query()
            ->whereHas('products', fn ($q) => $q->where('store_id', $store->id)->where('status', ProductStatus::Active))
            ->orderBy('name')
            ->get();
        $store->setRelation('categories', $store->categories->merge($productCategories)->unique('id')->values());

        // Determine follow status for authenticated user
        $isFollowed = $request->user()
            ? $store->followers()->where('user_id', $request->user()->id)->exists()
            : false;

        $store->setAttribute('is_followed', $isFollowed);

        // تتبع زيارة المتجر (قسم 97) — يَعدّ على «المشاهدات/الزوار» و«داخل المنصة».
        Analytics::track(
            AnalyticsEventType::StoreView->value,
            ['store_id' => $store->id, 'slug' => $store->slug],
            $request->header('X-Session-Id'),
            'web',
            $request->ip(),
            $request->user(),
        );

        return ApiResponse::success(new StoreResource($store));
    }

    /**
     * @group Stores
     *
     * كنسنة رابط متجر: يعيد 301 للرابط الحالي إن كان المدخل قديمًا،
     * أو يعيد بيانات المتجر إن كان الرابط حاليًا بالفعل.
     *
     * @urlParam slug string required رابط المتجر (حالي أو قديم).
     *
     * @response 200 scenario="الرابط حالي بالفعل" {"data":{"id":1,"name":"...","slug":"...","status":"active"},"meta":{},"errors":[]}
     * @response 301 scenario="رابط قديم أُعيد توجيهه" {"data":{"redirect_to":"/api/v1/stores/new-slug"},"meta":{},"errors":[]}
     * @response 404 scenario="غير موجود أو غير نشط"
     */
    public function redirect(string $slug): JsonResponse
    {
        $store = app(StoreSlugRedirectAction::class)->resolve($slug);

        abort_unless($store !== null && $store->isActive(), 404);

        if ($store->slug === $slug) {
            return ApiResponse::success(new StoreResource($store));
        }

        return $this->redirectToCanonical($store);
    }

    private function redirectToCanonical(Store $store): JsonResponse
    {
        return response()->json([
            'data' => ['redirect_to' => route('stores.show', $store->slug)],
            'meta' => [],
            'errors' => [],
        ], 301, ['Location' => route('stores.show', $store->slug)]);
    }
}
