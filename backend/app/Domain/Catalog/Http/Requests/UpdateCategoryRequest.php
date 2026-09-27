<?php

namespace App\Domain\Catalog\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->hasPermissionTo('catalog.manage', 'web');
    }

    public function rules(): array
    {
        $category = $this->route('category')?->id ?? $this->route('category');

        return [
            'name' => ['sometimes', 'string', 'max:120'],
            'slug' => ['sometimes', 'string', 'max:80', 'regex:/^[a-z0-9\-]+$/i', Rule::unique('categories', 'slug')->ignore($category)],
            'parent_id' => ['nullable', 'integer', 'min:1', 'exists:categories,id', Rule::notIn([$category])],
            'icon' => ['nullable', 'string', 'max:32'],
            'image' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'image_path' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:5000'],
            'meta_title' => ['nullable', 'string', 'max:120'],
            'meta_description' => ['nullable', 'string', 'max:255'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:4294967295'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'slug.unique' => 'الرابط مأخوذ.',
            'slug.regex' => 'الرابط يجب أن يحتوي حروف لاتينية وأرقام وشرطة فقط.',
            'parent_id.exists' => 'التصنيف الأب غير موجود.',
            'parent_id.not_in' => 'التصنيف لا يمكن أن يكون أبًا لنفسه.',
            'image.image' => 'الصورة يجب أن تكون ملف صورة.',
            'image.mimes' => 'صيغة الصورة غير مدعومة (المسموح: jpeg, png, webp, gif).',
            'image.max' => 'حجم الصورة يتجاوز 5 ميجابايت.',
        ];
    }
}
