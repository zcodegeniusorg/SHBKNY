<?php

namespace App\Domain\Cart\Http\Requests;

use App\Models\Product;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class AddCartItemRequest extends FormRequest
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
            'product_id' => ['required', 'integer', 'min:1', 'exists:products,id'],
            'variant_id' => ['sometimes', 'nullable', 'integer', 'min:1', 'exists:product_variants,id'],
            'quantity' => ['sometimes', 'integer', 'min:1', 'max:10000'],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator): void {
                $product = Product::query()->with(['store', 'variants'])->find($this->input('product_id'));

                if ($product === null) {
                    return;
                }

                if (! $product->isActive() || ! $product->store->isActive()) {
                    $validator->errors()->add('product_id', 'The product is not available for purchase.');
                }

                $variantId = $this->input('variant_id');

                if ($product->variants->isNotEmpty() && $variantId === null) {
                    $validator->errors()->add('variant_id', 'This product requires selecting a variant.');
                }

                if ($product->variants->isEmpty() && $variantId !== null) {
                    $validator->errors()->add('variant_id', 'This product has no variants.');
                }
            },
        ];
    }
}
