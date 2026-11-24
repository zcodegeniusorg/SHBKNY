<?php

namespace App\Domain\Checkout\Services;

use App\Domain\Checkout\Data\CheckoutGroup;
use App\Models\Coupon;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;

/**
 * خدمة الكوبونات (S2) — التحقق، وحساب التخصيم، وتطبيقه على مجموعات الشراء.
 *
 * القواعد:
 * - الكود يُطابق بحالة محوَّرة (case-insensitive)؛ الكوبون الشخصي يجب
 *   أن يكون مملوكًا للمستخدم.
 * - النطاق الأضيق يسري: لو الكوبون مقيد بمتجر/فئة/منتج، يتخصَّم فقط على
 *   السطور المطابقة (percentage/fixed) أو على شحن المتجر المطابق
 *   (free_shipping). كوبون بلا نطاق يسري على كل السلة.
 * - fixed = خصمٌ واحد على الطلب كاملًا (لا يتضاعف لكل متجر): يُؤخذ من
 *   أول المجموعات المطابقة بسقف مجموعها المطابق، ثم من التالية إن بقي.
 * - percentage: النسبة على المجموع الفرعي المطابق لكل مجموعة (تقريب لكل مجموعة).
 * - الحد الأدنى للمجموع الفرعي يُفحص على المجموع الفرعي الكلي للسلة (قبل الخصم).
 * - قيود الاستخدام تُعدّ من `coupon_usages` (مصدر الحقيقة) لا من أعمدة مخزّنة.
 */
