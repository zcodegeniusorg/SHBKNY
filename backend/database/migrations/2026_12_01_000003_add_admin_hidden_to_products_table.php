<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * إخفاء المنتج بقرار الأدمن (مع سبب). التاجر لا يستطيع إعادة نشره حتى يرفع الأدمن الإخفاء.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->timestamp('admin_hidden_at')->nullable();
            $table->text('admin_hidden_reason')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn(['admin_hidden_at', 'admin_hidden_reason']);
        });
    }
};
