<?php

namespace App\Domain\Search\Http\Requests;

use App\Domain\Search\Services\SearchService;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SearchRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'q' => ['required', 'string', 'max:100'],
            'type' => ['sometimes', 'string', Rule::in([SearchService::TYPE_ALL, ...SearchService::TYPES])],
            'sort' => ['sometimes', 'string', Rule::in(SearchService::SORTS)],
            'min_price' => ['sometimes', 'numeric', 'min:0'],
            'max_price' => ['sometimes', 'numeric', 'min:0'],
            'brand_id' => ['sometimes', 'integer', 'min:1', 'exists:brands,id'],
            'category_id' => ['sometimes', 'integer', 'min:1', 'exists:categories,id'],
        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'q' => trim((string) $this->input('q', '')),
        ]);
    }

    public function messages(): array
    {
        return [
            'q.required' => 'اكتب مصطلح البحث.',
            'type.in' => 'نوع البحث غير مدعوم.',
            'sort.in' => 'ترتيب غير مدعوم.',
        ];
    }
}
