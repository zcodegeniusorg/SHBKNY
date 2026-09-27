<?php

namespace Database\Seeders;

use App\Models\Currency;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

/**
 * عملات المنصة الافتراضية [2.2.6/113] — KWD افتراضية (لا تحويل مخزّن ولا
 * ضمني بلا FX موثق؛ exchange_rate للعرض فقط [8.3]).
 */
final class CurrencySeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $currencies = [
            ['code' => 'KWD', 'name' => 'دينار كويتي', 'symbol' => 'د.ك', 'decimal_places' => 3, 'exchange_rate' => null, 'is_default' => true, 'is_active' => true],
            ['code' => 'SAR', 'name' => 'ريال سعودي', 'symbol' => 'ر.س', 'decimal_places' => 2, 'exchange_rate' => 9.06450000, 'is_default' => false, 'is_active' => true],
            ['code' => 'USD', 'name' => 'دولار أمريكي', 'symbol' => '$', 'decimal_places' => 2, 'exchange_rate' => 3.24500000, 'is_default' => false, 'is_active' => true],
        ];

        foreach ($currencies as $currency) {
            Currency::query()->firstOrCreate(
                ['code' => $currency['code']],
                $currency,
            );
        }
    }
}
