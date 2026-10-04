<?php

namespace App\Domain\Influencers\Http\Requests;

use App\Models\Influencer;

/**
 * تعديل ملف المشهور من طرف الأدمن (نطاق 5.1 — إدارة المنصة).
 *
 * يرث `UpdateInfluencerProfileRequest` كاملاً ولا يغيّر ولا سطراً من القواعد:
 * اختلاف واحد مقصود — البوابة. صاحب الملف يعدّ بــ`update` (ملكية `user_id`
 * فقط)، والأدمن يعدّ بــ`curate` (`influencers.manage`). لو أُعيد استخدام
 * الطلب نفسه لأحدهما لحصل أحد أمرين: إما أن يتحرّر الأدمن من الملكية (يمنحه
 * على `update`)، أو يُمنع من التعديل أصلاً.
 *
 * نفس القواعد تعني نفس حدود العرض: `niche`/`followers_count`/
 * `engagement_rate` ما زالت غائبة — تغييرها يمرّ بقرار `curate` منفصل.
 */
class AdminUpdateInfluencerRequest extends UpdateInfluencerProfileRequest
{
    public function authorize(): bool
    {
        $influencer = $this->route('influencer');

        return $influencer instanceof Influencer
            && (bool) $this->user()?->can('curate', $influencer);
    }
}
