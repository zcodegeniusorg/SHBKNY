<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * S3 — حجز مخزون مؤقت: يوثّق الكمية المخصومة «لأجل» طلب فرعي أثناء
 * الدفع (بطاقة/محفظة). يُفرج عنه (تُعاد الكمية) عند الفشل أو الإلغاء أو
 * انتهاء المهلة، ويبقى (يُغلَق) عند نجاح الدفع.
 */
class StockHold extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'expires_at' => 'datetime',
            'released_at' => 'datetime',
        ];
    }

    public function subOrder(): BelongsTo
    {
        return $this->belongsTo(SubOrder::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    /** الحجز قائم (لم يُفرَج عنه بعد). */
    public function isLive(): bool
    {
        return $this->released_at === null;
    }
}
