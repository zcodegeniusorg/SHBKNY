<?php

namespace App\Domain\Developer\Http\Resources;

use App\Models\DevPlanScope;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * نطاق خطة التطوير — نسخة المطور.
 *
 * كل بند يحمل `issues` المرتبط به مباشرة، أما الـissues المستقلة بنطاق
 * (`dev_plan_scope_id = null`) فتصل في `meta.standalone_issues` مرة واحدة،
 * فالنص لا يتكرر: Issue النطاق يُعرض داخل نطاقه فقط.
 *
 * @mixin DevPlanScope
 */
class DevPlanScopeResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'code' => $this->code,
            'title' => $this->title,
            'sort_order' => (int) $this->sort_order,
            'status' => $this->status->value,

            /* المرحلة مشتقة من بادئة الكود: 3.3 ⇐ 3. لا يوجد جدول مراحل. */
            'phase' => (int) explode('.', $this->code)[0],
            'items' => DevPlanItemResource::collection($this->whenLoaded('items')),

            /* issue النطاق موضوع هنا لا داخل بنوده: نص واحد بلا تكرار. */
            'issues' => DevPlanIssueResource::collection($this->whenLoaded('issues')),
        ];
    }
}
