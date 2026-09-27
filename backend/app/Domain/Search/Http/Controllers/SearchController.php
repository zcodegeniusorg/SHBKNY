<?php

namespace App\Domain\Search\Http\Controllers;

use App\Domain\Search\Http\Requests\SearchRequest;
use App\Domain\Search\Http\Requests\SuggestRequest;
use App\Domain\Search\Http\Resources\SearchBrandResource;
use App\Domain\Search\Http\Resources\SearchCategoryResource;
use App\Domain\Search\Http\Resources\SearchProductResource;
use App\Domain\Search\Http\Resources\SearchStoreResource;
use App\Domain\Search\Services\SearchLogService;
use App\Domain\Search\Services\SearchService;
use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;

class SearchController extends Controller
{
    public function __construct(
        private readonly SearchService $search,
        private readonly SearchLogService $logs,
    ) {}

    /**
     * @group Search
     *
     * بحث مركّب — نتائج مصنّفة أو نوع واحد.
     *
     * مع `type=all` تُعيد خلاصة كل الأنواع (منتجات/متاجر/تصنيفات/علامات) بعناصر
     * محدودة كي تعرض الصفحة الفعلية النوع المختار. مع نوع محدد يُرجَع pagination.
     *
     * @queryParam q string required مصطلح البحث.
     * @queryParam type string نوع النتائج: all|products|stores|categories|brands.
     * @queryParam sort string الترتيب: relevance|price_asc|price_desc|newest.
     * @queryParam min_price numeric أدنى سعر (للمنتجات فقط).
     * @queryParam max_price numeric أقصى سعر (للمنتجات فقط).
     * @queryParam brand_id int تصفية المنتجات بعلامة تجارية.
     * @queryParam category_id int تصفية المنتجات بتصنيف (يشمل الفرعي النشط).
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     *
     * @response 200 scenario="تم" {"data":{"products":{"items":[],"count":0},"stores":{"items":[],"count":0},"categories":{"items":[],"count":0},"brands":{"items":[],"count":0}},"meta":{"q":"...","type":"all","took_ms":12},"errors":[]}
     */
    public function index(SearchRequest $request): JsonResponse
    {
        $started = hrtime(true);
        $q = $request->input('q');
        $type = $request->input('type', SearchService::TYPE_ALL);
        $sort = $request->input('sort', 'relevance');

        if ($type === SearchService::TYPE_ALL) {
            $grouped = $this->search->grouped($q);
            $items = [
                'products' => $this->wrap($grouped['products'], SearchProductResource::class),
                'stores' => $this->wrap($grouped['stores'], SearchStoreResource::class),
                'categories' => $this->wrap($grouped['categories'], SearchCategoryResource::class),
                'brands' => $this->wrap($grouped['brands'], SearchBrandResource::class),
            ];
            $count = collect($grouped)->sum(fn (array $group): int => $group['count']);
        } else {
            $perPage = Pagination::perPage($request);
            $page = Pagination::page($request);

            $items = $paginator = match ($type) {
                'products' => $this->search->products($q, $this->filters($request), $sort, $page, $perPage),
                'stores' => $this->search->stores($q, $page, $perPage),
                'categories' => $this->search->categories($q, $page, $perPage),
                'brands' => $this->search->brands($q, $page, $perPage),
            };

            $count = $paginator->total();
        }

        $tookMs = (int) ((hrtime(true) - $started) / 1_000_000);

        $this->logs->record(
            $q,
            $type === SearchService::TYPE_ALL ? SearchService::TYPES : [$type],
            $count,
            $tookMs,
            $request->user(),
            $request->ip(),
            mb_substr((string) $request->userAgent(), 0, 255),
            $type,
        );

        if (isset($paginator)) {
            return ApiResponse::paginate(
                $this->resourceFor($type)::collection($paginator),
                ['q' => $q, 'type' => $type, 'sort' => $sort, 'took_ms' => $tookMs],
            );
        }

        return ApiResponse::success($items, [
            'q' => $q,
            'type' => $type,
            'sort' => $sort,
            'took_ms' => $tookMs,
        ]);
    }

    /**
     * @group Search
     *
     * اقتراحات الإكمال التلقائي (خفيفة لصندوق البحث).
     *
     * @queryParam q string required ما بدأت بكتابته.
     *
     * @response 200 scenario="تم" {"data":{"items":[{"type":"products","id":1,"name":"...","slug":"...","subtitle":"..."}]},"meta":{},"errors":[]}
     */
    public function suggest(SuggestRequest $request): JsonResponse
    {
        return ApiResponse::success([
            'items' => $this->search->suggest($request->input('q')),
        ]);
    }

    /**
     * @group Search
     *
     * عمليات بحث المستخدم الأخيرة (تسجيل دخول مطلوب).
     *
     * @response 200 scenario="تم" {"data":{"items":[{"q":"...","count":1}]},"meta":{},"errors":[]}
     */
    public function history(Request $request): JsonResponse
    {
        $limit = max(1, (int) Setting::get('search.history_limit', 10));

        $items = $this->logs->recentFor($request->user(), $limit)
            ->groupBy('q')
            ->map(fn (Collection $logs): array => [
                'q' => $logs->first()->q,
                'count' => $logs->count(),
                'last_seen' => $logs->max('created_at')->toISOString(),
            ])
            ->sortByDesc('count')
            ->values()
            ->take($limit)
            ->all();

        return ApiResponse::success(['items' => $items]);
    }

    /**
     * @group Search
     *
     * الكلمات الشائعة المبنيّة من البحث الفعلي (بدون تحديد هوية).
     *
     * @response 200 scenario="تم" {"data":{"items":[{"q":"...","count":4}]},"meta":{},"errors":[]}
     */
    public function popular(): JsonResponse
    {
        $limit = max(1, (int) Setting::get('search.popular_limit', 10));

        return ApiResponse::success([
            'items' => $this->logs->popular($limit),
        ]);
    }

    /**
     * @return array{min_price?: string, max_price?: string, brand_id?: int, category_id?: int}
     */
    private function filters(Request $request): array
    {
        $filters = [];

        foreach (['min_price', 'max_price'] as $key) {
            if ($request->filled($key)) {
                $filters[$key] = (string) $request->input($key);
            }
        }

        foreach (['brand_id', 'category_id'] as $key) {
            if ($request->filled($key)) {
                $filters[$key] = (int) $request->input($key);
            }
        }

        return $filters;
    }

    /**
     * @param  array{items: array<int, mixed>, count: int}  $group
     * @param  class-string  $resource
     * @return array{items: array<int, mixed>, count: int}
     */
    private function wrap(array $group, string $resource): array
    {
        return [
            'items' => $resource::collection($group['items'])->resolve(request()),
            'count' => $group['count'],
        ];
    }

    private function resourceFor(string $type): string
    {
        return match ($type) {
            'products' => SearchProductResource::class,
            'stores' => SearchStoreResource::class,
            'categories' => SearchCategoryResource::class,
            'brands' => SearchBrandResource::class,
        };
    }
}
