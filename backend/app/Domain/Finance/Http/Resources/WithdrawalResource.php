<?php

namespace App\Domain\Finance\Http\Resources;

use App\Models\WithdrawalRequest;
use App\Support\Commerce\Money;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin WithdrawalRequest
 */
class WithdrawalResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'public_id' => $this->public_id,
            'account' => $this->account->value,
            'amount_minor' => $this->amount_minor,
            'amount' => (string) Money::toMajor($this->amount_minor),
            'currency' => $this->currency,
            'method' => $this->method,
            'status' => $this->status->value,
            'notes' => $this->notes,
            'rejection_reason' => $this->rejection_reason,
            'requested_by' => $this->requester?->name,
            'approved_by' => $this->approver?->name,
            'created_at' => $this->created_at?->toIso8601String(),
            'approved_at' => $this->approved_at?->toIso8601String(),
            'paid_at' => $this->paid_at?->toIso8601String(),
        ];
    }
}
