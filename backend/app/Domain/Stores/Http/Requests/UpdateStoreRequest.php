<?php

namespace App\Domain\Stores\Http\Requests;

use App\Support\Api\RouteKey;
use Illuminate\Foundation\Http\FormRequest;

class UpdateStoreRequest extends FormRequest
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
        $storeId = $this->route('store')?->id;

        return [
            'name' => ['sometimes', 'string', 'min:2', 'max:120'],
            'slug' => ['sometimes', 'string', 'max:80', 'regex:'.RouteKey::PATTERN, 'unique:stores,slug'.($storeId !== null ? ",{$storeId}" : '')],
            'description' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'country' => ['sometimes', 'nullable', 'string', 'max:100'],
            'region' => ['sometimes', 'nullable', 'string', 'max:100'],
            'contact_email' => ['sometimes', 'nullable', 'email', 'max:255'],
            'contact_phone' => ['sometimes', 'nullable', 'string', 'max:32'],
            'whatsapp' => ['sometimes', 'nullable', 'string', 'max:32'],
            'socials' => ['sometimes', 'nullable', 'array'],
            'business_hours' => ['sometimes', 'nullable', 'array'],
            'shipping_policy' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'return_policy' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'replacement_policy' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'warranty_policy' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'logo' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'logo_remove' => ['sometimes', 'boolean'],

            // بانر «عروض خاصة» (مقابل الصورة الثابتة السابقة)
            'offers_banner_title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'offers_banner_subtitle' => ['sometimes', 'nullable', 'string', 'max:255'],
            'offers_banner_image' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp', 'max:8192'],
            'offers_banner_image_remove' => ['sometimes', 'boolean'],

            // بانر «هدية فاخرة» (مقابل الصورة الثابتة السابقة)
            'gift_banner_title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'gift_banner_subtitle' => ['sometimes', 'nullable', 'string', 'max:255'],
            'gift_banner_image' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp', 'max:8192'],
            'gift_banner_image_remove' => ['sometimes', 'boolean'],
        ];
    }
}
