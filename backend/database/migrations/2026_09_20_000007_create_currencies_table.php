<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * عملات المنصة [2.2.6/113].
     *
     * جميع المبالغ تُخزَّن كـ Integer Minor Units مرتبطة بعملة عبر `currency`.
     * decimal_places: د.ك = 3، SAR/QAR = 2 — الدقة في طبقة العرض فقط.
     * is_default: عملة واحدة افتراضية (قيد جزئي يُنفَّذ في الـ Seeder/التطبيق).
     */
    public function up(): void
    {
        Schema::create('currencies', function (Blueprint $table) {
            $table->string('code', 3)->primary();
            $table->string('name');
            $table->string('symbol', 8);
            $table->unsignedTinyInteger('decimal_places')->default(3);
            $table->decimal('exchange_rate', 16, 8)->nullable();
            $table->boolean('is_default')->default(false);
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            // عملة افتراضية واحدة فقط — قيد جزئي صريح:
            // MySQL لا يدعم الفهارس الجزئية (PostgreSQL/SQLite فقط) لهذه الصيغة،
            // فنفرض "واحد فقط" عبر عمود مُولَّد: IF(is_default,1,NULL) مع فهرس
            // فريد — MySQL يسمح بقيم NULL متعددة، فلا تعارض بين غير الافتراضية.
            if (Schema::getConnection()->getDriverName() === 'mysql') {
                $table->unsignedTinyInteger('is_default_flag')
                    ->storedAs('IF(is_default, 1, NULL)');
                $table->unique('is_default_flag');
            }
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('currencies');
    }
};
