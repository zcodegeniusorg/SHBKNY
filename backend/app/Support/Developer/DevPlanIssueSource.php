<?php

namespace App\Support\Developer;

/**
 * مصدر الـissue في خطة التطوير.
 *
 * `Github` = لقطة مستوردة من issues المستودع وقت الاستيراد.
 * `Local`  = issue أُنشئ داخل صفحة المطور، وهو محلي بالكامل ولا يُكتب في GitHub.
 */
enum DevPlanIssueSource: string
{
    /* مستورد من GitHub. */
    case Github = 'github';

    /* أُنشئ داخل المنصة. */
    case Local = 'local';

    /** هل السجل قادم من لقطة GitHub؟ */
    public function isGithub(): bool
    {
        return $this === self::Github;
    }

    /** @return list<string> */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
