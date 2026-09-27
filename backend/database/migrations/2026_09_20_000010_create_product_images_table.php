<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * معرض صور المنتج — CASCADE فقط (تابعة بحتة، الاستثناء الوحيد المسموح [2.2.3]).
     */
    public function up(): void
    {
        Schema::create('product_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();
            $table->foreignId('variant_id')->nullable()->constrained('product_variants')->nullOnDelete();
            $table->string('path');
            $table->unsignedInteger('order')->default(0);
            $table->boolean('is_main')->default(false);
            $table->timestamps();
        });

        if (Schema::getConnection()->getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE product_images ADD CONSTRAINT product_images_order_nonnegative CHECK (`order` >= 0)');
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('product_images');
    }
};
