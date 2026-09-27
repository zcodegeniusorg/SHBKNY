<?php

namespace App\Support\Moderation;

enum ReportStatus: string
{
    case Open = 'open';

    case UnderReview = 'under_review';

    case Resolved = 'resolved';

    case Dismissed = 'dismissed';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
