<?php

namespace App\Domain\Stores\Http\Requests;

use App\Support\Commerce\StoreStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateStoreStatusRequest extends FormRequest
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
            'status' => ['required', 'string', Rule::enum(StoreStatus::class)],
            'moderation_note' => ['sometimes', 'nullable', 'string', 'max:2000'],
        ];
    }
}
