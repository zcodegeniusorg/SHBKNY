<?php

use App\Domain\Users\Models\UserAddress;
use App\Models\OrderStatusHistory;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function timelineAddress(User $user): UserAddress
{
    return $user->addresses()->create([
        'label' => 'home',
        'name' => $user->name,
        'phone' => '1000000000',
        'address_line1' => 'شارع السجل',
        'city' => 'القاهرة',
        'country' => 'EG',
        'is_default' => true,
    ]);
}

/** @return array{0: User, 1: Store, 2: int} تاجر ومتجره ومعرّف منتج نشط. */
function timelineMerchant(string $label): array
{
    $merchant = User::factory()->create();
    $store = Store::create([
        'user_id' => $merchant->id,
        'name' => 'متجر '.$label,
        'slug' => 'timeline-store-'.$label.'-'.uniqid(),
        'status' => 'active',
    ]);
    $product = $store->products()->create([
        'name' => 'سلعة '.$label,
        'slug' => 'timeline-goods-'.$label.'-'.uniqid(),
        'price_minor' => Money::toMinor(100),
        'stock' => 20,
        'status' => 'active',
    ]);

    return [$merchant, $store, $product->id];
}

/** يضع الطلب بمنتجات كل المتاجر المُمرَّرة ويعيد معرّف الطلب. */
function timelinePlace(User $customer, int ...$productIds): int
{
    foreach ($productIds as $productId) {
        test()->actingAs($customer)->postJson('/api/v1/account/cart/items', ['product_id' => $productId, 'quantity' => 1])->assertStatus(201);
    }

    return test()->actingAs($customer)->postJson('/api/v1/account/orders', [
        'address_id' => timelineAddress($customer)->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'timeline-place-'.uniqid()])->assertStatus(201)->json('data.id');
}

function timelineSubId(User $merchant): int
{
    return test()->actingAs($merchant)->getJson('/api/v1/account/store/orders')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->json('data.0.id');
}

function timelineTransition(User $merchant, int $subId, string $status, ?string $note = null): void
{
    test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", array_filter([
        'status' => $status,
        'note' => $note,
    ]))->assertOk();
}

test('customer order detail returns the full timeline oldest first with role-only actors', function () {
    [$merchantA, , $productA] = timelineMerchant('a');
    [$merchantB, , $productB] = timelineMerchant('b');
    $customer = User::factory()->create();

    $orderId = timelinePlace($customer, $productA, $productB);
    $subA = timelineSubId($merchantA);
    $subB = timelineSubId($merchantB);

    timelineTransition($merchantA, $subA, 'paid', 'استلمنا الدفعة');
    timelineTransition($merchantB, $subB, 'paid');

    /* فاعل خارج العميل والتاجر (مثل مشرف) يظهر «admin». */
    $adminActor = User::factory()->create();
    OrderStatusHistory::create([
        'order_id' => $orderId,
        'sub_order_id' => $subB,
        'from_status' => 'paid',
        'to_status' => 'processing',
        'actor_type' => $adminActor->getMorphClass(),
        'actor_id' => $adminActor->id,
        'note' => 'تدخل الإدارة',
    ]);

    $response = $this->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")->assertOk();
    $history = collect($response->json('data.status_history'));

    /* الأقدم أولًا: المعرّفات تصاعدية */
    expect($history->pluck('id')->all())->toBe($history->pluck('id')->sort()->values()->all());

    /* الإنشاء: صفّان فرعيان + صف الأب، كلها بلا فاعل → system */
    $placement = $history->whereNull('from_status');
    expect($placement)->toHaveCount(3)
        ->and($placement->pluck('actor')->unique()->all())->toBe(['system'])
        ->and($placement->pluck('to_status')->unique()->all())->toBe(['pending_payment'])
        ->and($placement->whereNull('sub_order_id'))->toHaveCount(1);

    $paidA = $history->first(fn (array $row) => $row['sub_order_id'] === $subA && $row['to_status'] === 'paid');
    expect($paidA['actor'])->toBe('merchant')
        ->and($paidA['note'])->toBe('استلمنا الدفعة')
        ->and($paidA['from_status'])->toBe('pending_payment');

    /* صف الأب المشتق (sub_order_id = null) كُتب بفاعل التاجر الذي حرّك الفرعي → merchant */
    $parentPaid = $history->first(fn (array $row) => $row['sub_order_id'] === null && $row['to_status'] === 'paid');
    expect($parentPaid['actor'])->toBe('merchant')
        ->and($parentPaid['note'])->toBeNull();

    expect($history->last()['actor'])->toBe('admin')
        ->and($history->last()['note'])->toBe('تدخل الإدارة');

    $payload = $response->getContent();
    expect($payload)->not->toContain('actor_id')->and($payload)->not->toContain('actor_type');

    expect(array_keys($history->first()))->toBe(['id', 'sub_order_id', 'from_status', 'to_status', 'actor', 'note', 'created_at']);

    /* اسم المتجر متاح في الطلبات الفرعية لتمييز صفوف السجل */
    expect(collect($response->json('data.sub_orders'))->pluck('store.name')->all())->toContain('متجر a');
});

