<?php

namespace App\Models;

use App\Events\CacheInvalidated;
use App\Support\Cache\CacheTags;
use App\Support\Content\HomeSectionType;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class HomeSection extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'type' => HomeSectionType::class,
            'order' => 'integer',
            'is_visible' => 'boolean',
            'content' => 'array',
        ];
    }

    /**
     * @return HasMany<HomeSectionItem, $this>
     */
    public function items(): HasMany
    {
        return $this->hasMany(HomeSectionItem::class)->orderBy('order')->orderBy('id');
    }

    protected static function booted(): void
    {
        static::saved(fn () => CacheInvalidated::dispatch([CacheTags::HOME]));
        static::deleted(fn () => CacheInvalidated::dispatch([CacheTags::HOME]));
    }
}
