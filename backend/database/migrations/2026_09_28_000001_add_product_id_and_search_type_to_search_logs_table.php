<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * إثراء سجلات البحث: نوع البحث (search_type) والمنتج الذي نُقر من النتائج
 * (product_id) — لقياس تحويل البحث إلى مشاهدة منتج فعلي.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('search_logs', function (Blueprint $table) {
            $table->string('search_type', 20)->nullable()->after('q');
            $table->foreignId('product_id')->nullable()->after('search_type')
                ->constrained('products')->nullOnDelete();
            $table->index(['product_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::table('search_logs', function (Blueprint $table) {
            $table->dropIndex(['product_id', 'created_at']);
            $table->dropConstrainedForeignId('product_id');
            $table->dropColumn(['search_type', 'product_id']);
        });
    }
};
