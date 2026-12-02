<?php

namespace App\Domain\Packages\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePackageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'string', 'max:120', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/', 'unique:packages,slug'],
            'description' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'price_minor' => ['required', 'integer', 'min:0'],
            'duration_days' => ['required', 'integer', 'min:1', 'max:3650'],
            'is_active' => ['sometimes', 'boolean'],
            'commission_bps' => ['sometimes', 'nullable', 'integer', 'min:0', 'max:5000'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
            'features' => ['sometimes', 'array'],
            'features.*.key' => ['required_with:features', 'string', 'max:64'],
            'features.*.label' => ['required_with:features', 'string', 'max:120'],
            'features.*.enabled' => ['sometimes', 'boolean'],
            'features.*.limit_value' => ['sometimes', 'nullable', 'integer', 'min:0'],
        ];
    }
}
