<?php

namespace App\Domain\Identity\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class RegisterRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['nullable', 'email', 'max:255', 'required_without:phone', 'not_regex:/\s/'],
            'phone' => ['nullable', 'string', 'regex:/^0?[1-9][0-9]{8,14}$/', 'required_without:email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'locale' => ['sometimes', Rule::in(config('api.locales'))],
            'currency' => ['sometimes', Rule::in(config('api.currencies'))],
            'consents' => ['sometimes', 'array'],
            'consents.*.policy_key' => ['required', 'string', 'max:100'],
            'consents.*.policy_version' => ['required', 'string', 'max:50'],
            'consents.*.consent_type' => ['sometimes', 'string', 'in:agreement,rejection'],
        ];
    }

    public function messages(): array
    {
        return [
            'email.required_without' => 'أدخل البريد الإلكتروني أو رقم الهاتف.',
            'email.unique' => 'البريد الإلكتروني مسجّل مسبقًا.',
            'phone.required_without' => 'أدخل البريد الإلكتروني أو رقم الهاتف.',
            'phone.unique' => 'رقم الهاتف مسجّل مسبقًا.',
            'phone.regex' => 'رقم الهاتف غير صحيح.',
            'password.min' => 'كلمة المرور يجب ألا تقل عن 8 أحرف.',
            'password.confirmed' => 'تأكيد كلمة المرور غير مطابق.',
        ];
    }
}
