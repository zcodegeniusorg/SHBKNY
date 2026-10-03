<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * ارتباط المشهور بالمتجر + قرارات التاجر (نطاق 5.1/5.2 — قسم 48/50) [2.1].
 *
 * **هذا هو المستوى الثاني من الـcuration**، وهو معزول تمامًا عن مستوى
 * المنصة في `influencers`:
 * - `influencers.is_hidden/is_featured/platform_rank` → قرار المنصة (أدمن).
 * - هنا `is_hidden/is_featured/rank`                → قرار متجر واحد فقط.
 *
 * التاجر يخفي مشهورًا من *متجره* ولا يستطيع إخفاءه من المنصة؛ والأدمن يخفي
 * من المنصة فيختفي للجميع. لذلك لا يُورَث شيء: كل متجر يحكم مستقلًّا [50].
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('store_influencers', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('store_id')->constrained('stores')->cascadeOnDelete();
            $table->foreignId('influencer_id')->constrained('influencers')->cascadeOnDelete();

            $table->boolean('is_hidden')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->integer('rank')->default(0);
            $table->text('note')->nullable();

            $table->foreignId('added_by_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            /* ارتباط واحد: متجر واحد ↔ مشهور واحد. */
            $table->unique(['store_id', 'influencer_id']);

            /* فهرس العرض داخل المتجر: المميّز أولًا ثم الترتيب اليدوي. */
            $table->index(['store_id', 'is_hidden', 'is_featured', 'rank'], 'store_influencers_display_index');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('store_influencers');
    }
};
