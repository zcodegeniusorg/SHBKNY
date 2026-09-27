<?php

namespace App\Domain\Users\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreConsentRequest extends FormRequest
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
            'policy_key' => ['required', 'string', 'max:100'],
            'policy_version' => ['required', 'string', 'max:50'],
            'consent_type' => ['sometimes', 'string', 'in:agreement,rejection'],
        ];
    }
}
