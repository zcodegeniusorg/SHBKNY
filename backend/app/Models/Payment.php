<?php

namespace App\Models;

use App\Support\Commerce\PaymentState;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class Payment extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'status' => PaymentState::class,
            'amount_minor' => 'integer',
            'gateway_payload' => 'array',
            'pending_since' => 'datetime',
            'succeeded_at' => 'datetime',
            'failed_at' => 'datetime',
            'expired_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function subOrder(): BelongsTo
    {
        return $this->belongsTo(SubOrder::class, 'sub_order_id');
    }

    protected static function booted(): void
    {
        static::creating(function (Payment $payment): void {
            $payment->public_id = $payment->public_id ?? (string) Str::ulid();
        });
    }
}
