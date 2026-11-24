<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `payments` — معاملة الدفع لدى البوابة (S3).
 *
 * معاملة واحدة لكل طلب فرعي:
 * - `gateway`: 'simulated' الآن؛ بوابات حقيقية لاحقًا بنفس الواجهة.
 * - `gateway_reference`: معرّف المعاملة لدى البوابة (idempotency + مطابقة webhook).
 * - `status` (PaymentState): pending → succeeded | failed | expired.
 * - `amount_minor` = `sub_orders.total_minor` (ثابت لحظة الإنشاء).
 *
 * `sub_orders` تضيف: `paid_at` (نجاح الدفع) + `payment_failed_at` (آخر فشل).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->string('public_id', 40)->unique();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('order_id')->constrained('orders')->cascadeOnDelete();
            $table->foreignId('sub_order_id')->unique()->constrained('sub_orders')->cascadeOnDelete();
            $table->string('gateway', 40);
            $table->string('gateway_reference', 120)->nullable()->unique();
            $table->string('status', 20)->index();
            $table->unsignedBigInteger('amount_minor');
            $table->string('currency', 3);
            $table->text('gateway_payload')->nullable();
            $table->timestamp('pending_since')->nullable();
            $table->timestamp('succeeded_at')->nullable();
            $table->timestamp('failed_at')->nullable();
            $table->timestamp('expired_at')->nullable();
            $table->text('failure_reason')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->nullable();

            $table->index(['order_id', 'created_at']);
            $table->index(['status', 'created_at']);
        });

        Schema::table('sub_orders', function (Blueprint $table) {
            $table->timestamp('paid_at')->nullable()->after('payment_status');
            $table->timestamp('payment_failed_at')->nullable()->after('paid_at');
        });
    }

    public function down(): void
    {
        Schema::table('sub_orders', function (Blueprint $table) {
            $table->dropColumn(['paid_at', 'payment_failed_at']);
        });

        Schema::dropIfExists('payments');
    }
};
