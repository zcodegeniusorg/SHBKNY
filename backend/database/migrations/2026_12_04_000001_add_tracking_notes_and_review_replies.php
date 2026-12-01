<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('sub_orders', function (Blueprint $table) {
            $table->string('carrier_name', 80)->nullable();
            $table->string('tracking_number', 80)->nullable();
            $table->string('tracking_url', 500)->nullable();
        });
        Schema::table('order_notes', function (Blueprint $table) {
            /* null = ملاحظة أدمن داخلية، وإلا ملاحظة تاجر ظاهرة لمتجره فقط. */
            $table->foreignId('store_id')->nullable()->constrained('stores')->nullOnDelete();
        });
        Schema::table('product_reviews', function (Blueprint $table) {
            $table->text('store_reply')->nullable();
            $table->timestamp('store_replied_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('product_reviews', fn (Blueprint $t) => $t->dropColumn(['store_reply', 'store_replied_at']));
        Schema::table('order_notes', function (Blueprint $t) {
            $t->dropConstrainedForeignId('store_id');
        });
        Schema::table('sub_orders', fn (Blueprint $t) => $t->dropColumn(['carrier_name', 'tracking_number', 'tracking_url']));
    }
};
