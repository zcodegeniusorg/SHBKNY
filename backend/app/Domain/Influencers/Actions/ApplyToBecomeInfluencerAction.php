<?php

namespace App\Domain\Influencers\Actions;

use App\Domain\Influencers\Services\SocialLinksSanitizer;
use App\Domain\Influencers\Services\UsernameService;
use App\Models\Influencer;
use App\Models\User;
use App\Support\Audit\AuditService;
use App\Support\Influencers\InfluencerStateMachine;
use App\Support\Influencers\InfluencerStatus;
use Illuminate\Support\Facades\DB;

/**
 * تقديم طلب انضمام كمشهور (نطاق 5.1 — قسم 43).
 *
 * ينشئ الملف بحالة `pending_review` مباشرة: لا `draft` مُعلن. الحساب
 * موجود أصلًا (العميل يسجّل طلبًا)، والملف يُراجَع قبل أن يظهر للعامة.
 *
 * **حساب واحد = ملف واحد**: العميل الذي他和 متجر قدّم كمشهور — لا يduplicate
 * الطلب ولا ينشئ حسابًا ثانيًا؛ يُعاد استخدام حسابه الحالي.
 */
final class ApplyToBecomeInfluencerAction
{
    public function __construct(
        private readonly UsernameService $usernames,
        private readonly SocialLinksSanitizer $social,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function run(User $user, array $data): Influencer
    {
        /* الحساب الحالي قد يملك ملفًا — نُحدّثه بدل تكرار الطلب. */
        $existing = $user->influencer()->first();

        if ($existing instanceof Influencer) {
            return $this->resubmit($existing, $data);
        }

        return DB::transaction(function () use ($user, $data): Influencer {
            $influencer = Influencer::query()->create([
                'user_id' => $user->id,
                'username' => $this->usernames->assertAvailable($data['username']),
                'display_name' => $data['display_name'],
                'bio' => $data['bio'] ?? null,
                'country_code' => $data['country_code'] ?? null,
                'niche' => $data['niche'],
                'social_links' => $this->social->sanitize($data['social_links'] ?? null),
                'followers_count' => $data['followers_count'] ?? 0,
                'engagement_rate' => $data['engagement_rate'] ?? 0,
                'primary_platform' => $data['primary_platform'] ?? null,

                /* الطلب يبدأ من الطلب لا من المسودة. */
                'status' => InfluencerStatus::Draft,
            ]);

            $influencer->categories()->sync($data['category_ids'] ?? []);

            /* مسجَّل: الطلب = انتقال من مسودة إلى قيد المراجعة. */
            InfluencerStateMachine::transition(
                $influencer,
                InfluencerStatus::PendingReview,
                'تقديم طلب انضمام',
                $user,
            );

            AuditService::log('influencer.applied', $influencer, [], ['status' => 'pending_review'], 'influencers');

            return $influencer->refresh();
        });
    }

    /**
     * إعادة تقديم ملف مرفوض/موقوف: ننقله للمراجعة ونحدّث البيانات المعلنة.
     *
     * @param  array<string, mixed>  $data
     */
    private function resubmit(Influencer $influencer, array $data): Influencer
    {
        /* إن كان التقديم في-flight فلا نكرّره: يبقى كما هو. */
        if ($influencer->status === InfluencerStatus::PendingReview) {
            return $influencer;
        }

        /*
         * `active` ⇒ التقديم معناه طلب تصحيح بيانات، لا طلب انضمام؛
         * نحدّث فقط ولا نُرجع الحالة. القرار يبقى له.
         */
        if ($influencer->status === InfluencerStatus::Active) {
            $this->updateDetails($influencer, $data);

            return $influencer->refresh();
        }

        DB::transaction(function () use ($influencer, $data): void {
            $this->updateDetails($influencer, $data);

            InfluencerStateMachine::transition(
                $influencer,
                InfluencerStatus::PendingReview,
                'إعادة تقديم بعد الرفض أو الإيقاف',
                $influencer->user,
            );
        });

        return $influencer->refresh();
    }

    /**
     * تحديث الحقول التي يعلنها المشهور.
     *
     * `status`/`is_hidden`/`platform_rank`/`tier` غير موجودة هنا إطلاقًا —
     * ذلك ما يجعل «لا يملك صاحبه قرار ظهوره» مضمونًا بالبناء لا بالمراجعة.
     *
     * @param  array<string, mixed>  $data
     */
    private function updateDetails(Influencer $influencer, array $data): void
    {
        if (array_key_exists('username', $data) && $data['username'] !== $influencer->username) {
            $this->usernames->renameWithRedirect($influencer, $data['username']);
        }

        /* الروابط تُنقَّى قبل الحفظ دائمًا، لا عند القراءة [44]. */
        if (array_key_exists('social_links', $data)) {
            $data['social_links'] = $this->social->sanitize($data['social_links']);
        }

        $fields = ['display_name', 'bio', 'country_code', 'niche', 'social_links', 'followers_count', 'engagement_rate', 'primary_platform'];
        $changes = array_intersect_key($data, array_flip($fields));

        if ($changes !== []) {
            $influencer->update($changes);
        }

        if (array_key_exists('category_ids', $data)) {
            $influencer->categories()->sync($data['category_ids']);
        }
    }
}
