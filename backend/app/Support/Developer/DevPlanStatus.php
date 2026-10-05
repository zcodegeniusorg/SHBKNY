<?php

namespace App\Support\Developer;

/**
 * حالة بند/نطاق خطة التطوير.
 *
 * الحالة المعتمدة في صفحة المطور فقط؛ `PLAN.md` و`TASKS.md` مجمّدان ولا يُكتب فيهما
 * وضع الإنجاز. الانتقال بين الحالات ليس محكومًا بـstate machine لأن الخطة أداة
 * تتبّع لا سير عمل له مراحل إجبارية.
 */
enum DevPlanStatus: string
{
    /* لم يبدأ. */
    case Todo = 'todo';

    /* جارٍ التنفيذ الآن. */
    case InProgress = 'in_progress';

    /* منجز ومكتمل. */
    case Done = 'done';

    /* مؤجّل بقرار واعٍ — ليس منجزًا ولا مطروحًا من الخطة. */
    case Deferred = 'deferred';

    /** البند يُعد منجزًا. */
    public function isDone(): bool
    {
        return $this === self::Done;
    }

    /** @return list<string> */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
