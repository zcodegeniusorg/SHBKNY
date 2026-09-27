<?php

namespace App\Domain\Admin\Http\Requests;

use App\Support\Api\RouteKey;
use Illuminate\Foundation\Http\FormRequest;

class UpdateSettingsRequest extends FormRequest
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
            'settings' => ['required', 'array', 'min:1'],
            'settings.*.key' => ['required', 'string', 'max:255', 'regex:'.RouteKey::PATTERN],
            'settings.*.value' => ['sometimes', 'nullable'],
            'settings.*.group' => ['sometimes', 'nullable', 'string', 'max:100'],
            'settings.*.is_public' => ['sometimes', 'boolean'],
        ];
    }
}
