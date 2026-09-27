<?php

namespace App\Domain\Identity\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ResendOtpRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return (new OtpRequest)->rules();
    }

    public function messages(): array
    {
        return (new OtpRequest)->messages();
    }
}
