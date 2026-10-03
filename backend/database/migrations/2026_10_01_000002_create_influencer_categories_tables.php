<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * تصنيفات المشاهير (نطاق 5.1 — قسم 43) — يديرها الأدمن.
 *
 * منفصلة عن `niche`: التخصص حقل مفرد في `influencers` (فلتر رئيسي)،
 * والتصنيفات هنا متعدّدة وتحمل `sort_order` للترشيح.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('influencer_categories', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 80);
            $table->string('slug', 80)->unique();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index(['is_active', 'sort_order']);
        });

        Schema::create('category_influencer', function (Blueprint $table): void {
            $table->foreignId('category_id')->constrained('influencer_categories')->cascadeOnDelete();
            $table->foreignId('influencer_id')->constrained('influencers')->cascadeOnDelete();

            /* منع تكرار التصنيف لنفس المشهور [2.2.3] */
            $table->primary(['category_id', 'influencer_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('category_influencer');
        Schema::dropIfExists('influencer_categories');
    }
};
