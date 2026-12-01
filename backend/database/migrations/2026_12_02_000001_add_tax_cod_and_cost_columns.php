<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * ضريبة على الفاتورة، حالة دفع الفاتورة (COD تُصدر عند الطلب)، استلام الكاش، وسعر التكلفة.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('invoices', function (Blueprint $table) {
            $table->unsignedInteger('tax_rate_bps')->default(0);
            $table->bigInteger('tax_minor')->default(0);
            $table->string('tax_label', 40)->nullable();
            $table->boolean('prices_include_tax')->default(true);
            $table->string('payment_status', 24)->default('paid');
            $table->timestamp('paid_at')->nullable();
        });

        Schema::table('sub_orders', function (Blueprint $table) {
            $table->timestamp('cod_collected_at')->nullable();
            $table->unsignedBigInteger('cod_collected_by')->nullable();
        });

        Schema::table('products', function (Blueprint $table) {
            $table->bigInteger('cost_price_minor')->nullable();
        });

        Schema::table('order_items', function (Blueprint $table) {
            $table->bigInteger('unit_cost_minor')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('order_items', fn (Blueprint $t) => $t->dropColumn('unit_cost_minor'));
        Schema::table('products', fn (Blueprint $t) => $t->dropColumn('cost_price_minor'));
        Schema::table('sub_orders', fn (Blueprint $t) => $t->dropColumn(['cod_collected_at', 'cod_collected_by']));
        Schema::table('invoices', fn (Blueprint $t) => $t->dropColumn(['tax_rate_bps', 'tax_minor', 'tax_label', 'prices_include_tax', 'payment_status', 'paid_at']));
    }
};
