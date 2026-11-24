<?php

namespace App\Domain\Loyalty\Services;

use App\Models\LoyaltyAccount;
use App\Models\LoyaltyTransaction;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Commerce\Money;
use Illuminate\Support\Facades\DB;

final class LoyaltyService
{
    public static function account(User $user): LoyaltyAccount
    {
        return LoyaltyAccount::firstOrCreate(
            ['user_id' => $user->id],
            ['balance' => 0, 'lifetime_earned' => 0],
        );
    }

    public static function balance(User $user): int
    {
        return (int) self::account($user)->balance;
    }

    /**
     * Award points (idempotent via key).
     */
    public static function earn(User $user, int $points, string $reason, ?string $refType = null, ?int $refId = null, ?string $key = null): void
    {
        if ($points <= 0) {
            return;
        }

        DB::transaction(function () use ($user, $points, $reason, $refType, $refId, $key): void {
            if ($key !== null && LoyaltyTransaction::query()->where('idempotency_key', $key)->exists()) {
                return;
            }

            $acct = self::account($user);
            $acct->balance = (int) $acct->balance + $points;
            $acct->lifetime_earned = (int) $acct->lifetime_earned + $points;
            $acct->save();

            LoyaltyTransaction::create([
                'user_id' => $user->id,
                'type' => 'earn',
                'points' => $points,
                'reason' => $reason,
                'reference_type' => $refType,
                'reference_id' => $refId,
                'idempotency_key' => $key,
            ]);
        });
    }

    /**
     * Earn points for a paid sub-order (idempotent per sub).
     */
    public static function earnForSubOrder(User $customer, SubOrder $sub): void
    {
        $rate = (int) config('loyalty.earn_rate', 1);
        $major = (int) $sub->total_minor / (10 ** Money::decimals());
        $points = (int) floor($major * $rate);
        if ($points <= 0) {
            return;
        }

        self::earn(
            $customer,
            $points,
            'شراء — طلب فرعي #'.$sub->id,
            'sub_order',
            (int) $sub->id,
            'earn:sub:'.$sub->id,
        );
    }

    /**
     * Redeem points → discount in minor units.
     *
     * @return array{points: int, discount: int} الفعلي بعد السقف
     */
    public static function redeem(User $user, int $points, int $orderTotalMinor): array
    {
        $minRedeem = (int) config('loyalty.min_redeem_points', 100);
        if ($points < $minRedeem) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'الحد الأدنى للاسترداد '.$minRedeem.' نقطة.');
        }

        $acct = self::account($user);
        if ((int) $acct->balance < $points) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'رصيد النقاط غير كافٍ.');
        }

        $minorPerPoint = (int) config('loyalty.minor_per_point', 10);
        $discount = $points * $minorPerPoint;
        if ($discount > $orderTotalMinor) {
            $discount = $orderTotalMinor;
            $points = (int) floor($discount / $minorPerPoint);
        }

        if ($points <= 0 || $discount <= 0) {
            return ['points' => 0, 'discount' => 0];
        }

        DB::transaction(function () use ($user, $acct, $points): void {
            $acct->balance = (int) $acct->balance - $points;
            $acct->save();

            LoyaltyTransaction::create([
                'user_id' => $user->id,
                'type' => 'redeem',
                'points' => -$points,
                'reason' => 'استرداد في طلب',
                'reference_type' => 'order',
                'idempotency_key' => 'redeem:order:'.uniqid(),
            ]);
        });

        return ['points' => $points, 'discount' => $discount];
    }

    /**
     * Restore points when a paid order is fully/partially cancelled after redemption.
     * Idempotent per order so retries cannot double-credit.
     */
    public static function restoreRedemption(User $user, int $points, int $orderId): void
    {
        if ($points <= 0) {
            return;
        }

        self::earn(
            $user,
            $points,
            'إعادة نقاط طلب ملغي #'.$orderId,
            'order',
            $orderId,
            'redeem-revert:order:'.$orderId,
        );
    }

    /**
     * عكس نقاط الولاء المكتسبة عند استرداد/إلغاء طلب فرعي مدفوع.
     * Idempotent عبر `earn-revert:sub:{id}`.
     * يعكس ما مُنح فعلًا فقط (`earn:sub:{id}`): طلب فرعي أُلغي قبل الدفع لم يكسب نقاطًا،
     * فلا يُخصم منه شيء.
     */
    public static function reverseEarnForSubOrder(User $customer, SubOrder $sub): void
    {
        $points = (int) LoyaltyTransaction::query()
            ->where('idempotency_key', 'earn:sub:'.$sub->id)
            ->value('points');
        if ($points <= 0) {
            return;
        }

        $key = 'earn-revert:sub:'.$sub->id;
        DB::transaction(function () use ($customer, $points, $sub, $key): void {
            if (LoyaltyTransaction::query()->where('idempotency_key', $key)->exists()) {
                return;
            }

            $acct = self::account($customer);
            $acct->balance = (int) $acct->balance - $points;
            if ($acct->balance < 0) {
                $acct->balance = 0;
            }
            $acct->save();

            LoyaltyTransaction::create([
                'user_id' => $customer->id,
                'type' => 'reverse',
                'points' => -$points,
                'reason' => 'عكس نقاط — استرداد/إلغاء طلب فرعي #'.$sub->id,
                'reference_type' => 'sub_order',
                'reference_id' => (int) $sub->id,
                'idempotency_key' => $key,
            ]);
        });
    }

    /**
     * إعادة نقاط الولاء المستردة (redeemed) عند استرداد/إلغاء طلب فرعي،
     * بالتناسب مع حصّة الطلب الفرعي من إجمالي الطلب. Idempotent عبر
     * `redeem-revert:sub:{id}`.
     */
    public static function restoreRedemptionForSubOrder(User $customer, SubOrder $sub): void
    {
        $order = $sub->order;
        if (! $order || (int) $order->loyalty_points_redeemed <= 0 || (int) $order->total_minor <= 0) {
            return;
        }

        $points = (int) round($order->loyalty_points_redeemed * $sub->total_minor / $order->total_minor);
        if ($points <= 0) {
            return;
        }

        $key = 'redeem-revert:sub:'.$sub->id;
        DB::transaction(function () use ($customer, $points, $sub, $key): void {
            if (LoyaltyTransaction::query()->where('idempotency_key', $key)->exists()) {
                return;
            }

            $acct = self::account($customer);
            $acct->balance = (int) $acct->balance + $points;
            $acct->save();

            LoyaltyTransaction::create([
                'user_id' => $customer->id,
                'type' => 'restore',
                'points' => $points,
                'reason' => 'إعادة نقاط مستردة — استرداد/إلغاء طلب فرعي #'.$sub->id,
                'reference_type' => 'sub_order',
                'reference_id' => (int) $sub->id,
                'idempotency_key' => $key,
            ]);
        });
    }
}
