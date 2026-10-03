<?php

namespace App\Domain\Influencers\Http\Requests;

use App\Support\Influencers\InfluencerStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * قرار curation على مستوى المنصة (الأدمن) — قسم 48/5 [5].
 *
 * كل الحقول `sometimes`: الطلب قد يكون إخفاء فقط، أو تمييز فقط، أو تعليق
 * فقط. `status_note` مشروط بالإيقاف (فرضه `CurateInfluencerAction` أيضًا
 * حتى لا يمرّ عبر مسار آخر).
 */
class CurateInfluencerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('curate', $this->route('influencer')) ?? false;
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'is_hidden' => ['sometimes', 'boolean'],
            'hidden_reason' => ['sometimes', 'nullable', 'string', 'max:500'],
            'is_featured' => ['sometimes', 'boolean'],
            'platform_rank' => ['sometimes', 'integer', 'min:0', 'max:9999'],

            'status' => ['sometimes', 'string', Rule::enum(InfluencerStatus::class)],
            'status_note' => ['sometimes', 'nullable', 'string', 'max:500'],
        ];
    }

    /**
     * الإيقاف بلا سبب يجعل السجل بلا تفسير للطرفين [48].
     */
    public function withValidator($validator): void
    {
        $validator->after(function ($validator): void {
            if ($this->input('status') === InfluencerStatus::Suspended->value && blank($this->input('status_note'))) {
                $validator->errors()->add('status_note', 'سبب الإيقاف مطلوب.');
            }

            if ($this->boolean('is_hidden') && blank($this->input('hidden_reason'))) {
                $validator->errors()->add('hidden_reason', 'سبب الإخفاء مطلوب.');
            }
        });
    }
}
