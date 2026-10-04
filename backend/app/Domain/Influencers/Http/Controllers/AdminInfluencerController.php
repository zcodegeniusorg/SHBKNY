<?php

namespace App\Domain\Influencers\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Influencers\Actions\CreateInfluencerAccountAction;
use App\Domain\Influencers\Actions\CurateInfluencerAction;
use App\Domain\Influencers\Actions\UpdateInfluencerProfileAction;
use App\Domain\Influencers\Http\Requests\AdminUpdateInfluencerRequest;
use App\Domain\Influencers\Http\Requests\CreateInfluencerAccountRequest;
use App\Domain\Influencers\Http\Requests\CurateInfluencerRequest;
use App\Domain\Influencers\Http\Resources\InfluencerAdminResource;
use App\Http\Controllers\Controller;
use App\Models\Influencer;
use App\Models\User;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use App\Support\Influencers\InfluencerStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

/**
 * لوحة الأدمن للمشاهير على مستوى المنصة (نطاق 5.1 — قسم 48) [5].
 *
 * **الاختلاف الجوهري عن تحكّم التاجر**: `index` هنا بلا `scopeVisible()`
 * — الأدمن يرى المخفيّ والموقوف. `CurateInfluencerAction` وحده يملك
 * `is_hidden`/`platform_rank` على مستوى المنصة.
 *
 * @queryParam status string فلترة الحالة (منها المخفي والموقوف).
 * @queryParam is_hidden boolean عرض المخفي فقط.
 * @queryParam search string بحث بالاسم أو المعرّف.
 * @queryParam sort string platform|followers|joined|newest.
 */
class AdminInfluencerController extends Controller
{
    public function __construct(
        private readonly CurateInfluencerAction $curate,
        private readonly CreateInfluencerAccountAction $createAccount,
        private readonly UpdateInfluencerProfileAction $updateProfile,
    ) {}

    /** كل المشاهير — بما فيهم المخفيّون والموقوفون. */
    public function index(Request $request): JsonResponse
    {
        $query = Influencer::query()
            ->allForAdmin()
            ->with(['categories', 'stores.store']);

        $query
            ->when($request->filled('status'), fn (Builder $q) => $q->where('status', $request->query('status')))
            ->when($request->has('is_hidden'), fn (Builder $q) => $q->where('is_hidden', $request->boolean('is_hidden')))
            ->when($request->filled('tier'), fn (Builder $q) => $q->where('tier', $request->query('tier')))
            ->when($request->filled('niche'), fn (Builder $q) => $q->where('niche', $request->query('niche')))
            ->when($request->filled('category_id'), fn (Builder $q) => $q->whereHas(
                'categories',
                fn (Builder $c) => $c->where('influencer_categories.id', $request->query('category_id')),
            ));

        AdminFilters::search($query, $request->query('search'), ['display_name', 'username', 'bio']);

        match ($request->query('sort')) {
            'followers' => $query->orderByDesc('followers_count'),
            'joined' => $query->orderBy('joined_at'),
            'newest' => $query->orderByDesc('id'),
            /* الافتراضي: ترتيب الظهور — ما يراه الزائر [5]. */
            default => $query->displayOrder(),
        };

        return ApiResponse::paginate(
            InfluencerAdminResource::collection($query->paginate(Pagination::perPage($request))),
        );
    }

    public function show(Influencer $influencer): JsonResponse
    {
        return ApiResponse::success(
            new InfluencerAdminResource(
                $influencer->load(['categories', 'statusHistory', 'stores.store']),
            ),
        );
    }

    /**
     * إنشاء حساب مشهور نيابةً عنه.
     *
     * `user_id` إلزامي: يُنشأ الملف لمستخدم قائم ويبقى `unclaimed` حتى يقبله
     * هو — الأدمن لا يعرف كلمة سرّ الحساب [5.1].
     */
    public function store(CreateInfluencerAccountRequest $request): JsonResponse
    {
        $influencer = $this->createAccount->run($request->user(), $request->validated());

        return ApiResponse::success(
            new InfluencerAdminResource($influencer->load('categories')),
            [],
            201,
        );
    }

