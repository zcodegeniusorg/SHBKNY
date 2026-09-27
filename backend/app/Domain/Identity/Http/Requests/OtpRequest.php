<?php

namespace App\Domain\Identity\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class OtpRequest extends FormRequest
{
    public const array PURPOSES = ['register', 'login', 'forgot_password', 'update_phone', 'update_email'];

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'purpose' => ['required', Rule::in(self::PURPOSES)],
            'contact' => ['required', 'string', 'max:255'],
        ];
    }

    public function messages(): array
    {
        return [
            'purpose.in' => 'غرض رمز التحقق غير معروف.',
            'contact.required' => 'حدد جهة التحقق (بريد أو هاتف).',
        ];
    }
}
