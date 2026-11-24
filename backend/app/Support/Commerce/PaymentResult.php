<?php

namespace App\Support\Commerce;

/**
 * S3 — نتيجة محاولة دفع لدى البوابة (محاكاة أو حقيقية).
 * `gatewayReference` = معرّف المعاملة لدى البوابة (idempotency + مطابقة).
 */
final class PaymentResult
{
    private function __construct(
        public readonly bool $isSuccess,
        public readonly string $gatewayReference,
        public readonly ?string $failureMessage = null,
    ) {}

    public static function success(string $gatewayReference): self
    {
        return new self(true, $gatewayReference);
    }

    public static function fail(string $gatewayReference, string $failureMessage): self
    {
        return new self(false, $gatewayReference, $failureMessage);
    }
}
