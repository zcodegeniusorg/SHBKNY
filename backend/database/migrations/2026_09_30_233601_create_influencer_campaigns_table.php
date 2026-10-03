<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('influencer_campaigns', function (Blueprint $table) {
            $table->id();
            $table->foreignId('store_id')->constrained()->cascadeOnDelete();
            $table->string('public_id')->unique();
            $table->string('name');
            $table->string('status')->default('draft'); // draft, active, paused, ended
            $table->string('commission_type'); // percentage, fixed
            $table->unsignedInteger('commission_value_minor');
            $table->timestamp('starts_at');
            $table->timestamp('ends_at')->nullable();
            $table->text('terms')->nullable();
            $table->string('coupon_code')->nullable();
            $table->unsignedInteger('max_uses')->nullable();
            $table->unsignedInteger('uses_count')->default(0);
            $table->boolean('is_public_to_influencers')->default(true); // if false, targeted
            $table->boolean('applies_to_all_products')->default(true); // if false, targeted products
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('influencer_campaigns');
    }
};
