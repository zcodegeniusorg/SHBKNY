<?php

namespace App\Domain\Products\Http\Requests;

use App\Support\Api\RouteKey;
use App\Support\Commerce\ProductStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * قسم 23 + 24 كامل (تحديث — كل الحقول اختيارية).
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $productId = $this->route('product')?->id;

        return [
            'name' => ['sometimes', 'string', 'min:2', 'max:120'],
            'slug' => ['sometimes', 'string', 'max:80', 'regex:'.RouteKey::PATTERN, 'unique:products,slug'.($productId !== null ? ",{$productId}" : '')],
            'description' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'short_description' => ['sometimes', 'nullable', 'string', 'max:500'],
            'full_description' => ['sometimes', 'nullable', 'string', 'max:20000'],
            'sku' => ['sometimes', 'nullable', 'string', 'max:64'],
            'barcode' => ['sometimes', 'nullable', 'string', 'max:64'],
            'price' => ['sometimes', 'numeric', 'min:0', 'max:9999999999.99'],
            'price_prev' => ['sometimes', 'nullable', 'numeric', 'min:0', 'max:9999999999.99'],
            'stock' => ['sometimes', 'integer', 'min:0'],
            'stock_alert' => ['sometimes', 'integer', 'min:0'],
            'brand_id' => ['sometimes', 'required', 'integer', 'exists:brands,id'],
            'category_id' => ['sometimes', 'required', 'integer', 'exists:categories,id'],
            'weight_grams' => ['sometimes', 'nullable', 'integer', 'min:0'],
            'length_cm' => ['sometimes', 'nullable', 'integer', 'min:0'],
            'width_cm' => ['sometimes', 'nullable', 'integer', 'min:0'],
            'height_cm' => ['sometimes', 'nullable', 'integer', 'min:0'],
            'cost_price' => ['sometimes', 'nullable', 'numeric', 'min:0', 'max:9999999999.99'],
            'warranty' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'lead_time_days' => ['sometimes', 'integer', 'min:0', 'max:365'],
            'shipping_info' => ['sometimes', 'nullable', 'array'],
            'seo' => ['sometimes', 'nullable', 'array'],
            'category_ids' => ['sometimes', 'array'],
            'category_ids.*' => ['integer', 'exists:categories,id'],
            'status' => ['sometimes', 'string', Rule::enum(ProductStatus::class)],
            'main_image' => ['nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'variants' => ['sometimes', 'array'],
            'variants.*.id' => ['sometimes', 'integer', 'exists:product_variants,id'],
            'variants.*.attributes' => ['sometimes', 'array'],
            'variants.*.sku' => ['nullable', 'string', 'max:64'],
            'variants.*.barcode' => ['nullable', 'string', 'max:64'],
            'variants.*.price' => ['sometimes', 'numeric', 'min:0', 'max:9999999999.99'],
            'variants.*.price_prev' => ['sometimes', 'nullable', 'numeric', 'min:0', 'max:9999999999.99'],
            'variants.*.stock' => ['sometimes', 'integer', 'min:0'],
            'variants.*.stock_alert' => ['sometimes', 'integer', 'min:0'],
            'variants.*.is_active' => ['sometimes', 'boolean'],
            'variants.*.image' => ['nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'images' => ['sometimes', 'array'],
            'images.*' => ['image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'videos' => ['sometimes', 'array'],
            'videos.*.url' => ['sometimes', 'string', 'url', 'max:1000'],
            'videos.*.thumbnail' => ['nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
        ];
    }
}
