<?php

namespace Database\Seeders;

use App\Models\Package;
use App\Support\Commerce\Money;
use Illuminate\Database\Seeder;

/**
 * S10 — الباقات الابتدائية (قابلة للتعديل من الأدمن؛ لا قيم مشفرة في المنطق).
 */
class PackageSeeder extends Seeder
{
    public function run(): void
    {
        $packages = [
            [
                'name' => 'الباقة الأساسية',
                'slug' => 'basic',
                'description' => 'للمتاجر المبتدئين.',
                'price_minor' => 0,
                'duration_days' => 365,
                'sort_order' => 1,
                'features' => [
                    'products' => ['label' => 'عدد المنتجات', 'limit' => 25],
                    'analytics' => ['label' => 'التحليلات الأساسية', 'limit' => null],
                ],
            ],
            [
                'name' => 'الباقة الاحترافية',
                'slug' => 'pro',
                'description' => 'للمتاجر النامية.',
                'price_minor' => Money::toMinor(15),
                'duration_days' => 365,
                'sort_order' => 2,
                'features' => [
                    'products' => ['label' => 'عدد المنتجات', 'limit' => 250],
                    'analytics' => ['label' => 'التحليلات المتقدمة', 'limit' => null],
                    'campaigns' => ['label' => 'حملات المشاهير', 'limit' => null],
                ],
            ],
            [
                'name' => 'باقة النخبة',
                'slug' => 'elite',
                'description' => 'للمتاجر الكبيرة.',
                'price_minor' => Money::toMinor(50),
                'duration_days' => 365,
                'sort_order' => 3,
                'features' => [
                    'products' => ['label' => 'عدد المنتجات', 'limit' => null],
                    'analytics' => ['label' => 'التحليلات المتقدمة', 'limit' => null],
                    'campaigns' => ['label' => 'حملات المشاهير', 'limit' => null],
                    'priority_support' => ['label' => 'دعم ذو أولوية', 'limit' => null],
                ],
            ],
        ];

        foreach ($packages as $item) {
            $features = $item['features'];
            unset($item['features']);

            $package = Package::firstOrCreate(
                ['slug' => $item['slug']],
                $item,
            );

            foreach ($features as $key => $feature) {
                $package->features()->firstOrCreate([
                    'feature_key' => $key,
                ], [
                    'label' => $feature['label'],
                    'enabled' => true,
                    'limit_value' => $feature['limit'],
                ]);
            }
        }
    }
}
