<?php

namespace App\Domain\Payments\Http\Controllers;

use App\Domain\Payments\Services\PaymentService;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * S3 — Webhook بوابة الدفع (توقيع HMAC إلزامي).
 *
 * - التوقيع: `X-Gateway-Signature` = hash_hmac('sha256', body, secret)
 *   حيث secret من `env('PAYMENTS_WEBHOOK_SECRET')` — إن لم يُعرَّف تُرفض
 *   كل الـ webhooks (فشل آمن).
 * - البوابة الحالية محاكاة: لا تُرسل webhooks؛ المسار موجود للجاهزية
 *   والبوابات المستقبلية (نفس التوقيع نفسه).
 */
class PaymentWebhookController extends Controller
{
    public function __construct(private readonly PaymentService $payments) {}

    /**
     * @group Payments
     *
     * استقبال أحداث بوابة الدفع (سرية — لا authentication عادي، توثيق HMAC فقط).
     *
     * @urlParam gateway string required اسم البوابة (مثال: simulated).
     *
     * @bodyParam events array required قائمة الأحداث:
     *     {type: succeeded|failed, payment_public_id, failure?}.
     *
     * @response 200 scenario="تم" {"data":{"processed":1},"meta":{},"errors":[]}
     * @response 401 scenario="توقيع غير صالح"
     * @response 422 scenario="جسم غير صالح"
     */
    public function handle(Request $request, string $gateway): JsonResponse
    {
        $secret = (string) config('payments.webhook_secret', '');

        if ($secret === '' || ! $this->validSignature($request, $secret)) {
            return ApiResponse::error('signature_invalid', 'توقيع webhook غير صالح.', 401);
        }

        $request->validate([
            'events' => ['required', 'array'],
            'events.*.type' => ['required', 'string', 'in:succeeded,failed'],
            'events.*.payment_public_id' => ['required', 'string', 'max:64'],
            'events.*.failure' => ['nullable', 'string', 'max:500'],
        ]);

        $processed = $this->payments->processWebhookEvents($gateway, $request->input('events'));

        return ApiResponse::success(['processed' => $processed]);
    }

    private function validSignature(Request $request, string $secret): bool
    {
        $signature = (string) $request->header('X-Gateway-Signature', '');
        $expected = hash_hmac('sha256', $request->getContent(), $secret);

        return $signature !== '' && hash_equals($expected, $signature);
    }
}
