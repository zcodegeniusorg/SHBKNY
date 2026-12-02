<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * قواعد شحن لكل تاجر (رسم ثابت + شحن مجاني فوق حد) وإعدادات دفع لكل تاجر (COD تشغيل/إيقاف + رسم COD).
 * العمودان nullable: null = تُطبَّق إعدادات المنصة الافتراضية.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('stores', function (Blueprint $table) {
            $table->json('shipping_rules')->nullable();
            $table->json('payment_settings')->nullable();
        });

        // رسم COD مسجَّل منفصلًا للتقارير؛ وهو مضمَّن أيضًا في shipping_fee_minor والإجمالي.
        Schema::table('orders', fn (Blueprint $t) => $t->bigInteger('cod_fee_minor')->default(0));
        Schema::table('sub_orders', fn (Blueprint $t) => $t->bigInteger('cod_fee_minor')->default(0));
    }

    public function down(): void
    {
        Schema::table('sub_orders', fn (Blueprint $t) => $t->dropColumn('cod_fee_minor'));
        Schema::table('orders', fn (Blueprint $t) => $t->dropColumn('cod_fee_minor'));
        Schema::table('stores', fn (Blueprint $t) => $t->dropColumn(['shipping_rules', 'payment_settings']));
    }
};
