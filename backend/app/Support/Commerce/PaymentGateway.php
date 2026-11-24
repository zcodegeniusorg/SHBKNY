<?php

namespace App\Support\Commerce;

/**
 * S3 — واجهة بوابة الدفع.
 *
 * البوابة الحالية `simulated` (دفع وهمي)؛ تيارًا تضاف بوابات حقيقية
 * (مثل stripe) بنفس الواجهة دون تغيير منطق الطلبات/تسويات الدفتر:
 * - `charge`: تحصيل المبلغ (محاكاة النجاح/الفشل).
 * - `refund`: ردّ مبلغ (يُستعمل عند الاسترداد — S4).
 */
interface PaymentGateway
{
    /** اسم البوابة — يُحفَظ في `payments.gateway`. */
    public function name(): string;

    /**
     * تحصيل المبلغ.
     *
     * @param  int  $amountMinor  المبلغ بأصغر وحدة (قيمة الطلب الفرعي).
     */
    public function charge(int $amountMinor, string $currency, array $context = []): PaymentResult;

    /**
     * ردّ مبلغ كامل.
     */
    public function refund(string $gatewayReference, int $amountMinor, string $currency): PaymentResult;
}
