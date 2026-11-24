<?php

namespace App\Domain\Returns\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ReturnRequestResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'public_id' => $this->public_id,
            'order_id' => $this->order_id,
            'sub_order_id' => $this->sub_order_id,
            'user' => $this->whenLoaded('user', fn () => [
                'id' => $this->user->id,
                'name' => $this->user->name,
            ]),
            'store' => $this->whenLoaded('subOrder', fn () => $this->subOrder?->store === null ? null : [
                'id' => $this->subOrder->store->id,
                'name' => $this->subOrder->store->name,
                'slug' => $this->subOrder->store->slug,
            ]),
            'type' => $this->type,
            'status' => $this->status,
            'reason' => $this->reason,
            'items' => $this->items,
            'exchange_items' => $this->exchange_items,
            'refund_amount_minor' => (int) $this->refund_amount_minor,
            'currency' => $this->currency,
            'resolved_at' => $this->resolved_at?->toIso8601String(),
            'resolution_note' => $this->resolution_note,
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
