<?php

namespace App\Domain\Stores\Http\Requests;

use App\Support\Api\RouteKey;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class StoreApplicationRequest extends FormRequest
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
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'slug' => ['required', 'string', 'max:80', 'regex:'.RouteKey::PATTERN, 'unique:stores,slug'],
            'description' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'full_description' => ['sometimes', 'nullable', 'string', 'max:20000'],
            'logo_path' => ['sometimes', 'nullable', 'string', 'max:2048'],
            'logo' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'cover_path' => ['sometimes', 'nullable', 'string', 'max:2048'],
            'country' => ['sometimes', 'nullable', 'string', 'max:2'],
            'region' => ['sometimes', 'nullable', 'string', 'max:120'],
            'contact_email' => ['sometimes', 'nullable', 'email', 'max:255'],
            'contact_phone' => ['sometimes', 'nullable', 'string', 'max:30'],
            'whatsapp' => ['sometimes', 'nullable', 'string', 'max:30'],
            'socials' => ['sometimes', 'nullable', 'array'],
            'business_hours' => ['sometimes', 'nullable', 'array'],
            'shipping_policy' => ['sometimes', 'nullable', 'string', 'max:20000'],
            'return_policy' => ['sometimes', 'nullable', 'string', 'max:20000'],
            'replacement_policy' => ['sometimes', 'nullable', 'string', 'max:20000'],
            'warranty_policy' => ['sometimes', 'nullable', 'string', 'max:20000'],
            'commercial_registration' => ['sometimes', 'nullable', 'string', 'max:191'],
            'categories' => ['sometimes', 'array'],
            'categories.*' => ['integer', 'exists:categories,id'],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator): void {
                if ($this->user()?->store()->exists()) {
                    $validator->errors()->add('store', 'The user already has a store.');
                }
            },
        ];
    }
}
