<?php

namespace App\Domain\Influencers\Http\Resources;

use App\Models\Influencer;
use Illuminate\Http\Request;

/**
 * الملف كما يراه **الأدمن** (نطاق 5.1 — قسم 48).
 *
 * يشمل كل حقول الـcuration التي لا يملكها صاحب الملف: الإخفاء، التمييز،
 * الترتيب اليدوي، وسبب الإخفاء. الأسقف تُقرأ من `config/influencers.php`
 * عند التحقق من المدخلات، لا من هنا.
 *
 * @mixin Influencer
 */
class InfluencerAdminResource extends InfluencerSelfResource
{
    public function toArray(Request $request): array
    {
        return array_merge(parent::toArray($request), [
            /* ——— قرارات المنصة ——— */
            'platform_curation' => [
                'is_hidden' => (bool) $this->is_hidden,
                'is_featured' => (bool) $this->is_featured,
                'platform_rank' => (int) $this->platform_rank,
                'hidden_reason' => $this->hidden_reason,
            ],

            /* الحساب ومن أنشأه — صفر في التقييم الذاتي. */
            'account' => [
                'user_id' => $this->user_id,
                'created_by_user_id' => $this->created_by_user_id,
                'claimed_at' => $this->claimed_at?->toIso8601String(),
            ],

            'public_id' => $this->public_id,
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),

            /* حضوره في متاجر المنصة — لأغراض التنبيه عند السحب. */
            'stores' => $this->whenLoaded('stores', fn () => $this->stores
                ->map(fn ($row): array => [
                    'store_id' => $row->store_id,
                    'is_hidden' => (bool) $row->is_hidden,
                    'is_featured' => (bool) $row->is_featured,
                    'rank' => (int) $row->rank,
                ])->values()),
        ]);
    }
}
