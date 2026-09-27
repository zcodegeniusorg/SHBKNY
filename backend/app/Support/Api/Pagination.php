<?php

namespace App\Support\Api;

use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;

final class Pagination
{
    private const string MAX_KEY = 'api.pagination.max_per_page';

    private const string DEFAULT_KEY = 'api.pagination.default_per_page';

    public static function page(?Request $request = null): int
    {
        $request ??= request();

        return max(1, (int) $request->query('page', 1));
    }

    public static function perPage(?Request $request = null): int
    {
        $request ??= request();

        $max = (int) self::setting(self::MAX_KEY, config('api.pagination.max_per_page', 100));
        $default = (int) self::setting(self::DEFAULT_KEY, config('api.pagination.default_per_page', 15));
        $perPage = (int) $request->query('per_page', $default);

        return max(1, min($perPage, $max));
    }

    /**
     * قراءة إعداد من `settings` عند توفر الجدول (وإلا الرجوع لقيمة config).
     */
    private static function setting(string $key, mixed $fallback): mixed
    {
        return Schema::hasTable('settings') ? Setting::get($key, $fallback) : $fallback;
    }
}
