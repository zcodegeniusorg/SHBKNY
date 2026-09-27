<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * تركيبات المنتج (قسم 24) — تركيبات مركبة لون×مقاس بمخزون مستقل.
     *
     * attributes JSON مرن: {"size":"100ml","color":"أسود"}. كشف ازدواج التراكيب
     * يُنفَّذ في الـ Service (لا Index على JSON في MySQL) والدفاع بالقاعدة على sku.
     * product_id بـ CASCADE — تابعة بحتة [2.2.3].
     */
    public function up(): void
    {
        Schema::create('product_variants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();
            $table->json('attributes')->nullable();
            $table->string('sku')->nullable();
            $table->string('barcode')->nullable();
            $table->bigInteger('price_minor')->unsigned();
            $table->bigInteger('price_prev_minor')->unsigned()->nullable();
            $table->unsignedInteger('stock')->default(0);
            $table->unsignedInteger('stock_alert')->default(0);
            $table->string('image_path')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index(['product_id', 'is_active']);
            $table->unique(['product_id', 'sku']);
        });

        // قيود CHECK الصريحة [2.2.3] — MySQL حصرًا (الأنواع unsigned تضمن >= 0 فوق SQLite كذلك).
        if (Schema::getConnection()->getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE product_variants ADD CONSTRAINT product_variants_price_minor_nonnegative CHECK (price_minor >= 0)');
            DB::statement('ALTER TABLE product_variants ADD CONSTRAINT product_variants_stock_nonnegative CHECK (stock >= 0)');
            DB::statement('ALTER TABLE product_variants ADD CONSTRAINT product_variants_stock_alert_nonnegative CHECK (stock_alert >= 0)');
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('product_variants');
    }
};
