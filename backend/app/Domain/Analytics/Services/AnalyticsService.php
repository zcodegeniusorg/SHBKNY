<?php

namespace App\Domain\Analytics\Services;

use App\Domain\Analytics\Jobs\RecordAnalyticsEvent;
use App\Models\User;
use App\Support\Analytics\AnalyticsEventType;
use InvalidArgumentException;

/**
 * خدمة تسجيل أحداث التحليلات (قسم 97). الاستخدام الأساسي من داخل الخادم عبر
 * `App\Support\Analytics\Analytics::track(...)`؛ ونقطة الجمع العامة تُمرر عبر
 * نفس المسار لكنها تقبل المدخلات من العميل فقط (type + payload + سياق).
 */
final class AnalyticsService
{
    /**
     * تسجيل حدث تحليلي — يُجزَّأ دائمًا إلى Job غير متزامن [2.5].
     *
     * @param  array<string, mixed>  $payload
     */
    public function track(
        string $type,
        array $payload = [],
        ?string $sessionId = null,
        ?string $device = null,
        ?string $ip = null,
        ?User $user = null,
    ): void {
        if (! in_array($type, AnalyticsEventType::values(), true)) {
            throw new InvalidArgumentException("Unknown analytics event type: {$type}");
        }

        RecordAnalyticsEvent::dispatch(
            $type,
            $payload,
            $sessionId,
            $device,
            $ip,
            $user?->id,
        );
    }
}
