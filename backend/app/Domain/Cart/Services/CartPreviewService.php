<?php

namespace App\Domain\Cart\Services;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Database\Eloquent\Collection;

final class CartPreviewService
{
    /**
     * @param  array<int, array{product_id: int, variant_id?: int|null, quantity: int}>  $lines
     * @return array{0: Cart, 1: array}
     */
    public function preview(array $lines): array
    {
        $merged = [];

        foreach ($lines as $line) {
            $productId = (int) $line['product_id'];
            $variantId = isset($line['variant_id']) ? (int) $line['variant_id'] : null;
            $key = $productId.':'.($variantId ?? 'none');
            $merged[$key] ??= ['product_id' => $productId, 'variant_id' => $variantId, 'quantity' => 0];
            $merged[$key]['quantity'] += (int) $line['quantity'];
        }

        $products = Product::query()
            ->with(['store', 'images', 'variants'])
            ->whereKey(array_column($merged, 'product_id'))
            ->get()->keyBy('id');

        $items = new Collection;
        $unavailable = [];

        foreach ($merged as $line) {
            $product = $products->get($line['product_id']);
            $variant = $product?->variants->firstWhere('id', $line['variant_id']);

            $reason = match (true) {
                $product === null => 'not_found',
                ! $product->isActive() || ! $product->store?->isActive() => 'inactive',
                $line['variant_id'] === null && $product->variants->isNotEmpty() => 'variant_required',
                $line['variant_id'] !== null && ($variant === null || ! $variant->is_active) => 'variant_invalid',
                default => null,
            };

            if ($reason === null) {
                $item = (new CartItem($line))
                    ->setRelation('product', $product)
                    ->setRelation('variant', $variant);

                if ($item->effectiveStock() <= 0) {
                    $reason = 'out_of_stock';
                } else {
                    $item->quantity = min($item->quantity, $item->effectiveStock());
                    $items->push($item);
                }
            }

            if ($reason !== null) {
                $unavailable[] = [
                    'product_id' => $line['product_id'],
                    'variant_id' => $line['variant_id'],
                    'reason' => $reason,
                ];
            }
        }

        return [(new Cart)->setRelation('items', $items), $unavailable];
    }
}
