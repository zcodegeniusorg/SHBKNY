<?php

use App\Domain\Billing\Services\InvoiceService;
use App\Models\CreditNote;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\ReturnRequest;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function retProduct(\App\Models\Store $store, float $price = 100, int $stock = 10): \App\Models\Product
{
    return $store->products()->create([
        'name' => 'بضاعة مرتجع',
        'slug' => 'ret-goods-'.uniqid(),
        'price_minor' => Money::toMinor($price),
        'stock' => $stock,
        'status' => 'active',
    ]);
}

test('customer can create a return request on a delivered order', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [$merchant, $store] = checkoutMerchantWithStore();
    $product = retProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'ret-create-'.uniqid()])->assertStatus(201);

    $subId = $res->json('data.sub_orders.0.id');
    $orderId = $res->json('data.id');

    // move to delivered
    foreach (['processing', 'shipped', 'delivered'] as $st) {
        test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => $st])->assertOk();
    }

    $orderItem = \App\Models\OrderItem::query()->where('sub_order_id', $subId)->first();

    $rr = test()->actingAs($user)->postJson('/api/v1/account/returns', [
        'order_id' => $orderId,
        'sub_order_id' => $subId,
        'type' => 'return',
        'reason' => 'لا أحتاجه',
        'items' => [['order_item_id' => $orderItem->id, 'quantity' => 1]],
    ])->assertStatus(201);

    expect($rr->json('data.status'))->toBe('requested')
        ->and($rr->json('data.type'))->toBe('return')
        ->and($rr->json('data.items.0.quantity'))->toBe(1);
});

test('merchant approving a partial refund restores stock, credits customer, issues credit note', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [$merchant, $store] = checkoutMerchantWithStore();
    $product = retProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 2])->assertStatus(201);
    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'ret-partial-'.uniqid()])->assertStatus(201);

    $subId = $res->json('data.sub_orders.0.id');
    $orderId = $res->json('data.id');

    foreach (['processing', 'shipped', 'delivered'] as $st) {
        test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => $st])->assertOk();
    }

    $stockBefore = $product->fresh()->stock;

    $orderItem = \App\Models\OrderItem::query()->where('sub_order_id', $subId)->first();
    $rrRes = test()->actingAs($user)->postJson('/api/v1/account/returns', [
        'order_id' => $orderId,
        'sub_order_id' => $subId,
        'type' => 'return',
        'reason' => 'جزئي',
        'items' => [['order_item_id' => $orderItem->id, 'quantity' => 1]],
    ])->assertStatus(201);

    $rrId = $rrRes->json('data.id');

    // merchant approves partial refund for 1 unit (50% of 200 total → 100)
    test()->actingAs($merchant)->postJson("/api/v1/account/store/returns/{$rrId}/approve", [
        'refund_amount_minor' => Money::toMinor(100),
        'note' => 'موافق جزئي',
    ])->assertOk();

    $rr = ReturnRequest::query()->find($rrId);
    expect($rr->status)->toBe('completed')
        ->and($rr->refund_amount_minor)->toBe(Money::toMinor(100));

    // stock restored for 1 unit
    expect($product->fresh()->stock)->toBe($stockBefore + 1);

    // credit note issued
    expect(CreditNote::query()->where('sub_order_id', $subId)->count())->toBe(1);

    // customer wallet credited
    expect(\App\Domain\Finance\Services\LedgerService::balance(\App\Support\Commerce\LedgerAccount::Customer, $user))
        ->toBe(Money::toMinor(100));
});

