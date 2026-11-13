<?php

namespace App\Domain\Cart\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CartPreviewRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $rules = ['items' => ['required', 'array', 'list', 'min:1', 'max:50'], 'items.*' => ['required', 'array']];

        // Availability is returned per line rather than rejected by validation.
        foreach ((new AddCartItemRequest)->rules() as $field => $fieldRules) {
            $rules['items.*.'.$field] = array_values(array_filter(
                $fieldRules,
                fn (string $rule) => ! str_starts_with($rule, 'exists:')
                    && ! ($field === 'quantity' && $rule === 'sometimes'),
            ));
        }

        $rules['items.*.quantity'][] = 'required';

        return $rules;
    }
}
