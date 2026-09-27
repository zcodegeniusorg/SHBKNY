<?php

namespace App\Events;

use App\Support\Cache\CacheTags;
use Illuminate\Foundation\Events\Dispatchable;

/**
 * Dispatched by entities that mutate cached query results.
 * The FlushCacheTags listener atomically flushes every tag via Redis-backed
 * Cache::tags, so stale readers immediately see fresh data.
 */
final class CacheInvalidated
{
    use Dispatchable;

    /**
     * @param  list<string>  $tags
     */
    public function __construct(public array $tags = [CacheTags::SETTINGS, CacheTags::FEATURE_FLAGS, CacheTags::LEGAL_PAGES]) {}
}
