<?php

namespace App\Support\Commerce;

enum StoreStatus: string
{
    case Pending = 'pending';

    case Active = 'active';

    case Suspended = 'suspended';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
