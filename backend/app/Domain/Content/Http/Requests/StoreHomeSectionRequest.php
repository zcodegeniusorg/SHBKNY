<?php

namespace App\Domain\Content\Http\Requests;

use App\Support\Content\HomeSectionItemType;
use App\Support\Content\HomeSectionType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreHomeSectionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->hasPermissionTo('home_sections.manage', 'web');
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'slug' => ['required', 'string', 'max:80', 'regex:/^[a-z0-9\-]+$/i', 'unique:home_sections,slug'],
            'title' => ['required', 'string', 'max:120'],
            'type' => ['required', Rule::in(HomeSectionType::values())],
            'order' => ['sometimes', 'integer', 'min:0', 'max:4294967295'],
            'is_visible' => ['sometimes', 'boolean'],
            'content' => ['sometimes', 'array'],
            'items' => ['sometimes', 'array'],
            'items.*.type' => ['required', Rule::in(HomeSectionItemType::values())],
            'items.*.entity_id' => ['required_unless:items.*.type,custom', 'integer', 'gt:0'],
            'items.*.order' => ['sometimes', 'integer', 'min:0', 'max:4294967295'],
            'items.*.content' => ['sometimes', 'array'],
        ];
    }

    public function withValidator($validator): void
    {
        $validator->after(function ($validator): void {
            $type = $this->input('type');

            if (is_string($type) && HomeSectionType::isAutomatic($type) && ! empty($this->input('items'))) {
                $validator->errors()->add('items', 'هذا القسم تلقائي ولا يقبل عناصر يدوية.');
            }
        });
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'slug.required' => 'معرّف القسم مطلوب.',
            'slug.unique' => 'معرّف القسم مأخوذ بالفعل.',
            'slug.regex' => 'المعرّف يجب أن يحتوي حروفًا لاتينية وأرقامًا وشرطة فقط.',
            'title.required' => 'عنوان القسم مطلوب.',
            'type.required' => 'نوع القسم مطلوب.',
            'type.in' => 'نوع القسم غير صالح.',
            'items.*.type.required' => 'نوع العنصر مطلوب.',
            'items.*.type.in' => 'نوع العنصر غير صالح.',
            'items.*.entity_id.required_unless' => 'حدّد العنصر المقصود (منتج/متجر/تصنيف).',
            'items.*.entity_id.gt' => 'معرّف العنصر غير صالح.',
            'items.in' => 'هذا القسم تلقائي ولا يقبل عناصر يدوية.',
        ];
    }
}
