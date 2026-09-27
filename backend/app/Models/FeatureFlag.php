<?php

namespace App\Models;

use App\Events\CacheInvalidated;
use App\Support\Cache\CacheTags;
use App\Support\Cache\TaggedCache;
use Illuminate\Database\Eloquent\Model;

class FeatureFlag extends Model
{
    public const string CACHE_KEY = 'feature_flags.enabled';

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'is_enabled' => 'boolean',
        ];
    }

    public static function isEnabled(string $key, bool $default = false): bool
    {
        return (bool) (self::enabledMap()[$key] ?? $default);
    }

    /**
     * @return array<string, bool>
     */
    public static function enabledMap(): array
    {
        return TaggedCache::tags(CacheTags::FEATURE_FLAGS)->rememberForever(self::CACHE_KEY, function (): array {
            return self::query()
                ->pluck('is_enabled', 'key')
                ->map(fn (bool $value): bool => $value)
                ->all();
        });
    }

    public static function set(string $key, string $name, bool $enabled, ?string $description = null): static
    {
        return self::updateOrCreate(
            ['key' => $key],
            [
                'name' => $name,
                'description' => $description,
                'is_enabled' => $enabled,
            ],
        );
    }

    protected static function booted(): void
    {
        static::saved(fn () => CacheInvalidated::dispatch([CacheTags::FEATURE_FLAGS]));
        static::deleted(fn () => CacheInvalidated::dispatch([CacheTags::FEATURE_FLAGS]));
    }
}
