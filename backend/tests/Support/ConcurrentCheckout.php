<?php

namespace Tests\Support;

use App\Domain\Checkout\Actions\PlaceOrderAction;
use App\Models\User;
use App\Support\Api\ApiException;

/**
 * مكوِّن اختبار التوازي [2.2.4]: يُنفَّذ داخل عملية فرعية
 * (artisan invoke-serialized-closure) تشارك قاعدة MySQL نفسها.
 *
 * @return array{ok: bool, code?: string, order_id?: int}
 */
final class ConcurrentCheckout
{
    /**
     * إغلاق بلا سياق $this حتى يثبت SerializableClosure في العملية الفرعية.
     */
    public static function task(int $userId, int $addressId): \Closure
    {
        return fn (): array => self::run($userId, $addressId);
    }

    public static function run(int $userId, int $addressId): array
    {
        $user = User::query()->findOrFail($userId);

        try {
            $outcome = app(PlaceOrderAction::class)->execute($user, [
                'address_id' => $addressId,
                'payment_method' => 'cod',
            ]);

            return ['ok' => true, 'order_id' => $outcome->order->id];
        } catch (ApiException $e) {
            return ['ok' => false, 'code' => $e->error->value];
        }
    }
}
