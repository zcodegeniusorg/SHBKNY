<?php

namespace App\Domain\Cart\Http\Resources;

use App\Domain\Cart\Support\CartTotals;
use App\Domain\Products\Services\ProductImageStorage;
use App\Models\Cart;
use App\Models\CartItem;
use App\Support\Commerce\Money;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Collection;

/**
 * سلة مُقسَّمة بالمخازن (قسم 32) — كل الحسابات بالوحدة minor في الـ Backend [2.2.6].
 *
 * @mixin Cart
 */
class CartResource extends JsonResource
{
    /**
     * S2 — كائن الكوبون المطبَّق (من `CartCouponService::displayPayload`).
     *
     * @var array<string, mixed>|null
     */
    protected $couponPayload = null;

    /**
     * @param  array<string, mixed>|null  $coupon
     */
    public function withCoupon(?array $coupon): self
    {
        $this->couponPayload = $coupon;

        return $this;
    }

    public function toArray(Request $request): array
    {
        $items = $this->items;
        $totals = CartTotals::fromItems($items);

        return [
            'id' => $this->id,
            'items_count' => $totals->itemsCount,
            'products_count' => $totals->productsCount,
            'total_minor' => $totals->totalMinor,
            'total' => Money::toMajor($totals->totalMinor),
            'currency' => Money::code(),
            'coupon' => $this->couponPayload,
            'stores' => $this->storesGroups($items)->values(),
            'items' => $items->map(fn (CartItem $item) => $this->itemPayload($item)),
        ];
    }

    /**
     * @param  Collection<int, CartItem>  $items
     */
    private function storesGroups(Collection $items): Collection
    {
        return $items
            ->groupBy(fn (CartItem $item) => (int) $item->product->store_id)
            ->map(function ($groupItems, int $storeId): array {
                $store = $groupItems->first()->product->store;
                $totals = CartTotals::fromItems($groupItems);

                return [
                    'id' => $storeId,
                    'name' => $store->name,
                    'slug' => $store->slug,
                    'items_count' => $totals->itemsCount,
                    'total_minor' => $totals->totalMinor,
                    'total' => Money::toMajor($totals->totalMinor),
                    'items' => $groupItems->map(fn (CartItem $item) => $this->itemPayload($item))->values(),
                ];
            });
    }

    private function itemPayload(CartItem $item): array
    {
        $imageStorage = app(ProductImageStorage::class);
        $unitMinor = $item->effectivePriceMinor();
        $mainImage = $item->product->mainImagePath();

        return [
            'id' => $item->id,
            'product' => [
                'id' => $item->product->id,
                'public_id' => $item->product->public_id,
                'name' => $item->product->name,
                'slug' => $item->product->slug,
                'main_image' => $mainImage !== null ? $imageStorage->url($mainImage) : null,
            ],
            'variant' => $item->relationLoaded('variant') && $item->variant !== null ? [
                'id' => $item->variant->id,
                'attributes' => $item->variant->attributes,
                'sku' => $item->variant->sku,
                'price' => $item->variant->price,
                'price_minor' => (int) $item->variant->price_minor,
                'image' => $item->variant->image_path !== null
                    ? $imageStorage->url($item->variant->image_path)
                    : null,
                'is_active' => (bool) $item->variant->is_active,
            ] : null,
            'quantity' => $item->quantity,
            'unit_price_minor' => $unitMinor,
            'unit_price' => Money::toMajor($unitMinor),
            'line_total_minor' => $unitMinor * $item->quantity,
            'line_total' => Money::toMajor($unitMinor * $item->quantity),
        ];
    }
}
