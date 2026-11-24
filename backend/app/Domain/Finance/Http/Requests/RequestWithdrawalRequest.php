<?php

namespace App\Domain\Finance\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class RequestWithdrawalRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // الملكية تُتحقق في الـ Controller (متجر المستخدم / مسوّقه).
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'amount' => ['required', 'numeric', 'min:0.001', 'max:999999999'],
            'method' => ['nullable', 'string', 'max:32', Rule::in(['bank', 'wallet', 'other'])],
            'notes' => ['nullable', 'string', 'max:500'],
        ];
    }
}
