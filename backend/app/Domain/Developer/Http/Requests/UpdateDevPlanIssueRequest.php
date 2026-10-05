<?php

namespace App\Domain\Developer\Http\Requests;

use App\Support\Developer\DevPlanStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * إنهاء issue أو إعادة فتحه داخل خطة التطوير.
 *
 * منفصل عن `UpdateDevPlanStatusRequest` (النطاق/البند) لأن اسم الحقل مختلف
 * (`local_status` لا `status`) ورسالة الخطأ تخص الـissue نفسها.
 *
 * `authorize()` = true هنا لأن الحماية تأتي من `permission:dev_plans.manage`
 * على مستوى المسار؛ والباقي قواعد تحقق فقط.
 */
class UpdateDevPlanIssueRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'local_status' => ['required', 'string', Rule::enum(DevPlanStatus::class)],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'local_status.required' => 'حالة الـissue مطلوبة.',
            'local_status.enum' => 'حالة غير معروفة. المسموح: todo أو in_progress أو done أو deferred.',
        ];
    }
}
