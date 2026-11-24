<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `coupons` — كوبونات الخصم (S2).
 *
 * الأنواع:
 * - `percentage`: نسبة بوجه رباعي (1000 = 10.00%) على المجموع الفرعي.
 * - `fixed`: مبلغ ثابت بالوحدة minor.
 * - `free_shipping`: إسقاط رسوم الشحن لكل المجمعات.
 *
 * النطاق (scope): `store_id`/`category_id`/`product_id` اختيارية —
 * إذا أُعطيت أيّها فيجب أن تطابق السلة (نطاق أضيق يسري).
 * القيود: حد أدنى للمجموع/مجموع الاستخدام/استخدام مستخدم واحد/تاريخان.
 * `used_count` cache يُحدَّث داخل نفس transaction مع الطلب (المصدر
 * الموثوق هو `coupon_usages`).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('coupons', function (Blueprint $table) {
            $table->id();
            $table->string('code', 40)->unique();
            $table->string('type', 20); // percentage | fixed | free_shipping
            $table->unsignedInteger('value_bps')->nullable();  // percentage فقط
            $table->unsignedBigInteger('value_minor')->nullable(); // fixed فقط
            $table->unsignedBigInteger('min_subtotal_minor')->default(0);
            $table->unsignedInteger('max_uses')->nullable();        // إجمالي
            $table->unsignedInteger('uses_per_user')->nullable();   // لكل مستخدم
            $table->unsignedInteger('used_count')->default(0);
            $table->foreignId('store_id')->nullable()->constrained('stores')->nullOnDelete();
            $table->foreignId('category_id')->nullable()->constrained('categories')->nullOnDelete();
            $table->foreignId('product_id')->nullable()->constrained('products')->nullOnDelete();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete(); // شخصي (null = عام)
            $table->date('starts_at')->nullable();
            $table->date('ends_at')->nullable();
            $table->text('description')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index(['is_active', 'ends_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('coupons');
    }
};
