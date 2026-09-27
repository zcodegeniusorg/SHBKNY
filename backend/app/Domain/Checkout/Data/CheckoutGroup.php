<?php

namespace App\Domain\Checkout\Data;

use App\Models\Store;

/**
 * مجموعة الشراء لكل متجر — تُبنى من السطر بعد التحقق والحساب (قسم 36).
 */
final readonly class CheckoutGroup
{
    /**
     * @param  array<int, CheckoutLine>  $lines
     */
    public function __construct(
        public Store $store,
        public array $lines,
        public int $subtotalMinor,
        public int $shippingFeeMinor,
        public int $discountMinor,
        public int $totalMinor,
        public string $currency,
    ) {}
}
