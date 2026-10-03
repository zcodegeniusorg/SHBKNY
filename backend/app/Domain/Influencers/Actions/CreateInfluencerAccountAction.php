<?php

namespace App\Domain\Influencers\Actions;

use App\Domain\Influencers\Services\SocialLinksSanitizer;
use App\Domain\Influencers\Services\UsernameService;
use App\Models\Influencer;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use App\Support\Influencers\InfluencerStatus;
use Illuminate\Support\Facades\DB;

/**
 * إنشاء حساب مشهور **نيابةً عن المشهور** (الأدمن فقط) [5.1].
 *
 * **سبب وجوده**: ليس كل مشهور يستطيع إنشاء حساب بنفسه. الملف يُنشأ
 * لمستخدم قائم (`user_id` إلزامي)، فيبقى `isUnclaimed()` حتى يستلمه صاحبه
 * فعليًا عبر `ClaimInfluencerAccountAction`. الأدمن لا يعرف كلمة سرّه.
 *
 * لا يُفعَّل (`status` يبقى `draft`) — الأدمن يملأ الملف ثم ينتقل إلى
 * `pending_review` أو `active` حسب سيرورة المراجعة. Owner مشتبه به حتى
 * يُثبت الاستلام (Claim).
 */
final class CreateInfluencerAccountAction
{
    public function __construct(
        private readonly UsernameService $usernames,
        private readonly SocialLinksSanitizer $social,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function run(User $actor, array $data): Influencer
    {
        return DB::transaction(function () use ($actor, $data): Influencer {
            /* `user_id` إجباري (FormRequest) — لا ملف بلا مالك. */
            $target = User::query()->find($data['user_id']);

            if ($target === null) {
                throw new ApiException(
                    ErrorCode::VALIDATION_ERROR,
                    'المستخدم المستهدف غير موجود.',
                );
            }

            if ($target->influencer()->exists()) {
                throw new ApiException(
                    ErrorCode::CONFLICT,
                    'هذا المستخدم لديه ملف مشهور بالفعل.',
                );
            }

            $influencer = Influencer::query()->create([
                'user_id' => $data['user_id'],
                'created_by_user_id' => $actor->id,
                'username' => $this->usernames->assertAvailable($data['username']),
                'display_name' => $data['display_name'],
                'bio' => $data['bio'] ?? null,
                'country_code' => $data['country_code'] ?? null,
                'niche' => $data['niche'] ?? 'other',
                'followers_count' => $data['followers_count'] ?? 0,
                'engagement_rate' => $data['engagement_rate'] ?? 0,
                'primary_platform' => $data['primary_platform'] ?? null,
                'social_links' => $this->social->sanitize($data['social_links'] ?? null),

                /* لم يُستلم بعد. */
                'status' => InfluencerStatus::Draft,
                'claimed_at' => null,
            ]);

            $influencer->categories()->sync($data['category_ids'] ?? []);

            AuditService::log('influencer.account_created_by_admin', $influencer, [], [
                'created_by' => $actor->id,
                'target_user_id' => $influencer->user_id,
            ], 'influencers');

            return $influencer->refresh();
        });
    }
}
