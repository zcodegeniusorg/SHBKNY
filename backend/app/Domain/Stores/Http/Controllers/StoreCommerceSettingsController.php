<?php

namespace App\Domain\Stores\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use App\Support\Commerce\Money;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * إعدادات التاجر التجارية: قواعد الشحن (رسم ثابت + شحن مجاني فوق حد) وإعدادات الدفع (COD تشغيل/إيقاف + رسم COD).
 * القراءة لأي عضو في المتجر، والتعديل للمالك فقط (إعدادات مالية).
 * المبالغ تدخل بالوحدة الكبرى وتُخزَّن minor؛ null = افتراضي المنصة.
 */
class StoreCommerceSettingsController extends Controller
{
    public function showShipping(Store $store): JsonResponse
    {
        $this->authorize('view', $store);

        return ApiResponse::success($this->shippingPayload($store));
    }

    public function updateShipping(Request $request, Store $store): JsonResponse
    {
        $this->authorize('delete', $store);

        $data = $request->validate([
            'flat_fee' => ['present', 'nullable', 'numeric', 'min:0', 'max:1000000'],
            'free_over' => ['present', 'nullable', 'numeric', 'min:0', 'max:100000000'],
        ]);

        $store->forceFill(['shipping_rules' => [
            'flat_fee_minor' => $data['flat_fee'] === null ? null : Money::toMinor($data['flat_fee']),
            'free_over_minor' => $data['free_over'] === null ? null : Money::toMinor($data['free_over']),
        ]])->save();

        return ApiResponse::success($this->shippingPayload($store->refresh()));
    }

    public function showPayments(Store $store): JsonResponse
    {
        $this->authorize('view', $store);

        return ApiResponse::success($this->paymentPayload($store));
    }

    public function updatePayments(Request $request, Store $store): JsonResponse
    {
        $this->authorize('delete', $store);

        $data = $request->validate([
            'cod_enabled' => ['required', 'boolean'],
            'cod_fee' => ['present', 'nullable', 'numeric', 'min:0', 'max:1000000'],
        ]);

        $store->forceFill(['payment_settings' => [
            'cod_enabled' => (bool) $data['cod_enabled'],
            'cod_fee_minor' => $data['cod_fee'] === null ? 0 : Money::toMinor($data['cod_fee']),
        ]])->save();

        return ApiResponse::success($this->paymentPayload($store->refresh()));
    }

    /** @return array<string, mixed> */
    private function paymentPayload(Store $store): array
    {
        return [
            'cod_enabled' => $store->acceptsCod(),
            'cod_fee_minor' => $store->codFeeMinor(),
            'cod_fee' => Money::toMajor($store->codFeeMinor()),
        ];
    }

    /** @return array<string, mixed> */
    private function shippingPayload(Store $store): array
    {
        $rules = (array) ($store->shipping_rules ?? []);
        $flat = $rules['flat_fee_minor'] ?? null;
        $free = $rules['free_over_minor'] ?? null;
        $default = max(0, (int) Setting::get('checkout.default_shipping_fee_minor', 0));

        return [
            'flat_fee_minor' => $flat,
            'flat_fee' => $flat === null ? null : Money::toMajor((int) $flat),
            'free_over_minor' => $free,
            'free_over' => $free === null ? null : Money::toMajor((int) $free),
            'platform_default_fee_minor' => $default,
            'platform_default_fee' => Money::toMajor($default),
        ];
    }
}
