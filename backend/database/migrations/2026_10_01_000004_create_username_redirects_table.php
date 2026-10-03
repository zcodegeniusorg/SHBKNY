<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * إعادة توجيه الـusernames القديمة (نطاق 5.1 — قسم 63/13).
 *
 * يشتري/يغيّر المشهور الـusername، فالروابط المنشورة يجب ألا تنكسر:
 * نحفظ الاسم القديم ⇒ 302 إلى الاسم الجديد. الجدول لا يُحذف (نموذج صالح).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('username_redirects', function (Blueprint $table): void {
            $table->id();
            $table->string('username', 40)->unique();
            $table->foreignId('influencer_id')->constrained('influencers')->cascadeOnDelete();
            $table->timestamp('created_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('username_redirects');
    }
};
