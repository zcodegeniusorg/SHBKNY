<?php

namespace App\Domain\Products\Actions;

use App\Domain\Products\Support\ProductStateMachine;
use App\Models\Product;
use App\Support\Commerce\ProductStatus;

/**
 * أرشفة منتج (إيقاف نهائي عن العرض) — عبر الـ State Machine فقط [2.8] في
 * الانتقال draft|active → archived. يبقى في السجل (soft delete ≠ archived).
 */
final class ArchiveProductAction
{
    public function __construct(private readonly ProductStateMachine $stateMachine) {}

    public function run(Product $product, ?string $ref = null): Product
    {
        return $this->stateMachine->transitionTo($product, ProductStatus::Archived, $ref);
    }
}
