<?php

namespace App\Support\Notifications;

final class NotificationType
{
    public const ORDER_PLACED = 'order.placed';

    public const ORDER_PAID = 'order.paid';

    public const ORDER_SHIPPED = 'order.shipped';

    public const ORDER_DELIVERED = 'order.delivered';

    public const ORDER_COMPLETED = 'order.completed';

    public const ORDER_CANCELLED = 'order.cancelled';

    public const ORDER_REFUNDED = 'order.refunded';

    public const ORDER_PARTIALLY_REFUNDED = 'order.partially_refunded';

    public const RETURN_REQUESTED = 'return.requested';

    public const RETURN_APPROVED = 'return.approved';

    public const RETURN_REJECTED = 'return.rejected';

    public const RETURN_COMPLETED = 'return.completed';

    public const WITHDRAWAL_REQUESTED = 'withdrawal.requested';

    public const WITHDRAWAL_APPROVED = 'withdrawal.approved';

    public const WITHDRAWAL_REJECTED = 'withdrawal.rejected';

    public const WITHDRAWAL_PAID = 'withdrawal.paid';

    public const REVIEW_RECEIVED = 'review.received';

    public const LOW_STOCK = 'low_stock';

    /* S10 — اشتراكات الباقات. */
    public const SUBSCRIPTION_EXPIRING = 'subscription.expiring';

    public const SUBSCRIPTION_EXPIRED = 'subscription.expired';

    /* Affiliate (influencer) commissions. */
    public const COMMISSION_PAYABLE = 'commission.payable';

    public const COMMISSION_REVERSED = 'commission.reversed';

    public static function all(): array
    {
        return [
            self::ORDER_PLACED, self::ORDER_PAID, self::ORDER_SHIPPED, self::ORDER_DELIVERED,
            self::ORDER_COMPLETED, self::ORDER_CANCELLED, self::ORDER_REFUNDED, self::ORDER_PARTIALLY_REFUNDED,
            self::RETURN_REQUESTED, self::RETURN_APPROVED, self::RETURN_REJECTED, self::RETURN_COMPLETED,
            self::WITHDRAWAL_REQUESTED, self::WITHDRAWAL_APPROVED, self::WITHDRAWAL_REJECTED, self::WITHDRAWAL_PAID,
            self::REVIEW_RECEIVED, self::LOW_STOCK,
            self::SUBSCRIPTION_EXPIRING, self::SUBSCRIPTION_EXPIRED,
            self::COMMISSION_PAYABLE, self::COMMISSION_REVERSED,
        ];
    }
}
