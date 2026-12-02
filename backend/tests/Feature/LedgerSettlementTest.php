<?php

use App\Domain\Finance\Services\LedgerService;
use App\Models\LedgerEntry;
use App\Models\Order;
use App\Models\Store;
use App\Models\StorePlatformCommission;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\OrderStatusMachine;
use App\Support\Commerce\PaymentMethod;
use App\Support\Commerce\PaymentStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;

uses(RefreshDatabase::class);

/**
 * S1 — Financial Ledger:
 * - settlement on first `paid` (card or COD-at-delivery)
 * - reversal on refund/cancel of a paid sub-order
 * - idempotency (double transition does not re-post)
 * - balance is always derived from the immutable entries
 */
function ledgerUser(): User
{
    return User::factory()->create();
}

function ledgerOwnerWithStore(?int $commissionBps = null): array
{
    $owner = User::factory()->create();
    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر الدفتر',
        'slug' => 'ledger-store-'.uniqid(),
        'status' => 'active',
    ]);

    if ($commissionBps !== null) {
        StorePlatformCommission::create([
            'store_id' => $store->id,
            'percent_bps' => (int) $commissionBps,
        ]);
    }

    return [$owner, $store];
}

/** @return array{0: User, 1: Store, 2: Order, 3: SubOrder} */
function placedSubOrder(float $total = 100.0, ?array $overrides = []): array
{
    [$owner, $store] = ledgerOwnerWithStore();
    $customer = User::factory()->create();

    $product = $store->products()->create([
        'name' => 'بضاعة',
        'slug' => 'ledger-goods-'.uniqid(),
        'price_minor' => Money::toMinor($total),
        'stock' => 10,
        'status' => 'active',
    ]);

    $order = $customer->orders()->create([
        'public_id' => (string) Str::ulid(),
        'order_number' => 'LGD-'.strtoupper(Str::random(10)),
        'status' => OrderStatus::PendingPayment,
        'payment_status' => PaymentStatus::Unpaid,
        'payment_method' => PaymentMethod::Card,
        'subtotal_minor' => Money::toMinor($total),
        'shipping_fee_minor' => 0,
        'discount_minor' => 0,
        'total_minor' => Money::toMinor($total),
        'currency' => Money::code(),
        'shipping_address' => ['line1' => 'شارع', 'city' => 'مدينة', 'country' => 'KW'],
        ...array_merge(['payment_method' => PaymentMethod::Card], $overrides['order'] ?? []),
    ]);

    $subOrder = $order->subOrders()->create([
        'store_id' => $store->id,
        'status' => OrderStatus::PendingPayment,
        'payment_status' => PaymentStatus::Unpaid,
        'subtotal_minor' => Money::toMinor($total),
        'shipping_fee_minor' => 0,
        'discount_minor' => 0,
        'total_minor' => Money::toMinor($total),
        'currency' => Money::code(),
        ...($overrides['sub'] ?? []),
    ]);

    $subOrder->items()->create([
        'order_id' => $order->id,
        'product_id' => $product->id,
        'product_name' => $product->name,
        'store_id' => $store->id,
        'quantity' => 1,
        'unit_price_minor' => Money::toMinor($total),
        'line_total_minor' => Money::toMinor($total),
    ]);

    return [$customer, $store, $order, $subOrder];
}

it('posts platform commission + merchant payout on first paid transition', function (): void {
    [, $store, , $subOrder] = placedSubOrder(100.0);

    OrderStatusMachine::transition($subOrder, OrderStatus::Paid, null, null);

    $subOrder->refresh();
    expect($subOrder->payment_status->value)->toBe('paid');

    $entries = LedgerEntry::forAccount(LedgerAccount::Store, $store)->get();
    expect($entries)->toHaveCount(1);
    expect($entries->first()->type->value)->toBe('merchant_payout');

    $platform = (int) LedgerEntry::where('account', 'platform')->sum('amount_minor');
    $merchant = (int) $entries->sum('amount_minor');
    expect($platform + $merchant)->toBe($subOrder->total_minor)
        ->and(LedgerService::commissionBps($store))->toBe(1000); // default 10%
});

