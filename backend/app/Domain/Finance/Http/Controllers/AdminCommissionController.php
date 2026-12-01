<?php

namespace App\Domain\Finance\Http\Controllers;

use App\Http\Controllers\Controller;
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
