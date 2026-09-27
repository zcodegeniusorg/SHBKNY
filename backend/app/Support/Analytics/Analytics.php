<?php

namespace App\Support\Analytics;

use App\Domain\Analytics\Services\AnalyticsService;
use App\Models\User;

/**
 * Helper مركزي لتسجيل أحداث التحليلات (قسم 97): `Analytics::track(type, payload)`.
 * الأحداث تنظُر إلى نفس الوجهة (Job غير متزامن) من داخل الخادم أو من نقاط الويب.
 */
final class Analytics
{
    /**
     * @param  array<string, mixed>  $payload
     */
    public static function track(
        string $type,
        array $payload = [],
        ?string $sessionId = null,
        ?string $device = null,
        ?string $ip = null,
        ?User $user = null,
    ): void {
        app(AnalyticsService::class)->track($type, $payload, $sessionId, $device, $ip, $user);
    }
}
