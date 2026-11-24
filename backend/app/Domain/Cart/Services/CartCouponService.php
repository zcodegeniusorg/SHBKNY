<?php

namespace App\Domain\Cart\Services;

use App\Domain\Checkout\Actions\CalculateTotalsAction;
use App\Domain\Checkout\Actions\ValidateCheckoutAction;
use App\Domain\Checkout\Data\CheckoutGroup;
use App\Domain\Checkout\Services\CouponService;
use App\Models\Cart;
use App\Models\Coupon;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Commerce\Money;

/**
 * كوبون السلة (S2) — معاينة/تطبيق/إزالة على سلة المستخدم الحالية.
 *
 * التقييم مبني على `ValidateCheckoutAction::preview` (بلا أقفال) ثم
 * `CouponService` — نفس منطق الشراء حرفيًا، لذا ما تراه في السلة
 * هو ما يُطبَّق في الطلب (مع إعادة التحقق داخل ترانزاكشن الشراء).
 */
final class CartCouponService
{
    public function __construct(
        private readonly CouponService $coupons,
        private readonly ValidateCheckoutAction $validate,
        private readonly CalculateTotalsAction $totals,
    ) {}

    /**
     * معاينة الكوبون على سلة المستخدم — بلا أي كتابة.
     *
     * @return array{coupon: array, discount_minor: int, discount: string, free_shipping: bool, free_shipping_stores: array<int, int>}
     *
     * @throws ApiException
     */
    public function preview(User $user, string $code): array
    {
        $groups = $this->checkoutGroups($user);
        $coupon = $this->coupons->validateCode($code, $user, $groups);
        $applied = $this->coupons->apply($coupon, $groups);

        return [
            'coupon' => [
                'code' => $coupon->code,
                'type' => $coupon->type,
                'value' => $coupon->type === Coupon::TYPE_PERCENTAGE
                    ? (int) $coupon->value_bps
                    : ($coupon->value_minor !== null ? (int) $coupon->value_minor : null),
                'value_label' => $coupon->valueLabel(),
            ],
            'discount_minor' => $applied['discountMinor'],
            'discount' => Money::toMajor($applied['discountMinor']),
            'free_shipping' => $coupon->type === Coupon::TYPE_FREE_SHIPPING,
            'free_shipping_stores' => $coupon->type === Coupon::TYPE_FREE_SHIPPING
                ? $this->freeShippingStoreIds($coupon, $groups)
                : [],
        ];
    }

    /**
     * طبّق الكوبون على السلة (يُطبَّق تلقائيًا عند إتمام الطلب).
     *
     * @throws ApiException
     */
    public function apply(User $user, string $code): Cart
    {
        $preview = $this->preview($user, $code);
        $cartForUser = $user->cart()?->first() ?? $user->cart()->create([]);

        $cartForUser->update(['coupon_code' => $preview['coupon']['code']]);

        return $cartForUser->refresh();
    }

    /**
     * إزالة كوبون السلة.
     */
    public function remove(User $user): Cart
    {
        $cart = $user->cart()?->first() ?? $user->cart()->create([]);

        $cart->update(['coupon_code' => null]);

        return $cart->refresh();
    }

    /**
     * كائن الكوبون المعروض في `CartResource` — آمن: لو الكوبون المخزَّن
     * لم يعد صالحًا (منتهي/محذوف/تغيّر السلة) يعيد علامة `invalid` لا خطأ.
     *
     * @return array{code: string, invalid: bool}|null
     */
    public function displayPayload(User $user, Cart $cart): ?array
    {
        if ($cart->coupon_code === null) {
            return null;
        }

        try {
            $preview = $this->preview($user, (string) $cart->coupon_code);

            return array_merge(
                ['code' => $cart->coupon_code, 'invalid' => false],
                $preview,
            );
        } catch (ApiException) {
            return ['code' => (string) $cart->coupon_code, 'invalid' => true];
        }
    }

    /**
     * @param  array<int, CheckoutGroup>  $groups
     * @return array<int, int>
     */
    private function freeShippingStoreIds(Coupon $coupon, array $groups): array
    {
        $ids = [];

        foreach ($groups as $group) {
            foreach ($group->lines as $line) {
                if ($this->matches($coupon, $group->store, $line->product)) {
                    $ids[] = $group->store->id;

                    break;
                }
            }
        }

        return $ids;
    }

    private function matches(Coupon $coupon, Store $store, Product $product): bool
    {
        if ($coupon->store_id !== null && (int) $store->id !== (int) $coupon->store_id) {
            return false;
        }

        if ($coupon->product_id !== null && (int) $product->id !== (int) $coupon->product_id) {
            return false;
        }

        if ($coupon->category_id !== null && (int) $product->category_id !== (int) $coupon->category_id) {
            return false;
        }

        return true;
    }

    /**
     * مجموعات سلة المستخدم كنماذج CheckoutGroup (بلا أقفال).
     *
     * @return array<int, CheckoutGroup>
     */
    private function checkoutGroups(User $user): array
    {
        $previewGroups = $this->validate->preview($user);
        $shipping = $this->totals->shippingFeeMinor();

        return array_map(
            fn (array $g) => $this->totals->apply($g['store'], $g['lines'], $shipping),
            $previewGroups,
        );
    }
}
