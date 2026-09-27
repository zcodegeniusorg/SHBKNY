<?php

namespace App\Models;

use App\Events\CacheInvalidated;
use App\Support\Cache\CacheTags;
use App\Support\Commerce\Money;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductVariant extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'attributes' => 'array',
            'price_minor' => 'integer',
            'price_prev_minor' => 'integer',
            'stock' => 'integer',
            'stock_alert' => 'integer',
            'is_active' => 'boolean',
        ];
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function price(): Attribute
    {
        return Attribute::get(fn (): string => Money::toMajor((int) $this->price_minor));
    }

    public function pricePrev(): ?string
    {
        return $this->price_prev_minor === null
            ? null
            : Money::toMajor((int) $this->price_prev_minor);
    }

    public function hasStock(): bool
    {
        return $this->is_active && $this->stock > 0;
    }

    protected static function booted(): void
    {
        static::saved(fn () => CacheInvalidated::dispatch([CacheTags::PRODUCTS, CacheTags::HOME]));
        static::deleted(fn () => CacheInvalidated::dispatch([CacheTags::PRODUCTS, CacheTags::HOME]));
    }
}
