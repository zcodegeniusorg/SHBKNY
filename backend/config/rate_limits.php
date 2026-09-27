<?php

/*
 * أرقام Rate Limiters — تُقرأ من جدول `settings` (مفاتيح `rate_limits.*.per_minute`)
 * مع الرجوع لهذه القيم الافتراضية عند غياب الإعداد، ويمكن تجاوزها عبر الـ env.
 * الـ env يبقى مصدر التجاوز المضمّن (كما في الاختبارات عبر config([...])).
 */

return [

    'auth' => [
        'per_minute' => env('RATE_LIMIT_AUTH_PER_MINUTE', 10),
    ],

    'otp' => [
        'per_minute' => env('RATE_LIMIT_OTP_PER_MINUTE', 5),
    ],

    'public' => [
        'per_minute' => env('RATE_LIMIT_PUBLIC_PER_MINUTE', 60),
    ],

    'search' => [
        'per_minute' => env('RATE_LIMIT_SEARCH_PER_MINUTE', 30),
    ],

    'analytics' => [
        'per_minute' => env('RATE_LIMIT_ANALYTICS_PER_MINUTE', 60),
    ],

    'store' => [
        'low' => [
            'per_minute' => env('RATE_LIMIT_STORE_LOW_PER_MINUTE', 120),
        ],
        'medium' => [
            'per_minute' => env('RATE_LIMIT_STORE_MEDIUM_PER_MINUTE', 30),
        ],
        'high' => [
            'per_minute' => env('RATE_LIMIT_STORE_HIGH_PER_MINUTE', 10),
        ],
    ],

];
