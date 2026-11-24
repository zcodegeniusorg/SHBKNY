<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `stock_holds` — توثيق حجز المخزون أثناء الدفع (S3).
 *
 * عند الدفع (card/wallet) يكون المخزون مخصومًا لحظة إنشاء الطلب؛
 * الحجز يوثِّق ذلك بمهلة. `released_at` = null يعني «الحجز قائم».
 * `released_by`: paid | failed | cancelled | expired.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('stock_holds', function (Blueprint $table) {
            $table->id();
            $table->foreignId('sub_order_id')->constrained('sub_orders')->cascadeOnDelete();
            $table->foreignId('order_item_id')->nullable()->constrained('order_items')->nullOnDelete();
            $table->foreignId('product_id')->constrained('products');
            $table->foreignId('product_variant_id')->nullable()->constrained('product_variants')->nullOnDelete();
            $table->unsignedInteger('quantity');
            $table->timestamp('expires_at');
            $table->timestamp('released_at')->nullable();
            $table->string('released_by', 32)->nullable()->index();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->nullable();

            $table->index(['released_at', 'expires_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stock_holds');
    }
};
