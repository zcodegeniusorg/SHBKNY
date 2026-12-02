<?php

namespace App\Domain\Checkout\Http\Resources;

use App\Models\OrderItem;
use App\Models\SubOrder;
use App\Support\Commerce\Money;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin SubOrder */
class SubOrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'public_id' => $this->public_id,
            'id' => $this->id,
            'order_id' => $this->order_id,
            'store' => $this->whenLoaded('store', fn () => [
                'public_id' => $this->store->public_id,
                'id' => $this->store->id,
                'name' => $this->store->name,
                'slug' => $this->store->slug,
            ]),
            'status' => $this->status->value,
            'payment_status' => $this->payment_status->value,
            'paid_at' => $this->paid_at?->toIso8601String(),
            'is_cod' => $this->order?->payment_method === \App\Support\Commerce\PaymentMethod::COD,
            'cod_collected_at' => $this->cod_collected_at?->toIso8601String(),
            'currency' => $this->currency,
            'subtotal' => Money::toMajor((int) $this->subtotal_minor),
            'subtotal_minor' => (int) $this->subtotal_minor,
            'shipping_fee' => Money::toMajor((int) $this->shipping_fee_minor),
            'shipping_fee_minor' => (int) $this->shipping_fee_minor,
            'cod_fee_minor' => (int) $this->cod_fee_minor,
            'cod_fee' => Money::toMajor((int) $this->cod_fee_minor),
            'discount' => Money::toMajor((int) $this->discount_minor),
            'discount_minor' => (int) $this->discount_minor,
            'total' => Money::toMajor((int) $this->total_minor),
            'total_minor' => (int) $this->total_minor,
            'notes' => $this->notes,
            'carrier_name' => $this->carrier_name,
            'tracking_number' => $this->tracking_number,
            'tracking_url' => $this->tracking_url,
            /* سجل هذا الطلب الفرعي فقط — يتطلب تحميل order وstore.members لاشتقاق دور الفاعل. */
            'status_history' => $this->whenLoaded('statusHistory', fn () => OrderStatusHistoryResource::entries(
                $this->statusHistory,
                $this->order?->user_id,
                [$this->resource],
            )),
            /* بيانات التوصيل للتاجر (تظهر عند تحميل علاقة order فقط — [3.2 تكميل]) */
            'order_public_id' => $this->whenLoaded('order', fn () => $this->order->public_id),
            'customer' => $this->whenLoaded('order', fn () => [
                'name' => $this->order->shipping_address['name'] ?? null,
                'phone' => $this->order->shipping_address['phone'] ?? null,
            ]),
            'shipping_address' => $this->whenLoaded('order', fn () => $this->order->shipping_address),
            'items' => $this->whenLoaded('items', fn () => $this->items
                ->map(fn (OrderItem $item) => [
                    'id' => $item->id,
                    'store_id' => $item->store_id,
                    'product_id' => $item->product_id,
                    'product_variant_id' => $item->product_variant_id,
                    'product_name' => $item->product_name,
                    'variant_attributes' => $item->variant_attributes,
                    'unit_price' => Money::toMajor((int) $item->unit_price_minor),
                    'unit_price_minor' => (int) $item->unit_price_minor,
                    'quantity' => $item->quantity,
                    'line_total' => Money::toMajor((int) $item->line_total_minor),
                    'line_total_minor' => (int) $item->line_total_minor,
                    'currency' => $item->currency,
                ])),
            /* S4 — فاتورة الطلب الفرعي (إن وُجدت). */
            'invoice' => $this->whenLoaded('invoice', fn () => $this->invoice === null ? null : [
                'id' => $this->invoice->id,
                'number' => $this->invoice->number,
                'issued_at' => $this->invoice->issued_at?->toIso8601String(),
            ]),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
