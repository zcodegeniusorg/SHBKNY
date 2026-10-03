<?php

namespace App\Domain\Influencers\Http\Resources;

use App\Models\Influencer;
use Illuminate\Http\Request;

/**
 * ملف المشهور كما يراه **صاحبه** (نطاق 5.1).
 *
 * فرق كل ما يراه الجمهور + حقول الحالة والتدقيق. لا رصيد ولا بيانات بنكية
 * (مؤجّلة إلى 5.5) [45] — فلا "أداء" يوهم بمال غير موجود.
 *
 * @mixin Influencer
 */
class InfluencerSelfResource extends InfluencerPublicResource
{
    public function toArray(Request $request): array
    {
        return array_merge(parent::toArray($request), [
            'status' => $this->status->value,
            'verification_status' => $this->verification_status->value,
            'tier' => $this->tier->value,

            /* ما ينتظره صاحب الملف من الأدمن — يفسّر لماذا لا يظهر. */
            'is_hidden' => (bool) $this->is_hidden,
            'hidden_reason' => $this->is_hidden ? $this->hidden_reason : null,

            /* الحساب أُنشئ نيابةً عنه؟ يشرح لماذا لم يستلمه بعد. */
            'is_unclaimed' => $this->resource->isUnclaimed(),

            'public_url' => $this->resource->publicUrl(),
            'status_history' => $this->whenLoaded('statusHistory', fn () => $this->statusHistory
                ->map(fn ($entry): array => [
                    'from' => $entry->from_status,
                    'to' => $entry->to_status,
                    'note' => $entry->note,
                    'at' => $entry->created_at?->toIso8601String(),
                ])->values()),
        ]);
    }
}
