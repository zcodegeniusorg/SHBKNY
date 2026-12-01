<?php

namespace App\Domain\Products\Actions;

use App\Domain\Products\Services\ProductImageStorage;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Store;
use App\Support\Audit\AuditService;
use App\Support\Commerce\Money;
use App\Support\Commerce\ProductStatus;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * إنشاء منتج كامل (قسم 23 + 24) داخل transaction واحدة [2.2.5]:
 * product + variants + images + videos، مع كشف ازدواج التركيبات ورفض
 * تكرار SKU في نفس المتجر [2.2.3].
 */
final class CreateProductAction
{
    public function __construct(private readonly ProductImageStorage $imageStorage) {}

    /**
     * @param  array<string, mixed>  $data  بيانات validated (بدون images/videos/variants).
     * @param  list<mixed>  $variants
     * @param  list<UploadedFile>  $images
     * @param  list<array{url: string, thumbnail?: string|null}>  $videos
     * @param  list<int>  $categoryIds
     */
    public function run(
        Store $store,
        array $data,
        array $variants = [],
        array $images = [],
        array $videos = [],
        array $categoryIds = [],
        ?UploadedFile $mainImage = null,
    ): Product {
        return DB::transaction(function () use ($store, $data, $variants, $images, $videos, $categoryIds, $mainImage): Product {
            $this->assertSkuAvailable($store, $data['sku'] ?? null);

            $priceMinor = Money::toMinor((string) $data['price']);
            $prevMinor = isset($data['price_prev'])
                ? Money::toMinor((string) $data['price_prev'])
                : null;

            $product = $store->products()->create([
                'name' => $data['name'],
                'slug' => $data['slug'],
                'short_description' => $data['short_description'] ?? null,
                'full_description' => $data['full_description'] ?? null,
                'sku' => $data['sku'] ?? null,
                'barcode' => $data['barcode'] ?? null,
                'price_minor' => $priceMinor,
                'price_prev_minor' => $prevMinor,
                'discount_percent' => $this->discountPercent($priceMinor, $prevMinor),
                'stock' => (int) ($data['stock'] ?? 0),
                'stock_alert' => (int) ($data['stock_alert'] ?? 0),
                'brand_id' => $data['brand_id'] ?? null,
                'category_id' => $data['category_id'] ?? null,
                'weight_grams' => $data['weight_grams'] ?? null,
                'length_cm' => $data['length_cm'] ?? null,
                'width_cm' => $data['width_cm'] ?? null,
                'height_cm' => $data['height_cm'] ?? null,
                'warranty' => $data['warranty'] ?? null,
                'cost_price_minor' => isset($data['cost_price']) ? Money::toMinor((string) $data['cost_price']) : null,
                'lead_time_days' => $data['lead_time_days'] ?? 1,
                'shipping_info' => $data['shipping_info'] ?? null,
                'seo' => $data['seo'] ?? null,
                'status' => ProductStatus::from($data['status'] ?? ProductStatus::Draft->value),
            ]);

            if ($product->sku === null || $product->sku === '') {
                $product->update(['sku' => 'SKU-'.$product->id]);
            }

            if ($categoryIds !== []) {
                $product->categories()->sync($categoryIds);
            }

            $this->replaceVariants($product, $variants);
            $this->replaceImages($product, $images);
            $this->replaceVideos($product, $videos);

            if ($mainImage !== null) {
                $product->update(['main_image' => $this->imageStorage->store($mainImage)]);
            }

            AuditService::log('store.product.create', $product, [], [
                'name' => $product->name,
                'slug' => $product->slug,
                'price_minor' => $product->price_minor,
                'status' => $product->status->value,
                'variants' => count($variants),
            ], 'store');

            return $product->fresh();
        });
    }

