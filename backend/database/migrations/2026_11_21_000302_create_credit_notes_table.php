<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * S4 — إشعارات الدائن (استرداد كامل لطلب فرعي مدفوع).
 *
 * يُصدر تلقائيًا عند استرداد/إلغاء طلب فرعي سبق دفعه — مربوط بالفاتورة
 * الأصلية وبمفتاح idempotency لكل طلب فرعي (لا يتكرر الإشعار أبدًا).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('credit_notes', function (Blueprint $table) {
            $table->id();
            $table->string('number')->unique();
            $table->foreignId('invoice_id')->constrained('invoices')->restrictOnDelete();
            $table->foreignId('sub_order_id')->constrained('sub_orders')->cascadeOnDelete();
            $table->string('idempotency_key')->unique();
            $table->unsignedBigInteger('amount_minor');
            $table->string('currency', 8);
            $table->string('reason')->nullable();
            $table->timestamp('issued_at');
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->index(['invoice_id', 'issued_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('credit_notes');
    }
};
