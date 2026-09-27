<?php

namespace App\Support\Commerce;

use App\Models\Currency;
use Illuminate\Support\Facades\Cache;

/**
 * عمليات المال الموحدة — Integer Minor Units [2.2.6].
 *
 * القرار: تُخزَّن كل المبالغ كـ BIGINT بأصغر وحدة عملة. الدقة في طبقة العرض فقط.
 * العملة الافتراضية (is_default في جدول currencies) تحدد decimal_places
 * (د.ك = 3، SAR/QAR = 2) مع رجوع للـ config/env.
 */
final class Money
{
    public static function code(): string
    {
        return (string) Cache::rememberForever('money.default.code', function (): string {
            return (string) (Currency::query()->where('is_default', true)->value('code')
                ?? config('app.money_currency', 'KWD'));
        });
    }

    public static function decimals(): int
    {
        return (int) Cache::rememberForever('money.default.decimals', function (): int {
            return (int) (Currency::query()->where('is_default', true)->value('decimal_places')
                ?? config('app.money_decimal_places', 3));
        });
    }

    /**
     * تحويل مبلغ بالوحدة الرئيسية (string/float من الـ Client) إلى أصغر وحدة.
     */
    public static function toMinor(float|string $major): int
    {
        return (int) round(((float) $major) * (10 ** self::decimals()));
    }

    /**
     * تحويل أصغر وحدة إلى سلسلة بالوحدة الرئيسية بعدد خانات العملة الصحيحة.
     */
    public static function toMajor(int $minor, ?int $decimals = null): string
    {
        $decimals ??= self::decimals();

        return number_format($minor / (10 ** $decimals), $decimals, '.', '');
    }
}
