<?php

namespace App\Domain\Influencers\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * تحديث ملف المشهور من طرف صاحبه (نطاق 5.1).
 *
 * `niche` و`followers_count` و`engagement_rate` **مفقودة عمدًا**: الطلب الأول
 * يعلنها عند الانضمام، والتغيير بعده يمرّ عبر مراجعة (5.2/الإدارة)، فلا
 * يمنح المزامنة الفورية حق inflated الأرقام. `social_links` تمرّ بـ`Sanitizer`
 * في `UpdateInfluencerProfileAction` لا هنا.
 */
class UpdateInfluencerProfileRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('update', $this->route('influencer'));
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        $rules = config('influencers.username_rules');

        return [
            'username' => [
                'sometimes', 'string',
                'min:'.$rules['min'], 'max:'.$rules['max'],
                'regex:'.$rules['pattern'],
            ],
            'display_name' => ['sometimes', 'string', 'min:2', 'max:120'],
            'bio' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'country_code' => ['sometimes', 'nullable', 'string', 'size:2', 'alpha'],
            'primary_platform' => ['sometimes', 'nullable', 'string', 'max:32'],

            'social_links' => ['sometimes', 'nullable', 'array'],
            'social_links.*' => ['string', 'max:255'],

            'category_ids' => ['sometimes', 'array'],
            'category_ids.*' => ['integer', 'exists:influencer_categories,id'],
        ];
    }

    protected function prepareForValidation(): void
    {
        if ($this->has('country_code')) {
            $this->merge(['country_code' => strtoupper((string) $this->input('country_code'))]);
        }
    }
}
