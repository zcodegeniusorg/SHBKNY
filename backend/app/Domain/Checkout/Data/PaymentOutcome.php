<?php

namespace App\Domain\Checkout\Data;

use App\Models\Order;

/**
 * S3 — ناتج إنشاء الطلب: الطلب نفسه + حالة الدفع.
 *
 * `failure !== null`: أُنشئ الطلب لكن الدفع فشل (فروعه أُلغيت والمخزون
 * أُعيد) — الطلب يُعرض للعميل كملغي مع سبب الفشل.
 */
final class PaymentOutcome
{
    private function __construct(
        public readonly Order $order,
        public readonly bool $paymentFailed,
        public readonly ?string $failure,
    ) {}

    public static function ok(Order $order): self
    {
        return new self($order, false, null);
    }

    public static function failed(Order $order, string $failure): self
    {
        return new self($order, true, $failure);
    }
}
