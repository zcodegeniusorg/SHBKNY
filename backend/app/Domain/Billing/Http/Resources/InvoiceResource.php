<?php

namespace App\Domain\Billing\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class InvoiceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'number' => $this->number,
            'order_id' => $this->order_id,
            'sub_order_id' => $this->sub_order_id,
            'store' => $this->whenLoaded('store', fn () => [
                'id' => $this->store->id,
                'name' => $this->store->name,
                'slug' => $this->store->slug,
            ]),
            'seller_name' => $this->seller_name,
            'buyer_name' => $this->buyer_name,
            'buyer_phone' => $this->buyer_phone,
            'buyer_address' => $this->buyer_address,
            'items' => $this->items,
            'subtotal_minor' => (int) $this->subtotal_minor,
            'subtotal' => \App\Support\Commerce\Money::toMajor((int) $this->subtotal_minor),
            'shipping_fee_minor' => (int) $this->shipping_fee_minor,
            'shipping_fee' => \App\Support\Commerce\Money::toMajor((int) $this->shipping_fee_minor),
            'discount_minor' => (int) $this->discount_minor,
            'discount' => \App\Support\Commerce\Money::toMajor((int) $this->discount_minor),
            'coupon_code' => $this->coupon_code,
            'total_minor' => (int) $this->total_minor,
            'total' => \App\Support\Commerce\Money::toMajor((int) $this->total_minor),
            'currency' => $this->currency,
            'payment_method' => $this->payment_method,
            'issued_at' => $this->issued_at?->toIso8601String(),
            'created_at' => $this->created_at?->toIso8601String(),
            'credit_notes' => $this->whenLoaded('creditNotes', fn () => CreditNoteResource::collection($this->creditNotes)),
        ];
    }
}
