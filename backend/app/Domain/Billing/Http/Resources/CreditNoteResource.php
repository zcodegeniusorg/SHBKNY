<?php

namespace App\Domain\Billing\Http\Resources;

use App\Support\Commerce\Money;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CreditNoteResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'number' => $this->number,
            'invoice_id' => $this->invoice_id,
            'invoice_number' => $this->whenLoaded('invoice', fn () => $this->invoice->number),
            'sub_order_id' => $this->sub_order_id,
            'amount_minor' => (int) $this->amount_minor,
            'amount' => Money::toMajor((int) $this->amount_minor),
            'currency' => $this->currency,
            'reason' => $this->reason,
            'issued_at' => $this->issued_at?->toIso8601String(),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
