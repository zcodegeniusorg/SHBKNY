<?php

namespace App\Models;

use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\PaymentStatus;
use App\Support\Commerce\StoreScope;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Str;

class SubOrder extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'status' => OrderStatus::class,
            'payment_status' => PaymentStatus::class,
            'subtotal_minor' => 'integer',
            'shipping_fee_minor' => 'integer',
            'cod_fee_minor' => 'integer',
            'discount_minor' => 'integer',
            'total_minor' => 'integer',
            'refunded_minor' => 'integer',
            'paid_at' => 'datetime',
            'cod_collected_at' => 'datetime',
            'payment_failed_at' => 'datetime',
        ];
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function store(): BelongsTo
    {
        return $this->belongsTo(Store::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function commissions(): HasMany
    {
        return $this->hasMany(Commission::class);
    }

    public function statusHistory(): HasMany
    {
        return $this->hasMany(OrderStatusHistory::class);
    }

    /**
     * S4 — فاتورة الطلب الفرعي (واحدة).
     */
    public function invoice(): HasOne
    {
        return $this->hasOne(Invoice::class);
    }

    /**
     * S4 — إشعارات الدائن (استرداد).
     */
    public function creditNotes(): HasMany
    {
        return $this->hasMany(CreditNote::class);
    }

    public function returnRequests(): HasMany
    {
        return $this->hasMany(ReturnRequest::class);
    }

    protected static function booted(): void
    {
        static::addGlobalScope(new StoreScope);

        static::creating(function (SubOrder $subOrder): void {
            $subOrder->public_id = $subOrder->public_id ?? (string) Str::ulid();
        });
    }
}
