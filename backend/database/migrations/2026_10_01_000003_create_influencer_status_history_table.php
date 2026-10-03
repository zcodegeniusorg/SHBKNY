<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * سجل حالات ملف المشهور — append-only (نطاق 5.1 — قسم 43) [2.2.1/2.8].
 *
 * يوثّق كل انتقال: من → إلى، مَن فعله، ومتى. لا يُحذف ولا يُعدَّل.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('influencer_status_history', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('influencer_id')->constrained('influencers')->cascadeOnDelete();
            $table->string('from_status', 32)->nullable();
            $table->string('to_status', 32);
            $table->string('actor_type')->nullable();
            $table->unsignedBigInteger('actor_id')->nullable();
            $table->text('note')->nullable();
            $table->timestamp('created_at')->nullable();

            $table->index(['influencer_id', 'id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('influencer_status_history');
    }
};
