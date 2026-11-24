<?php

namespace App\Domain\Packages\Http\Resources;

use App\Support\Commerce\Money;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SubscriptionInvoiceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'number' => $this->number,
            'description' => $this->description,
            'amount_minor' => (int) $this->amount_minor,
            'amount' => Money::toMajor((int) $this->amount_minor),
            'currency' => $this->currency,
            'status' => $this->status,
            'gateway_reference' => $this->gateway_reference,
            'issued_at' => $this->issued_at?->toIso8601String(),
        ];
    }
}
