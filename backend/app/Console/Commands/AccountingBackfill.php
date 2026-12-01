<?php

namespace App\Console\Commands;

use App\Domain\Accounting\Services\AccountingService;
use App\Models\SubOrder;
use Illuminate\Console\Command;

/**
 * يكتب القيود المحاسبية للطلبات المدفوعة الموجودة قبل تفعيل الطبقة، أو التي فشل ربطها. idempotent.
 */
class AccountingBackfill extends Command
{
    protected $signature = 'accounting:backfill {--chunk=200}';

    protected $description = 'Post missing double-entry journals for already paid sub-orders (idempotent).';

    public function handle(): int
    {
        $count = 0;

        SubOrder::withoutGlobalScopes()
            ->whereIn('payment_status', ['paid', 'partially_refunded'])
            ->whereNotIn('status', ['cancelled', 'refunded'])
            ->orderBy('id')
            ->chunkById((int) $this->option('chunk'), function ($subs) use (&$count): void {
                foreach ($subs as $sub) {
                    AccountingService::onSubOrderPaid($sub);
                    $count++;
                }
            });

        $this->info("Processed {$count} sub-orders.");

        return self::SUCCESS;
    }
}
