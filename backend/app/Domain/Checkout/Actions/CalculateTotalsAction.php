<?php

namespace App\Domain\Checkout\Actions;

use App\Domain\Checkout\Data\CheckoutGroup;
use App\Domain\Checkout\Data\CheckoutLine;
use App\Models\Setting;
use App\Models\Store;
use App\Support\Commerce\Money;

/**
 * حساب المجاميع لكل مجموعة متجر (قسم 35) [2.2.6].
 *
 * - الشحن: لكل طلب فرعي حسب قواعد شحن التاجر (`stores.shipping_rules`)، وإلا `settings.checkout.default_shipping_fee_minor` (افتراضي 0).
 * - الخصم: 0 حاليًا (نطاق الخصومات قادم).
 * - كل المبالغ بأصغر وحدة (minor units).
 */
final class CalculateTotalsAction
{
    private const string SHIPPING_SETTING_KEY = 'checkout.default_shipping_fee_minor';

    public function shippingFeeMinor(): int
    {
        return max(0, (int) Setting::get(self::SHIPPING_SETTING_KEY, 0));
    }

    /**
     * رسم شحن مجموعة متجر واحد: قواعد التاجر إن وُجدت وإلا افتراضي المنصة.
     *
     * @param  array<int, CheckoutLine>  $lines
     */
    public function shippingFeeFor(Store $store, array $lines): int
    {
        $subtotal = 0;

        foreach ($lines as $line) {
            $subtotal += $line->unitPriceMinor * $line->quantity;
        }

        return $store->shippingFeeFor($subtotal, $this->shippingFeeMinor());
    }

    /**
     * @param  array<int, CheckoutLine>  $lines
     */
    public function apply(Store $store, array $lines, int $shippingFeeMinor): CheckoutGroup
    {
        $subtotal = 0;

        foreach ($lines as $line) {
            $subtotal += $line->unitPriceMinor * $line->quantity;
        }

        $discount = 0;
        $total = $subtotal + $shippingFeeMinor - $discount;

        return new CheckoutGroup(
            store: $store,
            lines: $lines,
            subtotalMinor: $subtotal,
            shippingFeeMinor: $shippingFeeMinor,
            discountMinor: $discount,
            totalMinor: $total,
            currency: Money::code(),
        );
    }
}
