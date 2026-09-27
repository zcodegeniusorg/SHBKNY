<?php

namespace App\Models;

use App\Support\Commerce\OrderStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * سجل انتقالات حالة الطلب/الطلب الفرعي (قسم 37) — append-only [2.8].
 */
class OrderStatusHistory extends Model
{
    protected $table = 'order_status_history';

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'from_status' => OrderStatus::class,
            'to_status' => OrderStatus::class,
        ];
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function subOrder(): BelongsTo
    {
        return $this->belongsTo(SubOrder::class);
    }
}
