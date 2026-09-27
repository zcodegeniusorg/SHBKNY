<?php

namespace App\Domain\Content\Http\Resources;

use App\Models\PromoStrip;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin PromoStrip */
class PromoStripResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'store_id' => $this->store_id,
            'text_ar' => $this->text_ar,
            'text_en' => $this->text_en,
            'icon' => $this->icon,
            'link' => $this->link,
            'is_active' => $this->is_active,
            'sort_order' => $this->sort_order,
            'starts_at' => $this->starts_at?->toIso8601String(),
            'ends_at' => $this->ends_at?->toIso8601String(),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
