<?php

namespace App\Domain\Influencers\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * قرار التاجر على مشهور **داخل متجره** (قسم 50) [2.1].
 *
 * لا `status` ولا `is_hidden` للمنصة هنا: صيانة التاجر لا تصل إلى قرار
 * المنصة. العزل عبر `StoreInfluencerPolicy` + الاستعلام المقيَّد بالمتجر.
 */
class CurateStoreInfluencerRequest extends FormRequest
{
    public function authorize(): bool
    {
        $row = $this->route('storeInfluencer');

        return $row !== null
            ? $this->user()->can('update', $row)
            : $this->user()->can('attach', $this->route('store'));
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'is_hidden' => ['sometimes', 'boolean'],
            'is_featured' => ['sometimes', 'boolean'],
            'rank' => ['sometimes', 'integer', 'min:0', 'max:9999'],
            'note' => ['sometimes', 'nullable', 'string', 'max:500'],
        ];
    }

    public function withValidator($validator): void
    {
        $validator->after(function ($validator): void {
            /* الإخفاء المتعمَّد يحتاج تفسيرًا حتى للمتجر نفسه. */
            if ($this->boolean('is_hidden') && blank($this->input('note'))) {
                $validator->errors()->add('note', 'سبب الإخفاء مطلوب.');
            }
        });
    }
}
