<?php

namespace App\Support\Cache;

use Illuminate\Support\Facades\Cache;
use InvalidArgumentException;

/**
 * General caching layer ([2.9]) — Redis + `Cache::tags` with a graceful
 * fallback for non-tagged stores.
 *
 * Usage:
 *   TaggedCache::tags(CacheTags::SETTINGS)->remember($key, $seconds, $cb);
 *   TaggedCache::tags(CacheTags::SETTINGS)->forget($key);
 *   TaggedCache::flush(CacheTags::SETTINGS);
 *
 * Purge/replace operations (`flush`, `forget`, `put`) are the bridge that
 * emitters use for event-driven invalidation; entity saves dispatch
 * `CacheInvalidated` which ends here.
 */
final class TaggedCache
{
    /**
     * Resolve a tagged cache instance. Falls back to the plain cache when
     * the configured store does not support tags (e.g. `array` in tests).
     *
     * @param  string|list<string>  $tags
     */
    public static function tags(string|array $tags): object
    {
        $tags = (array) $tags;

        if ($tags === []) {
            throw new InvalidArgumentException('At least one cache tag is required.');
        }

        if (self::supportsTags()) {
            return Cache::tags($tags);
        }

        return new PlainCacheStore;
    }

    /**
     * Flush every key belonging to the given tags.
     *
     * @param  string|list<string>  $tags
     */
    public static function flush(string|array $tags): void
    {
        self::tags($tags)->flush();
    }

    public static function supportsTags(): bool
    {
        return in_array(config('cache.default'), ['redis', 'memcached', 'dynamodb'], true);
    }
}
