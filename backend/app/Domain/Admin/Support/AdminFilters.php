<?php

namespace App\Domain\Admin\Support;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

/**
 * فلاتر مشتركة لقوائم لوحة الإدارة لتقليل التكرار بين الـ Controllers.
 */
final class AdminFilters
{
    /** @var list<string> */
    private const array BOOLEAN = ['0', '1'];

    /**
     * طبّق فلتر "قيمة منطقية صريحة" (0|1) حسب معامل ربط إن وُجد.
     */
    public static function boolean(Builder $query, Request $request, string $column, string $param = 'is_active'): void
    {
        $value = (string) $request->query($param);

        if (in_array($value, self::BOOLEAN, true)) {
            $query->where($column, (bool) $value);
        }
    }

    /**
     * طبّق فلتر values في قائمة مسموحة حسب معامل ربط إن وُجد.
     *
     * @param  list<mixed>  $allowed
     */
    public static function inList(Builder $query, mixed $value, array $allowed, string $column): void
    {
        if ($value !== null && in_array($value, $allowed, true)) {
            $query->where($column, $value);
        }
    }

    /**
     * طبّق بحث نصي على عدة أعمدة عبر OR إذا وُجد.
     *
     * @param  list<string>  $columns
     */
    public static function search(Builder $query, mixed $search, array $columns): void
    {
        if (! is_string($search) || $search === '') {
            return;
        }

        $query->where(function (Builder $query) use ($search, $columns): void {
            foreach ($columns as $index => $column) {
                if ($index === 0) {
                    $query->where($column, 'like', "%{$search}%");
                } else {
                    $query->orWhere($column, 'like', "%{$search}%");
                }
            }
        });
    }
}