test('customer cancel and dispute rows carry the customer role', function () {
    [, , $product] = timelineMerchant('c');
    $customer = User::factory()->create();

    $cancelledOrder = timelinePlace($customer, $product);

    $this->actingAs($customer)->postJson("/api/v1/account/orders/{$cancelledOrder}/cancel", [], ['Idempotency-Key' => 'timeline-cancel-'.uniqid()])->assertOk();

    $cancelRows = collect($this->actingAs($customer)->getJson("/api/v1/account/orders/{$cancelledOrder}")->json('data.status_history'))
        ->where('to_status', 'cancelled');

    /* صف الفرعي + صف الأب المشتق، وكلاهما بفاعل العميل */
    expect($cancelRows)->toHaveCount(2)
        ->and($cancelRows->pluck('actor')->unique()->all())->toBe(['customer'])
        ->and($cancelRows->whereNotNull('sub_order_id')->first()['note'])->toBe('أُلغي بطلب العميل');

    [$merchantD, , $productD] = timelineMerchant('d');
    $disputedOrder = timelinePlace($customer, $productD);
    $subId = timelineSubId($merchantD);
    foreach (['paid', 'processing', 'shipped', 'delivered'] as $status) {
        timelineTransition($merchantD, $subId, $status);
    }

    $this->actingAs($customer)->postJson("/api/v1/account/orders/{$disputedOrder}/dispute", ['note' => 'البضاعة تالفة'], ['Idempotency-Key' => 'timeline-dispute-'.uniqid()])->assertOk();

    $disputeRows = collect($this->actingAs($customer)->getJson("/api/v1/account/orders/{$disputedOrder}")->json('data.status_history'))
        ->where('to_status', 'disputed');

    expect($disputeRows->pluck('actor')->unique()->all())->toBe(['customer'])
        ->and($disputeRows->whereNotNull('sub_order_id')->first()['note'])->toBe('البضاعة تالفة');

    /* والتاجر يرى صف النزاع بدور العميل في سجل طلبه الفرعي */
    $merchantHistory = collect($this->actingAs($merchantD)->getJson("/api/v1/account/store/orders/{$subId}")->json('data.status_history'));
    expect($merchantHistory->last()['to_status'])->toBe('disputed')
        ->and($merchantHistory->last()['actor'])->toBe('customer');
});

test('merchant sub-order detail exposes only its own sub-order rows', function () {
    [$merchantA, , $productA] = timelineMerchant('e');
    [$merchantB, , $productB] = timelineMerchant('f');
    $customer = User::factory()->create();

    timelinePlace($customer, $productA, $productB);
    $subA = timelineSubId($merchantA);
    $subB = timelineSubId($merchantB);

    timelineTransition($merchantA, $subA, 'paid', 'ملاحظة المتجر الأول');
    timelineTransition($merchantB, $subB, 'paid', 'ملاحظة المتجر الثاني');

    $response = $this->actingAs($merchantA)->getJson("/api/v1/account/store/orders/{$subA}")->assertOk();
    $history = collect($response->json('data.status_history'));

    expect($history)->toHaveCount(2)
        ->and($history->pluck('sub_order_id')->unique()->all())->toBe([$subA])
        ->and($history->pluck('to_status')->all())->toBe(['pending_payment', 'paid'])
        ->and($history->pluck('actor')->all())->toBe(['system', 'merchant'])
        ->and($history->last()['note'])->toBe('ملاحظة المتجر الأول');

    $payload = $response->getContent();
    expect($payload)->not->toContain('ملاحظة المتجر الثاني')
        ->and($payload)->not->toContain('actor_id')
        ->and($payload)->not->toContain('actor_type');
});

test('customer order detail with status history satisfies the OpenAPI contract', function () {
    [$merchant, , $product] = timelineMerchant('g');
    $customer = User::factory()->create();

    $orderId = timelinePlace($customer, $product);
    timelineTransition($merchant, timelineSubId($merchant), 'paid', 'تم');

    $response = $this->actingAs($customer)->getJson("/api/v1/account/orders/{$orderId}")->assertOk();

    ApiContract::assertValid($response);
});

test('merchant sub-order detail with status history satisfies the OpenAPI contract', function () {
    [$merchant, , $product] = timelineMerchant('h');
    $customer = User::factory()->create();

    timelinePlace($customer, $product);
    $subId = timelineSubId($merchant);
    timelineTransition($merchant, $subId, 'paid', 'تم');

    $response = $this->actingAs($merchant)->getJson("/api/v1/account/store/orders/{$subId}")->assertOk();

    ApiContract::assertValid($response);
});
