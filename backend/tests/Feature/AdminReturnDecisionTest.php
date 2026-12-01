<?php

use App\Models\Order;
use App\Models\ReturnRequest;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function makeReturn(): ReturnRequest
{
    $customer = User::factory()->create();
    $store = Store::factory()->create();
    $order = Order::create([
        'user_id' => $customer->id, 'order_number' => 'ORD-'.uniqid(), 'status' => 'delivered',
        'payment_status' => 'paid', 'payment_method' => 'card', 'shipping_address' => ['name' => 'x'],
    ]);
    $sub = SubOrder::create([
        'order_id' => $order->id, 'store_id' => $store->id, 'status' => 'delivered',
        'payment_status' => 'paid', 'total_minor' => 10000,
    ]);

    return ReturnRequest::create([
        'order_id' => $order->id, 'sub_order_id' => $sub->id, 'user_id' => $customer->id,
        'type' => 'return', 'status' => 'requested', 'reason' => 'عيب', 'items' => [], 'refund_amount_minor' => 10000, 'currency' => 'KWD',
    ]);
}

test('admin rejects a return with a note and cannot decide twice', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');
    $rr = makeReturn();

    $this->actingAs($admin)->postJson("/api/v1/admin/returns/{$rr->id}/reject", [])->assertStatus(422);
    $this->actingAs($admin)->postJson("/api/v1/admin/returns/{$rr->id}/reject", ['note' => 'خارج مدة الإرجاع'])->assertOk();

    expect($rr->refresh()->status)->toBe('rejected');
    $this->actingAs($admin)->postJson("/api/v1/admin/returns/{$rr->id}/reject", ['note' => 'مرة ثانية'])->assertStatus(409);
});

test('support role cannot approve returns', function () {
    $u = User::factory()->create();
    $u->assignRole('support');
    $rr = makeReturn();

    $this->actingAs($u)->postJson("/api/v1/admin/returns/{$rr->id}/approve", ['refund_amount_minor' => 100])->assertStatus(403);
});
