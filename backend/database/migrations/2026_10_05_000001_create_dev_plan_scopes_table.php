<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * نطاقات خطة التطوير — سجل داخلي لحالة `PLAN.md` (نطاق جديد خارج مواصفات `PLAN.md`).
 *
 * `PLAN.md` و`TASKS.md` مجمّدان، فالحالة الحقيقية تُخزَّن هنا بدل تعديلهما.
 * كل نطاق يحمل `code` هو نفسه رقم النطاق في `PLAN.md` (مثل `3.3`)، وهو
 * مفتاح الربط مع `dev_plan_issues` حتى لا يتكرر نص النطاق مرتين.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dev_plan_scopes', function (Blueprint $table): void {
            $table->id();

            /* رقم النطاق كما ورد في `PLAN.md` — مفتاح الاستيراد natural key. */
            $table->string('code', 32)->unique();
            $table->string('title', 255);
            $table->text('description')->nullable();

            /* ترتيب العرض داخل الخطة كما وردت في `PLAN.md`. */
            $table->unsignedInteger('sort_order')->default(0);

            /* حالة النطاق: todo | in_progress | done | deferred. */
            $table->string('status', 32)->default('todo');

            $table->timestamps();

            $table->index('sort_order');
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dev_plan_scopes');
    }
};
