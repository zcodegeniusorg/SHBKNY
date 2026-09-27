<?php

namespace App\Support\Commerce;

enum PaymentStatus: string
{
    case Unpaid = 'unpaid';

    case Paid = 'paid';

    case Failed = 'failed';

    case Refunded = 'refunded';

    case PartiallyRefunded = 'partially_refunded';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
