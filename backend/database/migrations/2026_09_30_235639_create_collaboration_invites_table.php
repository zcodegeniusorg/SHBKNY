<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('collaboration_invites', function (Blueprint $table) {
            $table->id();
            $table->foreignId('store_id')->constrained()->cascadeOnDelete();
            $table->foreignId('influencer_id')->constrained()->cascadeOnDelete();
            $table->string('public_id')->unique();
            $table->text('message')->nullable();
            $table->string('status')->default('pending'); // pending, accepted, rejected, cancelled, expired
            $table->string('commission_type')->nullable(); // percentage, fixed
            $table->unsignedInteger('commission_value_minor')->nullable();
            $table->text('terms')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('collaboration_invites');
    }
};
