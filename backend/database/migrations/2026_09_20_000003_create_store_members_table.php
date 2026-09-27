<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * أعضاء المتجر (owner + staff) [PLAN.P1 / 2.1].
     *
     * - UNIQUE(store_id, user_id): العضو الواحد مرة واحدة لكل متجر [2.2.3].
     * - role: owner|staff — الـ owner له صف بدور owner عند اعتماد المتجر (قرار د2=1)
     *   فيكون فحص العضوية موحّدًا في الـ Policy/الـ Scope.
     * - CASCADE: بيانات تابعة محضة تُحذف تلقائيًا مع المتجر/المستخدم.
     *
     * migration إضافية (لا تعديل على ملفات موجودة)؛ down() يُسقط جدولًا جديدًا بلا
     * بيانات خارجية → آمن (النوع 1).
     */
    public function up(): void
    {
        Schema::create('store_members', function (Blueprint $table) {
            $table->id();
            $table->foreignId('store_id')->constrained('stores')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('role')->default('staff');
            $table->timestamps();

            $table->unique(['store_id', 'user_id']);
            $table->index('store_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('store_members');
    }
};
