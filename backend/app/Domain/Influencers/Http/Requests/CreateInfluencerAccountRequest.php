<?php

namespace App\Domain\Influencers\Http\Requests;

use App\Models\Influencer;
use App\Support\Influencers\InfluencerNiche;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * إنشاء حساب مشهور نيابةً عنه — الأدمن فقط (نطاق 5.1).
 *
 * `user_id` **إجباري**: الملف يُنشأ لمستخدم قائم، ثم هو من يستلمه ويقبله
 * (`claim`). لو قبلنا `null` صار الملف غير قابل للاستلام: `InfluencerPolicy::claim`
 * يشترط `isOwner`، ولا مالك لملف بلا `user_id` — فيبقى الملف معلّقًا للأبد.
 * والعمود `NOT NULL` في قاعدة البيانات على أي حال.
 *
 *،الأدمن لا يعرف كلمة سرّ الحساب: هو يربط ملفًا existantًا، والمالك هو من
 * يقبله. التحقق من الصلاحية هنا وفي `Gate::policy` معًا.
 */
class CreateInfluencerAccountRequest extends FormRequest
{
    public function authorize(): bool
    {
        /*
         * `Influencer::class` **إلزامي**: `can('createAccount')` بلا وسيط لا
         * يستطيع الـGate أن يطابق القدرة على موديل، فيعود `false` دائماً —
         * كان زر «إضافة مشهور» يردّ «This action is unauthorized» لكل أحد حتى
         * الأدمن صاحب الصلاحية. نفس الفخ في بقية القدرات بلا موديل.
         */
        return (bool) ($this->user()?->can('createAccount', Influencer::class));
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        $rules = config('influencers.username_rules');

        return [
            /* إلزامي: كل ملف مشهور مربوط بحساب يملكه. */
            'user_id' => ['required', 'integer', 'exists:users,id'],

            'username' => [
                'required', 'string',
                'min:'.$rules['min'], 'max:'.$rules['max'],
                'regex:'.$rules['pattern'],
            ],
            'display_name' => ['required', 'string', 'min:2', 'max:120'],
            'bio' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'country_code' => ['sometimes', 'nullable', 'string', 'size:2', 'alpha'],
            'niche' => ['sometimes', 'string', Rule::enum(InfluencerNiche::class)],

            'social_links' => ['sometimes', 'nullable', 'array'],
            'social_links.*' => ['string', 'max:255'],

            'followers_count' => ['sometimes', 'integer', 'min:0', 'max:2000000000'],
            'engagement_rate' => ['sometimes', 'numeric', 'min:0', 'max:100'],
            'primary_platform' => ['sometimes', 'nullable', 'string', 'max:32'],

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
