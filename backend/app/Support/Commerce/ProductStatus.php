<?php

namespace App\Support\Commerce;

enum ProductStatus: string
{
    case Draft = 'draft';

    case Active = 'active';

    case Paused = 'paused';

    case Archived = 'archived';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
