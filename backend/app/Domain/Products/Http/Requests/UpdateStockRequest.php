<?php

namespace App\Domain\Products\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * تحديث مخزون منتج أو تركيبة عبر ChangeStockAction [2.2.4].
 */
class UpdateStockRequest extends FormRequest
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
            'stock' => ['required', 'integer', 'min:0'],
            'variant_id' => ['sometimes', 'nullable', 'integer', 'exists:product_variants,id'],
        ];
    }
}
