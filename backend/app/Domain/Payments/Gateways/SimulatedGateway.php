<?php

namespace App\Domain\Payments\Gateways;

use App\Support\Commerce\PaymentGateway;
use App\Support\Commerce\PaymentResult;
use Illuminate\Support\Str;

/**
 * S3 — بوابة الدفع الوهمية (الحالية).
 *
 * تحاكي بوابة حقيقية بلا حركة أموال:
 * - `charge` ينجح دائمًا ما لم يحدد السياق فشلًا صريحًا (`context['simulate_failure']`)
 *   — يُستعمل في الاختبارات ومحاكاة سيناريو «الشحنة فشلت».
 * - `refund` ينجح دائمًا (لا أموال حقيقية).
 * - `gatewayReference` بصيغة `sim_` + ULID — فريد وقابل للمطابقة.
 */
final class SimulatedGateway implements PaymentGateway
{
    public function name(): string
    {
        return 'simulated';
    }

    public function charge(int $amountMinor, string $currency, array $context = []): PaymentResult
    {
        $reference = 'sim_'.Str::ulid();

        if (! empty($context['simulate_failure'])) {
            return PaymentResult::fail(
                $reference,
                'فشل الدفع (محاكاة).',
            );
        }

        return PaymentResult::success($reference);
    }

    public function refund(string $gatewayReference, int $amountMinor, string $currency): PaymentResult
    {
        return PaymentResult::success($gatewayReference);
    }
}