    /**
     * بناء/استبدال تركيبات المنتج مع كشف الازدواج.
     *
     * @param  list<mixed>  $variants
     */
    protected function replaceVariants(Product $product, array $variants): void
    {
        $this->assertNoDuplicateCombinations($variants);

        $product->variants()->delete();

        foreach ($variants as $variant) {
            $imagePath = ! empty($variant['image']) && is_object($variant['image'])
                ? $this->imageStorage->store($variant['image'])
                : null;

            $priceMinor = Money::toMinor((string) $variant['price']);
            $prevMinor = isset($variant['price_prev'])
                ? Money::toMinor((string) $variant['price_prev'])
                : null;

            $product->variants()->create([
                'attributes' => $this->normalizeAttributes($variant['attributes'] ?? []),
                'sku' => $variant['sku'] ?? null,
                'barcode' => $variant['barcode'] ?? null,
                'price_minor' => $priceMinor,
                'price_prev_minor' => $prevMinor,
                'stock' => (int) ($variant['stock'] ?? 0),
                'stock_alert' => (int) ($variant['stock_alert'] ?? 0),
                'image_path' => $imagePath,
                'is_active' => $variant['is_active'] ?? true,
            ]);
        }
    }

    /**
     * @param  list<mixed>  $variants
     * @return list<string>
     */
    protected function normalizeAttributes(array $attributes): array
    {
        if ($attributes === []) {
            return [];
        }

        ksort($attributes);

        return $attributes;
    }

    /**
     * @param  list<mixed>  $variants
     */
    protected function assertNoDuplicateCombinations(array $variants): void
    {
        $seen = [];

        foreach ($variants as $variant) {
            $combo = json_encode($this->normalizeAttributes($variant['attributes'] ?? []), JSON_THROW_ON_ERROR);

            if ($combo !== '[]' && in_array($combo, $seen, true)) {
                throw ValidationException::withMessages([
                    'variants' => 'لا يمكن تكرار نفس تركيبة الخصائص أكثر من مرة.',
                ]);
            }

            $seen[] = $combo;
        }
    }

    /**
     * @param  list<UploadedFile>  $images
     */
    protected function replaceImages(Product $product, array $images): void
    {
        if ($images === []) {
            return;
        }

        $this->deleteStoredImages($product);

        $product->images()->delete();

        foreach ($images as $index => $image) {
            $product->images()->create([
                'path' => $this->imageStorage->store($image),
                'order' => $index,
                'is_main' => $index === 0,
            ]);
        }
    }

    /**
     * @param  list<array{url: string, thumbnail?: string|null}>  $videos
     */
    protected function replaceVideos(Product $product, array $videos): void
    {
        if ($videos === []) {
            return;
        }

        $product->videos()->delete();

        foreach ($videos as $index => $video) {
            $product->videos()->create([
                'url' => $video['url'],
                'thumbnail_path' => $video['thumbnail'] ?? null,
                'order' => $index,
            ]);
        }
    }

    protected function deleteStoredImages(Product $product): void
    {
        $this->imageStorage->deleteMany($product->images()->pluck('path')->all());

        $variantImagePaths = $product->variants()->pluck('image_path')->all();
        $this->imageStorage->deleteMany(array_filter($variantImagePaths, fn (?string $p) => $p !== null));
    }

    /**
     * يتحقق أن sku غير مستخدم في منتج/تركيبة أخرى بالمتجر نفسه [2.2.3].
     */
    protected function assertSkuAvailable(Store $store, ?string $sku, ?int $ignoreProductId = null): void
    {
        if ($sku === null || $sku === '') {
            return;
        }

        $existingProduct = Product::query()
            ->where('store_id', $store->id)
            ->where('sku', $sku)
            ->when($ignoreProductId !== null, fn ($q) => $q->where('id', '!=', $ignoreProductId))
            ->exists();

        $existingVariant = ProductVariant::query()
            ->whereHas('product', fn ($q) => $q->where('store_id', $store->id)->where('id', '!=', $ignoreProductId ?? 0))
            ->where('sku', $sku)
            ->exists();

        if ($existingProduct || $existingVariant) {
            throw ValidationException::withMessages(['sku' => 'SKU مستخدم بالفعل في المتجر.']);
        }
    }

    protected function discountPercent(int $priceMinor, ?int $prevMinor): int
    {
        if ($prevMinor === null || $prevMinor <= 0 || $priceMinor <= 0 || $priceMinor >= $prevMinor) {
            return 0;
        }

        return (int) round(100 * ($prevMinor - $priceMinor) / $prevMinor);
    }
}
