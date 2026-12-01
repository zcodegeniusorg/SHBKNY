<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * طبقة محاسبة بقيد مزدوج (فوق دفتر الأرصدة الحالي ledger_entries، لا تستبدله).
 * دفتران: دفاتر المنصة (scope=platform) ودفاتر كل متجر (scope=store).
 * القيود غير قابلة للتعديل أو الحذف؛ التصحيح بقيد عكسي.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('acct_accounts', function (Blueprint $table) {
            $table->id();
            $table->string('scope', 16); // platform | store
            $table->foreignId('store_id')->nullable()->constrained('stores')->cascadeOnDelete();
            $table->string('code', 16);
            $table->string('name', 120);
            $table->string('type', 16); // asset | liability | equity | income | expense
            $table->string('normal_side', 8); // debit | credit
            $table->timestamps();

            $table->unique(['scope', 'store_id', 'code']);
            $table->index(['scope', 'store_id']);
        });

        Schema::create('acct_journals', function (Blueprint $table) {
            $table->id();
            $table->string('idempotency_key')->unique();
            $table->string('scope', 16);
            $table->foreignId('store_id')->nullable()->constrained('stores')->nullOnDelete();
            $table->date('entry_date');
            $table->string('memo', 500);
            $table->string('source_type', 32)->nullable(); // sub_order | return | withdrawal | affiliate | manual | remittance
            $table->unsignedBigInteger('source_id')->nullable();
            $table->foreignId('order_id')->nullable()->constrained('orders')->nullOnDelete();
            $table->foreignId('sub_order_id')->nullable()->constrained('sub_orders')->nullOnDelete();
            $table->unsignedBigInteger('reverses_journal_id')->nullable();
            $table->string('currency', 3);
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['scope', 'store_id', 'entry_date']);
            $table->index(['source_type', 'source_id']);
        });

        Schema::create('acct_journal_lines', function (Blueprint $table) {
            $table->id();
            $table->foreignId('journal_id')->constrained('acct_journals')->cascadeOnDelete();
            $table->foreignId('account_id')->constrained('acct_accounts');
            $table->bigInteger('debit_minor')->default(0);
            $table->bigInteger('credit_minor')->default(0);

            $table->index('account_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('acct_journal_lines');
        Schema::dropIfExists('acct_journals');
        Schema::dropIfExists('acct_accounts');
    }
};
