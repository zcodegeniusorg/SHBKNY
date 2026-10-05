<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // A failed production run (deploy of 9966bc2) created this table and then died adding
        // the FK to `influencers`, which did not exist yet; MySQL DDL is not transactional, so
        // the empty table stayed behind unrecorded. This migration owns the table — while it is
        // pending, anything by this name is that leftover.
        Schema::dropIfExists('influencer_campaign_targets');

        Schema::create('influencer_campaign_targets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('influencer_campaign_id')->constrained('influencer_campaigns')->cascadeOnDelete();
            $table->foreignId('influencer_id')->constrained('influencers')->cascadeOnDelete();
            $table->timestamps();

            $table->unique(['influencer_campaign_id', 'influencer_id'], 'camp_inf_unique');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('influencer_campaign_targets');
    }
};
