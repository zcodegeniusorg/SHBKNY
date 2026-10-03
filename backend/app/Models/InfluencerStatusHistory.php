<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;

/**
 * سجل انتقال حالة ملف المشهور — append-only [2.2.1/2.8].
 *
 * لا `updated_at`: السجل لا يُعدَّل بمجرد تسجيله.
 */
class InfluencerStatusHistory extends Model
{
    public const UPDATED_AT = null;

    /*
     * **مفرد لا جمع**: Eloquent يشتقّ `influencer_status_histories`، والجدول
     * في الـmigration هو `influencer_status_history` (مفرد، مثل
     * `order_status_history`). بدون هذا السطر يفشل كل eager-load.
     */
    protected $table = 'influencer_status_history';

    protected $guarded = [];

    public function influencer(): BelongsTo
    {
        return $this->belongsTo(Influencer::class);
    }

    public function actor(): MorphTo
    {
        return $this->morphTo();
    }
}
