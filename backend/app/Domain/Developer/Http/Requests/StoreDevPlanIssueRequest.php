<?php

namespace App\Domain\Developer\Http\Requests;

use App\Support\Developer\DevPlanIssueType;
use App\Support\Developer\DevPlanStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * إنشاء issue محلي داخل صفحة خطة التطوير.
 *
 * الحقول محدودة عمدًا: العنوان والنوع والحالة والارتباط الاختياري. لا يوجد
 * حقل للرقم أو الرابط لأن الـissue المحلي لا يُكتب في GitHub إطلاقًا، فـ
 * `source_number` يبقى `null` والـ`source` يثبت `local`.
 */
class StoreDevPlanIssueRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'body' => ['nullable', 'string'],
            'issue_type' => ['nullable', 'string', Rule::enum(DevPlanIssueType::class)],
            'local_status' => ['required', 'string', Rule::enum(DevPlanStatus::class)],
            'dev_plan_scope_id' => ['nullable', 'integer', 'exists:dev_plan_scopes,id'],
            'dev_plan_item_id' => ['nullable', 'integer', 'exists:dev_plan_items,id'],
            'milestone' => ['nullable', 'string', 'max:120'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'title.required' => 'عنوان الـissue مطلوب.',
            'title.max' => 'العنوان يجب ألا يتجاوز 255 حرفًا.',
            'local_status.required' => 'حالة الـissue مطلوبة.',
            'local_status.enum' => 'حالة غير معروفة. المسموح: todo أو in_progress أو done أو deferred.',
            'issue_type.enum' => 'تصنيف غير معروف. المسموح: scope أو bug أو enhancement أو documentation.',
            'dev_plan_scope_id.exists' => 'النطاق المحدد غير موجود.',
            'dev_plan_item_id.exists' => 'البند المحدد غير موجود.',
        ];
    }
}