final class CouponService
{
    /**
     * تحقق من الكود على سلة المستخدم وإرجاع الكوبون صالحًا.
     *
     * @param  array<int, CheckoutGroup>  $groups
     *
     * @throws ApiException
     */
    public function validateCode(string $code, User $user, array $groups, bool $locked = false): Coupon
    {
        $coupon = $this->findByCode($code, $locked);
        $this->assertUsable($coupon, $user);

        $eligibleSubtotal = $this->eligibleSubtotalMinor($coupon, $groups);
        $totalSubtotal = $this->totalSubtotalMinor($groups);

        if ((int) $coupon->min_subtotal_minor > 0 && $totalSubtotal < (int) $coupon->min_subtotal_minor) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'المجموع الفرعي لا يصل الحد الأدنى المطلوب لهذا الكوبون.',
                ['required_minor' => (int) $coupon->min_subtotal_minor, 'total_minor' => $totalSubtotal],
            );
        }

        if ($eligibleSubtotal <= 0) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'الكوبون لا يسري على أي محتوى في السلة.');
        }

        return $coupon;
    }

    /**
     * تطبيق الكوبون على المجموعات — يعيد مجموعات جديدة بالخصم موزّعة.
     * لا يلمس قاعدة البيانات؛ تسجيل الاستخدام حصري لـ PlaceOrderAction.
     *
     * @param  array<int, CheckoutGroup>  $groups
     * @return array{groups: array<int, CheckoutGroup>, discountMinor: int, shippingSavingsMinor: int}
     */
    public function apply(Coupon $coupon, array $groups): array
    {
        $result = [];
        $totalDiscount = 0;
        $shippingSavings = 0;
        $remainingFixed = $coupon->type === Coupon::TYPE_FIXED ? (int) $coupon->value_minor : 0;

        foreach ($groups as $group) {
            [, $eligible] = $this->groupSubtotals($group, $coupon);

            $groupDiscount = match ($coupon->type) {
                Coupon::TYPE_PERCENTAGE => $this->percentageDiscount($coupon, $eligible),
                Coupon::TYPE_FIXED => $this->takeFixed($remainingFixed, $eligible),
                default => 0,
            };

            $shippingFee = ($coupon->type === Coupon::TYPE_FREE_SHIPPING && $eligible > 0)
                ? 0
                : $group->shippingFeeMinor;

            $shippingSavings += $group->shippingFeeMinor - $shippingFee;
            $totalDiscount += $groupDiscount;

            $result[] = new CheckoutGroup(
                store: $group->store,
                lines: $group->lines,
                subtotalMinor: $group->subtotalMinor,
                shippingFeeMinor: $shippingFee,
                discountMinor: $groupDiscount,
                totalMinor: $group->subtotalMinor + $shippingFee - $groupDiscount,
                currency: $group->currency,
            );
        }

        return [
            'groups' => $result,
            'discountMinor' => $totalDiscount,
            'shippingSavingsMinor' => $shippingSavings,
        ];
    }

    /**
     * نسبة على المجموع المطابق — بسقف مجموعه (لا خصم أكبر من البضاعة المطابقة).
     */
    private function percentageDiscount(Coupon $coupon, int $eligible): int
    {
        if ($eligible <= 0) {
            return 0;
        }

        $gross = (int) round($eligible * (int) $coupon->value_bps / 10000);

        return max(0, min($gross, $eligible));
    }

    /**
     * أخذ من ميزانية الخصم الثابت المتبقية — يحدّث الميزانية عبر by-reference.
     */
    private function takeFixed(int &$remaining, int $eligible): int
    {
        $take = min($remaining, $eligible);
        $remaining -= $take;

        return $take;
    }

    /**
     * @return array{0: int, 1: int} [subtotal كامل المجموعة، subtotal مطابق للنطاق]
     */
    private function groupSubtotals(CheckoutGroup $group, Coupon $coupon): array
    {
        $subtotal = 0;
        $eligible = 0;

        foreach ($group->lines as $line) {
            $lineTotal = $line->unitPriceMinor * $line->quantity;
            $subtotal += $lineTotal;

            if ($this->lineMatchesScope($coupon, $group->store, $line->product)) {
                $eligible += $lineTotal;
            }
        }

        return [$subtotal, $eligible];
    }

    private function lineMatchesScope(Coupon $coupon, Store $store, Product $product): bool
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

    private function eligibleSubtotalMinor(Coupon $coupon, array $groups): int
    {
        $sum = 0;

        foreach ($groups as $group) {
            [, $eligible] = $this->groupSubtotals($group, $coupon);
            $sum += $eligible;
        }

        return $sum;
    }

    private function totalSubtotalMinor(array $groups): int
    {
        $sum = 0;

        foreach ($groups as $group) {
            $sum += $group->subtotalMinor;
        }

        return $sum;
    }

    /**
     * البحث بالكود (case-insensitive).
     *
     * @throws ApiException
     */
    public function findByCode(string $code, bool $locked = false): Coupon
    {
        $code = trim($code);

        if ($code === '') {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'كود الكوبون فارغ.');
        }

        return Coupon::query()
            ->whereRaw('UPPER(code) = ?', [strtoupper($code)])
            ->when($locked, fn ($q) => $q->lockForUpdate())
            ->first()
            ?? throw new ApiException(ErrorCode::NOT_FOUND, 'الكوبون غير موجود.');
    }

    /**
     * الفحوصات العامة: نشاط + نافذة زمنية + ملكية شخصي + حدود الاستخدام.
     *
     * @throws ApiException
     */
    private function assertUsable(Coupon $coupon, User $user): void
    {
        if (! $coupon->isCurrentlyValid()) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'الكوبون غير صالح الآن (منتهي أو غير مفعّل).');
        }

        if ($coupon->user_id !== null && (int) $coupon->user_id !== (int) $user->id) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'هذا الكوبون خاصّ بمستخدم آخر.');
        }

        // قيود الاستخدام من مصدر الحقيقة (coupon_usages لا العمود المخزّن).
        if ($coupon->max_uses !== null
            && $coupon->usages()->count() >= (int) $coupon->max_uses) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'انتهت استخدامات هذا الكوبون.');
        }

        if ($coupon->uses_per_user !== null
            && $coupon->usages()->where('user_id', $user->id)->count() >= (int) $coupon->uses_per_user) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'استنفدت استخداماتك المسموح بها لهذا الكوبون.');
        }
    }
}
