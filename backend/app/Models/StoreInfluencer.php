<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * ارتباط المشهور بالمتجر + قرارات التاجر داخل متجره فقط (قسم 48/50).
 *
 * ليس نموذجًا مستقلًّا يعمل به التاجر: مُدار فقط من خلال
 * `CurateStoreInfluencer` بعد التحقق من `StoreScope` [2.1].
 */
class StoreInfluencer extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'is_hidden' => 'boolean',
            'is_featured' => 'boolean',
            'rank' => 'integer',
        ];
    }

    public function store(): BelongsTo
    {
        return $this->belongsTo(Store::class);
    }

    public function influencer(): BelongsTo
    {
        return $this->belongsTo(Influencer::class);
    }

    public function addedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'added_by_user_id');
    }

    /** مرشّحات السوق داخل هذا المتجر فقط. */
    public function scopeWithinStore(Builder $query, Store|int $store): Builder
    {
        return $query->where('store_id', $store instanceof Store ? $store->id : $store);
    }

    /** قرار المتجر مع الترتيب داخل متجره. */
    public function scopeDisplayOrder(Builder $query): Builder
    {
        return $query->orderByDesc('is_featured')->orderBy('rank')->orderBy('id');
    }
}
