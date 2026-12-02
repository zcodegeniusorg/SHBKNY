<?php

namespace App\Domain\Finance\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Domain\Finance\Services\LedgerService;
use App\Models\Setting;
use App\Models\Store;
use App\Models\StorePlatformCommission;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** عمولة المنصة: افتراضية + تجاوز لكل متجر. تؤثر على الطلبات المسوّاة بعد التغيير فقط. القيم بنقاط أساسية (1000 = 10%). */
class AdminCommissionController extends Controller
{
    public function index(): JsonResponse
    {
        return ApiResponse::success([
            'default_bps' => (int) Setting::get('platform.commission_default_bps', 1000),
            'overrides' => StorePlatformCommission::query()->with('store:id,name')->get()->map(fn ($c) => [
                'store_id' => $c->store_id, 'store' => $c->store?->name, 'percent_bps' => $c->percent_bps,
            ]),
        ]);
    }

    public function switches(): JsonResponse
    {
        return ApiResponse::success([
            'platform_enabled' => LedgerService::platformCommissionEnabled(),
            'affiliate_enabled' => LedgerService::affiliateCommissionEnabled(),
            'held_commissions' => \App\Models\Commission::query()->where('status', 'held')->count(),
        ]);
    }

    /** رفض كل العمولات المحجوزة (قرار صريح، لا يتم تلقائيًا). */
    public function rejectHeld(Request $request): JsonResponse
    {
        $n = \App\Domain\Influencers\Services\CommissionSettlementService::rejectHeld($request->user());

        return ApiResponse::success(['rejected' => $n]);
    }

    public function updateSwitches(Request $request): JsonResponse
    {
        $data = $request->validate(['platform_enabled' => ['sometimes', 'boolean'], 'affiliate_enabled' => ['sometimes', 'boolean']]);
        $before = ['platform' => LedgerService::platformCommissionEnabled(), 'affiliate' => LedgerService::affiliateCommissionEnabled()];
        foreach (['platform_enabled', 'affiliate_enabled'] as $k) {
            if (array_key_exists($k, $data)) {
                Setting::set('commission.'.$k, (bool) $data[$k], 'finance');
            }
        }
        $after = ['platform' => LedgerService::platformCommissionEnabled(), 'affiliate' => LedgerService::affiliateCommissionEnabled()];
        AuditService::log('commission.switches_changed', 'platform', $before, $after, 'finance');

        $release = null;
        if ($after['affiliate'] && ! $before['affiliate']) {
            $release = \App\Domain\Influencers\Services\CommissionSettlementService::releaseHeld($request->user());
        }

        $res = $this->switches();
        if ($release !== null) {
            $payload = $res->getData(true);
            $payload['meta'] = ['held_released' => $release['released'], 'held_rejected_unpaid' => $release['rejected']];

            return response()->json($payload);
        }

        return $res;
    }

    public function updateDefault(Request $request): JsonResponse
    {
        $data = $request->validate(['percent' => ['required', 'numeric', 'min:0', 'max:50']]);
        $bps = (int) round(((float) $data['percent']) * 100);
        $old = (int) Setting::get('platform.commission_default_bps', 1000);
        Setting::set('platform.commission_default_bps', $bps, 'finance');
        AuditService::log('commission.default_changed', 'platform', ['bps' => $old], ['bps' => $bps], 'finance');

        return ApiResponse::success(['default_bps' => $bps]);
    }

    public function updateStore(Request $request, Store $store): JsonResponse
    {
        $data = $request->validate(['percent' => ['nullable', 'numeric', 'min:0', 'max:50']]);

        if (($data['percent'] ?? null) === null) {
            StorePlatformCommission::query()->where('store_id', $store->id)->delete();
            AuditService::log('commission.store_override_removed', $store, [], [], 'finance');

            return ApiResponse::success(['store_id' => $store->id, 'percent_bps' => null]);
        }

        $bps = (int) round(((float) $data['percent']) * 100);
        if ($bps < 0) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'نسبة غير صالحة.');
        }
        StorePlatformCommission::query()->updateOrCreate(['store_id' => $store->id], ['percent_bps' => $bps]);
        AuditService::log('commission.store_override_set', $store, [], ['bps' => $bps], 'finance');

        return ApiResponse::success(['store_id' => $store->id, 'percent_bps' => $bps]);
    }
}
