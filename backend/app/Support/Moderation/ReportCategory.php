<?php

namespace App\Support\Moderation;

enum ReportCategory: string
{
    case Spam = 'spam';

    case Fraud = 'fraud';

    case Abuse = 'abuse';

    case Illegal = 'illegal';

    case Other = 'other';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
