<?php

namespace App\Domain\Admin\Http\Requests;

use App\Support\Api\RouteKey;
use Illuminate\Foundation\Http\FormRequest;

class UpdateLegalPagesRequest extends FormRequest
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
            'legal_pages' => ['required', 'array', 'min:1'],
            'legal_pages.*.key' => ['required', 'string', 'max:255', 'regex:'.RouteKey::PATTERN],
            'legal_pages.*.title' => ['required', 'string', 'max:255'],
            'legal_pages.*.content' => ['required', 'string'],
            'legal_pages.*.version' => ['sometimes', 'integer', 'min:1', 'max:2147483647'],
            'legal_pages.*.is_active' => ['required', 'boolean'],
            'legal_pages.*.is_mandatory' => ['sometimes', 'boolean'],
        ];
    }
}
