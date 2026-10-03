<?php

namespace App\Domain\Influencers\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class MerchantCampaignRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'commission_type' => ['required', 'string', 'in:percentage,fixed'],
            'commission_value_minor' => ['required', 'integer', 'min:1'],
            'starts_at' => ['required', 'date'],
            'ends_at' => ['nullable', 'date', 'after:starts_at'],
            'terms' => ['nullable', 'string', 'max:5000'],
            'coupon_code' => ['nullable', 'string', 'max:50'],
            'max_uses' => ['nullable', 'integer', 'min:1'],
            'is_public_to_influencers' => ['required', 'boolean'],
            'applies_to_all_products' => ['required', 'boolean'],

            // If applies_to_all_products is false, we expect products array
            'product_ids' => ['required_if:applies_to_all_products,false', 'array'],
            'product_ids.*' => ['string', 'exists:products,public_id'],

            // If is_public_to_influencers is false, we expect influencers array
            'influencer_ids' => ['required_if:is_public_to_influencers,false', 'array'],
            'influencer_ids.*' => ['string', 'exists:influencers,public_id'],
        ];
    }
}
