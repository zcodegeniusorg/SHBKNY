<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * دعم التركيبات في السلة [PLAN.P3 / 3.1].
     *
     * - variant_id nullable (منتج بلا تركيبات يبقى NULL) + RESTRICT على الحذف [2.2.3].
     * - الفهرس: UNIQUE(cart_id, product_id, variant_id) — يقبل NULL في MySQL فلا يمنع
     *   تكرار المنتج بلا تركيب، لذا يُدخل product_id في الفهرس (انحراف معتمد عن نص
     *   الخطة UNIQUE(cart_id, variant_id) بنقاش 23/09/2026).
     * - CHEck quantity > 0 على MySQL حصرًا (الأنواع unsigned تضمن >= 0 فوق SQLite).
     */
    public function up(): void
    {
        // نحذف الفهرس الفريد القديم بـ SQL مباشر قبل إضافة FK
        // MySQL يرفض dropUnique إذا كان يستخدمه constraint آخر
        // نعطّل فحص FK مؤقتاً ثم نعيده
        // MySQL: لا يمكن إسقاط فهرس مستخدم في FK مباشرة (1553) — يُسقط المؤثران أولًا
        // (المفتاح الفريد هو عمود يسار البادئة لفهرس FK الخاص بـ cart_id/product_id).
        if (Schema::getConnection()->getDriverName() === 'mysql') {
            Schema::table('cart_items', function (Blueprint $table) {
                $table->dropForeign(['cart_id']);
                $table->dropForeign(['product_id']);
            });

            DB::statement('ALTER TABLE cart_items DROP INDEX cart_items_cart_id_product_id_unique');
        } else {
            Schema::table('cart_items', function (Blueprint $table) {
                $table->dropUnique(['cart_id', 'product_id']);
            });
        }

        Schema::table('cart_items', function (Blueprint $table) {
            $table->foreignId('variant_id')
                ->nullable()
                ->after('product_id')
                ->constrained('product_variants')
                ->restrictOnDelete();

            $table->unique(['cart_id', 'product_id', 'variant_id']);
        });

        if (Schema::getConnection()->getDriverName() === 'mysql') {
            Schema::table('cart_items', function (Blueprint $table) {
                $table->foreign('cart_id')->references('id')->on('carts')->cascadeOnDelete();
                $table->foreign('product_id')->references('id')->on('products')->cascadeOnDelete();
            });
        }

        if (Schema::getConnection()->getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE cart_items ADD CONSTRAINT cart_items_quantity_positive CHECK (quantity > 0)');
        }
    }

    public function down(): void
    {
        if (Schema::getConnection()->getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE cart_items DROP CONSTRAINT cart_items_quantity_positive');
        }

        Schema::table('cart_items', function (Blueprint $table) {
            $table->dropUnique(['cart_id', 'product_id', 'variant_id']);
            $table->unique(['cart_id', 'product_id']);
            $table->dropConstrainedForeignId('variant_id');
        });
    }
};
