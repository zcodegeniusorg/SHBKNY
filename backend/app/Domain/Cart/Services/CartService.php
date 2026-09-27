<?php

namespace App\Domain\Cart\Services;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

final class CartService
{
    public function cartFor(User $user): Cart
    {
        return $user->cart()?->first() ?? $user->cart()->create([]);
    }

    /**
     * @return array{0: Cart, 1: CartItem, 2: string} [cart, item, حدث (added|updated)]
     */
    public function add(User $user, Product $product, int $quantity, ?int $variantId = null): array
    {
        $variant = $this->resolveVariant($product, $variantId);

        $cart = $this->cartFor($user);

        $current = $cart->items()
            ->where('product_id', $product->id)
            ->when($variantId === null, fn (Builder $q) => $q->whereNull('variant_id'))
            ->when($variantId !== null, fn (Builder $q) => $q->where('variant_id', $variantId))
            ->first();

        $stock = $variant !== null ? (int) $variant->stock : (int) $product->stock;

        $total = ($current?->quantity ?? 0) + $quantity;

        if ($total > $stock) {
            throw new ApiException(ErrorCode::INSUFFICIENT_STOCK, "Requested quantity exceeds the available stock ({$stock}).");
        }

        if ($current) {
            $current->update(['quantity' => $total]);

            return [$cart, $current->refresh(), 'updated'];
        }

        $item = $cart->items()->create([
            'product_id' => $product->id,
            'variant_id' => $variantId,
            'quantity' => $quantity,
        ]);

        return [$cart, $item, 'added'];
    }

    public function updateQuantity(Cart $cart, CartItem $item, int $quantity): CartItem
    {
        $stock = $item->effectiveStock();

        if ($quantity > $stock) {
            throw new ApiException(ErrorCode::INSUFFICIENT_STOCK, "Requested quantity exceeds the available stock ({$stock}).");
        }

        $item->update(['quantity' => $quantity]);

        return $item->refresh();
    }

    public function remove(Cart $cart, CartItem $item): void
    {
        $cart->items()->whereKey($item->id)->delete();
    }

    public function clear(Cart $cart): void
    {
        $cart->items()->delete();
    }

    public function loadCart(Cart $cart): Collection
    {
        return $cart->items()
            ->with(['product.store', 'product.images', 'variant'])
            ->latest('id')
            ->get();
    }

    /**
     * تحقق التركيبة: منتج بالتركيبات يلزمه تركيبٌ نشط تابع له؛ منتجٌ بلا تركيبات يرفض التركيب.
     */
    private function resolveVariant(Product $product, ?int $variantId): ?ProductVariant
    {
        $hasVariants = $product->relationLoaded('variants')
            ? $product->variants->isNotEmpty()
            : $product->variants()->exists();

        if ($variantId === null) {
            if ($hasVariants) {
                throw new ApiException(ErrorCode::VALIDATION_ERROR, 'This product requires selecting a variant.');
            }

            return null;
        }

        if (! $hasVariants) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'This product has no variants.');
        }

        $variant = ProductVariant::query()->find($variantId);

        if ($variant === null || $variant->product_id !== $product->id || ! $variant->is_active) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'The selected variant is not available.');
        }

        return $variant;
    }
}
