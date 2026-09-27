<?php

use App\Support\Commerce\Money;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    /**
     * ترقية `orders` إلى معيار المال Minor Units [2.2.6] + public_id (ULID) [2.2.2]
     * + soft delete (دورة حياة الطلبات) [2.2].
     *
     * Migration إضافية (لا تُلمس بعد الـ Merge [2.2]).
     *
     * الأموال: أعمدة decimal تُستبدل بـ `*_minor` BIGINT مع تحويل البيانات الحالية
     * عبر عامل العملة الافتراضية (10^decimal_places، الرجوع 3).
     */
    public function up(): void
    {
        $currency = Money::code();
        $factor = 10 ** Money::decimals();

        Schema::table('orders', function (Blueprint $table) use ($currency) {
            $table->string('public_id')->nullable()->unique()->after('id');
            $table->bigInteger('subtotal_minor')->unsigned()->default(0)->after('discount');
            $table->bigInteger('shipping_fee_minor')->unsigned()->default(0)->after('subtotal_minor');
            $table->bigInteger('discount_minor')->unsigned()->default(0)->after('shipping_fee_minor');
            $table->bigInteger('total_minor')->unsigned()->default(0)->after('discount_minor');
            $table->string('currency', 3)->default($currency)->after('total_minor');
            $table->softDeletes()->after('updated_at');
        });

        DB::statement("UPDATE orders SET subtotal_minor = ROUND(subtotal * {$factor})");
        DB::statement("UPDATE orders SET shipping_fee_minor = ROUND(shipping_fee * {$factor})");
        DB::statement("UPDATE orders SET discount_minor = ROUND(discount * {$factor})");
        DB::statement("UPDATE orders SET total_minor = ROUND(total * {$factor})");

        $orders = DB::table('orders')->whereNull('public_id')->get(['id']);

        foreach ($orders as $order) {
            DB::table('orders')->where('id', $order->id)->update([
                'public_id' => (string) Str::ulid(),
            ]);
        }

        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn(['subtotal', 'shipping_fee', 'discount', 'total']);
        });

        if (Schema::getConnection()->getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE orders ADD CONSTRAINT orders_subtotal_minor_nonnegative CHECK (subtotal_minor >= 0)');
            DB::statement('ALTER TABLE orders ADD CONSTRAINT orders_shipping_fee_minor_nonnegative CHECK (shipping_fee_minor >= 0)');
            DB::statement('ALTER TABLE orders ADD CONSTRAINT orders_discount_minor_nonnegative CHECK (discount_minor >= 0)');
            DB::statement('ALTER TABLE orders ADD CONSTRAINT orders_total_minor_nonnegative CHECK (total_minor >= 0)');
        }
    }

    public function down(): void
    {
        $factor = 10 ** Money::decimals();

        Schema::table('orders', function (Blueprint $table) {
            $table->decimal('subtotal', 12, 2)->default(0)->after('notes');
            $table->decimal('shipping_fee', 12, 2)->default(0)->after('subtotal');
            $table->decimal('discount', 12, 2)->default(0)->after('shipping_fee');
            $table->decimal('total', 12, 2)->default(0)->after('discount');
        });

        DB::statement("UPDATE orders SET subtotal = subtotal_minor / {$factor}");
        DB::statement("UPDATE orders SET shipping_fee = shipping_fee_minor / {$factor}");
        DB::statement("UPDATE orders SET discount = discount_minor / {$factor}");
        DB::statement("UPDATE orders SET total = total_minor / {$factor}");

        Schema::table('orders', function (Blueprint $table) {
            $table->dropUnique(['public_id']);
            $table->dropSoftDeletes();
            $table->dropColumn([
                'public_id',
                'subtotal_minor',
                'shipping_fee_minor',
                'discount_minor',
                'total_minor',
                'currency',
            ]);
        });
    }
};
