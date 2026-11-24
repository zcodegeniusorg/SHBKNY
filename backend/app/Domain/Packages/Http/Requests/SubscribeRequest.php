<?php

namespace App\Domain\Packages\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SubscribeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'store_id' => ['required', 'integer', 'exists:stores,id'],
            'package_id' => ['required', 'integer', 'exists:packages,id'],
            'simulate_payment_failure' => ['sometimes', 'boolean'],
        ];
    }
}
