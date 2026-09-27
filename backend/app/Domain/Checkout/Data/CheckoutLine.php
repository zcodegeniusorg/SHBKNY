<?php

namespace App\Domain\Checkout\Data;

use App\Models\Product;
use App\Models\ProductVariant;

/**
 * سطر مُتحقق منه داخل إجراء الشراء — لقطة السعر/التركيبة وقت الطلب (قسم 36).
 */
final readonly class CheckoutLine
{
    public function __construct(
        public Product $product,
        public ?ProductVariant $variant,
        public int $quantity,
        public int $unitPriceMinor,
    ) {}
}
