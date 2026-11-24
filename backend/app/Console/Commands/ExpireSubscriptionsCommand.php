<?php

namespace App\Console\Commands;

use App\Domain\Packages\Services\SubscriptionService;
use Illuminate\Console\Command;

/**
 * S10 — إنهاء الاشتراكات المنتهية (إشعار + رجوع للميزات الأساسية بلا حذف بيانات).
 */
class ExpireSubscriptionsCommand extends Command
{
    protected $signature = 'subscriptions:expire';

    protected $description = 'إنهاء اشتراكات الباقات المنتهية';

    public function handle(SubscriptionService $subscriptions): int
    {
        $count = $subscriptions->expireDue();
        $this->info("تم إنهاء {$count} اشتراكًا منتهيًا.");

        return self::SUCCESS;
    }
}
