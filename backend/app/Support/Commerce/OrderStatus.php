<?php

namespace App\Support\Commerce;

enum OrderStatus: string
{
    case Draft = 'draft';

    case PendingPayment = 'pending_payment';

    case Paid = 'paid';

    case Processing = 'processing';

    case Shipped = 'shipped';

    case Delivered = 'delivered';

    case Completed = 'completed';

    case Cancelled = 'cancelled';

    case Refunded = 'refunded';

    case PartiallyRefunded = 'partially_refunded';

    case Disputed = 'disputed';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
