<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * حدث تحليلي واحد (قسم 97) — يُكتب عبر Job غير متزامن من نقطة الجمع
 * `/api/v1/analytics/collect` أو من داخل الخادم عبر `Analytics::track()`.
 */
class AnalyticsEvent extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'payload' => 'array',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
