<?php

namespace App\Domain\Checkout\Http\Resources;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * عرض الطلب للأدمن: نفس OrderResource + العميل وملاحظات داخلية
 * وبيانات المتجر والفاتورة لكل طلب فرعي.
 *
 * @mixin Order
 */
class AdminOrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $base = (new OrderResource($this->resource))->resolve($request);

        return array_merge($base, [
            'customer' => $this->whenLoaded('user', fn () => $this->user === null ? null : [
                'id' => $this->user->id,
                'name' => $this->user->name,
                'email' => $this->user->email,
                'phone' => $this->user->phone,
            ]),
            'internal_notes' => $this->whenLoaded('notesLog', fn () => $this->notesLog->map(fn ($n) => [
                'id' => $n->id,
                'sub_order_id' => $n->sub_order_id,
                'body' => $n->body,
                'author' => $n->author?->name,
                'created_at' => $n->created_at?->toIso8601String(),
            ])->values()),
            'created_at' => $this->created_at?->toIso8601String(),
        ]);
    }
}
