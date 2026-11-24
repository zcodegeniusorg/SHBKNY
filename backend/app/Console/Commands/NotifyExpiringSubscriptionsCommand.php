<?php

namespace App\Console\Commands;

use App\Domain\Packages\Services\SubscriptionService;
use App\Models\Setting;
use Illuminate\Console\Command;

/**
 * S10 — تنبيهات انتهاء الباقة (30/7/3/1 يومًا من الإعدادات).
 */
class NotifyExpiringSubscriptionsCommand extends Command
{
    protected $signature = 'subscriptions:notify-expiry';

    protected $description = 'إرسال تنبيهات بقرب انتهاء اشتراكات الباقات';

    public function handle(SubscriptionService $subscriptions): int
    {
        $configured = Setting::query()->where('key', 'subscriptions.reminder_days')->value('value')
            ?? config('subscriptions.reminder_days', [30, 7, 3, 1]);
        $days = array_values(array_filter(
            array_map('intval', (array) $configured),
            fn (int $day) => $day > 0,
        ));
        $count = $subscriptions->notifyExpiring($days);
        $this->info("تم إرسال {$count} تنبيهًا.");

        return self::SUCCESS;
    }
}
