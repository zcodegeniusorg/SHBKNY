<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Here you may configure your settings for cross-origin resource sharing
    | or "CORS". This determines what cross-origin operations may execute
    | in web browsers. You are free to adjust these settings as needed.
    |
    | To learn more: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
    |
    | `supports_credentials` enables cookie-based (Sanctum stateful) auth.
    | Symfony middleware supports syncing the configured origins with
    | the sanctum.stateful list so the same whitelist drives both.
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => explode(',', env('CORS_ALLOWED_ORIGINS', 'http://localhost:3000')),

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    /*
     * `supports_credentials` مستقل عن `SPA_COOKIE_AUTH` عن قصد.
     *
     * `SPA_COOKIE_AUTH` يقرر **نموذج المصادقة** (cookie-based Sanctum عبر
     * `EnsureFrontendRequestsAreStateful`) لا **إرسال الكوكيز** أصلاً. وقد
     * كان مربوطاً به فظهر خلل صامت: كوكي الإسناد `shbkny_inf_ref` لا يُرسل
     * إطلاقاً في وضع Bearer الافتراضي، فلا تُنشأ عمولة من أي طلب أتمّه
     * متصفح حقيقي بعد نقر رابط تتبّع —-cycle 5.4 مكسورة بصمت.
     *
     * تفعيل `supports_credentials` لا يفرض مصادقة الكوكي: الطلب يبقى
     * `Authorization: Bearer` ما لم يُفعّل `EnsureFrontendRequestsAreStateful`.
     * ومصدر الاستبداد هنا محدود بـ`allowed_origins` المسمّح.
     */
    'supports_credentials' => true,

];