test('merchant can reject a return request', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [$merchant, $store] = checkoutMerchantWithStore();
    $product = retProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'ret-rej-'.uniqid()])->assertStatus(201);

    $subId = $res->json('data.sub_orders.0.id');
    $orderId = $res->json('data.id');

    foreach (['processing', 'shipped', 'delivered'] as $st) {
        test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => $st])->assertOk();
    }

    $orderItem = \App\Models\OrderItem::query()->where('sub_order_id', $subId)->first();
    $rrRes = test()->actingAs($user)->postJson('/api/v1/account/returns', [
        'order_id' => $orderId,
        'sub_order_id' => $subId,
        'type' => 'return',
        'items' => [['order_item_id' => $orderItem->id, 'quantity' => 1]],
    ])->assertStatus(201);

    test()->actingAs($merchant)->postJson("/api/v1/account/store/returns/{$rrRes->json('data.id')}/reject", [
        'note' => 'غير مؤهل',
    ])->assertOk();

    $rr = ReturnRequest::query()->find($rrRes->json('data.id'));
    expect($rr->status)->toBe('rejected');
});

test('customer can cancel a requested return', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [$merchant, $store] = checkoutMerchantWithStore();
    $product = retProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'ret-cancel-'.uniqid()])->assertStatus(201);

    $subId = $res->json('data.sub_orders.0.id');
    $orderId = $res->json('data.id');

    foreach (['processing', 'shipped', 'delivered'] as $st) {
        test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => $st])->assertOk();
    }

    $orderItem = \App\Models\OrderItem::query()->where('sub_order_id', $subId)->first();
    $rrRes = test()->actingAs($user)->postJson('/api/v1/account/returns', [
        'order_id' => $orderId,
        'sub_order_id' => $subId,
        'type' => 'return',
        'items' => [['order_item_id' => $orderItem->id, 'quantity' => 1]],
    ])->assertStatus(201);

    test()->actingAs($user)->postJson("/api/v1/account/returns/{$rrRes->json('data.id')}/cancel")->assertOk();
    $rr = ReturnRequest::query()->find($rrRes->json('data.id'));
    expect($rr->status)->toBe('cancelled');
});

test('full return transitions sub to refunded and issues full credit note', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [$merchant, $store] = checkoutMerchantWithStore();
    $product = retProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'ret-full-'.uniqid()])->assertStatus(201);

    $subId = $res->json('data.sub_orders.0.id');
    $orderId = $res->json('data.id');

    foreach (['processing', 'shipped', 'delivered'] as $st) {
        test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => $st])->assertOk();
    }

    $orderItem = \App\Models\OrderItem::query()->where('sub_order_id', $subId)->first();
    $rrRes = test()->actingAs($user)->postJson('/api/v1/account/returns', [
        'order_id' => $orderId,
        'sub_order_id' => $subId,
        'type' => 'return',
        'items' => [['order_item_id' => $orderItem->id, 'quantity' => 1]],
    ])->assertStatus(201);

    test()->actingAs($merchant)->postJson("/api/v1/account/store/returns/{$rrRes->json('data.id')}/approve", [
        'refund_amount_minor' => Money::toMinor(100),
        'note' => 'استرداد كامل',
    ])->assertOk();

    $sub = SubOrder::query()->find($subId);
    expect($sub->status->value)->toBe(OrderStatus::Refunded->value)
        ->and(CreditNote::query()->where('sub_order_id', $subId)->count())->toBe(1);
});

test('non-merchant cannot approve a return (403)', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [$merchant, $store] = checkoutMerchantWithStore();
    $product = retProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'ret-perm-'.uniqid()])->assertStatus(201);

    $subId = $res->json('data.sub_orders.0.id');
    $orderId = $res->json('data.id');

    foreach (['processing', 'shipped', 'delivered'] as $st) {
        test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => $st])->assertOk();
    }

    $orderItem = \App\Models\OrderItem::query()->where('sub_order_id', $subId)->first();
    $rrRes = test()->actingAs($user)->postJson('/api/v1/account/returns', [
        'order_id' => $orderId,
        'sub_order_id' => $subId,
        'type' => 'return',
        'items' => [['order_item_id' => $orderItem->id, 'quantity' => 1]],
    ])->assertStatus(201);

    test()->actingAs($user)->postJson("/api/v1/account/store/returns/{$rrRes->json('data.id')}/approve", [
        'refund_amount_minor' => Money::toMinor(100),
    ])->assertStatus(403);
});
