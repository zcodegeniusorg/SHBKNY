<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * تاريخ روابط المتاجر السابقة — يُستخدم لإعادة توجيه 301 عند تغيير الاسم [13].
     *
     * migration إضافية (لا تعديل على ملفات موجودة)؛ Rollback: إنشاء جدول جديد
     * بلا بيانات قائمة خارجة عنه → down() آمن (النوع 1).
     */
    public function up(): void
    {
        Schema::create('store_slugs_history', function (Blueprint $table) {
            $table->id();
            $table->foreignId('store_id')->constrained('stores')->cascadeOnDelete();
            $table->string('slug')->unique();
            $table->timestamps();

            $table->index('store_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('store_slugs_history');
    }
};
