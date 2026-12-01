<?php

namespace App\Domain\Products\Actions;

use App\Domain\Products\Services\ProductImageStorage;
use App\Models\Product;
use App\Support\Audit\AuditService;
use App\Support\Commerce\ProductStatus;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * نسخة كاملة من منتج (قسم 22) داخل transaction واحدة [2.2.5]:
 * data + variants + صور منسوخة على القرص + فيديوهات + تصنيفات.
 * الحالة الجديدة دائمًا `draft` — التاجر يعيد نشرها بنفسه (لا نسخ حالة نشطة).
 * slug/sku جديدان بصيغة `-copy-{suffix}`.
 */
final class CopyProductAction
{
    private const string SUFFIX_PATTERN = '[a-z0-9]{6}';

    public function __construct(private readonly ProductImageStorage $imageStorage) {}

    public function run(Product $source, ?string $ref = null): Product
    {
        return DB::transaction(function () use ($source, $ref): Product {
            $source->loadMissing(['variants', 'images', 'videos', 'categories']);

            $suffix = Str::lower(Str::random(6));

            $copy = $source->store->products()->create([
                'name' => $source->name,
                'slug' => $this->uniqueSlug($source->slug, $suffix),
                'description' => $source->description,
                'main_image' => $source->main_image !== null
                    ? $this->imageStorage->copy($source->main_image)
                    : null,
                'short_description' => $source->short_description,
                'full_description' => $source->full_description,
                'sku' => $this->suffixedSku($source->sku, $suffix),
                'barcode' => $source->barcode,
                'price_minor' => (int) $source->price_minor,
                'price_prev_minor' => $source->price_prev_minor,
                'discount_percent' => (int) $source->discount_percent,
                'stock' => (int) $source->stock,
                'stock_alert' => (int) $source->stock_alert,
                'brand_id' => $source->brand_id,
                'category_id' => $source->category_id,
                'weight_grams' => $source->weight_grams,
                'length_cm' => $source->length_cm,
                'width_cm' => $source->width_cm,
                'height_cm' => $source->height_cm,
                'warranty' => $source->warranty,
                'cost_price_minor' => $source->cost_price_minor,
                'lead_time_days' => (int) ($source->lead_time_days ?? 1),
                'shipping_info' => $source->shipping_info,
                'seo' => $source->seo,
                'status' => ProductStatus::Draft,
            ]);

            $copy->categories()->sync($source->categories->pluck('id')->all());

            foreach ($source->variants as $variant) {
                $copy->variants()->create([
                    'attributes' => $variant->attributes,
                    'sku' => $this->suffixedSku($variant->sku, $suffix),
                    'barcode' => $variant->barcode,
                    'price_minor' => (int) $variant->price_minor,
                    'price_prev_minor' => $variant->price_prev_minor,
                    'stock' => (int) $variant->stock,
                    'stock_alert' => (int) $variant->stock_alert,
                    'image_path' => $variant->image_path !== null
                        ? $this->imageStorage->copy($variant->image_path)
                        : null,
                    'is_active' => (bool) $variant->is_active,
                ]);
            }

            foreach ($source->images as $image) {
                $copy->images()->create([
                    'path' => $this->imageStorage->copy($image->path),
                    'order' => (int) $image->order,
                    'is_main' => (bool) $image->is_main,
                ]);
            }

            foreach ($source->videos as $video) {
                $copy->videos()->create([
                    'url' => $video->url,
                    'thumbnail_path' => $video->thumbnail_path !== null
                        ? $this->imageStorage->copy($video->thumbnail_path)
                        : null,
                    'order' => (int) $video->order,
                ]);
            }

            AuditService::log('store.product.copy', $copy, [], [
                'source_product_id' => $source->id,
                'name' => $copy->name,
                'slug' => $copy->slug,
                'status' => $copy->status->value,
            ], $ref);

            return $copy->fresh();
        });
    }

    private function uniqueSlug(string $slug, string $suffix): string
    {
        $candidate = $slug.'-copy-'.$suffix;
        $attempt = 0;

        while (Product::withTrashed()->where('slug', $candidate)->exists()) {
            $candidate = $slug.'-copy-'.Str::lower(Str::random(6)).'-'.(++$attempt);
        }

        return $candidate;
    }

    private function suffixedSku(?string $sku, string $suffix): ?string
    {
        if ($sku === null || $sku === '') {
            return null;
        }

        return $sku.'-copy-'.$suffix;
    }

    /**
     * يُتيح للاختبارات التحقق من الصيغة.
     */
    public static function suffixPattern(): string
    {
        return '/'.self::SUFFIX_PATTERN.'/';
    }
}
