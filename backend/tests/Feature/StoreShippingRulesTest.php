<?php

use App\Models\Setting;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function shipProduct(float $price = 20.0): \App\Models\Product
{
    $owner = User::factory()->create();
    $store = \App\Models\Store::create(['user_id' => $owner->id, 'name' => 'متجر', 'slug' => 'ship-store-'.uniqid(), 'status' => 'active']);

    return $store->products()->create(['name' => 'بضاعة', 'slug' => 'ship-goods-'.uniqid(), 'price_minor' => Money::toMinor($price), 'stock' => 50, 'status' => 'active']);
}

function shipAddress(User $user): \App\Domain\Users\Models\UserAddress
{
    return $user->addresses()->create(['label' => 'home', 'name' => $user->name, 'phone' => '1000000000', 'address_line1' => 'شارع النصر', 'city' => 'القاهرة', 'country' => 'EG', 'is_default' => true]);
}

function shippingPlace(User $buyer, $product, int $qty = 1): \Illuminate\Testing\TestResponse
{
    test()->actingAs($buyer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => $qty])->assertStatus(201);

    return test()->actingAs($buyer)->postJson('/api/v1/account/orders', [
        'address_id' => shipAddress($buyer)->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'ship-rules-'.uniqid()]);
}

test('without merchant rules the platform default fee applies', function () {
    Setting::set('checkout.default_shipping_fee_minor', Money::toMinor(3));
    $product = shipProduct(20);

    shippingPlace(User::factory()->create(), $product)->assertStatus(201)
        ->assertJsonPath('data.shipping_fee_minor', Money::toMinor(3));
});

test('merchant flat fee overrides the platform default and free-over waives it', function () {
    Setting::set('checkout.default_shipping_fee_minor', Money::toMinor(3));
    $product = shipProduct(20);
    $store = $product->store;
    $owner = $store->owner;

    $this->actingAs($owner)->putJson("/api/v1/account/store/{$store->id}/shipping-rules", ['flat_fee' => 2, 'free_over' => 50])
        ->assertOk()->assertJsonPath('data.flat_fee_minor', Money::toMinor(2))->assertJsonPath('data.free_over_minor', Money::toMinor(50));

    shippingPlace(User::factory()->create(), $product, 1)->assertStatus(201)
        ->assertJsonPath('data.shipping_fee_minor', Money::toMinor(2))
        ->assertJsonPath('data.total_minor', Money::toMinor(22));

    // 3 × 20 = 60 ≥ 50 → شحن مجاني
    shippingPlace(User::factory()->create(), $product, 3)->assertStatus(201)
        ->assertJsonPath('data.shipping_fee_minor', 0)
        ->assertJsonPath('data.total_minor', Money::toMinor(60));
});

test('rules are per store and only the owner can change them', function () {
    $a = shipProduct(20);
    $b = shipProduct(20);
    $other = User::factory()->create();

    $this->actingAs($other)->putJson("/api/v1/account/store/{$a->store->id}/shipping-rules", ['flat_fee' => 9, 'free_over' => null])->assertStatus(403);
    $this->actingAs($a->store->owner)->putJson("/api/v1/account/store/{$a->store->id}/shipping-rules", ['flat_fee' => 9, 'free_over' => null])->assertOk();
    $this->actingAs($a->store->owner)->putJson("/api/v1/account/store/{$a->store->id}/shipping-rules", ['flat_fee' => -1, 'free_over' => null])->assertStatus(422);

    shippingPlace(User::factory()->create(), $b)->assertStatus(201)->assertJsonPath('data.shipping_fee_minor', 0);
    shippingPlace(User::factory()->create(), $a)->assertStatus(201)->assertJsonPath('data.shipping_fee_minor', Money::toMinor(9));

    $this->actingAs($a->store->owner)->getJson("/api/v1/account/store/{$a->store->id}/shipping-rules")->assertOk()->assertJsonPath('data.flat_fee', Money::toMajor(Money::toMinor(9)));
});

test('cod can be turned off per merchant and a cod fee is added once and stays out of free shipping', function () {
    $product = shipProduct(20);
    $store = $product->store;
    $owner = $store->owner;
    $other = User::factory()->create();

    $this->actingAs($other)->putJson("/api/v1/account/store/{$store->id}/payment-settings", ['cod_enabled' => false, 'cod_fee' => null])->assertStatus(403);
    $this->actingAs($owner)->getJson("/api/v1/account/store/{$store->id}/payment-settings")->assertOk()
        ->assertJsonPath('data.cod_enabled', true)->assertJsonPath('data.cod_fee_minor', 0);

    // رسم COD 1.5 + شحن مجاني فوق 10 → الشحن 0 والرسم 1.5 فقط
    $this->actingAs($owner)->putJson("/api/v1/account/store/{$store->id}/shipping-rules", ['flat_fee' => 4, 'free_over' => 10])->assertOk();
    $this->actingAs($owner)->putJson("/api/v1/account/store/{$store->id}/payment-settings", ['cod_enabled' => true, 'cod_fee' => 1.5])->assertOk()
        ->assertJsonPath('data.cod_fee_minor', Money::toMinor(1.5));

    shippingPlace(User::factory()->create(), $product)->assertStatus(201)
        ->assertJsonPath('data.cod_fee_minor', Money::toMinor(1.5))
        ->assertJsonPath('data.shipping_fee_minor', Money::toMinor(1.5))
        ->assertJsonPath('data.total_minor', Money::toMinor(21.5))
        ->assertJsonPath('data.sub_orders.0.cod_fee_minor', Money::toMinor(1.5));

    $this->actingAs($owner)->putJson("/api/v1/account/store/{$store->id}/payment-settings", ['cod_enabled' => false, 'cod_fee' => 1.5])->assertOk();
    $buyer = User::factory()->create();
    $this->actingAs($buyer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 1])->assertStatus(201);
    $this->actingAs($buyer)->postJson('/api/v1/account/orders', ['address_id' => shipAddress($buyer)->id, 'payment_method' => 'cod'], ['Idempotency-Key' => 'cod-off-'.uniqid()])
        ->assertStatus(422);
});