it('respects store-specific commission override', function (): void {
    [$owner, $store] = ledgerOwnerWithStore(2000); // 20%
    $customer = User::factory()->create();

    $product = $store->products()->create([
        'name' => 'أ', 'slug' => uniqid(), 'price_minor' => Money::toMinor(100), 'stock' => 5, 'status' => 'active',
    ]);

    $order = $customer->orders()->create([
        'public_id' => (string) Str::ulid(),
        'order_number' => 'LGDX-'.strtoupper(Str::random(10)),
        'status' => OrderStatus::PendingPayment,
        'payment_status' => PaymentStatus::Unpaid,
        'payment_method' => PaymentMethod::Card,
        'subtotal_minor' => Money::toMinor(100),
        'shipping_fee_minor' => 0, 'discount_minor' => 0, 'total_minor' => Money::toMinor(100),
        'currency' => Money::code(),
        'shipping_address' => ['line1' => 'X'],
    ]);

    $subOrder = $order->subOrders()->create([
        'store_id' => $store->id,
        'status' => OrderStatus::PendingPayment,
        'payment_status' => PaymentStatus::Unpaid,
        'subtotal_minor' => Money::toMinor(100),
        'shipping_fee_minor' => 0, 'discount_minor' => 0, 'total_minor' => Money::toMinor(100),
        'currency' => Money::code(),
    ]);

    OrderStatusMachine::transition($subOrder, OrderStatus::Paid, null, null);

    $platform = (int) LedgerEntry::where('account', 'platform')->sum('amount_minor');
    expect((string) Money::toMajor($platform))->toBe('20.000'); // 20% of 100
    expect((string) Money::toMajor(LedgerService::balance(LedgerAccount::Store, $store)))->toBe('80.000');
});

it('does not re-settle on duplicated paid transition (idempotency)', function (): void {
    [, $store, , $subOrder] = placedSubOrder(50.0);

    OrderStatusMachine::transition($subOrder, OrderStatus::Paid, null, null);
    OrderStatusMachine::transition($subOrder, OrderStatus::Processing, null, null);
    OrderStatusMachine::transition($subOrder, OrderStatus::Shipped, null, null);

    $merchantEntries = LedgerEntry::forAccount(LedgerAccount::Store, $store)->get();
    expect($merchantEntries)->toHaveCount(1); // only one payout
});

it('reverses settlement on refund of a paid sub-order', function (): void {
    [, $store, , $subOrder] = placedSubOrder(80.0);
    OrderStatusMachine::transition($subOrder, OrderStatus::Paid, null, null);

    expect((string) Money::toMajor(LedgerService::balance(LedgerAccount::Store, $store)))->not()->toBe('0.000');

    OrderStatusMachine::transition($subOrder, OrderStatus::Refunded, 'استرداد', null);
    $subOrder->refresh();
    expect($subOrder->payment_status->value)->toBe('refunded');

    expect(LedgerService::balance(LedgerAccount::Store, $store))->toBe(0);
    expect((int) LedgerEntry::where('account', 'platform')->sum('amount_minor'))->toBe(0);
});

it('settles a COD order on its paid transition and reverses on post-paid cancel', function (): void {
    [, $store, , $subOrder] = placedSubOrder(40.0, [
        'order' => ['payment_method' => PaymentMethod::COD],
    ]);

    expect(LedgerService::balance(LedgerAccount::Store, $store))->toBe(0);

    $subOrder->order()->update(['payment_method' => PaymentMethod::COD]);
    OrderStatusMachine::transition($subOrder, OrderStatus::Paid, 'تحصيل الدفع', null);

    $balance = LedgerService::balance(LedgerAccount::Store, $store);
    expect($balance)->toBeGreaterThan(0);

    // تاجر يلغي بعد التحصيل → يُعكس التسوية كاملة
    OrderStatusMachine::transition($subOrder, OrderStatus::Cancelled, 'تعذر الطلب', null);

    expect(LedgerService::balance(LedgerAccount::Store, $store))->toBe(0)
        ->and((int) LedgerEntry::where('account', 'platform')->sum('amount_minor'))->toBe(0);
});

