<?php

namespace App\Domain\Products\Actions;

use App\Domain\Products\Services\ProductImageStorage;
use App\Models\Product;
use App\Models\Store;
use App\Support\Audit\AuditService;
use App\Support\Commerce\Money;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * تحديث منتج (قسم 23) مع مزامنة تعقولية للتركيبات [2.2.5]:
 * - تركيبة موجودة برقم id → تعديل؛ بدون id → إنشاء؛ غير موجودة في القائمة → حذف.
 * - SKU مكرر في المتجر → رفض [2.2.3].
 * - الحالة لا تُغيّر هنا إطلاقًا — الانتقالات عبر الـ State Machine فقط [2.8].
 */
final class UpdateProductAction
{
    public function __construct(private readonly ProductImageStorage $imageStorage) {}

    /**
     * @param  array<string, mixed>  $data
     * @param  list<mixed>  $variants
     * @param  list<mixed>  $images
     * @param  list<array{url: string, thumbnail?: string|null}>  $videos
     * @param  list<int>  $categoryIds
     */
    public function run(
        Product $product,
        array $data,
        array $variants = [],
        array $images = [],
        array $videos = [],
        array $categoryIds = [],
    ): Product {
        return DB::transaction(function () use ($product, $data, $variants, $images, $videos, $categoryIds): Product {
            $store = $product->store;

            $this->assertSkuAvailable($store, $data['sku'] ?? null, $product->id);

            $payload = $this->buildPayload($product, $data);

            $product->update($payload);

            if (array_key_exists('main_image', $data)) {
                $newMain = is_object($data['main_image'])
                    ? $this->imageStorage->store($data['main_image'])
                    : null;

                $oldMain = $product->main_image;

                $product->update(['main_image' => $newMain]);

                if ($oldMain !== null && $newMain !== null && $oldMain !== $newMain) {
                    $this->imageStorage->deleteMany([$oldMain]);
                }
            }

            if (isset($data['category_ids'])) {
                $product->categories()->sync($categoryIds);
            }

            if ($variants !== []) {
                $this->syncVariants($product, $variants);
            }

            if ($images !== []) {
                $this->replaceImages($product, $images);
            }

            if ($videos !== []) {
                $this->replaceVideos($product, $videos);
            }

            AuditService::log('store.product.update', $product, [], $payload, 'store');

            return $product->refresh();
        });
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    protected function buildPayload(Product $product, array $data): array
    {
        $payload = [];

        foreach ([
            'name', 'slug', 'short_description', 'full_description', 'barcode',
            'stock', 'stock_alert', 'brand_id', 'category_id', 'weight_grams', 'length_cm',
            'width_cm', 'height_cm', 'warranty', 'lead_time_days', 'shipping_info', 'seo',
        ] as $field) {
            if (array_key_exists($field, $data)) {
                $payload[$field] = $data[$field];
            }
        }

        if (array_key_exists('cost_price', $data)) {
            $payload['cost_price_minor'] = $data['cost_price'] === null ? null : Money::toMinor((string) $data['cost_price']);
        }

        if (array_key_exists('sku', $data)) {
            $payload['sku'] = $data['sku'];
        }

        if (array_key_exists('price', $data)) {
            $priceMinor = Money::toMinor((string) $data['price']);
            $payload['price_minor'] = $priceMinor;
            $prevMinor = array_key_exists('price_prev', $data)
                ? Money::toMinor((string) $data['price_prev'])
                : $product->price_prev_minor;
            $payload['price_prev_minor'] = $prevMinor;
            $payload['discount_percent'] = $this->discountPercent($priceMinor, $prevMinor);
        } elseif (array_key_exists('price_prev', $data)) {
            $payload['price_prev_minor'] = Money::toMinor((string) $data['price_prev']);
            $payload['discount_percent'] = $this->discountPercent(
                (int) $product->price_minor,
                (int) $payload['price_prev_minor'],
            );
        }

        return $payload;
    }

    /**
     * مزامنة التركيبات مع القائمة الجديدة (export بمعرفات).
     *
     * @param  list<mixed>  $variants
     */
    protected function syncVariants(Product $product, array $variants): void
    {
        $incomingIds = [];

        foreach ($variants as $variant) {
            $incomingIds[] = $variant['id'] ?? null;
        }

        $product->variants()
            ->when(! empty(array_filter($incomingIds)), fn ($q) => $q->whereNotIn('id', array_filter($incomingIds)))
            ->get()
            ->each(function ($variant): void {
                if ($variant->image_path !== null) {
                    $this->imageStorage->deleteMany([$variant->image_path]);
                }

                $variant->delete();
            });

        $this->assertNoDuplicateCombinations($variants);

        foreach ($variants as $variant) {
            $imagePath = ! empty($variant['image']) && is_object($variant['image'])
                ? $this->imageStorage->store($variant['image'])
                : null;

            $priceMinor = Money::toMinor((string) $variant['price']);
            $prevMinor = isset($variant['price_prev'])
                ? Money::toMinor((string) $variant['price_prev'])
                : null;

            $payload = [
                'attributes' => $this->normalizeAttributes($variant['attributes'] ?? []),
                'sku' => $variant['sku'] ?? null,
                'barcode' => $variant['barcode'] ?? null,
                'price_minor' => $priceMinor,
                'price_prev_minor' => $prevMinor,
                'stock' => (int) ($variant['stock'] ?? 0),
                'stock_alert' => (int) ($variant['stock_alert'] ?? 0),
                'is_active' => $variant['is_active'] ?? true,
            ];

            if (isset($variant['id'])) {
                $existing = $product->variants()->find($variant['id']);

                if ($imagePath !== null && $existing?->image_path !== null) {
                    $this->imageStorage->deleteMany([$existing->image_path]);
                }

                if ($existing !== null) {
                    $existing->update([...$payload, 'image_path' => $imagePath ?? $existing->image_path]);

                    continue;
                }
            }

            $product->variants()->create([...$payload, 'image_path' => $imagePath]);
        }
    }

    protected function replaceImages(Product $product, array $images): void
    {
        $this->imageStorage->deleteMany($product->images()->pluck('path')->all());
        $product->images()->delete();

        foreach ($images as $index => $image) {
            $product->images()->create([
                'path' => $this->imageStorage->store($image),
                'order' => $index,
                'is_main' => $index === 0,
            ]);
        }
    }

    protected function replaceVideos(Product $product, array $videos): void
    {
        $product->videos()->delete();

        foreach ($videos as $index => $video) {
            $product->videos()->create([
                'url' => $video['url'],
                'thumbnail_path' => $video['thumbnail'] ?? null,
                'order' => $index,
            ]);
        }
    }

    protected function normalizeAttributes(array $attributes): array
    {
        if ($attributes === []) {
            return [];
        }

        ksort($attributes);

        return $attributes;
    }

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

    protected function assertSkuAvailable(Store $store, ?string $sku, ?int $ignoreProductId = null): void
    {
        if ($sku === null || $sku === '') {
            return;
        }

        $existing = Product::query()
            ->where('store_id', $store->id)
            ->where('sku', $sku)
            ->where('id', '!=', $ignoreProductId ?? 0)
            ->exists();

        if ($existing) {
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
