<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * علاقة المتجر بالتقسيمات (Many-to-Many) [PLAN.P2 / 2.1].
     *
     * النمط متطابق مع category_product القائم: PRIMARY مُركّب + فهرس للاتجاه العكسي [2.2].
     * CASCADE: بيانات تابعة محضة تُحذف مع جهة العلاقة.
     *
     * migration إضافية (لا تعديل على ملفات موجودة)؛ down() آمن (النوع 1).
     */
    public function up(): void
    {
        Schema::create('category_store', function (Blueprint $table) {
            $table->foreignId('category_id')->constrained('categories')->cascadeOnDelete();
            $table->foreignId('store_id')->constrained('stores')->cascadeOnDelete();

            $table->primary(['category_id', 'store_id']);
            $table->index('store_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('category_store');
    }
};
