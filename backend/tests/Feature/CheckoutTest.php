<?php

use App\Domain\Users\Models\UserAddress;
use App\Models\AuditLog;
use App\Models\Order;
use App\Models\OrderStatusHistory;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Store;
use App\Models\StoreMember;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function checkoutUser(): User
{
    return User::factory()->create();
}

function addressFor(User $user): UserAddress
{
    return $user->addresses()->create([
        'label' => 'home',
        'name' => $user->name,
        'phone' => '1000000000',
        'address_line1' => 'شارع النصر',
        'city' => 'القاهرة',
        'country' => 'EG',
        'is_default' => true,
    ]);
}

function checkoutProduct(int $stock = 10, float $price = 50.0): Product
{
    $owner = User::factory()->create();
    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر الشحن',
        'slug' => 'shipping-store-'.uniqid(),
        'status' => 'active',
    ]);

    return $store->products()->create([
        'name' => 'بضاعة',
        'slug' => 'shipping-goods-'.uniqid(),
        'price_minor' => Money::toMinor($price),
        'stock' => $stock,
        'status' => 'active',
    ]);
}

/**
 * @return array{0: User, 1: Store}
 */
function checkoutMerchantWithStore(): array
{
    $merchant = User::factory()->create();
    $store = Store::create([
        'user_id' => $merchant->id,
        'name' => 'متجر التاجر',
        'slug' => 'merchant-store-'.uniqid(),
        'status' => 'active',
    ]);

    return [$merchant, $store];
}

function checkoutVariantProduct(int $variantStock = 3, float $variantPrice = 150.0): Product
{
    [$merchant, $store] = checkoutMerchantWithStore();

    $product = $store->products()->create([
        'name' => 'بضاعة بتركيبات',
        'slug' => 'variant-goods-'.uniqid(),
        'price_minor' => Money::toMinor(100),
        'stock' => 0,
        'status' => 'active',
    ]);

    $product->variants()->create([
        'attributes' => ['size' => 'M'],
        'sku' => 'V-M-'.uniqid(),
        'price_minor' => Money::toMinor($variantPrice),
        'stock' => $variantStock,
        'is_active' => true,
    ]);

    $product->variants()->create([
        'attributes' => ['size' => 'L'],
        'sku' => 'V-L-'.uniqid(),
        'price_minor' => Money::toMinor(200),
        'stock' => 5,
        'is_active' => false,
    ]);

    return $product;
}

test('placing an order snaps minor-unit totals, splits sub-orders per store, decrements stock and clears the cart', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    $one = checkoutProduct(10, 100);
    $two = checkoutProduct(5, 50);

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $one->id, 'quantity' => 2])->assertStatus(201);
    $this->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $two->id, 'quantity' => 1])->assertStatus(201);

    $this->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
        'notes' => 'سلم الباب',
    ], ['Idempotency-Key' => 'place-order-snap-'.uniqid()])->assertStatus(201)
        ->assertJsonPath('data.status', 'pending_payment')
        ->assertJsonPath('data.currency', 'KWD')
        ->assertJsonPath('data.subtotal_minor', 2 * Money::toMinor(100) + Money::toMinor(50))
        ->assertJsonPath('data.subtotal', Money::toMajor(2 * Money::toMinor(100) + Money::toMinor(50)))
        ->assertJsonPath('data.shipping_fee_minor', 0)
        ->assertJsonPath('data.total_minor', 2 * Money::toMinor(100) + Money::toMinor(50))
        ->assertJsonCount(2, 'data.sub_orders')
        ->assertJsonPath('data.sub_orders.0.total_minor', 2 * Money::toMinor(100))
        ->assertJsonPath('data.sub_orders.1.total_minor', Money::toMinor(50));

    $orderId = Order::first()->id;

    $this->actingAs($user)->getJson("/api/v1/account/orders/{$orderId}")
        ->assertOk()
        ->assertJsonPath('data.order_number', 'SHK-'.str_pad((string) $orderId, 8, '0', STR_PAD_LEFT))
        ->assertJsonPath('data.sub_orders.0.items.0.product_name', 'بضاعة')
        ->assertJsonPath('data.sub_orders.0.items.0.quantity', 2)
        ->assertJsonPath('data.shipping_address.name', $user->name);

    expect($one->fresh()->stock)->toBe(8)
        ->and($two->fresh()->stock)->toBe(4)
        ->and($user->cart()->exists())->toBeFalse()
        ->and(SubOrder::count())->toBe(2);
});

