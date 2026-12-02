<?php

namespace App\Support\Notifications;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

/**
 * إرسال بريد الإشعار في الطابور بدل داخل الطلب نفسه.
 * فشل البريد لا يؤثر على العملية؛ يُسجَّل فقط بعد استنفاد المحاولات.
 */
final class SendNotificationEmail implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    /** @var list<int> */
    public array $backoff = [30, 120];

    public function __construct(
        public readonly string $to,
        public readonly string $subject,
        public readonly string $body,
    ) {
        $this->afterCommit();
    }

    public function handle(): void
    {
        Mail::raw($this->body, function ($m): void {
            $m->to($this->to)->subject($this->subject);
        });
    }

    public function failed(\Throwable $e): void
    {
        Log::warning('notification email failed', ['to' => $this->to, 'error' => $e->getMessage()]);
    }
}
