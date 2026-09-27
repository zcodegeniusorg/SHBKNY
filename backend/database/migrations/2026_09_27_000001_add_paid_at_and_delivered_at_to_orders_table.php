<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * تواريخ الدفع والتسليم الحقيقية على الطلب الأب.
 *
 * كانت نافذة «الأكثر مبيعًا» تُقاس بـ`created_at` فقط، فيُحتسب طلب قديم دُفع
 * اليوم والعكس. العمودان يُملآن من `OrderStatusMachine` عند أول انتقال مدفوع/
 * مسلّم، ويُخلَّفان هنا من `updated_at` كتقريب موثّق للصفوف القديمة.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->timestamp('paid_at')->nullable()->after('payment_status');
            $table->timestamp('delivered_at')->nullable()->after('paid_at');
            $table->index('paid_at');
        });

        DB::table('orders')
            ->where('payment_status', 'paid')
            ->whereNull('paid_at')
            ->update(['paid_at' => DB::raw('updated_at')]);

        DB::table('orders')
            ->whereIn('status', ['delivered', 'completed'])
            ->whereNull('delivered_at')
            ->update(['delivered_at' => DB::raw('updated_at')]);
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropIndex(['paid_at']);
            $table->dropColumn(['paid_at', 'delivered_at']);
        });
    }
};
