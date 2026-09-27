<?php

namespace App\Domain\Identity\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class VerifyOtpRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return (new OtpRequest)->rules() + [
            'code' => ['required', 'string', 'digits:'.config('identity.otp.length')],
        ];
    }

    public function messages(): array
    {
        return [
            'code.digits' => 'رمز التحقق يجب أن يكون '.config('identity.otp.length').' أرقام.',
        ];
    }
}
