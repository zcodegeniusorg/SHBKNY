<?php

namespace App\Domain\Content\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class BannerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // التحديث عبر _method=PUT (multipart) يُرسل كـ POST؛ لذلك نعتمد وجود معامل
        // {banner} في الرابط بدل isMethod() للتمييز بين الإنشاء والتحديث.
        $creating = $this->route('banner') === null;

        return [
            'name_ar' => [$creating ? 'required' : 'sometimes', 'string', 'min:2', 'max:120'],
            'name_en' => ['sometimes', 'nullable', 'string', 'max:120'],
            'image_desktop' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'image_mobile' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'link' => ['sometimes', 'nullable', 'string', 'max:500'],
            'is_active' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:9999'],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator): void {
                if ($this->route('banner') === null) {
                    $hasDesktop = $this->hasFile('image_desktop');
                    $hasMobile = $this->hasFile('image_mobile');

                    if (! $hasDesktop && ! $hasMobile) {
                        $validator->errors()->add(
                            'image_desktop',
                            'أدخل صورة الديسكتوب أو صورة الموبايل (أو كليهما) على الأقل.'
                        );
                    }
                }
            },
        ];
    }
}
