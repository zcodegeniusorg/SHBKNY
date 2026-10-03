<?php

namespace App\Domain\Influencers\Actions;

use App\Models\Influencer;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;

/**
 * استلام حساب مشهور أُنشئ نيابةً عن صاحبه (Claim) [5.1].
 *
 * الآلية تحلّ خوف «الأدمن يعرف كلمة السر»: الأدمن يُنشئ الملف ويربطه
 * بمستخدم قائم، ويستلمه المالك الحقيقي فيقبله. هنا نُثبّت الاستلام بربط
 * الحساب + طابع `claimed_at`.
 *
 * **الشرط**: الملف `isUnclaimed()` = تم إنشاؤه نيابةً ولم يُستلم. و`user_id`
 * إلزامي في الجدول، و`InfluencerPolicy::claim` يشترط `isOwner` — فلا مجال
 * لclaim ملفٍّ لا مالك له. فحص التطابق أدناه دفاع ثانٍ في طبقة الـAction.
 */
final class ClaimInfluencerAccountAction
{
    public function run(User $actor, Influencer $influencer): Influencer
    {
        if (! $influencer->isUnclaimed()) {
            throw new ApiException(ErrorCode::CONFLICT, 'هذا الحساب مستلم مسبقًا.');
        }

        /* يُمنع أي شخص غير المستهدف من الاستلام. */
        if ($influencer->user_id !== null && $influencer->user_id !== $actor->id) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'غير مصرح باستلام هذا الحساب.');
        }

        if ($actor->influencer()->whereKeyNot($influencer->getKey())->exists()) {
            throw new ApiException(ErrorCode::CONFLICT, 'لديك ملف مشهور بالفعل.');
        }

        $influencer->update([
            'claimed_at' => now(),
        ]);

        AuditService::log('influencer.account_claimed', $influencer, [], ['by' => $actor->id], 'influencers');

        return $influencer->refresh();
    }
}
