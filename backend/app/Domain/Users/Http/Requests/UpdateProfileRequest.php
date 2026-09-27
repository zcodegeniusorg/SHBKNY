<?php

namespace App\Domain\Users\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProfileRequest extends FormRequest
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
            'name' => ['sometimes', 'string', 'max:100'],
            'locale' => ['sometimes', 'string', 'in:'.implode(',', config('api.locales'))],
            'currency' => ['sometimes', 'string', 'size:3', 'in:'.implode(',', array_map('strtoupper', config('api.currencies')))],
            'country' => ['nullable', 'string', 'size:2'],
            'region' => ['nullable', 'string', 'max:100'],
            'notification_preferences' => ['sometimes', 'nullable', 'array', 'max:20'],
            'notification_preferences.*' => ['boolean'],
        ];
    }
}