it('balance is derived from entries and refuses negatives without a source', function (): void {
    [, $store] = ledgerOwnerWithStore();

    // try to post a withdrawal without funds → conflict
    $this->expectException(ApiException::class);

    LedgerService::requestWithdrawal(
        $store,
        LedgerAccount::Store,
        Money::toMinor(100),
        $store->owner,
    );
});

it('withdrawal flow reserves then reverses on rejection', function (): void {
    [, $store, , $subOrder] = placedSubOrder(500.0);
    OrderStatusMachine::transition($subOrder, OrderStatus::Paid, null, null);

    $balance = LedgerService::balance(LedgerAccount::Store, $store);
    expect($balance)->toBeGreaterThan(0);

    $withdrawal = LedgerService::requestWithdrawal(
        $store,
        LedgerAccount::Store,
        Money::toMinor(10),
        $store->owner,
    );

    expect($withdrawal->status->value)->toBe('pending')
        ->and(LedgerService::balance(LedgerAccount::Store, $store))->toBe($balance - Money::toMinor(10));

    $rejectingAdmin = User::factory()->create();
    LedgerService::rejectWithdrawal($withdrawal, $rejectingAdmin, 'بيانات بنكية ناقصة');

    $withdrawal->refresh();
    expect($withdrawal->status->value)->toBe('rejected')
        ->and(LedgerService::balance(LedgerAccount::Store, $store))->toBe($balance);
});

it('withdrawal flow pays on approval and does not re-credit', function (): void {
    [, $store, , $subOrder] = placedSubOrder(500.0);
    OrderStatusMachine::transition($subOrder, OrderStatus::Paid, null, null);

    $balanceAfterSettle = LedgerService::balance(LedgerAccount::Store, $store);

    $withdrawal = LedgerService::requestWithdrawal(
        $store,
        LedgerAccount::Store,
        Money::toMinor(20),
        $store->owner,
    );

    $admin = User::factory()->create();
    LedgerService::approveWithdrawal($withdrawal, $admin);

    $withdrawal->refresh();
    expect($withdrawal->status->value)->toBe('paid')
        ->and(LedgerService::balance(LedgerAccount::Store, $store))->toBe($balanceAfterSettle - Money::toMinor(20));
});

it('platform commission switch off: merchant gets the full amount, refund still reverses cleanly, switch is admin-only', function (): void {
    $admin = User::factory()->create();
    $admin->assignRole('admin');
    test()->actingAs(User::factory()->create())->putJson('/api/v1/admin/commission/switches', ['platform_enabled' => false])->assertStatus(403);
    test()->actingAs($admin)->getJson('/api/v1/admin/commission/switches')->assertOk()
        ->assertJsonPath('data.platform_enabled', true)->assertJsonPath('data.affiliate_enabled', true);
    test()->actingAs($admin)->putJson('/api/v1/admin/commission/switches', ['platform_enabled' => false])->assertOk()
        ->assertJsonPath('data.platform_enabled', false)->assertJsonPath('data.affiliate_enabled', true);

    [, $store, , $subOrder] = placedSubOrder(100.0);
    OrderStatusMachine::transition($subOrder, OrderStatus::Paid, null, null);

    expect(LedgerService::commissionBps($store))->toBe(0)
        ->and((int) LedgerEntry::where('account', 'platform')->sum('amount_minor'))->toBe(0)
        ->and(LedgerService::balance(LedgerAccount::Store, $store))->toBe($subOrder->total_minor);

    OrderStatusMachine::transition($subOrder->refresh(), OrderStatus::Refunded, null, null);
    expect(LedgerService::balance(LedgerAccount::Store, $store))->toBe(0);

    test()->actingAs($admin)->putJson('/api/v1/admin/commission/switches', ['platform_enabled' => true])->assertOk();
    expect(LedgerService::commissionBps($store))->toBe(1000);
});

