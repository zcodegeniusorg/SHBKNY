<?php

namespace App\Domain\Products\Support;

use App\Models\Product;
use App\Support\Audit\AuditService;
use App\Support\Commerce\ProductStatus;
use InvalidArgumentException;

/**
 * آلة الحالات الصريحة للمنتج [2.8].
 *
 * لا يُكتب `$product->status = ...` من أي مكان — الانتقال الوحيد عبر transitionTo()
 * الذي يتحقق من خريطة الانتقالات المسموحة ويرفض غير المعرّف + يسجّل Audit.
 *
 * الحالات: draft | active | paused | archived (+ soft delete — deleted ليس حالة).
 */
final class ProductStateMachine
{
    /**
     * خريطة الانتقالات المسموحة (from → to[]).
     *
     * @return array<string, list<string>>
     */
    public static function transitions(): array
    {
        return [
            ProductStatus::Draft->value => [
                ProductStatus::Active->value,
                ProductStatus::Archived->value,
            ],
            ProductStatus::Active->value => [
                ProductStatus::Paused->value,
                ProductStatus::Archived->value,
            ],
            ProductStatus::Paused->value => [
                ProductStatus::Active->value,
            ],
            ProductStatus::Archived->value => [
                ProductStatus::Active->value,
            ],
        ];
    }

    public static function allowed(string $from, string $to): bool
    {
        return in_array($to, self::transitions()[$from] ?? [], true);
    }

    public function transitionTo(Product $product, ProductStatus $target, ?string $ref = null): Product
    {
        $from = $product->status;

        if (! self::allowed($from->value, $target->value)) {
            throw new InvalidArgumentException(
                sprintf('Invalid product status transition: %s -> %s', $from->value, $target->value),
            );
        }

        $product->status = $target;
        $product->save();

        AuditService::log('product.status.transition', $product, [
            'status' => $from->value,
        ], [
            'status' => $target->value,
        ], $ref);

        return $product->refresh();
    }
}
