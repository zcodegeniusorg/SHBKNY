<?php

namespace App\Domain\Checkout\Http\Requests;

use App\Support\Commerce\PaymentMethod;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class PlaceOrderRequest extends FormRequest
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
            'address_id' => ['required', 'integer', 'min:1', 'exists:user_addresses,id'],
            'payment_method' => ['required', 'string', Rule::in(PaymentMethod::values())],
            'notes' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'tracking_ref' => ['sometimes', 'nullable', 'string', 'max:100'],
            /* S2 — كود الكوبون: إن لم يُمرَّر يُستخدم كوبون السلة (cart.coupon_code). */
            'coupon_code' => ['sometimes', 'nullable', 'string', 'max:40'],
            /* S3 — محاكاة فشل الدفع (للاختبارات/المحاكاة فقط). */
            'simulate_payment_failure' => ['sometimes', 'boolean'],
            /* S9 — نقاط الولاء (استرداد). */
            'points_to_redeem' => ['sometimes', 'integer', 'min:0'],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator): void {
                $id = $this->input('address_id');

                if ($id === null || ! $this->user()->addresses()->whereKey((int) $id)->exists()) {
                    $validator->errors()->add('address_id', 'The address does not belong to the current user.');
                }
            },
        ];
    }
}
