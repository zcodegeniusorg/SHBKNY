<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    /**
     * توسيع جدول المنتجات لقسم 23 كاملًا + Money Minor Units [2.2.6]
     * + public_id (ULID) [2.2.2] + دورة الحياة soft delete [2.2].
     *
     * Migration إضافية (لا تُلمس بعد الـ Merge [2.2]).
     *
     * الأموال: `price` (decimal) يُستبدل بـ `price_minor` (BIGINT) مع تحويل
     * البيانات الحالية من الوحدة الرئيسية إلى أصغر وحدة (عامل = 10^decimal_places
     * للعملة الافتراضية، والرجوع 3 في غيابها).
     */
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->string('public_id')->nullable()->unique()->after('id');
            $table->string('main_image')->nullable()->after('brand_id');
            $table->string('short_description', 500)->nullable()->after('description');
            $table->text('full_description')->nullable()->after('short_description');
            $table->string('sku')->nullable()->after('full_description');
            $table->string('barcode')->nullable()->after('sku');
            $table->bigInteger('price_minor')->unsigned()->default(0)->after('barcode');
            $table->bigInteger('price_prev_minor')->unsigned()->nullable()->after('price_minor');
            $table->unsignedTinyInteger('discount_percent')->default(0)->after('price_prev_minor');
            $table->unsignedInteger('stock_alert')->default(0)->after('stock');
            $table->unsignedInteger('weight_grams')->nullable()->after('stock_alert');
            $table->unsignedInteger('length_cm')->nullable()->after('weight_grams');
            $table->unsignedInteger('width_cm')->nullable()->after('length_cm');
            $table->unsignedInteger('height_cm')->nullable()->after('width_cm');
            $table->text('warranty')->nullable()->after('height_cm');
            $table->unsignedTinyInteger('lead_time_days')->default(1)->after('warranty');
            $table->json('shipping_info')->nullable()->after('lead_time_days');
            $table->json('seo')->nullable()->after('shipping_info');
            $table->softDeletes()->after('updated_at');

            $table->unique(['store_id', 'sku']);
        });

        $decimals = (int) (DB::table('currencies')->where('is_default', true)->value('decimal_places') ?? 3);
        $factor = 10 ** $decimals;

        DB::statement("UPDATE products SET price_minor = ROUND(price * {$factor}) WHERE price IS NOT NULL");

        $products = DB::table('products')->whereNull('public_id')->get(['id']);

        foreach ($products as $product) {
            DB::table('products')->where('id', $product->id)->update([
                'public_id' => (string) Str::ulid(),
            ]);
        }

        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn('price');
        });

        // قيود CHECK الصريحة [2.2.3] — تُنفَّذ على MySQL حصرًا (SQLite يُقيّد
        // عبر الأعمدة unsigned وما يفرضه التطبيق/الاختبارات):
        // price_minor/stock/stock_alert >= 0 مضمونة بالأنواع unsigned أعلاه،
        // ونضيف الـ CHECK الإضافي للودقة التامّة على MySQL.
        if (Schema::getConnection()->getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE products ADD CONSTRAINT products_price_minor_nonnegative CHECK (price_minor >= 0)');
            DB::statement('ALTER TABLE products ADD CONSTRAINT products_stock_nonnegative CHECK (stock >= 0)');
            DB::statement('ALTER TABLE products ADD CONSTRAINT products_stock_alert_nonnegative CHECK (stock_alert >= 0)');
        }
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->decimal('price', 12, 2)->default(0)->after('description');
        });

        $decimals = (int) (DB::table('currencies')->where('is_default', true)->value('decimal_places') ?? 3);
        $factor = 10 ** $decimals;

        DB::statement("UPDATE products SET price = price_minor / {$factor} WHERE price_minor IS NOT NULL");

        Schema::table('products', function (Blueprint $table) {
            $table->dropIndex(['store_id', 'sku']);
            $table->dropSoftDeletes();
            $table->dropColumn([
                'public_id',
                'main_image',
                'short_description',
                'full_description',
                'sku',
                'barcode',
                'price_minor',
                'price_prev_minor',
                'discount_percent',
                'stock_alert',
                'weight_grams',
                'length_cm',
                'width_cm',
                'height_cm',
                'warranty',
                'lead_time_days',
                'shipping_info',
                'seo',
            ]);
        });
    }
};
