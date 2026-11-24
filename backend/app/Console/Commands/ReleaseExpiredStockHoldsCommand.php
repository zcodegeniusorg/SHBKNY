<?php

namespace App\Console\Commands;

use App\Domain\Payments\Services\StockHoldService;
use Illuminate\Console\Command;

/**
 * S3 — إفراج عن حجز المخزون المنتهي (دفع معلق تجاوز مهلة `payments.payment_hold_minutes`).
 */
class ReleaseExpiredStockHoldsCommand extends Command
{
    protected $signature = 'payments:release-expired';

    protected $description = 'إعادة مخزون الحجوزات المنتهية (دفع معلق انقضت مهلته)';

    public function handle(StockHoldService $stockHolds): int
    {
        $released = $stockHolds->releaseExpired();

        $this->info("تم إفراج {$released} حجزًا عن مخزونه.");

        return self::SUCCESS;
    }
}
