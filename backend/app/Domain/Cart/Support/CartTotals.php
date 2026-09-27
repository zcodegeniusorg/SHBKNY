<?php

namespace App\Domain\Cart\Support;

use App\Models\CartItem;
use Illuminate\Support\Collection;

/**
 * إجماليات سلة بوحدات minor (أصغر وحدة عملة) [2.2.6] — الحساب في الـ Backend فقط.
 *
 * shipping/coupon/points/tax تُضاف في 3.2 (تؤجل ككائن منفصل).
 */
final class CartTotals
{
    public function __construct(
        public readonly int $itemsCount,
        public readonly int $productsCount,
        public readonly int $totalMinor,
    ) {}

    /**
     * @param  Collection<int, CartItem>  $items
     */
    public static function fromItems(Collection $items): self
    {
        $productsCount = $items->count();
        $itemsCount = 0;
        $totalMinor = 0;

        foreach ($items as $item) {
            $itemsCount += (int) $item->quantity;
            $totalMinor += $item->effectivePriceMinor() * (int) $item->quantity;
        }

        return new self($itemsCount, $productsCount, $totalMinor);
    }
}
