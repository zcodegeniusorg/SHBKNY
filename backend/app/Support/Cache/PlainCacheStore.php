<?php

namespace App\Support\Cache;

use Illuminate\Support\Facades\Cache;

/**
 * Minimal adapter exposing the same surface (remember/forget/flush) over a
 * plain cache store so `TaggedCache` callers stay store-agnostic.
 */
final class PlainCacheStore
{
    public function remember(string $key, int $seconds, callable $callback): mixed
    {
        return Cache::remember($key, $seconds, $callback);
    }

    public function rememberForever(string $key, callable $callback): mixed
    {
        return Cache::rememberForever($key, $callback);
    }

    public function forget(string $key): bool
    {
        return Cache::forget($key);
    }

    public function flush(): bool
    {
        return Cache::flush();
    }
}
