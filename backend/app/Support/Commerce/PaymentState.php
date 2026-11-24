<?php

namespace App\Support\Commerce;

/**
 * S3 — حالة معاملة الدفع لدى البوابة (على جدول `payments` —
 * ليست `PaymentStatus` الخاص بالطلب/الفرع: unpaid/paid/failed/refunded).
 */
enum PaymentState: string
{
    case Pending = 'pending';

    case Succeeded = 'succeeded';

    case Failed = 'failed';

    case Expired = 'expired';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
