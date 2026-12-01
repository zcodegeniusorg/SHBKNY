<?php

namespace App\Domain\Billing\Services;

use App\Models\Setting;

/**
 * ضريبة قابلة للضبط من الأدمن (جدول settings). الافتراضي: مطفأة.
 *
 * المفاتيح:
 *  - tax.enabled (bool, الافتراضي false)
 *  - tax.rate_percent (رقم، مثال 5 أو 15.5)
 *  - tax.label (نص، مثال "VAT")
 *  - tax.prices_include_tax (bool، الافتراضي true)
 *
 * المدعوم الآن: أسعار شاملة الضريبة فقط. تُستخرج الضريبة من إجمالي الفاتورة ولا يتغير ما يدفعه العميل.
 * "غير شاملة" (تضاف فوق السعر عند الدفع) لم تُنفَّذ بعد لأنها تغير مجاميع السلة والدفع.
 */
final class TaxService
{
    public static function enabled(): bool
    {
        return (bool) Setting::get('tax.enabled', false) && self::rateBps() > 0;
    }

    public static function rateBps(): int
    {
        return max(0, (int) round(((float) Setting::get('tax.rate_percent', 0)) * 100));
    }

    public static function label(): string
    {
        return (string) Setting::get('tax.label', 'VAT');
    }

    /**
     * @return array{tax_rate_bps: int, tax_minor: int, tax_label: ?string, prices_include_tax: bool}
     */
    public static function forTotal(int $grossMinor): array
    {
        if (! self::enabled() || $grossMinor <= 0) {
            return ['tax_rate_bps' => 0, 'tax_minor' => 0, 'tax_label' => null, 'prices_include_tax' => true];
        }

        $bps = self::rateBps();
        // الضريبة المستخرجة من سعر شامل: gross * rate / (100% + rate)
        $tax = (int) round($grossMinor * $bps / (10000 + $bps));

        return ['tax_rate_bps' => $bps, 'tax_minor' => $tax, 'tax_label' => self::label(), 'prices_include_tax' => true];
    }
}
