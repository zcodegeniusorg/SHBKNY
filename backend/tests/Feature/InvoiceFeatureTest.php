<?php

use App\Domain\Billing\Services\InvoiceService;
use App\Models\CreditNote;
use App\Models\Invoice;
use App\Models\Product;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\PaymentStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function invProduct(Store $store, float $price = 100, int $stock = 10): Product
{
    return $store->products()->create([
        'name' => 'بضاعة فاتورة',
        'slug' => 'inv-goods-'.uniqid(),
        'price_minor' => Money::toMinor($price),
        'stock' => $stock,
        'status' => 'active',
    ]);
}

test('card payment issues an invoice for the paid sub-order', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [$merchant, $store] = checkoutMerchantWithStore();
    $product = invProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);

    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'inv-card-'.uniqid()])->assertStatus(201);

    $orderId = $res->json('data.id');
    $subId = $res->json('data.sub_orders.0.id');

    $invoice = Invoice::query()->where('sub_order_id', $subId)->first();
    expect($invoice)->not->toBeNull()
        ->and($invoice->number)->toMatch('/^INV-\d{4}-\d{6}$/')
        ->and($invoice->store_id)->toBe($store->id)
        ->and($invoice->total_minor)->toBe(Money::toMinor(100))
        ->and($invoice->items)->toHaveCount(1)
        ->and($invoice->issued_at)->not->toBeNull();

    $detail = test()->actingAs($user)->getJson("/api/v1/account/orders/{$orderId}")->assertOk();
    expect($detail->json('data.sub_orders.0.invoice.number'))->toBe($invoice->number);
});

test('invoice issuance is idempotent (no duplicate per sub-order)', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [, $store] = checkoutMerchantWithStore();
    $product = invProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'inv-idem-'.uniqid()])->assertStatus(201);

    $subId = SubOrder::query()->first()->id;
    $first = Invoice::query()->where('sub_order_id', $subId)->first();

    $again = InvoiceService::issueForSubOrder(SubOrder::query()->find($subId));
    expect($again->id)->toBe($first->id)
        ->and(Invoice::query()->where('sub_order_id', $subId)->count())->toBe(1);
});

test('customer can list and download their own invoice as PDF', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [, $store] = checkoutMerchantWithStore();
    $product = invProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'inv-dl-'.uniqid()])->assertStatus(201);

    $invoice = Invoice::query()->first();

    test()->actingAs($user)->getJson('/api/v1/account/invoices')
        ->assertOk()
        ->assertJsonPath('data.0.id', $invoice->id);

    $pdf = test()->actingAs($user)->get("/api/v1/account/invoices/{$invoice->id}/pdf");
    $pdf->assertOk()
        ->assertHeader('content-type', 'application/pdf');
    expect(substr($pdf->getContent(), 0, 4))->toBe('%PDF');
});

test('customer cannot access another user invoice (403)', function () {
    $userA = checkoutUser();
    $userB = checkoutUser();
    $address = addressFor($userA);
    [, $store] = checkoutMerchantWithStore();
    $product = invProduct($store, 100);

    test()->actingAs($userA)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    test()->actingAs($userA)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'inv-iso-'.uniqid()])->assertStatus(201);

    $invoice = Invoice::query()->first();

    test()->actingAs($userB)->getJson("/api/v1/account/invoices/{$invoice->id}")->assertStatus(403);
    test()->actingAs($userB)->get("/api/v1/account/invoices/{$invoice->id}/pdf")->assertStatus(403);
});

