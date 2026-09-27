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
     * `sub_orders` — تقسيم الطلب لكل متجر (قسم 36) [2.2.6/2.1].
     *
     * - كل تاجر يدير الجزء الخاص بمتجره فقط عبر `store_id` (عزل 2.1).
     * - المبالغ بوحدات minor + العملة.
     * - Backfill: تحويل الطلبات القديمة (من order_items الحالية) إلى sub_orders
     *   وربطها، وإضافة عمود sub_order_id العادي في order_items (قيوده في 000003).
     */
    public function up(): void
    {
        Schema::create('sub_orders', function (Blueprint $table) {
            $table->id();
            $table->string('public_id')->nullable()->unique();
            $table->foreignId('order_id')->constrained('orders')->cascadeOnDelete();
            $table->foreignId('store_id')->constrained('stores')->restrictOnDelete();
            $table->string('status')->default('pending_payment');
            $table->string('payment_status')->default('unpaid');
            $table->bigInteger('subtotal_minor')->unsigned()->default(0);
            $table->bigInteger('shipping_fee_minor')->unsigned()->default(0);
            $table->bigInteger('discount_minor')->unsigned()->default(0);
            $table->bigInteger('total_minor')->unsigned()->default(0);
            $table->string('currency', 3)->default('KWD');
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index(['order_id']);
            $table->index(['store_id', 'status']);
        });

        Schema::table('order_items', function (Blueprint $table) {
            $table->unsignedBigInteger('sub_order_id')->nullable()->after('order_id');
        });

        $currency = Money::code();
        $factor = 10 ** Money::decimals();

        $rows = DB::table('order_items')
            ->select('order_id', 'store_id', DB::raw('SUM(line_total) as total_minor_major'))
            ->groupBy('order_id', 'store_id')
            ->get();

        foreach ($rows as $row) {
            $subOrderId = DB::table('sub_orders')->insertGetId([
                'public_id' => (string) Str::ulid(),
                'order_id' => $row->order_id,
                'store_id' => $row->store_id,
                'status' => 'pending_payment',
                'payment_status' => 'unpaid',
                'subtotal_minor' => (int) round(((float) $row->total_minor_major) * $factor),
                'shipping_fee_minor' => 0,
                'discount_minor' => 0,
                'total_minor' => (int) round(((float) $row->total_minor_major) * $factor),
                'currency' => $currency,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            DB::table('order_items')
                ->where('order_id', $row->order_id)
                ->where('store_id', $row->store_id)
                ->update(['sub_order_id' => $subOrderId]);
        }

        if (Schema::getConnection()->getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE sub_orders ADD CONSTRAINT sub_orders_subtotal_minor_nonnegative CHECK (subtotal_minor >= 0)');
            DB::statement('ALTER TABLE sub_orders ADD CONSTRAINT sub_orders_shipping_fee_minor_nonnegative CHECK (shipping_fee_minor >= 0)');
            DB::statement('ALTER TABLE sub_orders ADD CONSTRAINT sub_orders_discount_minor_nonnegative CHECK (discount_minor >= 0)');
            DB::statement('ALTER TABLE sub_orders ADD CONSTRAINT sub_orders_total_minor_nonnegative CHECK (total_minor >= 0)');
        }
    }

    public function down(): void
    {
        Schema::table('order_items', function (Blueprint $table) {
            $table->dropColumn('sub_order_id');
        });

        Schema::dropIfExists('sub_orders');
    }
};
