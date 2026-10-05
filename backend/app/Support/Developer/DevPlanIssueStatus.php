<?php

namespace App\Support\Developer;

/**
 * حالة الـissue كما وردت في GitHub وقت الاستيراد.
 *
 * هذه لقطة تاريخية لا تتغيّر بعد الاستيراد؛ الحالة التشغيلية للمطور في الصفحة
 * محفوظة منفصلة في `DevPlanStatus` عبر عمود `local_status`.
 */
enum DevPlanIssueStatus: string
{
    /* Issue مفتوح في GitHub. */
    case Open = 'open';

    /* Issue مغلق في GitHub. */
    case Closed = 'closed';

    public function isClosed(): bool
    {
        return $this === self::Closed;
    }

    /** @return list<string> */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
