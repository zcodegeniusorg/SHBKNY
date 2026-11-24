<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * S4 — فواتير البيع لكل طلب فرعي (مستند غير قابل للتعديل بعد الإصدار).
 *
 * تُصدر تلقائيًا عند أول تحوّل مدفوع للطلب الفرعي (بطاقة/محفظة، أو COD
 * عند التسليم)، وتحتفظ بلقطة كاملة (البائع/المشتري/الأسطر/الإجماليات)
 * حتى لا تتأثر بأي تغيير لاحق في المنتجات أو المتاجر.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('invoices', function (Blueprint $table) {
            $table->id();
            $table->string('number')->unique();
            $table->foreignId('order_id')->constrained('orders')->cascadeOnDelete();
            $table->foreignId('sub_order_id')->unique()->constrained('sub_orders')->cascadeOnDelete();
            $table->foreignId('store_id')->constrained('stores')->restrictOnDelete();

            /* لقطة البائع (المتجر). */
            $table->string('seller_name');
            $table->string('seller_slug')->nullable();
            $table->string('seller_commercial_registration')->nullable();

            /* لقطة المشتري (من عنوان الشحن وقت الشراء). */
            $table->string('buyer_name')->nullable();
            $table->string('buyer_phone')->nullable();
            $table->json('buyer_address')->nullable();

            /* لقطة الأسطر والإجماليات. */
            $table->json('items');
            $table->unsignedBigInteger('subtotal_minor');
            $table->unsignedBigInteger('shipping_fee_minor')->default(0);
            $table->unsignedBigInteger('discount_minor')->default(0);
            $table->string('coupon_code')->nullable();
            $table->unsignedBigInteger('total_minor');
            $table->string('currency', 8);
            $table->string('payment_method', 16);

            $table->timestamp('issued_at');
            $table->timestamps();

            $table->index(['store_id', 'issued_at']);
            $table->index(['order_id', 'issued_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('invoices');
    }
};
