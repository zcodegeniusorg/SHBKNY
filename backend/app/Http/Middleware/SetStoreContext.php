<?php

namespace App\Http\Middleware;

use App\Models\Store;
use App\Support\Commerce\StoreContext;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * يحدد سياق المتجر من وسيطة المسار `{store}` فيعزله تلقائيًا عبر StoreScope.
 *
 * - يرصد أن المستخدم عضو (owner أو staff) في المتجر — وإلا 403.
 * - يُسجَّل على مجموعة مسارات التاجر فقط (merchant/stores/{store}...).
 * - يُنظف السياق بعد الاستجابة حتى لا يتسرب بين الطلبات.
 */
class SetStoreContext
{
    public function handle(Request $request, Closure $next): Response
    {
        $raw = $request->route()?->parameter('store');

        if (is_string($raw)) {
            $store = Store::query()
                ->where('public_id', $raw)
                ->first();

            abort_unless($store instanceof Store, 404);
        } else {
            $store = $raw;
        }

        abort_unless($store instanceof Store, 404);

        $request->user()->can('manage', $store)
            ?: abort(403, 'This action is unauthorized.');

        StoreContext::set($store->id);

        try {
            return $next($request);
        } finally {
            StoreContext::clear();
        }
    }
}
