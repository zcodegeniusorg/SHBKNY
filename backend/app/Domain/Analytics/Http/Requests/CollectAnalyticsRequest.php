<?php

namespace App\Domain\Analytics\Http\Requests;

use App\Support\Analytics\AnalyticsEventType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * جمع حدث تحليلي واحد من الواجهة. نقطة عامة (بلا مصادقة) لأنها تستقبل
 * المستخدمين المجهولين أيضًا — المصادقة الاختيارية تُقرأ إن وُجدت.
 */
class CollectAnalyticsRequest extends FormRequest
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
            'type' => ['required', 'string', Rule::in(AnalyticsEventType::values())],
            'session_id' => ['sometimes', 'string', 'max:128'],
            'device' => ['sometimes', 'string', 'max:255'],
            'payload' => ['sometimes', 'array', 'max:32'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'type.required' => 'نوع الحدث مطلوب.',
            'type.in' => 'نوع الحدث غير معروف.',
            'session_id.max' => 'معرّف الجلسة طويل جدًا.',
            'device.max' => 'وصف الجهاز طويل جدًا.',
            'payload.max' => 'البيانات الإضافية كبيرة جدًا.',
        ];
    }
}
