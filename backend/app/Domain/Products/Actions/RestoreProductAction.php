<?php

namespace App\Domain\Products\Actions;

use App\Domain\Products\Support\ProductStateMachine;
use App\Models\Product;
use App\Support\Commerce\ProductStatus;

/**
 * استعادة منتج مُؤرشف (الانتقال archived → active) عبر الـ State Machine فقط [2.8].
 */
final class RestoreProductAction
{
    public function __construct(private readonly ProductStateMachine $stateMachine) {}

    public function run(Product $product, ?string $ref = null): Product
    {
        return $this->stateMachine->transitionTo($product, ProductStatus::Active, $ref);
    }
}
