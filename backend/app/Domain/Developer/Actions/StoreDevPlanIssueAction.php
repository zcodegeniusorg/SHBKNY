<?php

namespace App\Domain\Developer\Actions;

use App\Models\DevPlanIssue;
use App\Models\DevPlanItem;
use App\Models\DevPlanScope;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use App\Support\Developer\DevPlanIssueSource;
use App\Support\Developer\DevPlanIssueStatus;

/**
 * إنشاء issue محلي داخل صفحة خطة التطوير.
 *
 * لا يتصل بـGitHub إطلاقًا: `source` يثبت `local` و`source_number` يبقى `null`
 * و`source_url` فارغًا، فلا يوجد رقم ولا رابط يمكن أن يقود إلى GitHub.
 */
final class StoreDevPlanIssueAction
{
    /** @param  array<string, mixed>  $data */
    public function run(array $data, ?User $actor = null): DevPlanIssue
    {
        $item = $this->resolveItem($data);
        $scope = $item?->scope ?? $this->resolveScope($data);

        /* نطاق مختلف عن نطاق البند — ارتباط غير متسق يُرفض بدل حفظه. */
        $itemScopeId = $data['dev_plan_scope_id'] ?? null;
        if ($item !== null && $itemScopeId !== null && (int) $item->dev_plan_scope_id !== (int) $itemScopeId) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'البند المحدد لا ينتمي إلى النطاق المحدد.', [
                'dev_plan_item_id' => ['البند المحدد لا ينتمي إلى النطاق المحدد.'],
            ]);
        }

        $issue = DevPlanIssue::query()->create([
            'dev_plan_scope_id' => $scope?->getKey(),
            'dev_plan_item_id' => $item?->getKey(),
            'source' => DevPlanIssueSource::Local->value,
            'source_number' => null,
            'source_url' => null,
            'title' => $data['title'],
            'body' => $data['body'] ?? null,
            'status' => DevPlanIssueStatus::Open->value,
            'local_status' => $data['local_status'],
            'issue_type' => $data['issue_type'] ?? null,
            'milestone' => $data['milestone'] ?? null,
            'labels' => [],
            'sort_order' => (int) DevPlanIssue::query()
                ->where('dev_plan_scope_id', $scope?->getKey())
                ->max('sort_order') + 1,
        ]);

        AuditService::log(
            'developer.dev_plan.issue_create',
            $issue,
            [],
            [
                'title' => $issue->title,
                'local_status' => $issue->local_status->value,
                'dev_plan_scope_id' => $issue->dev_plan_scope_id,
            ],
            'dev_plan_issues',
            $actor,
        );

        return $issue->refresh();
    }

    /** @param  array<string, mixed>  $data */
    private function resolveScope(array $data): ?DevPlanScope
    {
        $scopeId = $data['dev_plan_scope_id'] ?? null;

        return $scopeId === null ? null : DevPlanScope::query()->findOrFail((int) $scopeId);
    }

    /** @param  array<string, mixed>  $data */
    private function resolveItem(array $data): ?DevPlanItem
    {
        $itemId = $data['dev_plan_item_id'] ?? null;

        return $itemId === null ? null : DevPlanItem::query()->findOrFail((int) $itemId);
    }
}
