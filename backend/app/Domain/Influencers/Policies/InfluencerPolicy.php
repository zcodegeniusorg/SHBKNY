<?php

namespace App\Domain\Influencers\Policies;

use App\Models\Influencer;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

/**
 * صلاحيات ملف المشهور (نطاق 5.1 — قسم 43/45) [2.1].
 *
 * **ملكية قبل صلاحية**: إدارة الملف تمرّ عبر `user_id`، لا عبر دور عام.
 * لهذا لا يحتاج المشهور أصلًا دور `influencer` ليدير ملفه.
 *
 * حالة الملف (`is_hidden`, `platform_rank`, `tier`) **لا يملكها صاحب الملف
 * إطلاقًا** — الأدمن فقط. لو امتلكها لأخفى ملفه بنفسه مت绕过ً المراجعة.
 */
class InfluencerPolicy
{
    use HandlesAuthorization;

    /** الملف العام مرئي للجميع؛ المخفي لإدارته فقط [45]. */
    public function view(?User $actor, Influencer $influencer): bool
    {
        if ($influencer->isVisible()) {
            return true;
        }

        return $this->isOwner($actor, $influencer) || $this->isAdmin($actor);
    }

    public function update(User $actor, Influencer $influencer): bool
    {
        return $this->isOwner($actor, $influencer);
    }

    /** التاجر يقرأ ملف المشهور للاطلاع، لا لتحريره. */
    public function viewForOutreach(User $actor, Influencer $influencer): bool
    {
        return $this->isOwner($actor, $influencer)
            || $this->isAdmin($actor)
            || ($influencer->isVisible() && $actor->can('influencers.view'));
    }

    /** curation على مستوى المنصة: تمييز/ترتيب/إخفاء/تعليق. */
    public function curate(User $actor, Influencer $influencer): bool
    {
        return $actor->can('influencers.manage');
    }

    /** تغيير حالة التوثيق — قرار إداري لا يرسله صاحب الملف. */
    public function verify(User $actor, Influencer $influencer): bool
    {
        return $actor->can('influencers.manage');
    }

    /** إنشاء حساب مشهور نيابةً عنه — الأدمن فقط. */
    public function createAccount(User $actor): bool
    {
        return $actor->can('influencers.manage');
    }

    /** استلام حساب أُنشئ نيابةً — صاحب الحساب الجديد فقط. */
    public function claim(User $actor, Influencer $influencer): bool
    {
        return $this->isOwner($actor, $influencer) && $influencer->isUnclaimed();
    }

    /** حذف الملف — قرار إداري كامل. */
    public function delete(User $actor, Influencer $influencer): bool
    {
        return $actor->can('influencers.manage');
    }

    private function isOwner(?User $actor, Influencer $influencer): bool
    {
        return $actor !== null && $actor->id === $influencer->user_id;
    }

    private function isAdmin(?User $actor): bool
    {
        return $actor !== null && $actor->can('influencers.manage');
    }
}
