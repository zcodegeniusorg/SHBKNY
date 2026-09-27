<?php

namespace App\Domain\Content\Http\Requests;

use App\Models\PromoStrip;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class PromoStripRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();

        // الأدمن عبر الصلاحية، والتاجر عبر ملكيته لمتجر (لوحة التاجر).
        return $user !== null
            && ($user->store !== null || $user->hasPermissionTo('home_sections.manage', 'web'));
    }

    public function rules(): array
    {
        // التحديث عبر _method=PUT يُرسل كـ POST؛ لذلك نعتمد وجود معامل
        // {promoStrip} في الرابط بدل isMethod() للتمييز بين الإنشاء والتحديث.
        $creating = $this->route('promoStrip') === null;

        return [
            'text_ar' => [$creating ? 'required' : 'sometimes', 'string', 'min:2', 'max:200'],
            'text_en' => ['sometimes', 'nullable', 'string', 'max:200'],
            'icon' => ['sometimes', 'nullable', 'string', 'max:60'],
            'link' => ['sometimes', 'nullable', 'string', 'max:255'],
            'is_active' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:9999'],
            'starts_at' => ['sometimes', 'nullable', 'date'],
            'ends_at' => ['sometimes', 'nullable', 'date'],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator): void {
                // الأدمن يستقبل النموذج مربوطًا، والتاجر يمرّر المعرّف فقط.
                $route = $this->route('promoStrip');
                $strip = $route instanceof PromoStrip
                    ? $route
                    : (is_numeric($route) ? PromoStrip::find((int) $route) : null);

                // عند التحديث الجزئي قد لا يُرسل تاريخ البداية، فنقارن بالقيمة المحفوظة.
                $startsAt = $this->input('starts_at') ?: $strip?->starts_at?->toDateTimeString();
                $endsAt = $this->input('ends_at');

                if ($startsAt && $endsAt && strtotime((string) $endsAt) < strtotime((string) $startsAt)) {
                    $validator->errors()->add('ends_at', 'تاريخ النهاية يجب أن يكون بعد تاريخ البداية (أو مساويًا له).');
                }
            },
        ];
    }

    public function messages(): array
    {
        return [
            'text_ar.required' => 'نص الرسالة بالعربية مطلوب.',
            'text_ar.min' => 'نص الرسالة بالعربية يجب ألا يقل عن حرفين.',
            'text_ar.max' => 'نص الرسالة بالعربية يجب ألا يتجاوز 200 حرف.',
            'text_en.max' => 'نص الرسالة بالإنجليزية يجب ألا يتجاوز 200 حرف.',
            'icon.max' => 'اسم الأيقونة يجب ألا يتجاوز 60 حرفًا.',
            'link.max' => 'الرابط يجب ألا يتجاوز 255 حرفًا.',
            'sort_order.min' => 'ترتيب العرض يجب ألا يكون سالبًا.',
            'sort_order.max' => 'ترتيب العرض يجب ألا يتجاوز 9999.',
            'starts_at.date' => 'تاريخ بداية العرض يجب أن يكون تاريخًا صحيحًا.',
            'ends_at.date' => 'تاريخ نهاية العرض يجب أن يكون تاريخًا صحيحًا.',
        ];
    }
}
