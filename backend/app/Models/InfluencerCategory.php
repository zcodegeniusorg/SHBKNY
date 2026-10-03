<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

/**
 * تصنيف المشاهير (نطاق 5.1 — قسم 43) — يديره الأدمن فقط.
 *
 * @property string $name
 * @property string $slug
 */
class InfluencerCategory extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'sort_order' => 'integer',
            'is_active' => 'boolean',
        ];
    }

    public function influencers(): BelongsToMany
    {
        /* نفس سبب التحديد في `Influencer::categories()` — انظر هناك. */
        return $this->belongsToMany(
            Influencer::class,
            'category_influencer',
            'category_id',
            'influencer_id',
        );
    }

    /** التصنيفات الفعّالة فقط في الفلاتر العامة. */
    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    public function scopeDisplayOrder(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('name');
    }
}
