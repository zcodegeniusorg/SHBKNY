<?php

namespace App\Domain\Checkout\Actions;

use App\Domain\Checkout\Data\CheckoutLine;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Store;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Commerce\StoreStatus;
use Illuminate\Support\Collection;
use Illuminate\Support\Enumerable;

/**
 * تحقق من قابلية شراء سطور السلة (قسم 35) [2.2.4].
 *
 * - يُبنى أسلوب واحد للحالة (preview بلا أقفال، والشراء داخل الترانزاكشن مع الأقفال)
 *   عبر `buildGroups` المشترك.
 * - لا يتم هنا خصم المخزون؛ الخصم حصري في PlaceOrderAction.
 */
final class ValidateCheckoutAction
{
    /**
     * @param  Collection<int, Product>  $products  keyed by id (صفوف مقفولة عند الشراء)
     * @param  Collection<int, ProductVariant>  $variants  keyed by id
     * @param  Collection<int, Store>  $stores  keyed by id
     * @param  Collection<int, CartItem>  $items
     * @return array<int, array{store: Store, lines: array<int, CheckoutLine>}>
     */
    public function buildGroups(
        Enumerable $items,
        Enumerable $products,
        Enumerable $variants,
        Enumerable $stores,
    ): array {
        $groups = [];

        foreach ($items as $item) {
            $product = $products->get($item->product_id);

            if ($product === null || ! $product->isActive()) {
                $this->lineUnavailable($item, null, 'أحد منتجات السلة لم يعد متاحًا للشراء.');
            }

            $store = $stores->get($product->store_id);

            if ($store === null || $store->status !== StoreStatus::Active) {
                $this->lineUnavailable($item, $product, 'المتجر لم يعد متاحًا للشراء.');
            }

            $variant = $item->variant_id !== null ? $variants->get($item->variant_id) : null;

            if ($item->variant_id !== null
                && ($variant === null || $variant->product_id !== $product->id || ! $variant->is_active)) {
                $this->lineUnavailable($item, $product, 'التركيبة المحددة من «'.$product->name.'» لم تعد متاحة.');
            }

            $unitPriceMinor = $variant !== null ? (int) $variant->price_minor : (int) $product->price_minor;
            $stock = $variant !== null ? (int) $variant->stock : (int) $product->stock;
            $quantity = max(1, (int) $item->quantity);

            if ($stock < $quantity) {
                throw new ApiException(
                    ErrorCode::INSUFFICIENT_STOCK,
                    'الكمية المتاحة من «'.$product->name.'» غير كافية.',
                    [
                        'product_id' => $product->id,
                        'requested' => $quantity,
                        'available' => $stock,
                    ],
                );
            }

            $groups[$store->id]['store'] = $store;
            $groups[$store->id]['lines'][] = new CheckoutLine(
                product: $product,
                variant: $variant,
                quantity: $quantity,
                unitPriceMinor: $unitPriceMinor,
            );
        }

        return array_values($groups);
    }

    /**
     * تحقق سريع بلا أقفال (للواجهة/المعاينة) — تُحمَّل طبقة واحدة بدون FOR UPDATE.
     *
     * @return array<int, array{store: Store, lines: array<int, CheckoutLine>}>
     */
    public function preview(User $user): array
    {
        $items = $this->cartItems($user);

        $productIds = $items->pluck('product_id')->filter()->all();
        $variantIds = $items->pluck('variant_id')->filter()->all();

        $products = Product::query()
            ->whereIn('id', $productIds)
            ->get()
            ->keyBy('id');

        $variants = $variantIds !== [] ? ProductVariant::query()->whereIn('id', $variantIds)->get()->keyBy('id') : collect();
        $storeIds = $items->map(fn (CartItem $item) => $products->get($item->product_id)?->store_id)->filter()->all();
        $stores = $storeIds !== [] ? Store::query()->whereIn('id', $storeIds)->get()->keyBy('id') : collect();

        return $this->buildGroups($items, $products, $variants, $stores);
    }

    /**
     * @throws ApiException
     */
    private function lineUnavailable(CartItem $item, ?Product $product, string $message): never
    {
        throw new ApiException(ErrorCode::VALIDATION_ERROR, $message, [
            'product_id' => $item->product_id,
        ]);
    }

    private function cartItems(User $user): Enumerable
    {
        $cart = $user->cart()->first();

        if ($cart === null) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'سلة التسوق فارغة.');
        }

        $items = $cart->items()->get();

        if ($items->isEmpty()) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'سلة التسوق فارغة.');
        }

        return $items;
    }
}
