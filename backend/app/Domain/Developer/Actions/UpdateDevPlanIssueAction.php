<?php

namespace App\Domain\Developer\Actions;

use App\Models\DevPlanIssue;
use App\Models\User;
use App\Support\Audit\AuditService;
use App\Support\Developer\DevPlanStatus;

/**
 * إنهاء issue أو إعادة فتحه من صفحة خطة التطوير.
 *
 * يغيّر `local_status` فقط. حقل `status` يبقى كما استورد من GitHub (مفتوح/مغلق
 * وقت اللقطة): تعديله كان سيجعل السجل يدّعي حالة على GitHub لم نكتبها؛ قرار
 * إغلاق الـissue الفعلي يبقى للمطور خارج المنصة.
 */
final class UpdateDevPlanIssueAction
{
    public function run(DevPlanIssue $issue, DevPlanStatus $status, ?User $actor = null): DevPlanIssue
    {
        $before = ['local_status' => $issue->local_status->value];

        $issue->forceFill(['local_status' => $status->value])->save();

        AuditService::log(
            'developer.dev_plan.issue_status',
            $issue,
            $before,
            ['local_status' => $status->value],
            'dev_plan_issues',
            $actor,
        );

        return $issue->refresh();
    }
}
