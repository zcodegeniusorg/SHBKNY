<?php

use App\Domain\Users\Models\UserAddress;
use App\Models\OrderStatusHistory;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function reconciliationMerchantWithStore(): array
{
    $merchant = User::factory()->create();
    $store = Store::create([
        'user_id' => $merchant->id,
        'name' => 'متجر التوافق',
        'slug' => 'reconciliation-store-'.uniqid(),
        'status' => 'active',
    ]);

    return [$merchant, $store];
}

function reconciliationCustomer(): User
{
    return User::factory()->create();
}

function reconciliationAddress(User $user): UserAddress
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

function reconciliationSubOrder(User $merchant): int
{
    return test()->actingAs($merchant)->getJson('/api/v1/account/store/orders')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->json('data.0.id');
}

function reconciliationTransition(User $merchant, int $subId, string $status): void
{
    test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => $status])
        ->assertOk();
}

test('single-store order inherits merchant sub-order transitions and rolls up payment toward the customer', function () {
    [$merchant, $store] = reconciliationMerchantWithStore();
    $customer = reconciliationCustomer();
    $address = reconciliationAddress($customer);

    $product = $store->products()->create([
        'name' => 'سلعة التوافق',
        'slug' => 'reconciliation-goods-'.uniqid(),
        'price_minor' => Money::toMinor(120),
        'stock' => 20,
        'status' => 'active',
    ]);

    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 1])->assertStatus(201);

    $orderId = test()->actingAs($customer)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'reconcile-place-'.uniqid()])->assertStatus(201)->json('data.id');

    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")
        ->assertJsonPath('data.status', 'pending_payment')
        ->assertJsonPath('data.payment_status', 'unpaid');

    $subId = reconciliationSubOrder($merchant);

    /* مدفوع → الطلب الأب يرث + حالة الدفع ترتقي */
    test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => 'paid'])
        ->assertOk()
        ->assertJsonPath('data.status', 'paid')
        ->assertJsonPath('data.payment_status', 'paid');

    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")
        ->assertJsonPath('data.status', 'paid')
        ->assertJsonPath('data.payment_status', 'paid')
        ->assertJsonPath('data.sub_orders.0.status', 'paid');

    /* جاري التجهيز → يورَّث للعميل */
    test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => 'processing'])->assertOk();

    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")
        ->assertJsonPath('data.status', 'processing')
        ->assertJsonPath('data.sub_orders.0.status', 'processing');

    /* سجل مشتق للطلب الأب: افتتاحي (بترتيب الإنشاء) + انتقالان يعكسان حالة الفرعي — دون Audit للافتراق عن إجراء التاجر */
    $derivedHistory = OrderStatusHistory::where('order_id', $orderId)->whereNull('sub_order_id')->orderBy('id')->get();

    expect($derivedHistory->pluck('from_status.value')->all())
        ->toBe([null, 'pending_payment', 'paid'])
        ->and($derivedHistory->pluck('to_status.value')->all())
        ->toBe(['pending_payment', 'paid', 'processing']);
});

test('multi-store order status follows the least progressed active sub-order', function () {
    [$merchantA, $storeA] = reconciliationMerchantWithStore();
    [$merchantB, $storeB] = reconciliationMerchantWithStore();
    $customer = reconciliationCustomer();
    $address = reconciliationAddress($customer);

    $productA = $storeA->products()->create([
        'name' => 'سلعة المتجر الأول',
        'slug' => 'reconciliation-store-a-'.uniqid(),
        'price_minor' => Money::toMinor(100),
        'stock' => 20,
        'status' => 'active',
    ]);
    $productB = $storeB->products()->create([
        'name' => 'سلعة المتجر الثاني',
        'slug' => 'reconciliation-store-b-'.uniqid(),
        'price_minor' => Money::toMinor(200),
        'stock' => 20,
        'status' => 'active',
    ]);

    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $productA->id, 'quantity' => 1])->assertStatus(201);
    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $productB->id, 'quantity' => 1])->assertStatus(201);

    $orderId = test()->actingAs($customer)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'reconcile-multi-'.uniqid()])->assertStatus(201)->json('data.id');

    $subA = reconciliationSubOrder($merchantA);
    $subB = reconciliationSubOrder($merchantB);

    $customerStatus = fn (): string => test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")->assertOk()->json('data.status');

    /* كلاهما مدفوع → الطلب مدفوع */
    reconciliationTransition($merchantA, $subA, 'paid');
    reconciliationTransition($merchantB, $subB, 'paid');
    expect($customerStatus())->toBe('paid');

    /* A يتقدم وبقي B مدفوعًا → الأقل تقدمًا (paid) */
    reconciliationTransition($merchantA, $subA, 'processing');
    expect($customerStatus())->toBe('paid');

    /* B يلتحق → processing */
    reconciliationTransition($merchantB, $subB, 'processing');
    expect($customerStatus())->toBe('processing');

    /* A يشحن وبقي B قيد التجهيز → processing */
    reconciliationTransition($merchantA, $subA, 'shipped');
    expect($customerStatus())->toBe('processing');

    /* B يشحن → shipped */
    reconciliationTransition($merchantB, $subB, 'shipped');
    expect($customerStatus())->toBe('shipped');

    /* A يُسلَّم وبقي B مشحونًا → shipped */
    reconciliationTransition($merchantA, $subA, 'delivered');
    expect($customerStatus())->toBe('shipped');

    /* B يُسلَّم → delivered */
    reconciliationTransition($merchantB, $subB, 'delivered');
    expect($customerStatus())->toBe('delivered');
});

