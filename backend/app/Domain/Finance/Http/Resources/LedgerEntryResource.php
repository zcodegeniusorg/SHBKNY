<?php

namespace App\Domain\Finance\Http\Resources;

use App\Models\LedgerEntry;
use App\Support\Commerce\Money;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin LedgerEntry
 */
class LedgerEntryResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'type' => $this->type->value,
            'amount_minor' => $this->amount_minor,
            'amount' => (string) Money::toMajor($this->amount_minor),
            'currency' => $this->currency,
            'order_id' => $this->order_id,
            'sub_order_id' => $this->sub_order_id,
            'note' => $this->note,
            'created_at' => $this->created_at->toIso8601String(),
        ];
    }
}
