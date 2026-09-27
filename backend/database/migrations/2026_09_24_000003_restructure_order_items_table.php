<?php

use App\Support\Commerce\Money;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * إعادة هيكلة `order_items` لمعيار المال Minor Units [2.2.6] + دعم التركيبات
     * + الربط بـ sub_orders (لكل متجر) مع لقطة أسعار وقت الطلب (قسم 36).
     *
     * - sub_order_id: القيد (FK) يُضاف هنا بعد ملء القيم في 000002 [2.2.3].
     * - product_variant_id: شريط RESTRICT (لا يُحذف صنف مُرجع من طلب) [2.2.3].
     * - variant_attributes: لقطة خصائص التركيبة وقت الشراء للعرض.
     * - unit_price_minor / line_total_minor: تحويل من decimal مع العامل.
     * - UNIQUE(order_id, product_id, variant_id) [2.2.3].
     */
    public function up(): void
    {
        $factor = 10 ** Money::decimals();

        Schema::table('order_items', function (Blueprint $table) {
            // sub_order_id (الرابط العادي) أُضيف وأُقفل في 000002؛ هنا يُقيَّد كـ FK فقط.
            $table->foreign('sub_order_id')->references('id')->on('sub_orders')->cascadeOnDelete();
            $table->foreignId('product_variant_id')->nullable()->after('product_id')
                ->constrained('product_variants')->restrictOnDelete();
            $table->json('variant_attributes')->nullable()->after('product_name');
            $table->bigInteger('unit_price_minor')->unsigned()->default(0)->after('variant_attributes');
            $table->bigInteger('line_total_minor')->unsigned()->default(0)->after('unit_price_minor');
            $table->string('currency', 3)->default('KWD')->after('line_total_minor');

            $table->unique(['order_id', 'product_id', 'product_variant_id'], 'order_items_order_product_variant_unique');
        });

        DB::statement("UPDATE order_items SET unit_price_minor = ROUND(unit_price * {$factor})");
        DB::statement("UPDATE order_items SET line_total_minor = ROUND(line_total * {$factor})");

        Schema::table('order_items', function (Blueprint $table) {
            $table->dropColumn(['unit_price', 'line_total']);
        });

        if (Schema::getConnection()->getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE order_items ADD CONSTRAINT order_items_unit_price_minor_nonnegative CHECK (unit_price_minor >= 0)');
            DB::statement('ALTER TABLE order_items ADD CONSTRAINT order_items_line_total_minor_nonnegative CHECK (line_total_minor >= 0)');
        }
    }

    public function down(): void
    {
        $factor = 10 ** Money::decimals();

        Schema::table('order_items', function (Blueprint $table) {
            $table->decimal('unit_price', 12, 2)->default(0)->after('currency');
            $table->decimal('line_total', 12, 2)->default(0)->after('unit_price');
        });

        DB::statement("UPDATE order_items SET unit_price = unit_price_minor / {$factor}");
        DB::statement("UPDATE order_items SET line_total = line_total_minor / {$factor}");

        Schema::table('order_items', function (Blueprint $table) {
            $table->dropUnique('order_items_order_product_variant_unique');
            $table->dropConstrainedForeignId('sub_order_id');
            $table->dropConstrainedForeignId('product_variant_id');
            $table->dropColumn([
                'variant_attributes',
                'unit_price_minor',
                'line_total_minor',
                'currency',
            ]);
        });
    }
};
