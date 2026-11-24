<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * ربط الكوبون المطبّق بالطلب الأب (S2):
 * - `coupon_id` + `coupon_code` snapshot (يعيش بعد حذف الكوبون).
 * - `coupon_discount_minor` = إجمالي الخصم (يجب أن يساوي `discount_minor`).
 * - `discount_breakdown` JSON: توزيع الخصم/الشحن لكل طلب فرعي (مراجعة إدارية).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->foreignId('coupon_id')->nullable()->after('discount_minor')->constrained('coupons')->nullOnDelete();
            $table->string('coupon_code', 40)->nullable()->after('coupon_id');
            $table->unsignedBigInteger('coupon_discount_minor')->default(0)->after('coupon_code');
            $table->json('discount_breakdown')->nullable()->after('coupon_discount_minor');
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropConstrainedForeignId('coupon_id');
            $table->dropColumn(['coupon_code', 'coupon_discount_minor', 'discount_breakdown']);
        });
    }
};
