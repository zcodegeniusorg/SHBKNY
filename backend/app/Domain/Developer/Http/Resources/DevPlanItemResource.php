<?php

namespace App\Domain\Developer\Http\Resources;

use App\Models\DevPlanItem;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * بند خطة التطوير — نسخة المطور.
 *
 * العنوان نص حرفي طويل من `PLAN.md` (أطول بند 782 حرفًا) فيبقى كاملًا هنا؛
 * الواجهة هي المسؤولة عن العرض والاختصار.
 *
 * @mixin DevPlanItem
 */
class DevPlanItemResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'code' => $this->code,
            'title' => $this->title,
            'is_done' => (bool) $this->is_done,
            'status' => $this->status->value,
            'sort_order' => (int) $this->sort_order,
            'notes' => $this->notes,
            'issues' => DevPlanIssueResource::collection($this->whenLoaded('issues')),
        ];
    }
}
