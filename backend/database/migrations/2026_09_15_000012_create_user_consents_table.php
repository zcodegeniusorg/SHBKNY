<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_consents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->restrictOnDelete();
            $table->string('policy_key');
            $table->string('policy_version');
            $table->string('consent_type')->default('agreement');
            $table->timestamp('consented_at');
            $table->string('ip')->nullable();
            $table->timestamps();

            $table->unique(['user_id', 'policy_key', 'policy_version'], 'user_consents_user_policy_version_unique');
            $table->index('user_id');
            $table->index('policy_key');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_consents');
    }
};