    /**
     * تعديل حقول الملف من طرف الأدمن — بيانات العرض لا قرارات المنصة.
     *
     * منفصل عن `curate` عمدًا: `curate` قرار عرض (إخفاء/تمييز/ترتيب) ويمرّ
     * بآلة الحالات، وتعديل الاسم أو النبذة **ليس** قراراً ولا يُسجَّل في
     * `status_history`. خلطهما يجعل كل تصحيح إملائي «قراراً».
     *
     * `@response 200 scenario="حُفظ" {"data":{"public_id":"..."},"meta":{},"errors":[]}`
     */
    public function update(AdminUpdateInfluencerRequest $request, Influencer $influencer): JsonResponse
    {
        $updated = $this->updateProfile->run($influencer, $request->validated());

        return ApiResponse::success(
            new InfluencerAdminResource($updated->load('categories')),
        );
    }

    /**
     * قرار curation: إخفاء/إظهار، تمييز، ترتيب، تعليق/إعادة.
     *
     * قرار واحد لكل الحقول؛ `status` يمرّ بآلة الحالات فتُسجَّل الحالة.
     */
    public function curate(CurateInfluencerRequest $request, Influencer $influencer): JsonResponse
    {
        $updated = $this->curate->run($influencer, $request->validated(), $request->user());

        return ApiResponse::success(
            new InfluencerAdminResource($updated->load(['categories', 'stores.store'])),
        );
    }

    /**
     * مراجعة طلب الانضمام: اعتماد أو رفض.
     *
     * نقطة مستقلة عن `curate` عمدًا: الاعتماد/Reject **قرار مراجعة** لا
     * قرار عرض، فلا تختلطان في طلب واحد يفتح طريقًا لمنع الملف بلا مراجعة.
     */
    public function review(Request $request, Influencer $influencer): JsonResponse
    {
        /*
         * `abort(403)` يرمي `HttpException` عاديًا لا `AccessDeniedHttpException`،
         * فيقع في معالج `Throwable` العام ⇒ 500 بدل 403. `$this->authorize`
         * يرمي `AuthorizationException` فيعالجه `bootstrap/app.php:83` ⇒ 403.
         * نفس التصحيح المطبَّق على `MerchantInfluencerController` و`InfluencerAccountController`.
         */
        $this->authorize('curate', $influencer);

        $decision = $request->input('decision');

        if (! in_array($decision, [InfluencerStatus::Active->value, InfluencerStatus::Rejected->value], true)) {
            return ApiResponse::error(
                ErrorCode::VALIDATION_ERROR,
                'القرار يجب أن يكون active أو rejected.',
            );
        }

        if ($decision === InfluencerStatus::Rejected->value && blank($request->input('note'))) {
            return ApiResponse::error(ErrorCode::VALIDATION_ERROR, 'سبب الرفض مطلوب.');
        }

        $updated = $this->curate->run(
            $influencer,
            ['status' => $decision, 'status_note' => $request->input('note')],
            $request->user(),
        );

        return ApiResponse::success(new InfluencerAdminResource($updated->load('categories')));
    }

    /**
     * بحث عن المستخدمين لربطهم بحساب مشهور جديد
     */
    /**
     * بحث الأدمن عن مستخدم لربطه بملف مشهور.
     *
     * الاستعلام **اختياري**: بدون `search` ترجع أحدث 10 مستخدمين. هذا مقصود
     * لواجهة الاختيار — كان الحقل يمسح قائمته تحت حدّ حرفين فيبقى على الأدمن
     * الضغط على قائمة فارغة ⇒ توهّم أنها لا تفتح.
     *
     * `has_influencer` يُرسَل مع كل عنصر حتى تُخفي الواجهة من له ملف أصلاً
     * بدل أن يصطدم الطلب بـ409 «له ملف مشهور بالفعل» بعد تعبئة كل الحقول.
     */
    public function searchUsers(Request $request): JsonResponse
    {
        $this->authorize('createAccount', Influencer::class);

        $search = $request->query('search');

        $users = User::query()
            ->withExists('influencer')
            ->when($search, function (Builder $q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%");
            })
            ->latest('id')
            ->limit(10)
            ->get(['id', 'name', 'email'])
            ->map(fn (User $user): array => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'has_influencer' => (bool) $user->influencer_exists,
            ]);

        return ApiResponse::success($users);
    }

    /**
     * إنشاء مستخدم جديد لربطه بمشهور (للأدمن الذي يملك صلاحية إدارة المشاهير)
     */
    public function createUser(Request $request): JsonResponse
    {
        $this->authorize('createAccount', Influencer::class);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'is_active' => true,
        ]);

        return ApiResponse::success(['id' => $user->id, 'name' => $user->name, 'email' => $user->email], [], 201);
    }
}
