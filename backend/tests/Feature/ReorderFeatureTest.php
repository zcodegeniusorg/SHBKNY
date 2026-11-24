<?php

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function roProduct(\App\Models\Store $store, float $price = 100, int $stock = 5): \App\Models\Product
{
    return $store->products()->create([
        'name' => 'بضاعة reorder',
        'slug' => 'ro-goods-'.uniqid(),
        'price_minor' => Money::toMinor($price),
        'stock' => $stock,
        'status' => 'active',
    ]);
}

test('reorder adds available items from a past order to the cart', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [$merchant, $store] = checkoutMerchantWithStore();
    $product = roProduct($store, 100, 5);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'reorder-'.uniqid()])->assertStatus(201);

    $orderId = $res->json('data.id');

    $product->update(['stock' => 2]);

    $r = test()->actingAs($user)->postJson("/api/v1/account/orders/{$orderId}/reorder")->assertOk();
    expect($r->json('data.added'))->toHaveCount(1)
        ->and($r->json('data.added.0.quantity'))->toBe(1)
        ->and($r->json('data.skipped'))->toHaveCount(0);
});

test('reorder skips unavailable products', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [, $store] = checkoutMerchantWithStore();
    $product = roProduct($store, 100, 5);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'reorder-skip-'.uniqid()])->assertStatus(201);

    $orderId = $res->json('data.id');

    $product->update(['status' => 'paused']);

    $r = test()->actingAs($user)->postJson("/api/v1/account/orders/{$orderId}/reorder")->assertOk();
    expect($r->json('data.added'))->toHaveCount(0)
        ->and($r->json('data.skipped'))->toHaveCount(1);
});

test('reorder requires authentication/ownership', function () {
    $userA = checkoutUser();
    $userB = checkoutUser();
    $address = addressFor($userA);
    [, $store] = checkoutMerchantWithStore();
    $product = roProduct($store, 100, 5);

    test()->actingAs($userA)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    $res = test()->actingAs($userA)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'reorder-iso-'.uniqid()])->assertStatus(201);

    $orderId = $res->json('data.id');

    test()->actingAs($userB)->postJson("/api/v1/account/orders/{$orderId}/reorder")->assertStatus(403);
});
