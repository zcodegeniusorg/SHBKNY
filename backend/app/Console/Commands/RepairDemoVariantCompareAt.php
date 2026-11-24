<?php

namespace App\Console\Commands;

use App\Models\Product;
use Illuminate\Console\Command;

final class RepairDemoVariantCompareAt extends Command
{
    protected $signature = 'shbkny:repair-demo-compare-at {--apply : Write the repairs; otherwise only report counts}';

    protected $description = 'Repair missing compare-at prices on identified Kuwait demo variants.';

    public function handle(): int
    {
        $catalog = require database_path('seeders/demo/catalog.php');
        $matched = $updated = 0;

        foreach ($catalog['stores'] as $index => $entry) {
            foreach ($entry['products'] as $productIndex => $row) {
                $product = Product::query()
                    ->whereHas('store', fn ($query) => $query->where('slug', $entry['slug'])
                        ->whereHas('owner', fn ($owner) => $owner->where('email', 'merchant'.($index + 1).'@shbkny.demo')))
                    ->where('slug', $entry['slug'].'-'.($productIndex + 1))
                    ->where('name', $row[0])
                    ->whereNotNull('price_prev_minor')
                    ->first();

                if ($product === null) {
                    continue;
                }

                foreach ($product->variants()->where('price_minor', $product->price_minor)->whereNull('price_prev_minor')->get() as $variant) {
                    $matched++;
                    if ($this->option('apply')) {
                        $variant->update(['price_prev_minor' => $product->price_prev_minor]);
                        $updated++;
                    }
                }
            }
        }

        $this->info('Demo variants matched: '.$matched.'; updated: '.$updated.'; mode: '.($this->option('apply') ? 'apply' : 'dry-run'));

        return self::SUCCESS;
    }
}
