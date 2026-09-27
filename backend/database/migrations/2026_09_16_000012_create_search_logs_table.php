<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('search_logs', function (Blueprint $table) {
            $table->id();
            $table->string('q', 255);
            $table->foreignId('user_id')->nullable()->constrained('users')->cascadeOnDelete();
            $table->json('types')->nullable();
            $table->unsignedInteger('result_count')->default(0);
            $table->unsignedInteger('took_ms')->default(0);
            $table->string('ip', 45)->nullable();
            $table->string('device', 255)->nullable();
            $table->timestamps();

            $table->index(['created_at']);
            $table->index(['user_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('search_logs');
    }
};
