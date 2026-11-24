<?php

namespace App\Support\Commerce;

enum WithdrawalStatus: string
{
    case Pending = 'pending';

    case Approved = 'approved';

    case Paid = 'paid';

    case Rejected = 'rejected';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
