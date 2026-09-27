<?php

namespace App\Models;

use App\Events\CacheInvalidated;
use App\Support\Cache\CacheTags;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Laravel\Scout\Searchable;

class Category extends Model
{
    use Searchable;

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_id');
    }

    public function children(): HasMany
    {
        return $this->hasMany(self::class, 'parent_id')->orderBy('sort_order')->orderBy('name');
    }

    public function products(): BelongsToMany
    {
        return $this->belongsToMany(Product::class);
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    public function isActive(): bool
    {
        return $this->is_active;
    }

    public function toSearchableArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'image_path' => $this->image_path,
            'description' => (string) $this->description,
            'parent_id' => $this->parent_id,
            'is_active' => $this->is_active,
        ];
    }

    protected static function booted(): void
    {
        static::saved(fn () => CacheInvalidated::dispatch([CacheTags::CATEGORIES, CacheTags::HOME]));
        static::deleted(fn () => CacheInvalidated::dispatch([CacheTags::CATEGORIES, CacheTags::HOME]));
    }
}
