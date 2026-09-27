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
            'logo' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'logo_remove' => ['sometimes', 'boolean'],
        ];
    }
}
