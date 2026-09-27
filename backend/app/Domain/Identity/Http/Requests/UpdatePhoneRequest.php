<?php

namespace App\Domain\Identity\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePhoneRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'phone' => ['required', 'string', 'regex:/^0?[1-9][0-9]{8,14}$/', 'unique:users,phone'],
            'otp' => ['required', 'digits:'.config('identity.otp.length')],
        ];
    }

    public function messages(): array
    {
        return [
            'phone.unique' => 'رقم الهاتف مسجّل لمستخدم آخر.',
            'phone.regex' => 'رقم الهاتف غير صحيح.',
        ];
    }
}
