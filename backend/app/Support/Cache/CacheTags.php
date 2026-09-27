<?php

namespace App\Support\Cache;

/**
 * Tagged cache tag names shared across the application.
 *
 * The general caching architecture ([2.9]) uses Redis-backed `Cache::tags`
 * plus event-driven invalidation: mutating models dispatch
 * `CacheInvalidated` with the affected tags, and `FlushCacheTags` flushes
 * them so any cached query is abandoned atomically.
 */
final class CacheTags
{
    public const SETTINGS = 'settings';

    public const FEATURE_FLAGS = 'feature_flags';

    public const LEGAL_PAGES = 'legal_pages';

    public const HOME = 'home';

    public const PRODUCTS = 'products';

    public const STORES = 'stores';

    public const CATEGORIES = 'categories';

    public const BRANDS = 'brands';

    public const USERS = 'users';

    public const SEARCH = 'search';

    /**
     * @return list<string>
     */
    public static function all(): array
    {
        return [
            self::SETTINGS,
            self::FEATURE_FLAGS,
            self::LEGAL_PAGES,
            self::HOME,
            self::PRODUCTS,
            self::STORES,
            self::CATEGORIES,
            self::BRANDS,
            self::USERS,
            self::SEARCH,
        ];
    }
}
