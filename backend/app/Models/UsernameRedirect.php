<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * إعادة توجيه الـusername القديم ⇒ الجديد (نطاق 5.1 — قسم 63/13).
 *
 * لا يتوسّع: المشهور يشتري/يغيّر الـusername مرة واحدة، فيُحفظ القديم هنا
 * ويبقى مربوطًا بالحساب. الأسماء المحجوزة لا تُشترى ولا تُحجز به.
 */
class UsernameRedirect extends Model
{
    public const UPDATED_AT = null;

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'created_at' => 'datetime',
        ];
    }

    public function influencer(): BelongsTo
    {
        return $this->belongsTo(Influencer::class);
    }
}
