<?php

namespace App\Console\Commands;

use App\Models\SearchLog;
use App\Models\Setting;
use Illuminate\Console\Command;

/**
 * تنظيف سجلات البحث الأقدم من الفترة المحددة [5.1, 8].
 * الفترة تأتي من `settings.search_logs_retention_days` (الافتراضية 90 يومًا).
 */
final class PurgeSearchLogs extends Command
{
    protected $signature = 'search:purge-logs';

    protected $description = 'مسح سجلات البحث الأقدم من فترة الاحتفاظ (من الإعدادات).';

    public function handle(): int
    {
        $days = max(7, (int) Setting::get('search_logs_retention_days', 90));

        $deleted = SearchLog::query()
            ->where('created_at', '<', now()->subDays($days)->startOfDay())
            ->delete();

        $this->info(sprintf('Purged %d search log(s) older than %d day(s).', $deleted, $days));

        return self::SUCCESS;
    }
}
