<?php

return [

    /*
    |--------------------------------------------------------------------------
    | بوابة الدفع (S3)
    |--------------------------------------------------------------------------
    |
    | `default` = 'simulated' — الدفع الوهمي الحالي. لاحقًا تُضاف بوابات
    | حقيقية (مثل 'stripe') في `App\Domain\Payments\Gateways\` وتُغيَّر
    | القيمة دون تغيير أي منطق آخر (الخدمة تمر عبر PaymentGatewayFactory).
    |
    | `payment_hold_minutes`: مهلة الحجز/الدفع — بعد انتهائها يُعتبَر الدفع
    | معلقًا منتهيًا (يُفرَّج عن الحجز)؛ يُعالج بمهمة `payments:release-expired`.
    |
    */

    'default' => env('PAYMENTS_DEFAULT_GATEWAY', 'simulated'),

    'payment_hold_minutes' => (int) env('PAYMENTS_HOLD_MINUTES', 30),

    /*
     | سرّ توقيع webhook البوابات (HMAC-SHA256 على raw body).
     | بلا سرّ = رفض كل الـ webhooks (فشل آمن).
     */

    'webhook_secret' => env('PAYMENTS_WEBHOOK_SECRET', ''),

];
