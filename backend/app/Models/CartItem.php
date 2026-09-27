<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CartItem extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'quantity' => 'integer',
            'variant_id' => 'integer',
        ];
    }

    public function cart(): BelongsTo
    {
        return $this->belongsTo(Cart::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function variant(): BelongsTo
    {
        return $this->belongsTo(ProductVariant::class);
    }

    /**
     * وحدة السعر الفعلية (أصغر وحدة) — سعر التركيبة النشطة إن وُجدت وإلا سعر المنتج.
     */
    public function effectivePriceMinor(): int
    {
        if ($this->relationLoaded('variant') && $this->variant !== null) {
            return (int) $this->variant->price_minor;
        }

        return (int) $this->product->price_minor;
    }

    /**
     * المخزون الحاجز للكمية — مخزون التركيبة إن وُجدت وإلا مخزون المنتج.
     */
    public function effectiveStock(): int
    {
        if ($this->relationLoaded('variant') && $this->variant !== null) {
            return (int) $this->variant->stock;
        }

        return (int) $this->product->stock;
    }
}
