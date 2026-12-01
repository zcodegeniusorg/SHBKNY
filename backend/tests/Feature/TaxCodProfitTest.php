<?php

use App\Domain\Billing\Services\InvoiceService;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Setting;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function tcpSub(string $method = 'card', string $status = 'paid', string $pay = 'paid', int $unit = 10500, int $qty = 1, ?int $cost = null): SubOrder
{
    $customer = User::factory()->create();
    $store = Store::factory()->create();
    $order = Order::create([
        'user_id' => $customer->id, 'order_number' => 'ORD-'.uniqid(), 'status' => $status,
        'payment_status' => $pay, 'payment_method' => $method, 'shipping_address' => ['name' => 'x', 'phone' => '1'],
    ]);
    $sub = SubOrder::create([
        'order_id' => $order->id, 'store_id' => $store->id, 'status' => $status, 'payment_status' => $pay,
        'currency' => 'KWD', 'subtotal_minor' => $unit * $qty, 'total_minor' => $unit * $qty,
    ]);
    OrderItem::create([
        'order_id' => $order->id, 'sub_order_id' => $sub->id, 'store_id' => $store->id,
        'product_name' => 'منتج', 'unit_price_minor' => $unit, 'unit_cost_minor' => $cost,
        'quantity' => $qty, 'line_total_minor' => $unit * $qty, 'currency' => 'KWD',
    ]);

    return $sub;
}

test('tax is off by default and extracted from inclusive total when enabled', function () {
    $off = InvoiceService::issueForSubOrder(tcpSub());
    expect($off->tax_minor)->toBe(0);

    Setting::set('tax.enabled', true, 'billing');
    Setting::set('tax.rate_percent', 5, 'billing');
    Setting::set('tax.label', 'VAT', 'billing');

    $on = InvoiceService::issueForSubOrder(tcpSub());
    expect($on->tax_rate_bps)->toBe(500)->and($on->tax_minor)->toBe(500)->and($on->tax_label)->toBe('VAT');
});

test('cod needs explicit cash collection when the setting is on', function () {
    Setting::set('cod.require_cash_confirmation', true, 'orders');
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $sub = tcpSub('cod', 'delivered', 'unpaid');
    InvoiceService::issueForSubOrder($sub);
    expect(Invoice::where('sub_order_id', $sub->id)->first()->payment_status)->toBe('unpaid');

    $this->actingAs($admin)->postJson("/api/v1/admin/sub-orders/{$sub->id}/cod-collected")->assertOk();

    expect($sub->refresh()->payment_status->value)->toBe('paid')->and($sub->cod_collected_at)->not->toBeNull()
        ->and(Invoice::where('sub_order_id', $sub->id)->first()->payment_status)->toBe('paid');

    $this->actingAs($admin)->postJson("/api/v1/admin/sub-orders/{$sub->id}/cod-collected")->assertStatus(409);
});

test('cod collection is refused for card orders', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');
    $sub = tcpSub('card', 'shipped', 'unpaid');

    $this->actingAs($admin)->postJson("/api/v1/admin/sub-orders/{$sub->id}/cod-collected")->assertStatus(409);
});

test('profit report subtracts snapshot cost and flags lines without cost', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    tcpSub('card', 'paid', 'paid', 1000, 2, 600);
    tcpSub('card', 'paid', 'paid', 500, 1, null);

    $res = $this->actingAs($admin)->getJson('/api/v1/admin/profit-report')->assertOk();

    expect($res->json('data.totals.profit'))->toBe(Money::toMajor(800))
        ->and($res->json('data.totals.items_without_cost'))->toBe(1);
});
