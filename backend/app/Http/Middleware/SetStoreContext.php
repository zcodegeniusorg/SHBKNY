<?php

namespace App\Http\Middleware;

use App\Models\Store;
use App\Support\Commerce\StoreContext;
use Closure;
use Illuminate\Auth\Access\AuthorizationException;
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

        /*
         * `abort(403)` يرمي `HttpException` عاديًا لا `AccessDeniedHttpException`
         * ⇒ يقع في معالج `Throwable` العام فيُرجع **500** بدل 403.
         * `AuthorizationException` هو الاستثناء الوحيد الذي يعالجه
         * `bootstrap/app.php:83` ويحوّله 403.
         *
         * ⚠️ نفس الفخّ في `SetStoreContext.php` كان سابقًا: هو **غير مُسجَّل
         * على أي مسار** (تحققت: مرجعه الوحيد DocBlock في
         * `MerchantInfluencerController:24`)، فكان إصلاحه صوريًا. تسجيله على
         * مسارات التاجر بند مفتوح — راجع `MerchantInfluencerController`.
         */
        throw_unless($request->user()?->can('manage', $store), AuthorizationException::class);

        StoreContext::set($store->id);

        try {
            return $next($request);
        } finally {
            StoreContext::clear();
        }
    }
}
