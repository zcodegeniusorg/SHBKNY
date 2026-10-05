<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * بنود خطة التطوير داخل كل نطاق (نطاق جديد خارج مواصفات `PLAN.md`).
 *
 * البند هو أصغر وحدة قابلة للتتبع داخل النطاق: checkbox واحد من `PLAN.md`
 * أو خطوة مُضافة لاحقًا. `is_done` تحفظ حالة الـcheckbox الأصلية كما وردت
 * في الملف، و`status` هي الحالة التشغيلية المعتمدة في الصفحة.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dev_plan_items', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('dev_plan_scope_id')->constrained('dev_plan_scopes')->cascadeOnDelete();

            /* ترقيم البنود داخل النطاق (مثل `3.3.1`) — nullable لأن البنود المضافة يدويًا قد لا تحمل رقمًا. */
            $table->string('code', 64)->nullable();
            $table->string('title', 255);
            $table->text('description')->nullable();

            /* حالة الـcheckbox كما وردت حرفيًا في `PLAN.md`. */
            $table->boolean('is_done')->default(false);

            /* حالة البند: todo | in_progress | done | deferred. */
            $table->string('status', 32)->default('todo');

            $table->unsignedInteger('sort_order')->default(0);

            /* ملاحظة المطور على البند — لا تُعاد إلى `PLAN.md`. */
            $table->text('notes')->nullable();

            $table->timestamps();

            /* عرض بنود النطاق بترتيبها داخل `PLAN.md`. */
            $table->index(['dev_plan_scope_id', 'sort_order']);
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dev_plan_items');
    }
};
