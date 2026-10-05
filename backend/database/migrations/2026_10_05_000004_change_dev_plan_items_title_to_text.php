<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * توسيع `dev_plan_items.title` إلى `text`.
 *
 * بنود `PLAN.md` نص حرفي طويل: 43 بندًا يتجاوز 255 حرفًا (أطولها 782)، فـ
 * MySQL في وضع strict رفض الإدخال. `title` يُعرض كاملًا في صفحة المطور ولا
 * يُقتطع — عناوين النطاقات والـissues كلها أقل من 255 فبقيت `string(255)`.
 */
return new class extends Migration
{
    public function down(): void
    {
        /* الرجوع لـ255 يفقد البيانات الأطول — ممنوع على بيانات حقيقية. */
        throw new RuntimeException('لا يمكن تصغير dev_plan_items.title إلى 255 حرفًا: بنود PLAN.md تتجاوز ذلك (أطولها 782 حرفًا).');
    }

    public function up(): void
    {
        Schema::table('dev_plan_items', function (Blueprint $table): void {
            $table->text('title')->change();
        });
    }
};