test('order rejects an empty cart, a foreign address and non-listed methods', function () {
    $user = checkoutUser();
    $other = checkoutUser();
    $foreignAddress = addressFor($other);

    /* سلة فارغة (بلا Idempotency-Key → الطلب يجب أن يكون حاسمًا بقية إلزامية) */
    $this->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $foreignAddress->id,
        'payment_method' => 'cod',
    ])->assertStatus(422);

    $ownAddress = addressFor($user);

    $this->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $ownAddress->id,
        'payment_method' => 'cash',
    ], ['Idempotency-Key' => 'order-rejects-methods'.uniqid()])->assertStatus(422);
});

test('checkout requires an Idempotency-Key and replays it idempotently [2.5.1]', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    $product = checkoutProduct(5, 30);

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 1])->assertStatus(201);

    /* بدون المفتاح ⇒ مرفوض (idempotency:required) */
    $this->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ])->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');

    $key = 'place-order-repeat-'.uniqid();
    $payload = ['address_id' => $address->id, 'payment_method' => 'cod', 'notes' => 'أ'];

    $first = $this->actingAs($user)->postJson('/api/v1/account/orders', $payload, ['Idempotency-Key' => $key])
        ->assertStatus(201);

    /* إعادة نفس المفتاح والمحتوى = إعادة الاستجابة دون طلب ثانٍ */
    $this->actingAs($user)->postJson('/api/v1/account/orders', $payload, ['Idempotency-Key' => $key])
        ->assertStatus(201)
        ->assertJson($first->json());

    expect(Order::count())->toBe(1);

    /* نفس المفتاح بمحتوى مختلف = CONFLICT (409) */
    $this->actingAs($user)->postJson('/api/v1/account/orders', [
        ...$payload,
        'notes' => 'ب',
    ], ['Idempotency-Key' => $key])
        ->assertStatus(409)
        ->assertJsonPath('errors.0.code', 'conflict');

    expect(Order::count())->toBe(1);
});

test('checkout fails atomically when stock runs out', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    $one = checkoutProduct(3, 100);
    $two = checkoutProduct(2, 50);

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $one->id, 'quantity' => 3])->assertStatus(201);
    $this->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $two->id, 'quantity' => 2])->assertStatus(201);

    $two->decrement('stock', 2);

    $this->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'place-order-atomic-'.uniqid()])->assertStatus(409)
        ->assertJsonPath('errors.0.code', 'insufficient_stock');

    expect(Order::count())->toBe(0)
        ->and(SubOrder::count())->toBe(0)
        ->and($one->fresh()->stock)->toBe(3)
        ->and($user->cart()->first()->items()->count())->toBe(2);
});

test('user can only view their own orders', function () {
    $user = checkoutUser();
    $other = checkoutUser();
    $address = addressFor($user);
    $product = checkoutProduct();

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    $this->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'place-order-own-'.uniqid()])->assertStatus(201);

    $orderId = Order::first()->id;

    $this->actingAs($other)->getJson("/api/v1/account/orders/{$orderId}")->assertStatus(403);

    $this->actingAs($other)->getJson('/api/v1/account/orders')
        ->assertOk()
        ->assertJsonCount(0, 'data');
});

test('products or stores that become unavailable fail the checkout cleanly', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    $product = checkoutProduct();

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);

    $product->update(['status' => 'paused']);

    $this->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'wallet',
    ], ['Idempotency-Key' => 'place-order-paused-'.uniqid()])->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');

    expect(Order::count())->toBe(0);

    $product->update(['status' => 'active']);
    $product->store->update(['status' => 'suspended']);

    $this->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'wallet',
    ], ['Idempotency-Key' => 'place-order-store-paused-'.uniqid()])->assertStatus(422);

    expect(Order::count())->toBe(0);
});

