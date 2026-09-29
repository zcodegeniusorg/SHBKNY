<?php

namespace App\Domain\Checkout\Http\Resources;

use App\Models\Order;
use App\Models\OrderItem;
use App\Support\Commerce\Money;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Order */
class OrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'public_id' => $this->public_id,
            'id' => $this->id,
            'order_number' => $this->order_number,
            'status' => $this->status->value,
            'payment_method' => $this->payment_method->value,
            'payment_status' => $this->payment_status->value,
            'currency' => $this->currency,
            'subtotal' => Money::toMajor((int) $this->subtotal_minor),
            'subtotal_minor' => (int) $this->subtotal_minor,
            'shipping_fee' => Money::toMajor((int) $this->shipping_fee_minor),
            'shipping_fee_minor' => (int) $this->shipping_fee_minor,
            'discount' => Money::toMajor((int) $this->discount_minor),
            'discount_minor' => (int) $this->discount_minor,
            'total' => Money::toMajor((int) $this->total_minor),
            'total_minor' => (int) $this->total_minor,
            'shipping_address' => $this->shipping_address,
            'notes' => $this->notes,
            'sub_orders' => SubOrderResource::collection($this->whenLoaded('subOrders')),
            /* السجل الكامل (صفوف الأب + كل الطلبات الفرعية) — يتطلب تحميل subOrders.store.members لاشتقاق دور التاجر. */
            'status_history' => $this->whenLoaded('statusHistory', fn () => OrderStatusHistoryResource::entries(
                $this->statusHistory,
                $this->user_id,
                $this->subOrders,
            )),
            'items' => $this->whenLoaded('items', fn () => $this->items
                ->map(fn (OrderItem $item) => [
                    'id' => $item->id,
                    'store_id' => $item->store_id,
                    'product_id' => $item->product_id,
                    'product_name' => $item->product_name,
                    'unit_price' => Money::toMajor((int) $item->unit_price_minor),
                    'unit_price_minor' => (int) $item->unit_price_minor,
                    'quantity' => $item->quantity,
                    'line_total' => Money::toMajor((int) $item->line_total_minor),
                    'line_total_minor' => (int) $item->line_total_minor,
                ])),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
