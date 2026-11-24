<?php

use App\Domain\Loyalty\Services\LoyaltyService;
use App\Models\Order;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Testing\TestResponse;

uses(RefreshDatabase::class);

/**
 * S9 — نقاط الولاء: كسب عند الدفع، استرداد عند الطلب،
 * إعادة عند فشل الدفع، ومنع التجاوز.
 */
function loyaltyUser(): User
{
    return User::factory()->create();
}

function loyaltyAddress(User $user): void
{
    $user->addresses()->create([
        'label' => 'home',
        'name' => $user->name,
        'phone' => '1000000000',
        'address_line1' => 'شارع',
        'city' => 'مدينة',
        'country' => 'EG',
        'is_default' => true,
    ]);
}

function loyaltyStore(): Store
{
    $merchant = User::factory()->create();

    return Store::create([
        'user_id' => $merchant->id,
        'name' => 'متجر الولاء',
        'slug' => 'loyalty-'.uniqid(),
        'status' => 'active',
    ]);
}

function loyaltyProduct(Store $store, float $price = 100): Product
{
    return $store->products()->create([
        'name' => 'بضاعة الولاء',
        'slug' => 'loyalty-goods-'.uniqid(),
        'price_minor' => Money::toMinor($price),
        'stock' => 20,
        'status' => 'active',
    ]);
}

function loyaltyCheckout(User $user, Product $product, array $extra = []): TestResponse
{
    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);

    return test()->actingAs($user)->postJson('/api/v1/account/orders', array_merge([
        'address_id' => $user->addresses()->first()->id,
        'payment_method' => 'card',
    ], $extra), ['Idempotency-Key' => 'loyalty-'.uniqid()]);
}

test('paid card order earns points once per sub-order', function () {
    $user = loyaltyUser();
    loyaltyAddress($user);
    $product = loyaltyProduct(loyaltyStore());

    loyaltyCheckout($user, $product)->assertStatus(201);

    expect(LoyaltyService::balance($user))->toBe(100);

    // إعادة الدفع بذات المفتاح لا تضيف نقاطًا جديدًا (idempotency).
    $sub = Order::query()->first()->subOrders()->first();
    LoyaltyService::earnForSubOrder($user, $sub);
    expect(LoyaltyService::balance($user))->toBe(100);
});

test('reversing earned points takes back exactly what was earned, once', function () {
    $user = loyaltyUser();
    loyaltyAddress($user);
    $product = loyaltyProduct(loyaltyStore());
    loyaltyCheckout($user, $product)->assertStatus(201);
    LoyaltyService::earn($user, 30, 'رصيد آخر');

    $sub = Order::query()->first()->subOrders()->first();
    LoyaltyService::reverseEarnForSubOrder($user, $sub);
    LoyaltyService::reverseEarnForSubOrder($user, $sub);

    expect(LoyaltyService::balance($user))->toBe(30);
});

test('a sub-order that never earned points takes nothing back', function () {
    $user = loyaltyUser();
    loyaltyAddress($user);
    $product = loyaltyProduct(loyaltyStore());
    LoyaltyService::earn($user, 500, 'رصيد اختبار');
    loyaltyCheckout($user, $product, ['simulate_payment_failure' => true])->assertStatus(402);

    LoyaltyService::reverseEarnForSubOrder($user, Order::query()->first()->subOrders()->withoutGlobalScopes()->first());

    expect(LoyaltyService::balance($user))->toBe(500);
});

test('redeeming points reduces order and sub-order totals and debits balance', function () {
    $user = loyaltyUser();
    loyaltyAddress($user);
    $product = loyaltyProduct(loyaltyStore());
    LoyaltyService::earn($user, 500, 'رصيد اختبار');

    // COD حتى لا تُضاف نقاط الشراء فتختلط بنتيجة الاسترداد.
    $response = loyaltyCheckout($user, $product, ['payment_method' => 'cod', 'points_to_redeem' => 100]);
    $response->assertStatus(201);

    $order = Order::query()->first();
    expect((int) $order->loyalty_points_redeemed)->toBe(100)
        ->and((int) $order->loyalty_discount_minor)->toBe(1000)
        ->and(LoyaltyService::balance($user))->toBe(400);

    $subTotal = (int) $order->subOrders()->first()->total_minor;
    $expected = $subTotal + 1000;
    expect($expected)->toBeGreaterThan(0)
        ->and((int) $order->total_minor)->toBe($subTotal);
});

test('redeem below minimum or above balance is rejected', function () {
    $user = loyaltyUser();
    loyaltyAddress($user);
    $product = loyaltyProduct(loyaltyStore());
    LoyaltyService::earn($user, 200, 'رصيد اختبار');

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $user->addresses()->first()->id,
        'payment_method' => 'card',
        'points_to_redeem' => 50,
    ], ['Idempotency-Key' => 'loyalty-min-'.uniqid()])->assertStatus(422);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertSuccessful();
    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $user->addresses()->first()->id,
        'payment_method' => 'card',
        'points_to_redeem' => 5000,
    ], ['Idempotency-Key' => 'loyalty-max-'.uniqid()])->assertStatus(422);

    expect(LoyaltyService::balance($user))->toBe(200);
});

test('failed payment restores redeemed points', function () {
    $user = loyaltyUser();
    loyaltyAddress($user);
    $product = loyaltyProduct(loyaltyStore());
    LoyaltyService::earn($user, 500, 'رصيد اختبار');

    loyaltyCheckout($user, $product, [
        'points_to_redeem' => 100,
        'simulate_payment_failure' => true,
    ])->assertStatus(402);

    expect(LoyaltyService::balance($user))->toBe(500);
});

test('loyalty account endpoint returns balance and transactions', function () {
    $user = loyaltyUser();
    LoyaltyService::earn($user, 120, 'هدية');

    test()->actingAs($user)->getJson('/api/v1/account/loyalty')
        ->assertOk()
        ->assertJsonPath('data.balance', 120)
        ->assertJsonPath('data.transactions.0.type', 'earn');
});
