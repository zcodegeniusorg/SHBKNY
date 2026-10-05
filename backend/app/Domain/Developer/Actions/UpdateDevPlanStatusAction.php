<?php

namespace App\Domain\Developer\Actions;

use App\Models\DevPlanItem;
use App\Models\DevPlanScope;
use App\Models\User;
use App\Support\Audit\AuditService;
use App\Support\Developer\DevPlanStatus;

/**
 * تعديل حالة نطاق أو بند خطة التطوير.
 *
 * تغيير حالة البند يعيد اشتقاق حالة نطاقه تلقائيًا حتى لا تتناقض الشجرة؛
 * تغيير حالة النطاق يدويًا يتجاوز هذا الاشتقاق (قرار المطور أعلى من الحساب).
 */
final class UpdateDevPlanStatusAction
{
    public function runScope(DevPlanScope $scope, DevPlanStatus $status, ?User $actor = null): DevPlanScope
    {
        $before = ['status' => $scope->status->value];

        $scope->forceFill(['status' => $status->value])->save();

        AuditService::log(
            'developer.dev_plan.scope_status',
            $scope,
            $before,
            ['status' => $status->value],
            'dev_plan_scopes',
            $actor,
        );

        return $scope->refresh();
    }

    public function runItem(DevPlanItem $item, DevPlanStatus $status, ?User $actor = null): DevPlanItem
    {
        $before = ['status' => $item->status->value];

        /* `is_done` مرآة للحالة المعتمدة: حالة done ⇐ checkbox مُعلَّم. */
        $item->forceFill([
            'status' => $status->value,
            'is_done' => $status === DevPlanStatus::Done,
        ])->save();

        $this->syncScopeStatus($item->scope, $actor);

        AuditService::log(
            'developer.dev_plan.item_status',
            $item,
            $before,
            ['status' => $status->value],
            'dev_plan_items',
            $actor,
        );

        return $item->refresh();
    }

    /**
     * حالة النطاق تُشتق من بنوده بعد أي تغيير، بنفس قاعدة الاستيراد:
     * منجز كله · جارٍ إن كان فيه منجز أو جارٍ · مؤجّل إن كان كله مؤجّل · غير ذلك لم يبدأ.
     */
    private function syncScopeStatus(DevPlanScope $scope, ?User $actor): void
    {
        $scope->refresh();

        $statuses = $scope->items()->pluck('status')->map(fn (DevPlanStatus $status): string => $status->value)->all();

        $status = match (true) {
            $statuses === [] => DevPlanStatus::Todo,
            count(array_unique($statuses)) === 1 && $statuses[0] === DevPlanStatus::Done->value => DevPlanStatus::Done,
            in_array(DevPlanStatus::InProgress->value, $statuses, true) => DevPlanStatus::InProgress,
            in_array(DevPlanStatus::Done->value, $statuses, true) => DevPlanStatus::InProgress,
            count(array_unique($statuses)) === 1 && $statuses[0] === DevPlanStatus::Deferred->value => DevPlanStatus::Deferred,
            default => DevPlanStatus::Todo,
        };

        if ($scope->status === $status) {
            return;
        }

        $this->runScope($scope, $status, $actor);
    }
}
