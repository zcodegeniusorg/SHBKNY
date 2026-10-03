<?php

namespace App\Domain\Influencers\Http\Requests;

use App\Support\Influencers\InfluencerNiche;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * تقديم طلب انضمام كمشهور (نطاق 5.1 — قسم 43).
 *
 * `username` يُتحقق من شكله هنا فقط؛ التفرّد والأسماء المحجوزة ليست من
 * مسؤولية هذا الصنف (سباق بين التحقق والكتابة)، بل
 * `UsernameService::assertAvailable` داخل العملية.
 */
class ApplyInfluencerRequest extends FormRequest
{
    public function authorize(): bool
    {
        /* التقديم يتطلّب حسابًا؛ كل من له حساب يستطيع التقديم [43]. */
        return $this->user() !== null;
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        $rules = config('influencers.username_rules');

        return [
            'username' => [
                'required', 'string',
                'min:'.$rules['min'], 'max:'.$rules['max'],
                'regex:'.$rules['pattern'],
            ],
            'display_name' => ['required', 'string', 'min:2', 'max:120'],
            'bio' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'country_code' => ['sometimes', 'nullable', 'string', 'size:2', 'alpha'],
            'niche' => ['required', 'string', Rule::enum(InfluencerNiche::class)],

            'social_links' => ['sometimes', 'nullable', 'array'],
            'social_links.*' => ['string', 'max:255'],

            /* أرقام يعلنها المشهور — سقف يمنع إدخال 2 مليار. */
            'followers_count' => ['sometimes', 'integer', 'min:0', 'max:2000000000'],
            'engagement_rate' => ['sometimes', 'numeric', 'min:0', 'max:100'],
            'primary_platform' => ['sometimes', 'nullable', 'string', 'max:32'],

            'category_ids' => ['sometimes', 'array'],
            'category_ids.*' => ['integer', 'exists:influencer_categories,id'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'username.regex' => 'اسم المستخدم يقبل الأحرف الإنجليزية والأرقام والنقطة والشرطة السفلية فقط.',
            'username.required' => 'اسم المستخدم مطلوب.',
        ];
    }

    protected function prepareForValidation(): void
    {
        if ($this->has('country_code')) {
            $this->merge(['country_code' => strtoupper((string) $this->input('country_code'))]);
        }
    }
}
