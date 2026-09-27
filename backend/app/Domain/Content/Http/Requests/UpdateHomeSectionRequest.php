<?php

namespace App\Domain\Content\Http\Requests;

use App\Support\Content\HomeSectionItemType;
use App\Support\Content\HomeSectionType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateHomeSectionRequest extends FormRequest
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
        $section = $this->route('section');

        return [
            'slug' => ['sometimes', 'string', 'max:80', 'regex:/^[a-z0-9\-]+$/i', Rule::unique('home_sections', 'slug')->ignore($section)],
            'title' => ['sometimes', 'string', 'max:120'],
            'type' => ['sometimes', Rule::in(HomeSectionType::values())],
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
            $type = $this->input('type') ?? $this->route('section')?->type->value;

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
            'slug.unique' => 'معرّف القسم مأخوذ بالفعل.',
            'slug.regex' => 'المعرّف يجب أن يحتوي حروفًا لاتينية وأرقامًا وشرطة فقط.',
            'type.in' => 'نوع القسم غير صالح.',
            'items.*.type.in' => 'نوع العنصر غير صالح.',
            'items.*.entity_id.required_unless' => 'حدّد العنصر المقصود (منتج/متجر/تصنيف).',
            'items.*.entity_id.gt' => 'معرّف العنصر غير صالح.',
            'items.in' => 'هذا القسم تلقائي ولا يقبل عناصر يدوية.',
        ];
    }
}
