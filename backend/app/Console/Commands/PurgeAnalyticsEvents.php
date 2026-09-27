<?php

namespace App\Console\Commands;

use App\Models\AnalyticsEvent;
use App\Models\Setting;
use Illuminate\Console\Command;

/**
 * تنظيف أحداث التحليلات الأقدم من فترة الاحتفاظ [5.1, 97].
 * الفترة تأتي من `settings.analytics_events_retention_days` (الافتراضية 365 يومًا).
 */
final class PurgeAnalyticsEvents extends Command
{
    protected $signature = 'analytics:purge-events';

    protected $description = 'مسح أحداث التحليلات الأقدم من فترة الاحتفاظ (من الإعدادات).';

    public function handle(): int
    {
        $days = max(30, (int) Setting::get('analytics_events_retention_days', 365));

        $deleted = AnalyticsEvent::query()
            ->where('created_at', '<', now()->subDays($days)->startOfDay())
            ->delete();

        $this->info(sprintf('Purged %d analytics event(s) older than %d day(s).', $deleted, $days));

        return self::SUCCESS;
    }
}
