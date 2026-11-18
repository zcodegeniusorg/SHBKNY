<?php

namespace App\Domain\Influencers\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\TrackingClick;
use App\Models\TrackingLink;
use App\Support\Analytics\Analytics;
use App\Support\Analytics\AnalyticsEventType;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class TrackingController extends Controller
{
    public function track(Request $request, string $code)
    {
        $link = TrackingLink::where('code', $code)->firstOrFail();

        TrackingClick::create([
            'tracking_link_id' => $link->id,
            'session_id' => Str::uuid()->toString(), // basic session id
            'user_id' => auth('sanctum')->id(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'referer' => $request->headers->get('referer'),
        ]);

        // تتبع نقرة رابط التسويق (قسم 97) — يَعدّ على «روابط المسوقين» في مصادر الزيارات.
        $storeId = $link->store_id ?? $link->product?->store_id;

        if ($storeId !== null) {
            Analytics::track(
                AnalyticsEventType::AffiliateClick->value,
                [
                    'store_id' => $storeId,
                    'influencer_id' => $link->influencer_id,
                    'code' => $code,
                    'product_id' => $link->product_id,
                ],
                null,
                'web',
                $request->ip(),
                $request->user(),
            );
        }

        // Construct destination URL (e.g. to a product or store)
        // Since we are decoupling backend and frontend, we'll redirect to the frontend domain
        $frontendUrl = config('app.frontend_url', 'http://localhost:3000');

        if ($link->product_id) {
            $product = $link->product;
            // Assuming product has a public_id
            $url = $frontendUrl.'/products/'.($product?->public_id ?? '');
        } else {
            $store = $link->store;
            $url = $frontendUrl.'/stores/'.($store?->slug ?? '');
        }

        /*
         * كوكي الإسناد — عمره من `config/influencers.php`.
         *
         * `secure` مربوط بالبيئة لا مثبّت `false`: في الإنتاج كوكي بلا
         * `Secure` يُرسل على HTTP مكشوفاً. و`sameSite=lax` مقصود: التحويل
         * (redirect) من نطاق الـAPI يُعدّ طلبًا من موقع خارجي، و`lax` يسمح
         * بكوكي على التنقّل من المستوى الأعلى فقط.
         *
         * ⚠️ `domain=null` ⇒ كوكي خاص بنطاق الـAPI. المتصفح لن يرسله لطلب
         *_cross-origin_ من نطاق الواجهة حتى مع `credentials: include` —
         * انظر `web/app/utils/http.ts` وملاحظة الإسناد في `PlaceOrderAction`.
         */
        return redirect($url)->cookie(
            config('influencers.attribution.cookie_name'),
            $link->code,
            config('influencers.attribution.cookie_minutes'),
            '/',
            null,
            (bool) env('APP_ENV', 'production') === 'production',
            false,
            false,
            'lax',
        );
    }
}
