<?php

namespace App\Domain\Influencers\Http\Controllers;

use App\Domain\Influencers\Actions\ApplyToBecomeInfluencerAction;
use App\Domain\Influencers\Actions\ClaimInfluencerAccountAction;
use App\Domain\Influencers\Actions\UpdateInfluencerProfileAction;
use App\Domain\Influencers\Http\Requests\ApplyInfluencerRequest;
use App\Domain\Influencers\Http\Requests\UpdateInfluencerProfileRequest;
use App\Domain\Influencers\Http\Resources\InfluencerSelfResource;
use App\Domain\Influencers\Services\UsernameService;
use App\Http\Controllers\Controller;
use App\Models\Influencer;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * واجهة صاحب المشهور (نطاق 5.1) — تتطلّب حسابًا.
 *
 * **الرأس**: `GET /account/influencer` يعيد الملف أو `null` (لا 404) — صفحة
 * «كن مشهورًا» تحتاج التمييز بين «ليس مشهورًا» و«خطأ».
 *
 * `username_suggestion` في طلب التقديم: يُسقِط الاسم العربي إلى ما لا يصلح
 * رابطًا (`{}`)، فنقترح بديلًا بدل ترك الحقل فارغًا (انظر `suggest`).
 */
class InfluencerAccountController extends Controller
{
    public function __construct(
        private readonly ApplyToBecomeInfluencerAction $apply,
        private readonly UpdateInfluencerProfileAction $updateProfile,
        private readonly ClaimInfluencerAccountAction $claimAccount,
        private readonly UsernameService $usernames,
    ) {}

    /** ملف المستخدم الحالي، أو `null` إن لم يكن مشهورًا. */
    public function show(Request $request): JsonResponse
    {
        $influencer = Influencer::query()
            ->where('user_id', $request->user()->id)
            ->with(['categories', 'statusHistory'])
            ->first();

        return ApiResponse::success(
            $influencer === null ? null : new InfluencerSelfResource($influencer),
        );
    }

    /** تقديم طلب الانضمام. يردّ بالملف بحالة `pending_review`. */
    public function store(ApplyInfluencerRequest $request): JsonResponse
    {
        $influencer = $this->apply->run($request->user(), $request->validated());

        return ApiResponse::success(
            new InfluencerSelfResource($influencer->load('categories')),
            [],
            201,
        );
    }

    /** تحديث الملف من طرف صاحبه. */
    public function update(UpdateInfluencerProfileRequest $request, Influencer $influencer): JsonResponse
    {
        $updated = $this->updateProfile->run($influencer, $request->validated());

        return ApiResponse::success(
            new InfluencerSelfResource($updated->load('categories')),
        );
    }

    /** استلام حساب أُنشئ نيابةً عن المشهور. */
    public function claim(Request $request, Influencer $influencer): JsonResponse
    {
        /*
         * `?:` مع `ApiResponse::error` لا يوقف التنفيذ — كان سيكمل للسلوك
         * المحمي على أي حال [2.1].
         *
         * و`abort(403)` كان يرجع **500** لا 403: هو يرمي `HttpException`
         * عاديًا لا `AccessDeniedHttpException`، فيقع في معالج `Throwable`
         * العام. `$this->authorize()` يرمي `AuthorizationException` ⇒ 403
         * صحيح. الرسالة العربية تُفقد لأن معالج `AuthorizationException`
         * يعيد نصًا ثابتًا — سلوك بقية الـendpoints أيضًا.
         */
        $this->authorize('claim', $influencer);

        $claimed = $this->claimAccount->run($request->user(), $influencer);

        return ApiResponse::success(new InfluencerSelfResource($claimed));
    }

    /**
     * اقتراح اسم مستخدم — للواجهة فقط، بلا كتابة.
     *
     * نقطة قراءة: تُعطي الواجهة اقتراحًا فور كتابة الاسم المعروض.
     */
    public function suggestUsername(Request $request): JsonResponse
    {
        $name = (string) $request->query('display_name', '');

        return ApiResponse::success([
            'suggestion' => $name === '' ? null : $this->usernames->suggest($name),
        ]);
    }
}
