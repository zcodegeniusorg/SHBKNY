<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `ledger_entries` — دفتر القيود المالي غير القابل للتعديل (Financial Ledger).
 *
 * كل حركة مالية (دفع، عمولة منصة، استرجاع، سحب، تسوية) قيد واحد بمبلغ موقّع:
 * موجب = رصيد يدخل الحساب، سالب = رصيد يغادره. الأرصدة تُشتق من مجموع القيود
 * (لا عمود رصيد مخزّن) — هذا يضمن عدم انحراف الرصيد عن الدفتر أبدًا.
 *
 * - `idempotency_key` UNIQUE يمنع تكرار القيد عند إعادة معالجة الدفع/الاسترجاع.
 * - لا `updated_at`: القيد غير قابل للتعديل أو الحذف إطلاقًا.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ledger_entries', function (Blueprint $table) {
            $table->id();
            $table->string('idempotency_key')->unique();
            $table->string('account', 32);                 // customer | store | platform | influencer
            // حساب المنصة بلا قابلية (nullable) — بقية الحسابات User/Store/Influencer
            $table->string('accountable_type')->nullable();
            $table->unsignedBigInteger('accountable_id')->nullable();
            $table->string('type', 40);                    // LedgerEntryType
            $table->bigInteger('amount_minor');            // موقّع: موجب إيداع / سالب سحب
            $table->string('currency', 3);
            $table->foreignId('order_id')->nullable()->constrained('orders')->nullOnDelete();
            $table->foreignId('sub_order_id')->nullable()->constrained('sub_orders')->nullOnDelete();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('note')->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['accountable_type', 'accountable_id', 'created_at']);
            $table->index(['order_id', 'created_at']);
            $table->index(['account', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ledger_entries');
    }
};
