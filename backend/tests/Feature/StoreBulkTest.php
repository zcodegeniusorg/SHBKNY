<?php

use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('bulk update changes price and stock only for own store skus', function () {
    $a = makeTestStore();
    $b = makeTestStore();
    $p = Product::create(['store_id' => $a->id, 'name' => 'أ', 'slug' => 'a-'.uniqid(), 'sku' => 'SKU-A', 'price_minor' => 1000, 'stock' => 5, 'status' => 'active']);
    $q = Product::create(['store_id' => $b->id, 'name' => 'ب', 'slug' => 'b-'.uniqid(), 'sku' => 'SKU-B', 'price_minor' => 1000, 'stock' => 5, 'status' => 'active']);

    $res = $this->actingAs($a->owner)->postJson("/api/v1/account/store/{$a->id}/products-bulk", ['rows' => [
        ['sku' => 'SKU-A', 'price' => '2.500', 'stock' => 9],
        ['sku' => 'SKU-B', 'price' => '1'],
        ['sku' => 'NOPE'],
    ]])->assertOk();

    expect($res->json('data.updated'))->toBe(1);
    expect($p->refresh()->price_minor)->toBe(2500)->and((int) $p->stock)->toBe(9);
    expect($q->refresh()->price_minor)->toBe(1000);
    $this->actingAs($b->owner)->postJson("/api/v1/account/store/{$a->id}/products-bulk", ['rows' => [['sku' => 'SKU-A', 'price' => 1]]])->assertStatus(403);
});
