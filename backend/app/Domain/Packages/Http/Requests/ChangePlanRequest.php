<?php

namespace App\Domain\Packages\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ChangePlanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'package_id' => ['required', 'integer', 'exists:packages,id'],
            'simulate_payment_failure' => ['sometimes', 'boolean'],
        ];
    }
}
