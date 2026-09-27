<?php

namespace App\Models;

use App\Events\CacheInvalidated;
use App\Support\Cache\CacheTags;
use App\Support\Cache\TaggedCache;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;

class LegalPage extends Model
{
    public const string CACHE_KEY = 'legal_pages.active';

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'version' => 'integer',
            'is_active' => 'boolean',
            'is_mandatory' => 'boolean',
        ];
    }

    public static function content(string $key, ?string $default = null): ?string
    {
        return self::allActiveCached()->get($key)?->content ?? $default;
    }

    /**
     * @return Collection<string, static>
     */
    public static function allActiveCached(): Collection
    {
        return TaggedCache::tags(CacheTags::LEGAL_PAGES)->rememberForever(
            self::CACHE_KEY,
            fn (): Collection => self::query()
                ->where('is_active', true)
                ->get()
                ->keyBy('key'),
        );
    }

    public static function set(string $key, string $title, string $content, bool $isActive = true, int $version = 1, bool $isMandatory = false): static
    {
        return self::updateOrCreate(
            ['key' => $key],
            [
                'title' => $title,
                'content' => $content,
                'version' => $version,
                'is_active' => $isActive,
                'is_mandatory' => $isMandatory,
            ],
        );
    }

    protected static function booted(): void
    {
        static::saved(fn () => CacheInvalidated::dispatch([CacheTags::LEGAL_PAGES]));
        static::deleted(fn () => CacheInvalidated::dispatch([CacheTags::LEGAL_PAGES]));
    }
}
