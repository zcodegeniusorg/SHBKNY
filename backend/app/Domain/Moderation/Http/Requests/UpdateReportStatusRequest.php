<?php

namespace App\Domain\Moderation\Http\Requests;

use App\Support\Moderation\ReportStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateReportStatusRequest extends FormRequest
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
            'status' => ['required', 'string', Rule::enum(ReportStatus::class)],
            'moderation_note' => ['sometimes', 'nullable', 'string', 'max:2000'],
        ];
    }
}
