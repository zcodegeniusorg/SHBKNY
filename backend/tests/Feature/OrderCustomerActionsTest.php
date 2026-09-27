<?php

use App\Domain\Users\Models\UserAddress;
use App\Models\OrderStatusHistory;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function customerOrderUser(): User
{
    return User::factory()->create();
}

function customerOrderAddress(User $user): UserAddress
{
    return $user->addresses()->create([
        'label' => 'home',
        'name' => $user->name,
        'phone' => '1000000000',
        'address_line1' => 'شارع الشارع',
        'city' => 'القاهرة',
        'country' => 'EG',
        'is_default' => true,
    ]);
}

function customerOrderMerchantStore(): array
{
    $merchant = User::factory()->create();
    $store = Store::create([
        'user_id' => $merchant->id,
        'name' => 'متجر العميل',
        'slug' => 'customer-order-store-'.uniqid(),
        'status' => 'active',
    ]);

    return [$merchant, $store];
}

function customerOrderPlace(User $customer, UserAddress $address, int $productId): int
{
    return test()->actingAs($customer)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'cust-order-'.uniqid()])
        ->assertStatus(201)
        ->json('data.id');
}

function customerOrderSubId(User $merchant): int
{
    return test()->actingAs($merchant)->getJson('/api/v1/account/store/orders')
        ->assertOk()
        ->json('data.0.id');
}

function customerOrderTransition(User $merchant, int $subId, string $status): void
{
    test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => $status])->assertOk();
}

test('customer can cancel an order only while all sub-orders are still pending payment', function () {
    $customer = customerOrderUser();
    $address = customerOrderAddress($customer);
    [$merchant, $store] = customerOrderMerchantStore();

    $product = $store->products()->create([
        'name' => 'سلعة الإلغاء',
        'slug' => 'cust-cancel-'.uniqid(),
        'price_minor' => Money::toMinor(60),
        'stock' => 10,
        'status' => 'active',
    ]);

    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 1])->assertStatus(201);

    $orderId = customerOrderPlace($customer, $address, $product->id);

    $subId = customerOrderSubId($merchant);

    /* إلغاء قبل بدء المعالجة → ناجح */
    test()->actingAs($customer)->postJson("/api/v1/account/orders/{$orderId}/cancel")->assertOk()
        ->assertJsonPath('data.status', 'cancelled');

    expect(OrderStatusHistory::where('order_id', $orderId)->whereNull('sub_order_id')->where('to_status', 'cancelled')->count())->toBeGreaterThan(0);
    expect($product->fresh()->stock)->toBe(10);
});

test('customer cannot cancel after merchant advanced status', function () {
    $customer = customerOrderUser();
    $address = customerOrderAddress($customer);
    [$merchant, $store] = customerOrderMerchantStore();

    $product = $store->products()->create([
        'name' => 'سلعة إلغاء متقدمة',
        'slug' => 'cust-cancel-adv-'.uniqid(),
        'price_minor' => Money::toMinor(70),
        'stock' => 10,
        'status' => 'active',
    ]);

    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 1])->assertStatus(201);

    $orderId = customerOrderPlace($customer, $address, $product->id);
    $subId = customerOrderSubId($merchant);

    customerOrderTransition($merchant, $subId, 'paid');

    test()->actingAs($customer)->postJson("/api/v1/account/orders/{$orderId}/cancel")->assertStatus(409);
});

test('customer can complete a delivered order and cannot complete un-delivered', function () {
    $customer = customerOrderUser();
    $address = customerOrderAddress($customer);
    [$merchant, $store] = customerOrderMerchantStore();

    $product = $store->products()->create([
        'name' => 'سلعة التأكيد',
        'slug' => 'cust-complete-'.uniqid(),
        'price_minor' => Money::toMinor(80),
        'stock' => 8,
        'status' => 'active',
    ]);

    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 1])->assertStatus(201);

    $orderId = customerOrderPlace($customer, $address, $product->id);
    $subId = customerOrderSubId($merchant);

    customerOrderTransition($merchant, $subId, 'paid');
    customerOrderTransition($merchant, $subId, 'processing');
    customerOrderTransition($merchant, $subId, 'shipped');

    test()->actingAs($customer)->postJson("/api/v1/account/orders/{$orderId}/complete")->assertStatus(409);

    customerOrderTransition($merchant, $subId, 'delivered');

    test()->actingAs($customer)->postJson("/api/v1/account/orders/{$orderId}/complete")->assertOk()
        ->assertJsonPath('data.status', 'completed')
        ->assertJsonPath('data.sub_orders.0.status', 'completed');
});

test('customer can dispute a delivered order with optional note', function () {
    $customer = customerOrderUser();
    $address = customerOrderAddress($customer);
    [$merchant, $store] = customerOrderMerchantStore();

    $product = $store->products()->create([
        'name' => 'سلعة النزاع',
        'slug' => 'cust-dispute-'.uniqid(),
        'price_minor' => Money::toMinor(95),
        'stock' => 6,
        'status' => 'active',
    ]);

    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 1])->assertStatus(201);

    $orderId = customerOrderPlace($customer, $address, $product->id);
    $subId = customerOrderSubId($merchant);

    customerOrderTransition($merchant, $subId, 'paid');
    customerOrderTransition($merchant, $subId, 'processing');
    customerOrderTransition($merchant, $subId, 'shipped');
    customerOrderTransition($merchant, $subId, 'delivered');

    test()->actingAs($customer)->postJson("/api/v1/account/orders/{$orderId}/dispute", ['note' => 'البضاعة تالفة'])->assertOk()
        ->assertJsonPath('data.status', 'disputed');

    test()->actingAs($merchant)->getJson("/api/v1/account/store/orders/{$subId}")->assertJsonPath('data.status', 'disputed');
});
