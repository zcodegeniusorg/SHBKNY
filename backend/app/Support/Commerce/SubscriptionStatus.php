<?php

namespace App\Support\Commerce;

final class SubscriptionStatus
{
    public const ACTIVE = 'active';

    public const CANCELLED = 'cancelled';

    public const EXPIRED = 'expired';

    public static function values(): array
    {
        return [self::ACTIVE, self::CANCELLED, self::EXPIRED];
    }
}
