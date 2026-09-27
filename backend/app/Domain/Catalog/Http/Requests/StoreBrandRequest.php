<?php

namespace App\Domain\Catalog\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreBrandRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->hasPermissionTo('catalog.manage', 'web');
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'string', 'max:80', 'regex:/^[a-z0-9\-]+$/i', 'unique:brands,slug'],
            'logo' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'اسم العلامة التجارية مطلوب.',
            'slug.required' => 'الرابط مطلوب.',
            'slug.unique' => 'الرابط مأخوذ.',
            'slug.regex' => 'الرابط يجب أن يحتوي حروف لاتينية وأرقام وشرطة فقط.',
            'logo.image' => 'الشعار يجب أن يكون ملف صورة.',
            'logo.mimes' => 'صيغة الشعار غير مدعومة (المسموح: jpeg, png, webp, gif).',
            'logo.max' => 'حجم الشعار يتجاوز 5 ميجابايت.',
        ];
    }
}
