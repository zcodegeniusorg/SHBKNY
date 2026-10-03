<?php

namespace App\Domain\Influencers\Actions;

use App\Domain\Influencers\Services\SocialLinksSanitizer;
use App\Domain\Influencers\Services\UsernameService;
use App\Models\Influencer;
use App\Support\Audit\AuditService;
use Illuminate\Support\Facades\DB;

/**
 * تحديث ملف المشهور (صاحبه فقط) — لا يلمس قرارات المنصة [45].
 */
final class UpdateInfluencerProfileAction
{
    public function __construct(
        private readonly UsernameService $usernames,
        private readonly SocialLinksSanitizer $social,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function run(Influencer $influencer, array $data): Influencer
    {
        return DB::transaction(function () use ($influencer, $data): Influencer {
            /* تغيير اسم المستخدم مع حفظ Redirect إن وُجد تغيير. */
            if (array_key_exists('username', $data) && $data['username'] !== $influencer->username) {
                $this->usernames->renameWithRedirect($influencer, $data['username']);
            }

            $fields = ['display_name', 'bio', 'country_code', 'social_links', 'primary_platform', 'avatar_path', 'cover_path'];
            $update = array_intersect_key($data, array_flip($fields));

            /* الروابط تُنقَّى قبل الحفظ دائمًا، لا عند القراءة [44]. */
            if (array_key_exists('social_links', $update)) {
                $update['social_links'] = $this->social->sanitize($update['social_links']);
            }

            if ($update !== []) {
                $influencer->update($update);
            }

            if (array_key_exists('category_ids', $data)) {
                $influencer->categories()->sync($data['category_ids']);
            }

            AuditService::log('influencer.profile_updated', $influencer, [], $update, 'influencers');

            return $influencer->refresh();
        });
    }
}
