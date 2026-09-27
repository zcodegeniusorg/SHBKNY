<?php

namespace App\Domain\Admin\Http\Requests;

use App\Support\Api\RouteKey;
use Illuminate\Foundation\Http\FormRequest;

class UpdateFeatureFlagsRequest extends FormRequest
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
            'feature_flags' => ['required', 'array', 'min:1'],
            'feature_flags.*.key' => ['required', 'string', 'max:255', 'regex:'.RouteKey::PATTERN],
            'feature_flags.*.name' => ['required', 'string', 'max:255'],
            'feature_flags.*.description' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'feature_flags.*.is_enabled' => ['required', 'boolean'],
        ];
    }
}
