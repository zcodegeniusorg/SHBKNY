<?php

use App\Domain\Accounting\Services\AccountingService;
use App\Models\AcctJournal;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Setting;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\OrderStatusMachine;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function acctSub(string $method = 'card', int $total = 10000, ?int $cost = 4000): SubOrder
{
    $customer = User::factory()->create();
    $store = makeTestStore();
    $order = Order::create([
        'user_id' => $customer->id, 'order_number' => 'ORD-'.uniqid(), 'status' => 'pending_payment',
        'payment_status' => 'unpaid', 'payment_method' => $method, 'shipping_address' => ['name' => 'x', 'phone' => '1'],
    ]);
    $sub = SubOrder::create([
        'order_id' => $order->id, 'store_id' => $store->id, 'status' => 'pending_payment', 'payment_status' => 'unpaid',
        'currency' => 'KWD', 'subtotal_minor' => $total, 'total_minor' => $total,
    ]);
    OrderItem::create([
        'order_id' => $order->id, 'sub_order_id' => $sub->id, 'store_id' => $store->id, 'product_name' => 'منتج',
        'unit_price_minor' => $total, 'unit_cost_minor' => $cost, 'quantity' => 1, 'line_total_minor' => $total, 'currency' => 'KWD',
    ]);

    return $sub;
}

function acctBalanced(): void
{
    $d = (int) DB::table('acct_journal_lines')->sum('debit_minor');
    $c = (int) DB::table('acct_journal_lines')->sum('credit_minor');
    expect($d)->toBe($c)->and($d)->toBeGreaterThan(0);
}

test('card payment posts balanced platform and store journals plus COGS', function () {
    $sub = acctSub('card');
    OrderStatusMachine::transition($sub, OrderStatus::Paid);

    expect(AcctJournal::where('sub_order_id', $sub->id)->count())->toBe(3);
    acctBalanced();

    $platform = AccountingService::trialBalance('platform', null, null, null);
    $rows = collect($platform['rows'])->keyBy('code');
    // عمولة افتراضية 10% من 10000
    expect($rows['1010']['debit_minor'])->toBe(10000)
        ->and($rows['2100']['credit_minor'])->toBe(9000)
        ->and($rows['4000']['credit_minor'])->toBe(1000);

    $store = AccountingService::incomeStatement('store', $sub->store_id, null, null);
    // مبيعات 10000 - عمولة 1000 - تكلفة 4000 = 5000
    expect($store['net_profit_minor'])->toBe(5000);
});

test('posting is idempotent', function () {
    $sub = acctSub('card');
    OrderStatusMachine::transition($sub, OrderStatus::Paid);
    AccountingService::onSubOrderPaid($sub->refresh());
    AccountingService::onSubOrderPaid($sub->refresh());

    expect(AcctJournal::where('sub_order_id', $sub->id)->count())->toBe(3);
});

test('tax is booked as a store liability and not as revenue', function () {
    Setting::set('tax.enabled', true, 'billing');
    Setting::set('tax.rate_percent', 5, 'billing');
    $sub = acctSub('card', 10500, null);
    OrderStatusMachine::transition($sub, OrderStatus::Paid);

    $tb = collect(AccountingService::trialBalance('store', $sub->store_id, null, null)['rows'])->keyBy('code');
    expect($tb['2200']['credit_minor'])->toBe(500)->and($tb['4000']['credit_minor'])->toBe(10000);
    acctBalanced();
});

test('cod books cash with couriers until remitted', function () {
    $sub = acctSub('cod');
    $sub->update(['status' => 'delivered']);
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    OrderStatusMachine::collectCod($sub->refresh(), $admin);

    $rows = collect(AccountingService::trialBalance('platform', null, null, null)['rows'])->keyBy('code');
    expect($rows['1100']['debit_minor'])->toBe(10000);

    $this->actingAs($admin)->postJson('/api/v1/admin/accounting/courier-remittance', ['amount' => Money::toMajor(10000), 'courier' => 'شركة شحن'])->assertStatus(201);

    $rows = collect(AccountingService::trialBalance('platform', null, null, null)['rows'])->keyBy('code');
    expect($rows['1100']['balance_minor'])->toBe(0)->and($rows['1010']['balance_minor'])->toBe(10000);
});

test('full refund reverses the journals and nets to zero', function () {
    $sub = acctSub('card');
    OrderStatusMachine::transition($sub, OrderStatus::Paid);
    OrderStatusMachine::transition($sub->refresh(), OrderStatus::Processing);
    OrderStatusMachine::transition($sub->refresh(), OrderStatus::Shipped);
    OrderStatusMachine::transition($sub->refresh(), OrderStatus::Delivered);
    OrderStatusMachine::transition($sub->refresh(), OrderStatus::Refunded);

    expect(AcctJournal::where('sub_order_id', $sub->id)->count())->toBe(6);
    acctBalanced();
    expect(AccountingService::incomeStatement('store', $sub->store_id, null, null)['net_profit_minor'])->toBe(0);
});

test('unbalanced journals are rejected', function () {
    expect(fn () => AccountingService::post('t:1', 'platform', null, 'x', [['1010', 100, 0], ['4000', 0, 90]]))->toThrow(DomainException::class);
});

test('accountant endpoints: admin manual entry and reports, merchant sees own books only', function () {
    $sub = acctSub('card');
    OrderStatusMachine::transition($sub, OrderStatus::Paid);
    $other = acctSub('card');
    OrderStatusMachine::transition($other, OrderStatus::Paid);

    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $this->actingAs($admin)->postJson('/api/v1/admin/accounting/manual-entry', [
        'memo' => 'رأس مال', 'lines' => [['code' => '1010', 'debit' => 100], ['code' => '3000', 'credit' => 100]],
    ])->assertStatus(201);
    $this->actingAs($admin)->postJson('/api/v1/admin/accounting/manual-entry', [
        'memo' => 'غير متوازن', 'lines' => [['code' => '1010', 'debit' => 100], ['code' => '3000', 'credit' => 90]],
    ])->assertStatus(422);

    $tb = $this->actingAs($admin)->getJson('/api/v1/admin/accounting/trial-balance')->assertOk();
    expect($tb->json('data.balanced'))->toBeTrue();
    $this->actingAs($admin)->getJson('/api/v1/admin/accounting/journals?scope=store&store_id='.$sub->store_id)->assertOk();

    $owner = $sub->store->owner;
    $res = $this->actingAs($owner)->getJson("/api/v1/account/store/{$sub->store_id}/accounting/trial-balance")->assertOk();
    expect($res->json('data.balanced'))->toBeTrue();
    $this->actingAs($owner)->getJson("/api/v1/account/store/{$other->store_id}/accounting/trial-balance")->assertStatus(403);
    $this->actingAs($owner)->postJson('/api/v1/admin/accounting/manual-entry', ['memo' => 'x', 'lines' => []])->assertStatus(403);
});
