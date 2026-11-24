<?php

namespace App\Domain\Content\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * تحديث هوية المنصة (صور + نصوص): الشعار، صورة الخلفية الرئيسية،
 * بطاقتا الدعوة، وبانر العروض.
 *
 * الصور تُرفَع كملفات منفصلة لكل حقل — استبدال أي ملف يحذف القديم
 * تلقائيًا (نمط `StoreBannerImages`). الحقول النصية اختيارية بالكامل:
 * الفارغة تعني «استخدم النص الافتراضي في الواجهة».
 */
class UpdateSiteBrandingRequest extends FormRequest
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
            'logo' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp,gif', 'max:5120'],
            'logo_remove' => ['sometimes', 'boolean'],

            'hero_background_image' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp', 'max:8192'],
            'hero_background_image_remove' => ['sometimes', 'boolean'],

            'deals_banner_image' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp', 'max:8192'],
            'deals_banner_image_remove' => ['sometimes', 'boolean'],

            'cta_store_image' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp', 'max:8192'],
            'cta_store_image_remove' => ['sometimes', 'boolean'],

            'cta_marketer_image' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,webp', 'max:8192'],
            'cta_marketer_image_remove' => ['sometimes', 'boolean'],

            'deals_title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'deals_subtitle' => ['sometimes', 'nullable', 'string', 'max:255'],

            'cta_store_title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'cta_store_subtitle' => ['sometimes', 'nullable', 'string', 'max:255'],
            'cta_store_action' => ['sometimes', 'nullable', 'string', 'max:255'],

            'cta_marketer_title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'cta_marketer_subtitle' => ['sometimes', 'nullable', 'string', 'max:255'],
            'cta_marketer_action' => ['sometimes', 'nullable', 'string', 'max:255'],
        ];
    }
}
