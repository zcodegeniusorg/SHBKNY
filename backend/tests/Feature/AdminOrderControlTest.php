<?php

use App\Models\Order;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function ordersAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    return $admin;
}

function makeAdminTestOrder(string $status = 'paid', string $paymentStatus = 'paid'): array
{
    $customer = User::factory()->create(['name' => 'عميل الاختبار']);
    $store = Store::factory()->create();

    $order = Order::create([
        'user_id' => $customer->id,
        'order_number' => 'ORD-'.uniqid(),
        'status' => $status,
        'payment_status' => $paymentStatus,
        'payment_method' => 'card',
        'shipping_address' => ['name' => 'عميل', 'phone' => '+96550000001'],
    ]);

    $sub = SubOrder::create([
        'order_id' => $order->id,
        'store_id' => $store->id,
        'status' => $status,
        'payment_status' => $paymentStatus,
        'total_minor' => 0,
    ]);

    return [$order, $sub, $store, $customer];
}

test('admin lists orders and filters by status and search', function () {
    $admin = ordersAdmin();
    [$paid] = makeAdminTestOrder('paid');
    makeAdminTestOrder('pending_payment', 'unpaid');

    $this->actingAs($admin)->getJson('/api/v1/admin/orders?status=paid')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $paid->id);

    $this->actingAs($admin)->getJson('/api/v1/admin/orders?search=عميل الاختبار')
        ->assertOk()
        ->assertJsonCount(2, 'data');
});

test('admin sees order detail with customer and sub orders', function () {
    $admin = ordersAdmin();
    [$order, $sub] = makeAdminTestOrder();

    $this->actingAs($admin)->getJson("/api/v1/admin/orders/{$order->id}")
        ->assertOk()
        ->assertJsonPath('data.id', $order->id)
        ->assertJsonPath('data.customer.name', 'عميل الاختبار')
        ->assertJsonPath('data.sub_orders.0.id', $sub->id);
});

test('admin moves a sub order through the state machine', function () {
    $admin = ordersAdmin();
    [, $sub] = makeAdminTestOrder('paid');

    $this->actingAs($admin)->postJson("/api/v1/admin/sub-orders/{$sub->id}/transition", ['status' => 'processing'])
        ->assertOk();

    expect($sub->fresh()->status->value)->toBe('processing');

    $this->assertDatabaseHas('order_status_history', ['sub_order_id' => $sub->id, 'to_status' => 'processing']);
});

test('an invalid transition is refused with 409', function () {
    $admin = ordersAdmin();
    [, $sub] = makeAdminTestOrder('paid');

    $this->actingAs($admin)->postJson("/api/v1/admin/sub-orders/{$sub->id}/transition", ['status' => 'completed'])
        ->assertStatus(409);
});

test('admin cancels an order with a required reason', function () {
    $admin = ordersAdmin();
    [, $sub] = makeAdminTestOrder('paid');

    $this->actingAs($admin)->postJson("/api/v1/admin/sub-orders/{$sub->id}/cancel", [])
        ->assertStatus(422);

    $this->actingAs($admin)->postJson("/api/v1/admin/sub-orders/{$sub->id}/cancel", ['reason' => 'طلب العميل'])
        ->assertOk();

    expect($sub->fresh()->status->value)->toBe('cancelled');
});

test('admin refunds a delivered sub order', function () {
    $admin = ordersAdmin();
    [, $sub] = makeAdminTestOrder('delivered');

    $this->actingAs($admin)->postJson("/api/v1/admin/sub-orders/{$sub->id}/refund", ['reason' => 'منتج تالف'])
        ->assertOk();

    expect($sub->fresh()->status->value)->toBe('refunded');
});

test('admin adds an internal note that the customer endpoint does not expose', function () {
    $admin = ordersAdmin();
    [$order, , , $customer] = makeAdminTestOrder();

    $this->actingAs($admin)->postJson("/api/v1/admin/orders/{$order->id}/notes", ['body' => 'اتصلت بالعميل'])
        ->assertCreated()
        ->assertJsonPath('data.internal_notes.0.body', 'اتصلت بالعميل');

    $this->assertDatabaseHas('order_notes', ['order_id' => $order->id, 'body' => 'اتصلت بالعميل']);

    $this->actingAs($customer)->getJson("/api/v1/account/orders/{$order->id}")
        ->assertJsonMissingPath('data.internal_notes');
});

test('order admin endpoints need orders permissions', function () {
    $support = User::factory()->create();
    $support->assignRole('support');
    [$order, $sub] = makeAdminTestOrder();

    $this->actingAs($support)->getJson('/api/v1/admin/orders')->assertOk();
    $this->actingAs($support)->postJson("/api/v1/admin/sub-orders/{$sub->id}/cancel", ['reason' => 'اختبار'])
        ->assertForbidden();

    $nobody = User::factory()->create();
    $this->actingAs($nobody)->getJson('/api/v1/admin/orders')->assertForbidden();
});
