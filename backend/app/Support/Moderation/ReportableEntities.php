<?php

namespace App\Support\Moderation;

use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

/**
 * تحويل slug الكيان إلى فئته الفعلية لعلاقة morphTo.
 * تُفعَّل أنواع أخرى عند بناء وحداتها.
 */
final class ReportableEntities
{
    /**
     * @var array<string, class-string<Model>>
     */
    private const array MAP = [
        'user' => User::class,
        'store' => Store::class,
        'product' => Product::class,
    ];

    /**
     * @return array<string, class-string<Model>>
     */
    public static function all(): array
    {
        return self::MAP;
    }

    public static function classFor(string $type): ?string
    {
        return self::MAP[$type] ?? null;
    }

    public static function exists(string $type, int|string $id): bool
    {
        $class = self::classFor($type);

        return $class !== null && $class::query()->whereKey($id)->exists();
    }
}
