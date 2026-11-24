<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `withdrawal_requests` — طلبات سحب الأرصدة (تاجر / مسوّق).
 *
 * الدورة: pending (بانتظار موافقة الأدمن) → approved/paid
 *          |→ rejected (تُعاد المبلغ تلقائيًا إلى الحساب الدفتری عبر قيد عكسي).
 * `source_account` يربط الطلب بحساب الدفتر الذي سُحب منه (store/influencer)
 * حتى لا يتسرب رصيد غير مصرّح بسحبه. `paid_at` يثبت لحظة الإنجاز.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('withdrawal_requests', function (Blueprint $table) {
            $table->id();
            $table->string('public_id')->unique();
            $table->string('account', 32);                    // store | influencer
            $table->morphs('accountable');                    // Store / Influencer
            $table->foreignId('requested_by')->constrained('users')->cascadeOnDelete();
            $table->bigInteger('amount_minor')->unsigned();
            $table->string('currency', 3);
            $table->string('method', 32)->nullable();          // bank | wallet | other
            $table->string('status')->default('pending');      // pending|approved|paid|rejected
            $table->unsignedInteger('min_amount_bps')->nullable(); // snapshot للحد الأدنى عند الطلب
            $table->text('notes')->nullable();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->timestamp('rejected_at')->nullable();
            $table->text('rejection_reason')->nullable();
            $table->timestamps();

            $table->index(['account', 'status', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('withdrawal_requests');
    }
};
