<?php

namespace App\Support\Developer;

/**
 * تصنيف الـissue في خطة التطوير.
 *
 * الحالات الأربع من واقع الـlabels الموجودة في الـ49 issue المستورد
 * (`type:scope` / `bug` / `enhancement` / `documentation`).
 * العمود nullable في الجدول: issue محلي قد لا يُصنَّف.
 * باقي الـlabels (`area:*`, `sev:*`, `state:*`) تحفظ كما هي في عمود `labels`
 * ولا تحوَّل إلى enum لأنها بيانات وصفية لا قيم منطق عمل.
 */
enum DevPlanIssueType: string
{
    /* نطاق كامل منقول من `PLAN.md`. */
    case Scope = 'scope';

    /* خلل. */
    case Bug = 'bug';

    /* تحسين. */
    case Enhancement = 'enhancement';

    /* توثيق. */
    case Documentation = 'documentation';

    /** @return list<string> */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