test('cancelled sub-orders are ignored while active ones remain and drive cancellation when all cancel', function () {
    [$merchantA, $storeA] = reconciliationMerchantWithStore();
    [$merchantB, $storeB] = reconciliationMerchantWithStore();
    $customer = reconciliationCustomer();
    $address = reconciliationAddress($customer);

    $productA = $storeA->products()->create([
        'name' => 'سلعة المتجر الأول',
        'slug' => 'reconciliation-cancel-a-'.uniqid(),
        'price_minor' => Money::toMinor(100),
        'stock' => 20,
        'status' => 'active',
    ]);
    $productB = $storeB->products()->create([
        'name' => 'سلعة المتجر الثاني',
        'slug' => 'reconciliation-cancel-b-'.uniqid(),
        'price_minor' => Money::toMinor(200),
        'stock' => 20,
        'status' => 'active',
    ]);

    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $productA->id, 'quantity' => 1])->assertStatus(201);
    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $productB->id, 'quantity' => 1])->assertStatus(201);

    $orderId = test()->actingAs($customer)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'reconcile-cancel-'.uniqid()])->assertStatus(201)->json('data.id');

    $subA = reconciliationSubOrder($merchantA);
    $subB = reconciliationSubOrder($merchantB);

    reconciliationTransition($merchantA, $subA, 'paid');
    reconciliationTransition($merchantB, $subB, 'paid');

    /* B يلغي وبقي A نشطًا → الطلب يتابع A */
    reconciliationTransition($merchantB, $subB, 'cancelled');
    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")->assertJsonPath('data.status', 'paid');

    reconciliationTransition($merchantA, $subA, 'processing');
    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")->assertJsonPath('data.status', 'processing');

    /* A يلغي أيضًا → الطلب ملغي */
    reconciliationTransition($merchantA, $subA, 'cancelled');
    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")->assertJsonPath('data.status', 'cancelled');
});

test('cod sub-order becomes paid at delivery or completion and rolls up to the order', function () {
    [$merchant, $store] = reconciliationMerchantWithStore();
    $customer = reconciliationCustomer();
    $address = reconciliationAddress($customer);

    $product = $store->products()->create([
        'name' => 'سلعة الدفع عند الاستلام',
        'slug' => 'reconciliation-cod-'.uniqid(),
        'price_minor' => Money::toMinor(80),
        'stock' => 20,
        'status' => 'active',
    ]);

    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 1])->assertStatus(201);

    $orderId = test()->actingAs($customer)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'reconcile-cod-'.uniqid()])->assertStatus(201)->json('data.id');

    $subId = reconciliationSubOrder($merchant);

    /* الوصول للتسليم: قبلها غير مدفوع، عند التسليم يُتحصَّل الدفع */
    reconciliationTransition($merchant, $subId, 'paid');
    reconciliationTransition($merchant, $subId, 'processing');
    reconciliationTransition($merchant, $subId, 'shipped');

    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")
        ->assertJsonPath('data.payment_status', 'paid');

    reconciliationTransition($merchant, $subId, 'delivered');
    test()->actingAs($merchant)->getJson("/api/v1/account/store/orders/{$subId}")
        ->assertJsonPath('data.status', 'delivered')
        ->assertJsonPath('data.payment_status', 'paid');

    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")
        ->assertJsonPath('data.status', 'delivered')
        ->assertJsonPath('data.payment_status', 'paid');

    reconciliationTransition($merchant, $subId, 'completed');
    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")
        ->assertJsonPath('data.status', 'completed')
        ->assertJsonPath('data.payment_status', 'paid')
        ->assertJsonPath('data.sub_orders.0.payment_status', 'paid');
});