function heldCommission(): array
{
    [, , $order, $subOrder] = placedSubOrder(100.0);
    $influencer = \App\Models\Influencer::query()->create(['user_id' => User::factory()->create()->id, 'display_name' => 'م', 'username' => 'inf'.uniqid(), 'status' => 'active']);
    $c = \App\Models\Commission::query()->create([
        'influencer_id' => $influencer->id, 'order_id' => $order->id, 'sub_order_id' => $subOrder->id,
        'value_minor' => 500, 'status' => 'pending', 'type' => 'fixed',
    ]);

    return [$influencer, $subOrder, $c];
}

it('affiliate switch off holds pending commissions, turning it on credits them, refund of a held one rejects it', function (): void {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    \App\Models\Setting::set('commission.affiliate_enabled', false, 'finance');
    [$inf, $sub, $c] = heldCommission();
    [$inf2, $sub2, $c2] = heldCommission();
    OrderStatusMachine::transition($sub, OrderStatus::Paid, null, null);
    OrderStatusMachine::transition($sub2, OrderStatus::Paid, null, null);

    expect($c->refresh()->status)->toBe('held')->and(LedgerService::balance(LedgerAccount::Influencer, $inf))->toBe(0);

    // استرداد طلب محجوز: تُرفض عمولته ولا يتأثر الدفتر.
    OrderStatusMachine::transition($sub2->refresh(), OrderStatus::Refunded, null, null);
    expect($c2->refresh()->status)->toBe('rejected')->and(LedgerService::balance(LedgerAccount::Influencer, $inf2))->toBe(0);

    $res = test()->actingAs($admin)->putJson('/api/v1/admin/commission/switches', ['affiliate_enabled' => true])->assertOk();
    expect($res->json('meta.held_released'))->toBe(1);
    expect($c->refresh()->status)->toBe('payable')->and(LedgerService::balance(LedgerAccount::Influencer, $inf))->toBe(500);

    // ثم استرداد لاحق يعكس القيد بشكل سليم.
    OrderStatusMachine::transition($sub->refresh(), OrderStatus::Refunded, null, null);
    expect(LedgerService::balance(LedgerAccount::Influencer, $inf))->toBe(0);
});

it('held commissions are rejected only when the admin explicitly rejects them', function (): void {
    $admin = User::factory()->create();
    $admin->assignRole('admin');
    \App\Models\Setting::set('commission.affiliate_enabled', false, 'finance');
    [, $sub, $c] = heldCommission();
    OrderStatusMachine::transition($sub, OrderStatus::Paid, null, null);

    test()->actingAs($admin)->getJson('/api/v1/admin/commission/switches')->assertJsonPath('data.held_commissions', 1);
    test()->actingAs(User::factory()->create())->postJson('/api/v1/admin/commission/held/reject')->assertStatus(403);
    test()->actingAs($admin)->postJson('/api/v1/admin/commission/held/reject')->assertOk()->assertJsonPath('data.rejected', 1);
    expect($c->refresh()->status)->toBe('rejected');
});

it('affiliate switch on credits pending commissions as before', function (): void {
    \App\Models\Setting::set('commission.affiliate_enabled', true, 'finance');
    [$inf, $sub, $c] = heldCommission();
    OrderStatusMachine::transition($sub, OrderStatus::Paid, null, null);
    expect($c->refresh()->status)->toBe('payable')->and(LedgerService::balance(LedgerAccount::Influencer, $inf))->toBe(500);
});
