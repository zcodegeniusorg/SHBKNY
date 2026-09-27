<?php

namespace App\Domain\Analytics\Jobs;

use App\Models\AnalyticsEvent;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;

/**
 * كتابة حدث تحليلي واحد في الخلفية [2.5] — نقطة الجمع لا تمس قاعدة البيانات
 * مباشرة؛ الحدث يُجزَّأ ويًدخَّل هنا. الأحداث كمية وليست حادة الأهمية،
 * لذلك أي فشل يُسجَّل فقط دون إعادة إخفاق لا نهائية.
 */
final class RecordAnalyticsEvent implements ShouldQueue
{
    use Queueable;

    public int $tries = 2;

    public int $backoff = 10;

    public function __construct(
        public readonly string $type,
        public readonly array $payload = [],
        public readonly ?string $sessionId = null,
        public readonly ?string $device = null,
        public readonly ?string $ip = null,
        public readonly ?int $userId = null,
    ) {}

    public function handle(): void
    {
        AnalyticsEvent::create([
            'type' => $this->type,
            'payload' => $this->payload === [] ? null : $this->payload,
            'session_id' => $this->sessionId,
            'device' => $this->device,
            'ip' => $this->ip,
            'user_id' => $this->userId,
        ]);

        Log::debug('Analytics event recorded.', ['type' => $this->type]);
    }
}
