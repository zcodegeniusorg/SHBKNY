<?php

namespace App\Domain\Developer\Http\Requests;

use App\Support\Developer\DevPlanStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * تعديل حالة نطاق أو بند خطة التطوير.
 *
 * `authorize()` = true هنا لأن الحماية تأتي من `permission:dev_plans.manage`
 * على مستوى المسار؛ والباقي قواعد تحقق فقط.
 */
class UpdateDevPlanStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'status' => ['required', 'string', Rule::enum(DevPlanStatus::class)],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'status.required' => 'حالة البند مطلوبة.',
            'status.enum' => 'حالة غير معروفة. المسموح: todo أو in_progress أو done أو deferred.',
        ];
    }
}
