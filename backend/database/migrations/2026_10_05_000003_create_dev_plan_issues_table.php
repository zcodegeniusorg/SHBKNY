<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Issues خطة التطوير — لقطة محلية لقائمة العمل (نطاق جديد خارج مواصفات `PLAN.md`).
 *
 * المصدر:
 * - `source = 'github'` → لقطة استيرادية من issues المستودع وقت الاستيراد.
 * - `source = 'local'`  → issue أُنشئ داخل الصفحة، ولا يُكتب في GitHub إطلاقًا.
 *
 * `dev_plan_scope_id` فارغ = issue مستقل (تشغيل/بنية/أمان)، وغير فارغ = issue
 * مرتبط بنطاق من `PLAN.md`؛ في الحالة الثانية لا يُعرض نص النطاق مكررًا.
 * `status` تحفظ حالة GitHub الأصلية، و`local_status` هي الحالة المعتمدة في
 * الصفحة (قد تختلف عن GitHub لأن المطور يتقدّم محليًا).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dev_plan_issues', function (Blueprint $table): void {
            $table->id();

            /* الربط بالنطاق/البند — null يعني issue مستقل غير مرتبط بنطاق. */
            $table->foreignId('dev_plan_scope_id')->nullable()->constrained('dev_plan_scopes')->nullOnDelete();
            $table->foreignId('dev_plan_item_id')->nullable()->constrained('dev_plan_items')->nullOnDelete();

            /* مصدر الـissue: github (استيراد) | local (إنشاء داخل الصفحة). */
            $table->string('source', 16)->default('local');
            $table->unsignedInteger('source_number')->nullable();
            $table->string('source_url', 255)->nullable();

            $table->string('title', 255);
            $table->text('body')->nullable();

            /* حالة GitHub الأصلية: open | closed. */
            $table->string('status', 32)->default('open');

            /* الحالة المعتمدة في الصفحة: todo | in_progress | done | deferred. */
            $table->string('local_status', 32)->default('todo');

            /* تصنيف الـissue كما وُسم في GitHub (scope | bug | docs | security | ops ...). */
            $table->string('issue_type', 32)->nullable();
            $table->string('milestone', 120)->nullable();
            $table->json('labels')->nullable();

            /* ترتيب العرض: issues المرتبطة بنطاق ترث ترتيب النطاق. */
            $table->unsignedInteger('sort_order')->default(0);

            $table->timestamps();

            /* يمنع تكرار نفس الـissue عند إعادة تشغيل الاستيراد أو الإضافة اليدوية. */
            $table->unique(['source', 'source_number'], 'dev_plan_issues_source_number_unique');

            $table->index('dev_plan_scope_id');
            $table->index('dev_plan_item_id');
            $table->index(['status', 'local_status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dev_plan_issues');
    }
};
