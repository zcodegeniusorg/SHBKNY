<?php

namespace App\Domain\Identity\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LoginRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'identifier' => ['required', 'string', 'max:255'],
            'password' => ['required', 'string'],
            'otp' => ['sometimes', 'string', 'digits:'.config('identity.otp.length')],
        ];
    }

    public function messages(): array
    {
        return [
            'identifier.required' => 'أدخل البريد الإلكتروني أو رقم الهاتف.',
            'password.required' => 'كلمة المرور مطلوبة.',
            'otp.digits' => 'رمز التحقق يجب أن يكون '.config('identity.otp.length').' أرقام.',
        ];
    }
}
