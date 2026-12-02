<?php

return [
    // ثواني تخزين تقارير الأدمن والأرباح مؤقتًا (0 = بدون كاش).
    'stats_cache_ttl' => (int) env('STATS_CACHE_TTL', 120),
];
