<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * توسيع جدول المتاجر لاستيعاب قسم 12 كاملًا (الملف العام للمتجر)
     * بالإضافة إلى public_id (ULID) ودورة الحياة soft delete [2.2.2][2.2].
     *
     * Migration إضافية (لا تعديل على ملف الإنشاء الأصلي) — لا تُلمس بعد الـ Merge [2.2].
     *
     * Rollback: إضافة أعمدة فقط بلا تحويل بيانات — down() يُسقط الأعمدة الجديدة
     * بأمان (النوع 1 آمن هنا).
     */
    public function up(): void
    {
        Schema::table('stores', function (Blueprint $table) {
            $table->string('public_id')->unique();
            $table->text('full_description')->nullable();
            $table->string('logo_path')->nullable();
            $table->string('cover_path')->nullable();
            $table->string('country')->nullable();
            $table->string('region')->nullable();
            $table->string('contact_email')->nullable();
            $table->string('contact_phone')->nullable();
            $table->string('whatsapp')->nullable();
            $table->json('socials')->nullable();
            $table->json('business_hours')->nullable();
            $table->text('shipping_policy')->nullable();
            $table->text('return_policy')->nullable();
            $table->text('replacement_policy')->nullable();
            $table->text('warranty_policy')->nullable();
            $table->string('commercial_registration')->nullable();
            $table->softDeletes();

            $table->index(['country', 'region']);
        });
    }

    public function down(): void
    {
        Schema::table('stores', function (Blueprint $table) {
            $table->dropIndex(['country', 'region']);
            $table->dropSoftDeletes();
            $table->dropColumn([
                'public_id',
                'full_description',
                'logo_path',
                'cover_path',
                'country',
                'region',
                'contact_email',
                'contact_phone',
                'whatsapp',
                'socials',
                'business_hours',
                'shipping_policy',
                'return_policy',
                'replacement_policy',
                'warranty_policy',
                'commercial_registration',
            ]);
        });
    }
};
