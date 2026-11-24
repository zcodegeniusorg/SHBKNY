<?php

namespace App\Domain\Stores\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * تعديل بانرات صفحة المتجر (عروض + هدية) من لوحة الأدمن.
 *
 * الأدمن يدير كل شيء في المنصة — بما فيه صور المتاجر ونصوص بانراتها.
 * نفس الحقول التي يرفعها التاجر، لكن بلا تقييد ملكية (الصلاحية
 * `stores.manage` تحمي المسار في RouteServiceProvider).
 */
class UpdateStoreBannersRequest extends FormRequest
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
            'offers_banner_title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'offers_banner_subtitle' => ['sometimes', 'nullable', 'string', 'max:255'],
            'offers_banner_image' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp', 'max:8192'],
            'offers_banner_image_remove' => ['sometimes', 'boolean'],

            'gift_banner_title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'gift_banner_subtitle' => ['sometimes', 'nullable', 'string', 'max:255'],
            'gift_banner_image' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp', 'max:8192'],
            'gift_banner_image_remove' => ['sometimes', 'boolean'],
        ];
    }
}
