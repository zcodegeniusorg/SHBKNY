<?php

namespace App\Domain\Moderation\Http\Requests;

use App\Support\Moderation\ReportableEntities;
use App\Support\Moderation\ReportCategory;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreReportRequest extends FormRequest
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
            'entity_type' => ['required', 'string', Rule::in(array_keys(ReportableEntities::all()))],
            'entity_id' => ['required', 'integer', 'min:1'],
            'category' => ['required', 'string', Rule::in(ReportCategory::values())],
            'description' => ['sometimes', 'nullable', 'string', 'max:5000'],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator): void {
                $type = $this->input('entity_type');
                $id = (int) $this->input('entity_id');

                if ($type !== null && $id > 0 && ! ReportableEntities::exists($type, $id)) {
                    $validator->errors()->add('entity_id', 'The reported entity does not exist.');
                }
            },
        ];
    }
}
