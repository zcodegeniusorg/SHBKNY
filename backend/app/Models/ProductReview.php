<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * تقييم منتج من مستخدم (نجمة 1..5 + تع اختياري).
 *
 * يُشتق منه متوسط تقييم المنتج (`rating`) وعدد التقييمات (`reviews_count`)
 * عبر `withAvg`/`withCount` في استعلامات المنتجات، ومتوسط تقييم المتجر عبر
 * `StoreStatsService` (تقييمات كل منتجاته النشطة).
 */
class ProductReview extends Model
{
    public const string STATUS_ACTIVE = 'active';

    public const string STATUS_PENDING = 'pending';

    public const string STATUS_REJECTED = 'rejected';

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'rating' => 'integer',
            'store_replied_at' => 'datetime',
        ];
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** التقييمات المعروضة علنًا فقط. */
    public function scopeActive(Builder $query): Builder
    {
        return $query->where('product_reviews.status', self::STATUS_ACTIVE);
    }
}
