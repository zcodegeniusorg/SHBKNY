<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('influencer_collection_products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('influencer_collection_id')->constrained()->cascadeOnDelete();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->integer('sort_order')->default(0);
            $table->timestamps();

            $table->unique(['influencer_collection_id', 'product_id'], 'inf_coll_prod_unique');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('influencer_collection_products');
    }
};
