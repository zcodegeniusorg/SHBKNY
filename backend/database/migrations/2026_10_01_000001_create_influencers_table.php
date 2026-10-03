<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * ملف المشهور (نطاق 5.1 — قسم 43/44/45/48/49).
 *
 * الفصل عن `users` مقصود: أغلب المستخدمين عملاء ومشاهير في آنٍ واحد،
 * ولملف المشهور دورة حياة مستقلة عن الحساب.
 *
 * أعمدة الـcuration على مستوى المنصة هنا (إدارة الأدمن)، أما curation
 * المتجر فمكانه `store_influencers` (5.2) فلا يتسرّب بين المستويين.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('influencers', function (Blueprint $table): void {
            $table->id();
            $table->string('public_id')->nullable()->unique();
            $table->foreignId('user_id')->unique()->constrained('users')->cascadeOnDelete();

            /* المعرّف العام: فريد، غير محجوز، غير حسّاس لحالة الأحرف [63/13]. */
            $table->string('username', 40)->unique();
            $table->string('display_name', 120);
            $table->text('bio')->nullable();
            $table->string('country_code', 2)->nullable();
            $table->string('niche', 32)->default('other');

            $table->string('avatar_path')->nullable();
            $table->string('cover_path')->nullable();

            /* وسائل التواصل المسموحة فقط (instagram/tiktok/x/youtube/snapchat/facebook). */
            $table->json('social_links')->nullable();

            /* الجمهور: أرقام حقيقية يعلنها المشهور — للفلترة والترتيب [44/50]. */
            $table->unsignedBigInteger('followers_count')->default(0);
            $table->decimal('engagement_rate', 5, 2)->default(0);
            $table->string('primary_platform', 32)->nullable();

            $table->string('status', 32)->default('draft');
            $table->string('verification_status', 32)->default('unverified');
            $table->string('tier', 16)->default('new');

            /* ——— curation على مستوى المنصة (الأدمن فقط) ——— */
            $table->boolean('is_hidden')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->integer('platform_rank')->default(0);
            $table->text('hidden_reason')->nullable();

            /* حساب أنشأه الأدمن للمشهور — يبقى بانتظار الاستلام قبل أي تسجيل دخول. */
            $table->foreignId('created_by_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('claimed_at')->nullable();

            $table->timestamp('joined_at')->nullable();
            $table->timestamps();

            $table->index(['status', 'is_hidden']);
            $table->index(['niche', 'country_code']);
            $table->index('tier');
            $table->index('is_featured');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('influencers');
    }
};
