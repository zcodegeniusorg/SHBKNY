<?php

namespace App\Models;

use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\PaymentMethod;
use App\Support\Commerce\PaymentStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Order extends Model
{
    use SoftDeletes;

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'status' => OrderStatus::class,
            'payment_status' => PaymentStatus::class,
            'payment_method' => PaymentMethod::class,
            'shipping_address' => 'array',
            'subtotal_minor' => 'integer',
            'shipping_fee_minor' => 'integer',
            'cod_fee_minor' => 'integer',
            'discount_minor' => 'integer',
            'total_minor' => 'integer',
            'coupon_discount_minor' => 'integer',
            'discount_breakdown' => 'array',
            'loyalty_points_redeemed' => 'integer',
            'loyalty_discount_minor' => 'integer',
            'paid_at' => 'datetime',
            'delivered_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function subOrders(): HasMany
    {
        return $this->hasMany(SubOrder::class);
    }

    /**
     * S4 — الفواتير (واحد لكل طلب فرعي مدفوع).
     */
    public function invoices(): HasMany
    {
        return $this->hasMany(Invoice::class);
    }

    public function notesLog(): HasMany
    {
        return $this->hasMany(OrderNote::class)->latest('id');
    }

    public function statusHistory(): HasMany
    {
        return $this->hasMany(OrderStatusHistory::class);
    }

    protected static function booted(): void
    {
        static::creating(function (Order $order): void {
            $order->public_id = $order->public_id ?? (string) Str::ulid();
        });
    }
}
