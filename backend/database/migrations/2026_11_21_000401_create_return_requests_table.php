<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * S5 — طلبات المرتجع/الاستبدال + تتبع المبالغ المستردة على الطلب الفرعي.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('sub_orders', function (Blueprint $table) {
            $table->unsignedBigInteger('refunded_minor')->default(0)->after('total_minor');
        });

        Schema::create('return_requests', function (Blueprint $table) {
            $table->id();
            $table->string('public_id')->unique();
            $table->foreignId('order_id')->constrained('orders')->cascadeOnDelete();
            $table->foreignId('sub_order_id')->constrained('sub_orders')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('type', 16); // return | exchange
            $table->string('status', 24)->default('requested'); // requested|approved|rejected|completed|cancelled
            $table->text('reason')->nullable();
            $table->json('items'); // [{order_item_id, product_id, quantity, unit_price_minor, line_total_minor}]
            $table->json('exchange_items')->nullable();
            $table->unsignedBigInteger('refund_amount_minor')->default(0);
            $table->string('currency', 8);
            $table->timestamp('resolved_at')->nullable();
            $table->foreignId('resolved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('resolution_note')->nullable();
            $table->timestamps();

            $table->index(['sub_order_id', 'status']);
            $table->index(['user_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('return_requests');
        Schema::table('sub_orders', function (Blueprint $table) {
            $table->dropColumn('refunded_minor');
        });
    }
};
