<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * فهارس إضافية للجداول الساخنة (تقارير، قوائم، تقييمات، عمولات).
 * كل فهرس يُضاف فقط إذا كانت الأعمدة موجودة والفهرس غير موجود.
 */
return new class extends Migration
{
    /** @return array<string, list<list<string>>> */
    private function plan(): array
    {
        return [
            'order_items' => [['product_id'], ['sub_order_id']],
            'sub_orders' => [['created_at'], ['payment_status', 'created_at'], ['status', 'created_at']],
            'orders' => [['created_at'], ['payment_status', 'created_at']],
            'product_reviews' => [['product_id', 'status']],
            'commissions' => [['influencer_id', 'status'], ['order_id'], ['sub_order_id'], ['status', 'created_at']],
            'product_images' => [['product_id', 'order']],
            'users' => [['created_at']],
            'products' => [['store_id', 'status', 'created_at'], ['status', 'sold_count']],
        ];
    }

    private function name(string $table, array $cols): string
    {
        return $table.'_'.implode('_', $cols).'_scale_idx';
    }

    public function up(): void
    {
        foreach ($this->plan() as $table => $indexes) {
            if (! Schema::hasTable($table)) {
                continue;
            }
            foreach ($indexes as $cols) {
                if (! Schema::hasColumns($table, $cols)) {
                    continue;
                }
                $name = $this->name($table, $cols);
                if (collect(Schema::getIndexes($table))->contains(fn ($i) => $i['name'] === $name || $i['columns'] === $cols)) {
                    continue;
                }
                Schema::table($table, fn (Blueprint $t) => $t->index($cols, $name));
            }
        }
    }

    public function down(): void
    {
        foreach ($this->plan() as $table => $indexes) {
            if (! Schema::hasTable($table)) {
                continue;
            }
            foreach ($indexes as $cols) {
                $name = $this->name($table, $cols);
                if (collect(Schema::getIndexes($table))->contains(fn ($i) => $i['name'] === $name)) {
                    Schema::table($table, fn (Blueprint $t) => $t->dropIndex($name));
                }
            }
        }
    }
};
