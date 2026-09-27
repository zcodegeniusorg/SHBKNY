<?php

namespace App\Domain\Products\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * استبدال تركيبات منتج (قسم 24) — القائمة تُزامَن بالكامل: موجودة بـ id → تعديل،
 * بلا id → إنشاء، غير واردة → حذف. يُستخدم من PUT /products/{product}/variants.
 */
class UpdateProductVariantsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'variants' => ['required', 'array'],
            'variants.*.id' => ['sometimes', 'integer', 'exists:product_variants,id'],
            'variants.*.attributes' => ['sometimes', 'array'],
            'variants.*.sku' => ['nullable', 'string', 'max:64'],
            'variants.*.barcode' => ['nullable', 'string', 'max:64'],
            'variants.*.price' => ['required_with:variants', 'numeric', 'min:0', 'max:9999999999.99'],
            'variants.*.price_prev' => ['sometimes', 'nullable', 'numeric', 'min:0', 'max:9999999999.99'],
            'variants.*.stock' => ['sometimes', 'integer', 'min:0'],
            'variants.*.stock_alert' => ['sometimes', 'integer', 'min:0'],
            'variants.*.is_active' => ['sometimes', 'boolean'],
            'variants.*.image' => ['nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
        ];
    }
}
