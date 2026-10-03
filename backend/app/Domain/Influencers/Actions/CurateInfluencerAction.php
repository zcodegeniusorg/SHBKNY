<?php

namespace App\Domain\Influencers\Actions;

use App\Models\Influencer;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use App\Support\Influencers\InfluencerStateMachine;
use App\Support\Influencers\InfluencerStatus;

/**
 * curation على مستوى المنصة (الأدمن فقط) — قسم 48/5 [5].
 *
 * قراران منفصلان عمدًا:
 * - `is_hidden` (منصة) — إخفاء عام.
 * - `status` (دورة حياة) — تعليق/إعادة. «مخفي» ≠ «موقوف»: المخفي يبقى
 *   نشطًا ويعود بضغطة، والموقوف يمرّ بمراجعة (انظر InfluencerStateMachine).
 *
 * **الأسقف**: `max_featured_platform` يمنع تمييز الجميع — التمييز بلا سقف
 * يفقد معناه. يتحقق `CurateStoreInfluencerAction` من سقف المتجر.
 */
final class CurateInfluencerAction
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function run(Influencer $influencer, array $data, ?User $actor = null): Influencer
    {
        $influencer->refresh();

        /* ——— الإخفاء على مستوى المنصة ——— */
        if (array_key_exists('is_hidden', $data)) {
            $hide = (bool) $data['is_hidden'];

            $influencer->update([
                'is_hidden' => $hide,
                'hidden_reason' => $hide ? ($data['hidden_reason'] ?? null) : null,
            ]);
        }

        /* ——— التمييز على مستوى المنصة ——— */
        if (array_key_exists('is_featured', $data) && $data['is_featured'] === true) {
            $this->assertFeaturedWithinPlatformCap($influencer);
        }

        if (array_key_exists('is_featured', $data) || array_key_exists('platform_rank', $data)) {
            $update = [];
            if (array_key_exists('is_featured', $data)) {
                $update['is_featured'] = (bool) $data['is_featured'];
            }
            if (array_key_exists('platform_rank', $data)) {
                $update['platform_rank'] = (int) $data['platform_rank'];
            }
            $influencer->update($update);
        }

        /* ——— تغيير الحالة (تعليق/إعادة/رفض) عبر آلة الحالات ——— */
        if (array_key_exists('status', $data)) {
            $to = InfluencerStatus::from($data['status']);

            /* تعليق: يتطلّب سببًا مكتوبًا (المراجعة) [48]. */
            if ($to === InfluencerStatus::Suspended && empty($data['status_note'])) {
                throw new ApiException(ErrorCode::VALIDATION_ERROR, 'سبب الإيقاف مطلوب.');
            }

            InfluencerStateMachine::transition($influencer, $to, $data['status_note'] ?? null, $actor);
        }

        AuditService::log('influencer.platform_curation', $influencer, [], array_intersect_key($data, array_flip(['is_hidden', 'is_featured', 'platform_rank', 'status'])), 'influencers');

        return $influencer->refresh();
    }

    private function assertFeaturedWithinPlatformCap(Influencer $influencer): void
    {
        $cap = (int) config('influencers.display.max_featured_platform', 12);

        $current = Influencer::query()->where('is_featured', true)->count();

        /* المميّز حاليًا — إعادة تمييزه لا تُستهلك سقفًا جديدًا. */
        if ($influencer->is_featured || $current < $cap) {
            return;
        }

        throw new ApiException(
            ErrorCode::VALIDATION_ERROR,
            "بلغ الحد الأقصى للتمييز على المنصة ({$cap}). ألغِ تمييز مشهور آخر أولًا.",
        );
    }
}
