<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * بانرات صفحة المتجر القابلة للتحكم (نقطة 2 من إزالة الداتا الثابتة).
 *
 * كان في الـStorefront (pages/stores/[slug].vue) صورتان + نصوص ثابتة
 * (offers-bg + gift-bg) محسوبي في الكود. نضيف حقول لكل بانر
 * (عنوان/وصف اختياري + مسار صورة) حتى يتحكم التاجر بها من لوحة المتجر
 * ويُحفظ في نفس جدول stores بجانب `logo_path`/`cover_path`.
 *
 * Migration إضافية (لا تعديل على ملفات سابقة) — Rollback: drop للأعمدة
 * الجديدة بأمان.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('stores', function (Blueprint $table) {
            // بانر «العروض الخاصة» (أسفل تبويبات المتجر)
            $table->string('offers_banner_title')->nullable();
            $table->string('offers_banner_subtitle')->nullable();
            $table->string('offers_banner_path')->nullable();

            // بانر «هدية فاخرة» (أسفل صفحة المتجر)
            $table->string('gift_banner_title')->nullable();
            $table->string('gift_banner_subtitle')->nullable();
            $table->string('gift_banner_path')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('stores', function (Blueprint $table) {
            $table->dropColumn([
                'offers_banner_title',
                'offers_banner_subtitle',
                'offers_banner_path',
                'gift_banner_title',
                'gift_banner_subtitle',
                'gift_banner_path',
            ]);
        });
    }
};
