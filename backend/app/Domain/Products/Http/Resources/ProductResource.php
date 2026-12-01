<?php

namespace App\Domain\Products\Http\Resources;

use App\Domain\Products\Services\ProductImageStorage;
use App\Models\Product;
use App\Support\Commerce\Money;
use App\Support\Influencers\PromoterCard;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Product */
class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $imageStorage = app(ProductImageStorage::class);
        $mainImage = $this->resource->mainImagePath();

        return [
            'public_id' => $this->public_id,
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'short_description' => $this->short_description,
            'full_description' => $this->full_description,
            'main_image' => $mainImage !== null ? $imageStorage->url($mainImage) : null,
            'sku' => $this->sku,
            'barcode' => $this->barcode,
            'price' => $this->price,
            'price_minor' => (int) $this->price_minor,
            /* سعر التكلفة سري: يظهر فقط في مسارات التاجر والأدمن. */
            'cost_price' => $this->when(
                $request->is('api/v1/account/store/*', 'api/v1/admin/*'),
                fn () => $this->cost_price_minor !== null ? Money::toMajor((int) $this->cost_price_minor) : null,
            ),
            'price_prev' => $this->pricePrev(),
            'price_prev_minor' => $this->price_prev_minor !== null ? (int) $this->price_prev_minor : null,
            'discount_percent' => (int) $this->discount_percent,
            'currency' => Money::code(),
            'stock' => (int) $this->stock,
            'available_stock' => $this->availableStock(),
            'stock_alert' => (int) $this->stock_alert,
            'weight_grams' => $this->weight_grams,
            'dimensions' => [
                'length_cm' => $this->length_cm,
                'width_cm' => $this->width_cm,
                'height_cm' => $this->height_cm,
            ],
            'warranty' => $this->warranty,
            'lead_time_days' => (int) ($this->lead_time_days ?? 1),
            'shipping_info' => $this->shipping_info,
            'seo' => $this->seo,
            'status' => $this->status->value,
            'admin_hidden' => $this->admin_hidden_at !== null,
            'admin_hidden_reason' => $this->admin_hidden_reason,
            'deleted_at' => $this->deleted_at?->toIso8601String(),
            // متوسط التقييم وعدد التقييمات (يُحسبان عبر withAvg/withCount في
            // الاستعلامات العامة؛ يعودان null/غير محسوبين في مسارات لا تحتاجهما).
            'rating' => isset($this->resource->rating)
                ? round((float) $this->resource->rating, 1)
                : null,
            'reviews_count' => isset($this->resource->reviews_count) ? (int) $this->resource->reviews_count : null,
            'store' => $this->whenLoaded('store', fn () => [
                'public_id' => $this->store->public_id,
                'id' => $this->store->id,
                'name' => $this->store->name,
                'slug' => $this->store->slug,
            ]),
            'brand' => $this->whenLoaded('brand', fn () => [
                'id' => $this->brand->id,
                'name' => $this->brand->name,
                'slug' => $this->brand->slug,
            ]),
            'brand_id' => $this->brand_id,
            'category_id' => $this->category_id,
            'category' => $this->whenLoaded('category', fn () => [
                'id' => $this->category->id,
                'name' => $this->category->name,
                'slug' => $this->category->slug,
            ]),
            'categories' => $this->whenLoaded('categories', fn () => $this->categories->map(fn ($category) => [
                'id' => $category->id,
                'name' => $category->name,
                'slug' => $category->slug,
            ])
            ),
            'variants' => $this->whenLoaded('variants', fn () => $this->variants->sortBy('id')->values()->map(fn ($variant) => [
                'id' => $variant->id,
                'attributes' => $variant->attributes,
                'sku' => $variant->sku,
                'barcode' => $variant->barcode,
                'price' => $variant->price,
                'price_minor' => (int) $variant->price_minor,
                'price_prev' => $variant->pricePrev(),
                'price_prev_minor' => $variant->price_prev_minor !== null ? (int) $variant->price_prev_minor : null,
                'discount_percent' => (int) round($variant->price_prev_minor !== null && $variant->price_prev_minor > 0 && $variant->price_minor < $variant->price_prev_minor
                    ? 100 * ($variant->price_prev_minor - $variant->price_minor) / $variant->price_prev_minor
                    : 0),
                'stock' => (int) $variant->stock,
                'stock_alert' => (int) $variant->stock_alert,
                'image' => $variant->image_path !== null ? $imageStorage->url($variant->image_path) : null,
                'is_active' => (bool) $variant->is_active,
                'has_stock' => $variant->hasStock(),
            ])
            ),
            'images' => $this->whenLoaded('images', fn () => $this->images->map(fn ($image) => [
                'id' => $image->id,
                'path' => $imageStorage->url($image->path),
                'order' => (int) $image->order,
                'is_main' => (bool) $image->is_main,
                'variant_id' => $image->variant_id,
            ])
            ),
            'videos' => $this->whenLoaded('videos', fn () => $this->videos->map(fn ($video) => [
                'id' => $video->id,
                'url' => $video->url,
                'thumbnail' => $video->thumbnail_path !== null ? $imageStorage->url($video->thumbnail_path) : null,
                'order' => (int) $video->order,
            ])
            ),
            'promoters' => $this->whenLoaded('promoters', fn () => $this->promoters
                ->filter(fn ($link) => $link->influencer !== null)
                ->unique('influencer_id')
                ->values()
                ->map(fn ($link) => PromoterCard::make($link))
            ),
            'is_verified' => false, // التوثيق يظهر في 7.3 — لا قيم وهمية [121]
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
