<?php

use App\Domain\Finance\Services\LedgerService;
use App\Models\Influencer;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\LedgerEntryType;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

/**
 * S1 — Finance API:
 * customer wallet, merchant finance (ownership-scoped), influencer finance,
 * withdrawal requests (merchant + influencer) and admin approval/rejection.
 */

function financeAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    return $admin;
}

function merchantWithFunds(User $merchant, ?int $fundMinor = null): Store
{
    $fundMinor ??= Money::toMinor(500);

    $store = Store::create([
        'user_id' => $merchant->id,
        'name' => 'متجر مالي',
        'slug' => 'finance-store-'.uniqid(),
        'status' => 'active',
    ]);

    LedgerService::record(
        LedgerAccount::Store,
        $store,
        LedgerEntryType::MerchantPayout,
        $fundMinor,
        'seed:'.uniqid().':funds',
    );

    return $store;
}

test('customer wallet shows zero balance and empty history for a new user', function () {
    $customer = User::factory()->create();

    $res = $this->actingAs($customer)->getJson('/api/v1/account/wallet');

    $res->assertOk()
        ->assertJsonStructure(['data' => ['balance_minor', 'balance', 'currency', 'recent'], 'meta', 'errors'])
        ->assertJsonPath('data.balance_minor', 0)
        ->assertJsonPath('data.recent', []);
});

test('customer wallet is not accessible unauthenticated', function () {
    $this->getJson('/api/v1/account/wallet')->assertUnauthorized();
});

test('merchant store finance lists only own stores with derived balance', function () {
    $merchant = User::factory()->create();
    $store = merchantWithFunds($merchant, Money::toMinor(500));
    $otherStore = merchantWithFunds(User::factory()->create(), Money::toMinor(100));

    $res = $this->actingAs($merchant)->getJson('/api/v1/account/finance/store');

    $res->assertOk()
        ->assertJsonStructure(['data' => ['currency', 'stores', 'withdrawals'], 'meta', 'errors'])
        ->assertJsonCount(1, 'data.stores')
        ->assertJsonPath('data.stores.0.id', $store->id)
        ->assertJsonPath('data.stores.0.balance_minor', Money::toMinor(500));

    expect($res->json('data.stores.0.id'))->not()->toBe($otherStore->id);
});

test('merchant without stores gets 404 on store finance', function () {
    $merchant = User::factory()->create();

    $this->actingAs($merchant)->getJson('/api/v1/account/finance/store')->assertNotFound();
});

test('merchant can request a withdrawal that reserves funds immediately', function () {
    $merchant = User::factory()->create();
    merchantWithFunds($merchant, Money::toMinor(500));

    // minimum is 100000 bps of major = 10.000 major = 10000 minor (KWD)
    $store = Store::query()->where('user_id', $merchant->id)->first();

    $res = $this->actingAs($merchant)->postJson("/api/v1/account/finance/store/{$store->id}/withdrawals", [
        'amount' => '20.000',
        'method' => 'bank',
    ]);

    $res->assertCreated()
        ->assertJsonPath('data.status', 'pending')
        ->assertJsonPath('data.amount_minor', Money::toMinor(20));

    expect(LedgerService::balance(LedgerAccount::Store, $store))
        ->toBe(Money::toMinor(480));
});

test('withdrawal below minimum is rejected with a validation error', function () {
    $merchant = User::factory()->create();
    $store = merchantWithFunds($merchant, Money::toMinor(500));

    $this->actingAs($merchant)
        ->postJson("/api/v1/account/finance/store/{$store->id}/withdrawals", ['amount' => '1.000'])
        ->assertStatus(422)
        ->assertJsonStructure(['data', 'meta', 'errors']);
});

test('withdrawal beyond balance gets a conflict', function () {
    $merchant = User::factory()->create();
    $store = merchantWithFunds($merchant, Money::toMinor(500));

    $this->actingAs($merchant)
        ->postJson("/api/v1/account/finance/store/{$store->id}/withdrawals", ['amount' => '505.000'])
        ->assertConflict()
        ->assertJsonStructure(['data', 'meta', 'errors']);
});

