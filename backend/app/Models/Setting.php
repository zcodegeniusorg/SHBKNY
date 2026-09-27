<?php

namespace App\Models;

use App\Events\CacheInvalidated;
use App\Support\Cache\CacheTags;
use App\Support\Cache\TaggedCache;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    public const string CACHE_KEY = 'settings.all';

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'value' => 'array',
            'is_public' => 'boolean',
        ];
    }

    public static function get(string $key, mixed $default = null): mixed
    {
        return self::allCached()->get($key)?->value ?? $default;
    }

    /**
     * @return Collection<string, static>
     */
    public static function allCached(): Collection
    {
        return TaggedCache::tags(CacheTags::SETTINGS)->rememberForever(
            self::CACHE_KEY,
            fn (): Collection => self::query()->get()->keyBy('key'),
        );
    }

    public static function set(string $key, mixed $value, ?string $group = null, bool $isPublic = false): static
    {
        return self::updateOrCreate(
            ['key' => $key],
            [
                'value' => $value,
                'group' => $group ?? 'general',
                'is_public' => $isPublic,
            ],
        );
    }

    protected static function booted(): void
    {
        static::saved(fn () => CacheInvalidated::dispatch([CacheTags::SETTINGS]));
        static::deleted(fn () => CacheInvalidated::dispatch([CacheTags::SETTINGS]));
    }
}
