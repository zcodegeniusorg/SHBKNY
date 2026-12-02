<?php

namespace App\Support\Search;

use Illuminate\Contracts\Database\Query\Builder;

/**
 * تطبيع النص العربي للبحث: الهمزات على الألف (أ إ آ ٱ) إلى ا، التاء المربوطة ة إلى ه،
 * الألف المقصورة ى إلى ي، وإزالة التشكيل والتطويل، وتوحيد الأرقام العربية الهندية، وحروف صغيرة.
 */
final class ArabicText
{
    /** @var array<string, string> */
    private const MAP = [
        'أ' => 'ا', 'إ' => 'ا', 'آ' => 'ا', 'ٱ' => 'ا',
        'ة' => 'ه',
        'ى' => 'ي', 'ئ' => 'ي',
        'ؤ' => 'و',
        'ـ' => '',
        '٠' => '0', '١' => '1', '٢' => '2', '٣' => '3', '٤' => '4',
        '٥' => '5', '٦' => '6', '٧' => '7', '٨' => '8', '٩' => '9',
    ];

    public static function normalize(string $text): string
    {
        $text = preg_replace('/[\x{064B}-\x{065F}\x{0670}]/u', '', $text) ?? $text;
        $text = strtr($text, self::MAP);

        return mb_strtolower(trim($text));
    }

    /**
     * مطابقة جزئية (LIKE) على أعمدة بعد تطبيع القيمة المخزنة داخل SQL نفسه
     * (REPLACE متداخلة)، فيعمل مع sqlite وMySQL وPostgres بلا أعمدة إضافية.
     *
     * @param  list<string>  $columns
     */
    public static function whereLike(Builder $query, array $columns, string $term): void
    {
        $needle = '%'.str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], self::normalize($term)).'%';

        $query->where(function ($q) use ($columns, $needle): void {
            foreach ($columns as $column) {
                $q->orWhereRaw(self::sqlNormalized($column).' LIKE ? ESCAPE \'\\\'', [$needle]);
            }
        });
    }

    private static function sqlNormalized(string $column): string
    {
        $expr = 'LOWER(COALESCE('.$column.", ''))";

        foreach (['أ' => 'ا', 'إ' => 'ا', 'آ' => 'ا', 'ة' => 'ه', 'ى' => 'ي', 'ئ' => 'ي', 'ؤ' => 'و', 'ـ' => ''] as $from => $to) {
            $expr = "REPLACE({$expr}, '{$from}', '{$to}')";
        }

        return $expr;
    }
}