test('variants are honored: unit price, attributes snapshot and stock decremented', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    $product = checkoutVariantProduct(variantStock: 3, variantPrice: 150.0);
    $active = ProductVariant::query()->where('product_id', $product->id)->where('is_active', true)->first();

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
        'variant_id' => $active->id,
        'quantity' => 2,
    ])->assertStatus(201);

    $this->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'place-order-variant-'.uniqid()])->assertStatus(201)
        ->assertJsonPath('data.total_minor', 2 * Money::toMinor(150))
        ->assertJsonPath('data.sub_orders.0.items.0.product_variant_id', $active->id)
        ->assertJsonPath('data.sub_orders.0.items.0.unit_price_minor', Money::toMinor(150))
        ->assertJsonPath('data.sub_orders.0.items.0.quantity', 2)
        ->assertJsonPath('data.sub_orders.0.items.0.variant_attributes.size', 'M')
        ->assertJsonPath('data.sub_orders.0.items.0.currency', 'KWD');

    expect($active->fresh()->stock)->toBe(1)
        ->and($product->fresh()->sold_count)->toBe(2);
});

test('merchant manages own sub-orders with valid transitions and full history + auditability', function () {
    [$merchant, $store] = checkoutMerchantWithStore();
    $customer = checkoutUser();
    $address = addressFor($customer);

    $product = $store->products()->create([
        'name' => 'سلعة التاجر',
        'slug' => 'merchant-goods-'.uniqid(),
        'price_minor' => Money::toMinor(120),
        'stock' => 20,
        'status' => 'active',
    ]);

    $this->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 2])->assertStatus(201);
    $this->actingAs($customer)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'place-order-merchant-'.uniqid()])->assertStatus(201);

    $subId = $this->actingAs($merchant)->getJson('/api/v1/account/store/orders')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->json('data.0.id');

    /* التاجر يرى بالتفاصيل */
    $this->actingAs($merchant)->getJson("/api/v1/account/store/orders/{$subId}")
        ->assertOk()
        ->assertJsonPath('data.items.0.product_name', 'سلعة التاجر');

    /* عزل المتاجر: رجل خارجي (تاجر آخر أو مستخدم) لا يرى ولا ينتقل */
    $outsider = checkoutUser();
    $this->actingAs($outsider)->getJson("/api/v1/account/store/orders/{$subId}")->assertStatus(403);
    $this->actingAs($outsider)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => 'processing'])
        ->assertStatus(403);

    /* انتقال صحيح حصري للتاجر */
    foreach (['paid', 'processing', 'shipped', 'delivered'] as $status) {
        $this->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => $status])
            ->assertOk()
            ->assertJsonPath('data.status', $status);
    }

    /* انتقال غير مسموح (delivered → processing) = CONFLICT بلا كتابة سجل */
    $this->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => 'processing'])
        ->assertStatus(409)
        ->assertJsonPath('errors.0.code', 'conflict');

    /* السجل: افتتاحي + 4 انتقالات + Audit لكل انتقال */
    expect(OrderStatusHistory::where('sub_order_id', $subId)->count())->toBe(5)
        ->and(OrderStatusHistory::where('sub_order_id', $subId)->orderBy('id')->get()->pluck('to_status.value')->all())
        ->toBe(['pending_payment', 'paid', 'processing', 'shipped', 'delivered'])
        ->and(AuditLog::where('action', 'order.status_changed')->count())->toBe(4);

    /* الستاف له صلاحية الإدارة */
    $staff = User::factory()->create();
    StoreMember::create(['store_id' => $store->id, 'user_id' => $staff->id, 'role' => 'staff']);

    $this->actingAs($staff)->getJson("/api/v1/account/store/orders/{$subId}")->assertOk();
});
