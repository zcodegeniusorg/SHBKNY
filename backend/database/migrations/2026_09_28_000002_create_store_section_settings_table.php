<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * إعدادات أقسام صفحة المتجر — تحكم التاجر بالأقسام التلقائية فوق التبويبات.
 *
 * كل صف يمثل قسمًا تلقائيًا (الأكثر مبيعًا، العروض، وصل حديثًا) مع إمكانية
 * إظهار/إخفائه وترتيبه. القسم المخفي لا يظهر في الصفحة وإن كان المحتوى
 * متاحًا.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('store_section_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('store_id')->constrained('stores')->cascadeOnDelete();
            $table->string('section_type', 30);
            $table->boolean('is_visible')->default(true);
            $table->unsignedInteger('order')->default(0);
            $table->timestamps();

            $table->unique(['store_id', 'section_type'], 'store_section_unique');
            $table->index(['store_id', 'order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('store_section_settings');
    }
};
