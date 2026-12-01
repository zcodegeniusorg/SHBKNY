<?php

namespace App\Domain\Products\Actions;

use App\Domain\Products\Support\ProductStateMachine;
use App\Models\Product;
use App\Support\Commerce\ProductStatus;

/**
 * نشر منتج (draft|paused → active — وأيضًا archived → active) عبر الـ State Machine فقط [2.8].
 * التاجر يعيد نشر النسخة المنسوخة بنفسه (CopyProductAction تُنشئ draft).
 */
final class PublishProductAction
{
    public function __construct(private readonly ProductStateMachine $stateMachine) {}

    public function run(Product $product, ?string $ref = null): Product
    {
        /* منتج أخفاه الأدمن: التاجر لا يعيد نشره (يرفع الأدمن الإخفاء أولًا). */
        if ($ref === 'store' && $product->admin_hidden_at !== null) {
            throw new \InvalidArgumentException('Product is hidden by the platform admin.');
        }

        return $this->stateMachine->transitionTo($product, ProductStatus::Active, $ref);
    }
}