test('refunding a sub-order restores stock and rolls order payment back to refunded', function () {
    [$merchant, $store] = reconciliationMerchantWithStore();
    $customer = reconciliationCustomer();
    $address = reconciliationAddress($customer);

    $product = $store->products()->create([
        'name' => 'سلعة الاسترداد',
        'slug' => 'reconciliation-refund-'.uniqid(),
        'price_minor' => Money::toMinor(90),
        'stock' => 5,
        'status' => 'active',
    ]);

    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 2])->assertStatus(201);

    $orderId = test()->actingAs($customer)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'reconcile-refund-'.uniqid()])->assertStatus(201)->json('data.id');

    expect($product->fresh()->stock)->toBe(3);

    $subId = reconciliationSubOrder($merchant);

    reconciliationTransition($merchant, $subId, 'paid');
    reconciliationTransition($merchant, $subId, 'refunded');

    expect($product->fresh()->stock)->toBe(5)
        ->and($product->fresh()->sold_count)->toBe(0);

    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")
        ->assertJsonPath('data.status', 'refunded')
        ->assertJsonPath('data.payment_status', 'refunded')
        ->assertJsonPath('data.sub_orders.0.status', 'refunded')
        ->assertJsonPath('data.sub_orders.0.payment_status', 'refunded');
});

test('partial refund across stores surfaces partially_refunded while status follows the active branch', function () {
    [$merchantA, $storeA] = reconciliationMerchantWithStore();
    [$merchantB, $storeB] = reconciliationMerchantWithStore();
    $customer = reconciliationCustomer();
    $address = reconciliationAddress($customer);

    $productA = $storeA->products()->create([
        'name' => 'سلعة الفروع الأولى',
        'slug' => 'reconciliation-partial-a-'.uniqid(),
        'price_minor' => Money::toMinor(100),
        'stock' => 4,
        'status' => 'active',
    ]);
    $productB = $storeB->products()->create([
        'name' => 'سلعة الفروع الثانية',
        'slug' => 'reconciliation-partial-b-'.uniqid(),
        'price_minor' => Money::toMinor(200),
        'stock' => 4,
        'status' => 'active',
    ]);

    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $productA->id, 'quantity' => 1])->assertStatus(201);
    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $productB->id, 'quantity' => 1])->assertStatus(201);

    $orderId = test()->actingAs($customer)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'reconcile-partial-'.uniqid()])->assertStatus(201)->json('data.id');

    $subA = reconciliationSubOrder($merchantA);
    $subB = reconciliationSubOrder($merchantB);

    reconciliationTransition($merchantA, $subA, 'paid');
    reconciliationTransition($merchantB, $subB, 'paid');
    reconciliationTransition($merchantA, $subA, 'processing');
    reconciliationTransition($merchantB, $subB, 'refunded');

    expect($productB->fresh()->stock)->toBe(4)
        ->and($productB->fresh()->sold_count)->toBe(0);

    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")
        ->assertJsonPath('data.status', 'processing')
        ->assertJsonPath('data.payment_status', 'partially_refunded');
});

test('a disputed delivered sub-order surfaces disputed on the parent order', function () {
    [$merchant, $store] = reconciliationMerchantWithStore();
    $customer = reconciliationCustomer();
    $address = reconciliationAddress($customer);

    $product = $store->products()->create([
        'name' => 'سلعة النزاع',
        'slug' => 'reconciliation-disputed-'.uniqid(),
        'price_minor' => Money::toMinor(150),
        'stock' => 6,
        'status' => 'active',
    ]);

    test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 1])->assertStatus(201);

    $orderId = test()->actingAs($customer)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'reconcile-disputed-'.uniqid()])->assertStatus(201)->json('data.id');

    $subId = reconciliationSubOrder($merchant);

    reconciliationTransition($merchant, $subId, 'paid');
    reconciliationTransition($merchant, $subId, 'processing');
    reconciliationTransition($merchant, $subId, 'shipped');
    reconciliationTransition($merchant, $subId, 'delivered');

    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")->assertJsonPath('data.status', 'delivered');

    reconciliationTransition($merchant, $subId, 'disputed');

    test()->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")->assertJsonPath('data.status', 'disputed');
});
