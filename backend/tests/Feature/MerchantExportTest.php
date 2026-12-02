<?php

use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function exportSetup(): array
{
    $merchant = User::factory()->create();
    $store = Store::create(['user_id' => $merchant->id, 'name' => 'متجر التصدير', 'slug' => 'ex-'.uniqid(), 'status' => 'active']);
    $product = $store->products()->create([
        'name' => '=HYPERLINK("x")', 'slug' => 'g-'.uniqid(), 'price_minor' => Money::toMinor(50), 'stock' => 10, 'status' => 'active',
    ]);
    $buyer = User::factory()->create();
    $addr = $buyer->addresses()->create([
        'label' => 'home', 'name' => $buyer->name, 'phone' => '1000000000',
        'address_line1' => 'شارع', 'city' => 'مدينة', 'country' => 'EG', 'is_default' => true,
    ]);
    test()->actingAs($buyer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    test()->actingAs($buyer)->postJson('/api/v1/account/orders', ['address_id' => $addr->id, 'payment_method' => 'cod'], ['Idempotency-Key' => 'ex-'.uniqid()])->assertStatus(201);

    return [$merchant, $store];
}

test('merchant exports own orders as CSV and others get nothing', function () {
    [$merchant, $store] = exportSetup();

    $res = test()->actingAs($merchant)->get('/api/v1/account/store/orders/export');
    $res->assertOk();
    expect($res->headers->get('content-type'))->toContain('text/csv');
    $csv = $res->streamedContent();
    expect($csv)->toContain('متجر التصدير')->and(substr_count(trim($csv), "\n"))->toBe(1);

    $other = test()->actingAs(User::factory()->create())->get('/api/v1/account/store/orders/export');
    expect(substr_count(trim($other->streamedContent()), "\n"))->toBe(0);

    test()->actingAs($merchant)->get('/api/v1/account/store/orders/export?from=2099-01-01')->assertOk();
});

test('merchant finance export works and requires auth', function () {
    [$merchant] = exportSetup();
    test()->actingAs($merchant)->get('/api/v1/account/finance/store/export')->assertOk();
    auth()->forgetGuards();
    test()->getJson('/api/v1/account/finance/store/export')->assertStatus(401);
});

test('dashboard stats expose the real count of orders awaiting action (sidebar badge), zero when none', function () {
    [$merchant, $store] = exportSetup();
    test()->actingAs($merchant)->getJson("/api/v1/account/store/{$store->id}/stats?period=30")
        ->assertOk()->assertJsonPath('data.open_orders_count', 1);

    $empty = User::factory()->create();
    $s2 = Store::create(['user_id' => $empty->id, 'name' => 'فارغ', 'slug' => 'em-'.uniqid(), 'status' => 'active']);
    test()->actingAs($empty)->getJson("/api/v1/account/store/{$s2->id}/stats?period=30")
        ->assertOk()->assertJsonPath('data.open_orders_count', 0);
});
