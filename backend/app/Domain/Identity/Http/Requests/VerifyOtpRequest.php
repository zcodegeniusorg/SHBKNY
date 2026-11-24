<?php

namespace App\Domain\Identity\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class VerifyOtpRequest extends FormRequest
{
    public const array PURPOSES = ['register', 'login', 'forgot_password'];

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            // Contact-change codes are consumed only by the authenticated
            // update-phone/update-email endpoints, never here (#79).
            'purpose' => ['required', Rule::in(self::PURPOSES)],
            'contact' => ['required', 'string', 'max:255'],
            'code' => ['required', 'string', 'digits:'.config('identity.otp.length')],
        ];
    }

    public function messages(): array
    {
        return [
            'purpose.in' => 'غرض رمز التحقق غير مسموح هنا.',
            'code.digits' => 'رمز التحقق يجب أن يكون '.config('identity.otp.length').' أرقام.',
        ];
    }
}
