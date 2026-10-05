<?php

namespace App\Domain\Developer\Http\Resources;

use App\Models\DevPlanIssue;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * issue خطة التطوير — نسخة المطور.
 *
 * `status` هي حالة GitHub التاريخية و`local_status` هي الحالة المعتمدة للعرض؛
 * الاثنتان تُعرضان لأن المطور يتقدّم محليًا بلا كتابة على GitHub.
 *
 * @mixin DevPlanIssue
 */
class DevPlanIssueResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'source' => $this->source->value,
            'source_number' => $this->source_number,
            'source_url' => $this->source_url,
            'title' => $this->title,
            'body' => $this->body,
            'status' => $this->status->value,
            'local_status' => $this->local_status->value,
            'issue_type' => $this->issue_type?->value,
            'milestone' => $this->milestone,
            'labels' => $this->labels ?? [],
            'sort_order' => (int) $this->sort_order,
            'dev_plan_scope_id' => $this->dev_plan_scope_id,
            'dev_plan_item_id' => $this->dev_plan_item_id,
        ];
    }
}