test('cod delivery issues an invoice for the sub-order', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [$merchant, $store] = checkoutMerchantWithStore();
    $product = invProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'inv-cod-'.uniqid()])->assertStatus(201);

    $subId = $res->json('data.sub_orders.0.id');
    // COD: الفاتورة تصدر عند الطلب (غير مدفوعة).
    expect(Invoice::query()->where('sub_order_id', $subId)->count())->toBe(1)
        ->and(Invoice::query()->where('sub_order_id', $subId)->first()->payment_status)->toBe('unpaid');

    // COD: simulate a sub that reached shipped without an explicit paid step.
    $sub = SubOrder::query()->find($subId);
    $sub->update(['status' => OrderStatus::Shipped->value, 'payment_status' => PaymentStatus::Unpaid->value]);

    test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => 'delivered'])->assertOk();

    $invoice = Invoice::query()->where('sub_order_id', $subId)->first();
    expect($invoice)->not->toBeNull()
        ->and($invoice->payment_method)->toBe('cod')
        ->and($invoice->payment_status)->toBe('paid');
});

test('refunding a paid sub-order issues a credit note (idempotent)', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [$merchant, $store] = checkoutMerchantWithStore();
    $product = invProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'inv-ref-'.uniqid()])->assertStatus(201);

    $subId = SubOrder::query()->first()->id;

    test()->actingAs($merchant)->postJson("/api/v1/account/store/orders/{$subId}/transition", ['status' => 'refunded'])->assertOk();

    $note = CreditNote::query()->where('sub_order_id', $subId)->first();
    expect($note)->not->toBeNull()
        ->and($note->number)->toMatch('/^CN-\d{4}-\d{6}$/')
        ->and($note->amount_minor)->toBe(Money::toMinor(100))
        ->and($note->idempotency_key)->toBe('refund_full_'.$subId);

    InvoiceService::issueCreditNoteForRefund(SubOrder::query()->find($subId));
    expect(CreditNote::query()->where('sub_order_id', $subId)->count())->toBe(1);

    $pdf = test()->actingAs($user)->get("/api/v1/account/credit-notes/{$note->id}/pdf");
    $pdf->assertOk()->assertHeader('content-type', 'application/pdf');
    expect(substr($pdf->getContent(), 0, 4))->toBe('%PDF');
});

test('merchant can list their store invoices', function () {
    $user = checkoutUser();
    $address = addressFor($user);
    [$merchant, $store] = checkoutMerchantWithStore();
    $product = invProduct($store, 100);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'inv-merch-'.uniqid()])->assertStatus(201);

    test()->actingAs($merchant)->getJson('/api/v1/account/store/invoices')
        ->assertOk()
        ->assertJsonCount(1, 'data');
});

test('admin can list invoices (permission-guarded)', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    test()->actingAs($admin)->getJson('/api/v1/admin/invoices')->assertOk();
    test()->actingAs($admin)->getJson('/api/v1/admin/credit-notes')->assertOk();

    $regular = checkoutUser();
    test()->actingAs($regular)->getJson('/api/v1/admin/invoices')->assertStatus(403);
});

test('invoice numbers are sequential per document type', function () {
    $userA = checkoutUser();
    $userB = checkoutUser();
    $addressA = addressFor($userA);
    $addressB = addressFor($userB);
    [$mA, $storeA] = checkoutMerchantWithStore();
    [$mB, $storeB] = checkoutMerchantWithStore();
    $productA = invProduct($storeA, 100);
    $productB = invProduct($storeB, 200);

    foreach ([
        [$userA, $addressA, $productA, 'seq-a-'.uniqid()],
        [$userB, $addressB, $productB, 'seq-b-'.uniqid()],
    ] as [$u, $addr, $prod, $key]) {
        test()->actingAs($u)->postJson('/api/v1/account/cart/items', ['product_id' => $prod->id])->assertStatus(201);
        test()->actingAs($u)->postJson('/api/v1/account/orders', [
            'address_id' => $addr->id,
            'payment_method' => 'card',
        ], ['Idempotency-Key' => $key])->assertStatus(201);
    }

    $numbers = Invoice::query()->orderBy('id')->pluck('number')->all();
    expect($numbers)->toHaveCount(2);
    $seqs = array_map(fn ($n) => (int) substr($n, -6), $numbers);
    expect($seqs[1])->toBe($seqs[0] + 1);
});