test('non-owner merchant cannot withdraw from another store', function () {
    $stranger = User::factory()->create();
    $store = merchantWithFunds(User::factory()->create());

    $this->actingAs($stranger)
        ->postJson("/api/v1/account/finance/store/{$store->id}/withdrawals", ['amount' => '10.000'])
        ->assertForbidden();
});

test('influencer finance reports balance and withdrawals when no profile exists', function () {
    $customer = User::factory()->create();

    $this->actingAs($customer)->getJson('/api/v1/account/finance/influencer')->assertNotFound();
});

test('influencer can view finance and withdraw', function () {
    $user = User::factory()->create();
    $influencer = $user->influencer()->create([
        'username' => 'finfluencer-'.uniqid(),
        'display_name' => 'مسوّق مالي',
        'status' => 'active',
    ]);

    LedgerService::creditAffiliate($influencer, Money::toMinor(30), null, $user, 'عمولة تجريبية');

    $this->actingAs($user)
        ->getJson('/api/v1/account/finance/influencer')
        ->assertOk()
        ->assertJsonPath('data.balance_minor', Money::toMinor(30));

    $this->actingAs($user)
        ->postJson('/api/v1/account/finance/influencer/withdrawals', ['amount' => '10.000'])
        ->assertCreated()
        ->assertJsonPath('data.status', 'pending');

    expect(LedgerService::balance(LedgerAccount::Influencer, $influencer))
        ->toBe(Money::toMinor(20));
});

test('admin can approve a pending withdrawal and it becomes paid', function () {
    $merchant = User::factory()->create();
    $store = merchantWithFunds($merchant, Money::toMinor(500));

    $this->actingAs($merchant)
        ->postJson("/api/v1/account/finance/store/{$store->id}/withdrawals", ['amount' => '10.000'])
        ->assertCreated();

    $withdrawalId = \App\Models\WithdrawalRequest::first()->id;
    $balanceBeforeApproval = LedgerService::balance(LedgerAccount::Store, $store);

    $this->actingAs(financeAdmin())
        ->postJson("/api/v1/admin/withdrawals/{$withdrawalId}/approve")
        ->assertOk()
        ->assertJsonPath('data.status', 'paid')
        ->assertJsonPath('data.paid_at', fn ($v) => $v !== null);

    // approval does not double-deduct: balance matches the reservation
    expect(LedgerService::balance(LedgerAccount::Store, $store))->toBe($balanceBeforeApproval);
});

test('admin can reject a pending withdrawal and the reserved amount is restored', function () {
    $merchant = User::factory()->create();
    $store = merchantWithFunds($merchant, Money::toMinor(500));

    $this->actingAs($merchant)
        ->postJson("/api/v1/account/finance/store/{$store->id}/withdrawals", ['amount' => '10.000'])
        ->assertCreated();

    $withdrawalId = \App\Models\WithdrawalRequest::first()->id;
    $reservedBalance = LedgerService::balance(LedgerAccount::Store, $store);
    expect($reservedBalance)->toBe(Money::toMinor(490));

    $this->actingAs(financeAdmin())
        ->postJson("/api/v1/admin/withdrawals/{$withdrawalId}/reject", ['reason' => 'بيانات بنكية ناقصة'])
        ->assertOk()
        ->assertJsonPath('data.status', 'rejected');

    expect(LedgerService::balance(LedgerAccount::Store, $store))
        ->toBe(Money::toMinor(500));
});

test('admin withdrawal endpoints are permission-guarded', function () {
    $merchant = User::factory()->create();
    $store = merchantWithFunds($merchant);

    // طلب سحب حقيقي حتى تمرّ الـ approve بمسار الصلاحية لا الـ 404
    LedgerService::requestWithdrawal($store, LedgerAccount::Store, Money::toMinor(10), $merchant);
    $withdrawalId = \App\Models\WithdrawalRequest::first()->id;

    $plain = User::factory()->create();

    $this->actingAs($plain)->getJson('/api/v1/admin/withdrawals')->assertForbidden();
    $this->actingAs($plain)->postJson("/api/v1/admin/withdrawals/{$withdrawalId}/approve")->assertForbidden();
    $this->actingAs($plain)->postJson("/api/v1/admin/withdrawals/{$withdrawalId}/reject", ['reason' => 'x'])->assertForbidden();
});
