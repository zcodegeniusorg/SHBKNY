<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * عمولة المنصة لكل متجر — تُخصم آليًا من حصّة التاجر عند تسوية كل طلب فرعي.
 *
 * `percent_bps` = نسبة بوجه رباعي (1000 = 10.00%) — تخزين بصيغة minor-units
 * للناحية النسبية يتفادى أي تقريب عائفي، والتحويل للنسبة يكون في طبقة العرض فقط.
 * التاجر بدون سطر يأخذ `platform_commission_default_bps` من الإعدادات.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('store_platform_commissions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('store_id')->unique()->constrained('stores')->cascadeOnDelete();
            $table->unsignedInteger('percent_bps')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('store_platform_commissions');
    }
};
