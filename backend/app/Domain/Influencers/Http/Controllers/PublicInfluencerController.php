<?php

namespace App\Domain\Influencers\Http\Controllers;

use App\Domain\Influencers\Http\Resources\InfluencerPublicResource;
use App\Domain\Influencers\Services\UsernameService;
use App\Http\Controllers\Controller;
use App\Models\Influencer;
use App\Models\UsernameRedirect;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\StoreScope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * واجهة السوق العامة (نطاق 5.1/5.2 — القسم 44/50) — **بدون مصادقة**.
 *
 * قرار صريح: `/{@username}` وسوق المشاهير متاحان للزائر بلا حساب. لذلك كل
 * استعلام هنا يمرّ عبر `scopeVisible()` (نشط + غير مخفي) — لا استثناء.
 *
 * `@queryParam niche string التخصص.
 *
 * @queryParam category_id int التصنيف.
 * @queryParam country_code int رمز الدولة.
 * @queryParam tier string new|active|pro|elite.
 * @queryParam search string بحث بالاسم أو المعرّف.
 * @queryParam sort string platform|followers|engagement|joined.
 * @queryParam page int رقم الصفحة.
 * @queryParam per_page int عدد العناصر.
 */
class PublicInfluencerController extends Controller
{
    /** حالات الطلبات المحسوبة «بيعًا» لعداد المبيعات في البطاقات العامة. */
    private const array SALE_STATUSES = [
        OrderStatus::Paid->value,
        OrderStatus::Processing->value,
        OrderStatus::Shipped->value,
        OrderStatus::Delivered->value,
        OrderStatus::Completed->value,
        OrderStatus::PartiallyRefunded->value,
    ];

    public function __construct(
        private readonly UsernameService $usernames,
    ) {}

    public function index(Request $request): JsonResponse
    {
        $query = Influencer::query()
            ->visible()
            ->with('categories')
            ->withCount([
                // `sub_orders` بلا عمود `influencer_id` — عدد المبيعات يُحسب عبر
                // `commissions` (الذي يملك `influencer_id` + `sub_order_id`) مرتبطة
                // بطلب فرعي بحالة «بيع».
                'commissions as sales_count' => fn ($q) => $q->whereHas(
                    'subOrder',
                    fn ($s) => $s->whereIn('status', self::SALE_STATUSES),
                ),
            ]);

        $this->filter($query, $request);
        $this->sort($query, $request);

        return ApiResponse::paginate(
            InfluencerPublicResource::collection($query->paginate(Pagination::perPage($request))),
        );
    }

    /**
     * الملف العام `/{@username}` [63].
     *
     * التوجيه بالـusername لا بالمعرّف الرقمي: الرابط قابل للمشاركة.
     * إن كان الاسم قديمًا نوجّه 301 إلى الجديد بدل 404 [63/13].
     */
    public function show(string $username): JsonResponse
    {
        $name = $this->usernames->normalize($username);

        $influencer = Influencer::query()->visible()->where('username', $name)->first();

        /* اسم قديم: نوجّه ولا نُخفي وجود الملف [63/13]. */
        if ($influencer === null) {
            $redirect = UsernameRedirect::query()
                ->where('username', $name)
                ->with('influencer')
                ->first();

            if ($redirect !== null) {
                return ApiResponse::success(
                    ['redirect_to' => $redirect->influencer->username],
                    [],
                    301,
                );
            }

            return ApiResponse::error(ErrorCode::NOT_FOUND, 'لا يوجد مشهور بهذا الاسم.');
        }

        return ApiResponse::success(
            new InfluencerPublicResource($influencer->load('categories')),
        );
    }

    private function filter(Builder $query, Request $request): void
    {
        $query
            ->when($request->filled('niche'), fn (Builder $q) => $q->where('niche', $request->query('niche')))
            ->when($request->filled('tier'), fn (Builder $q) => $q->where('tier', $request->query('tier')))
            ->when($request->filled('country_code'), fn (Builder $q) => $q->where('country_code', $request->query('country_code')))
            ->when($request->filled('category_id'), fn (Builder $q) => $q->whereHas(
                'categories',
                fn (Builder $c) => $c->where('influencer_categories.id', $request->query('category_id')),
            ))
            ->when($request->filled('search'), fn (Builder $q) => $q->where(function (Builder $s) use ($request): void {
                $term = '%'.$request->query('search').'%';
                $s->where('display_name', 'like', $term)->orWhere('username', 'like', $term);
            }));
    }

    /**
     * الترتيب: editorial decision يسبق أي رقم.
     * `platform` (is_featured + platform_rank) هو الافتراضي [5].
     */
    private function sort(Builder $query, Request $request): void
    {
        match ($request->query('sort')) {
            'followers' => $query->orderByDesc('followers_count')->orderByDesc('id'),
            'engagement' => $query->orderByDesc('engagement_rate')->orderByDesc('followers_count'),
            'joined' => $query->orderByDesc('joined_at')->orderByDesc('id'),
            default => $query->displayOrder(),
        };
    }
}
