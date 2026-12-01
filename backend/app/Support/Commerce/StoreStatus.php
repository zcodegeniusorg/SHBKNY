<?php

namespace App\Support\Commerce;

enum StoreStatus: string
{
    case Pending = 'pending';

    case Active = 'active';

    case Suspended = 'suspended';

    /** رفض طلب فتح المتجر (مع سبب) — يمنع الظهور العام مثل الإيقاف. */
    case Rejected = 'rejected';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
