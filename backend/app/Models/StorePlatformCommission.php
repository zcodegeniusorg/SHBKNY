<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * عمولة المنصة الخاصة بمتجر (تجاوز للعمولة الافتراضية من الإعدادات).
 */
class StorePlatformCommission extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'percent_bps' => 'integer',
        ];
    }

    public function store(): BelongsTo
    {
        return $this->belongsTo(Store::class);
    }
}
