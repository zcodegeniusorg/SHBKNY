<?php

namespace App\Domain\Catalog\Http\Resources;

use App\Domain\Products\Services\ProductImageStorage;
use App\Models\Product;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Product */
class CatalogProductResource extends JsonResource
{
    public function toArray($request): array
    {
        $currency = $this->currency ?? $this->store?->currency ?? 'KWD';
        $price = (float) $this->price;

        return [
            'id' => $this->id,
            'public_id' => $this->public_id,
            'name' => $this->name,
            'slug' => $this->slug,
            'price' => $price,
            'price_minor' => (int) $this->price_minor,
            'price_prev_minor' => $this->price_prev_minor,
            'currency' => $currency,
            // Both sides in minor units: comparing against the major-unit price reported ~100%.
            'discount_percent' => $this->price_prev_minor > $this->price_minor
                ? (int) round(($this->price_prev_minor - $this->price_minor) / $this->price_prev_minor * 100)
                : null,
            'stock' => $this->stock,
            // متوسط التقييم وعدد التقييمات (withAvg/withCount في الاستعلام).
            'rating' => isset($this->resource->rating)
                ? round((float) $this->resource->rating, 1)
                : null,
            'reviews_count' => isset($this->resource->reviews_count) ? (int) $this->resource->reviews_count : null,
            // Falls back to the gallery (when eager-loaded) — most products have no `main_image` column value.
            'main_image' => app(ProductImageStorage::class)->url($this->mainImagePath()),
            'store' => $this->whenLoaded('store', fn () => [
                'id' => $this->store->id,
                'name' => $this->store->name,
                'slug' => $this->store->slug,
                'currency' => $this->store->currency,
            ]),
            'brand' => $this->whenLoaded('brand', fn () => [
                'id' => $this->brand->id,
                'name' => $this->brand->name,
            ]),
            'created_at' => $this->created_at?->toISO8601String(),
            // تركيبات مختصرة «لإضافة سريعة» للسلة من البطاقات العامة (بدون فتح صفحة المنتج).
            // تُحمَّل كسلسلة (eager-load) في مصادر المقطع العامة فقط، فتظهر هنا عند توفرها.
            'variants' => $this->whenLoaded('variants', fn () => $this->variants->sortBy('id')->values()->map(fn ($variant) => [
                'id' => $variant->id,
                'is_active' => (bool) $variant->is_active,
                'stock' => (int) $variant->stock,
                'price_minor' => (int) $variant->price_minor,
                'has_stock' => $variant->hasStock(),
            ])),
        ];
    }
}
