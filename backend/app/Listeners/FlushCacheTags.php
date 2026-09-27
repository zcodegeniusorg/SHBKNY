<?php

namespace App\Listeners;

use App\Events\CacheInvalidated;
use App\Support\Cache\TaggedCache;

final class FlushCacheTags
{
    public function handle(CacheInvalidated $event): void
    {
        TaggedCache::flush($event->tags);
    }
}
