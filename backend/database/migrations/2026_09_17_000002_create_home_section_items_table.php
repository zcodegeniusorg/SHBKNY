<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('home_section_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('home_section_id')->constrained('home_sections')->cascadeOnDelete();
            $table->string('type', 20);
            $table->unsignedBigInteger('entity_id')->nullable();
            $table->unsignedInteger('order')->default(0);
            $table->json('content')->nullable();
            $table->timestamps();

            $table->index(['home_section_id', 'order']);
            $table->index(['type', 'entity_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('home_section_items');
    }
};
