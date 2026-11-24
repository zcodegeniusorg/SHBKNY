<?php

namespace App\Domain\Marketing\Http\Resources;

use App\Models\Coupon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * كوبون في لوحة الإدارة (S2) — بيانات العرض + الاستخدامات.
 *
 * @mixin Coupon
 */
class CouponResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'code' => $this->code,
            'type' => $this->type,
            'value_label' => $this->valueLabel(),
            'value' => $this->type === Coupon::TYPE_PERCENTAGE
                ? (int) $this->value_bps
                : ($this->value_minor !== null ? (int) $this->value_minor : null),
            'min_subtotal_minor' => (int) $this->min_subtotal_minor,
            'max_uses' => $this->max_uses,
            'uses_per_user' => $this->uses_per_user,
            'used_count' => (int) $this->used_count,
            'store_id' => $this->store_id,
            'store_name' => $this->store?->name,
            'category_id' => $this->category_id,
            'product_id' => $this->product_id,
            'personal' => $this->user_id !== null,
            'owner_name' => $this->owner?->name,
            'starts_at' => $this->starts_at?->toDateString(),
            'ends_at' => $this->ends_at?->toDateString(),
            'description' => $this->description,
            'is_active' => (bool) $this->is_active,
            'currently_valid' => $this->isCurrentlyValid(),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
