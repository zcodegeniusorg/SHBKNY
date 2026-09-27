<?php

namespace App\Domain\Checkout\Http\Requests;

use App\Support\Commerce\OrderStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * انتقال حالة طلب فرعي بواسطة التاجر (قسم 37).
 *
 * يُسمح للتاجر بطلب الحالات التشغيلية فقط؛ القيود بين الحالات داخل
 * OrderStatusMachine (CONFLICT عند انتقال غير مسموح).
 */
class SubOrderTransitionRequest extends FormRequest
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
            'status' => ['required', 'string', Rule::in([
                OrderStatus::Paid->value,
                OrderStatus::Cancelled->value,
                OrderStatus::Processing->value,
                OrderStatus::Shipped->value,
                OrderStatus::Delivered->value,
                OrderStatus::Completed->value,
                OrderStatus::Refunded->value,
                OrderStatus::Disputed->value,
            ])],
            'note' => ['sometimes', 'nullable', 'string', 'max:2000'],
        ];
    }
}
