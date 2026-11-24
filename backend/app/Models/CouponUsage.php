<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * استخدام كوبون على طلب (S2) — append-only، مصدر الحقيقة للقيود.
 */
class CouponUsage extends Model
{
    public $timestamps = false;

    protected $table = 'coupon_usages';

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'discount_minor' => 'integer',
            'created_at' => 'datetime',
        ];
    }

    public function coupon(): BelongsTo
    {
        return $this->belongsTo(Coupon::class);
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
