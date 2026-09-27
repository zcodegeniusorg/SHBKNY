<?php

namespace App\Domain\Catalog\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBrandRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->hasPermissionTo('catalog.manage', 'web');
    }

    public function rules(): array
    {
        $brand = $this->route('brand')?->id ?? $this->route('brand');

        return [
            'name' => ['sometimes', 'string', 'max:120'],
            'slug' => ['sometimes', 'string', 'max:80', 'regex:/^[a-z0-9\-]+$/i', Rule::unique('brands', 'slug')->ignore($brand)],
            'logo' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'logo_remove' => ['sometimes', 'boolean'],
            'category_id' => ['sometimes', 'required', 'integer', 'exists:categories,id'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'slug.unique' => 'الرابط مأخوذ.',
            'slug.regex' => 'الرابط يجب أن يحتوي حروف لاتينية وأرقام وشرطة فقط.',
            'logo.image' => 'الشعار يجب أن يكون ملف صورة.',
            'logo.mimes' => 'صيغة الشعار غير مدعومة (المسموح: jpeg, png, webp, gif).',
            'logo.max' => 'حجم الشعار يتجاوز 5 ميجابايت.',
        ];
    }
}
