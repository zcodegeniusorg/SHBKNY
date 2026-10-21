<?php

namespace App\Console\Commands;

use Database\Seeders\DemoDataSeeder;
use Database\Seeders\InfluencerDemoSeeder;
use Illuminate\Console\Command;

/**
 * أمر واحد يملأ الموقع كله ببيانات كويتية تجريبية: متاجر ومنتجات وطلبات
 * (DemoDataSeeder) ثم مشاهير وحملات إعلانية (InfluencerDemoSeeder).
 *
 * الترتيب إجباري: الحملات والمجموعات تشير إلى متاجر ومنتجات، فلا بذر قبلها.
 *
 * مثال:
 *   php artisan shbkny:demo --fresh
 */
final class SeedKuwaitDemoData extends Command
{
    protected $signature = 'shbkny:demo
                            {--fresh : يمسح كل الجداول ويعيد بناءها قبل البذر (migrate:fresh --seed)}
                            {--skip-catalog : يتخطى بذر المتاجر والمنتجات ويبذر المشاهير والحملات فقط}';

    protected $description = 'يبذر بيانات تجريبية كويتية كاملة: متاجر ومنتجات وطلبات ثم مشاهير وحملات إعلانية وصور.';

    public function handle(): int
    {
        if (! config('app.demo_data_allowed')) {
            $this->error('البذر التجريبي يحتاج DEMO_DATA_ALLOWED=true في ملف .env (أو متغيّر البيئة).');

            return self::FAILURE;
        }

        if ($this->option('fresh')) {
            $this->warn('إعادة بناء قاعدة البيانات (migrate:fresh --seed) — كل البيانات الحالية ستُمحى.');
            $this->call('migrate:fresh', ['--seed' => true]);
        }

        if (! $this->option('skip-catalog')) {
            $this->info('بذر المتاجر والمنتجات والطلبات (DemoDataSeeder)…');

            $exitCode = $this->callSilent('db:seed', ['--class' => DemoDataSeeder::class, '--force' => true]);

            if ($exitCode !== self::SUCCESS) {
                $this->error('فشل بذر المتاجر والمنتجات — راجع رسائل الأعلى (قد تكون القاعدة غير نظيفة).');

                return self::FAILURE;
            }

            $this->line('  تم.');
        }

        $this->info('بذر المشاهير والحملات الإعلانية (InfluencerDemoSeeder)…');

        $exitCode = $this->callSilent('db:seed', ['--class' => InfluencerDemoSeeder::class, '--force' => true]);

        if ($exitCode !== self::SUCCESS) {
            $this->error('فشل بذر المشاهير والحملات — راجع رسائل الأعلى.');

            return self::FAILURE;
        }

        $this->line('  تم.');
        $this->newLine();
        $this->info('الموقع جاهز بالبيانات التجريبية:');
        $this->line('  • الأدمن: admin@shbkny.com / '.DemoDataSeeder::PASSWORD);
        $this->line('  • عملاء: customer1@shbkny.demo / '.DemoDataSeeder::PASSWORD);
        $this->line('  • تاجر: merchant1@shbkny.demo / '.DemoDataSeeder::PASSWORD);
        $this->line('  • مشاهير: <username>@shbkny.demo / '.DemoDataSeeder::PASSWORD);
        $this->line('  • صفحة المشاهير: /influencers — صفحة الحملات: /campaigns');

        return self::SUCCESS;
    }
}
