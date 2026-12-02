<?php

use App\Domain\Finance\Services\LedgerService;
use App\Domain\Packages\Services\SubscriptionService;
use App\Models\Package;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function subSwitchPlan(int $products = 1, ?int $bps = 300): Package
{
    $p = Package::create(['name' => 'خطة', 'slug' => 'p-'.uniqid(), 'price_minor' => 0, 'duration_days' => 30, 'is_active' => true, 'commission_bps' => $bps]);
    $p->features()->create(['feature_key' => 'products', 'label' => 'منتجات', 'enabled' => true, 'limit_value' => $products]);

    return $p;
}

function subSwitchAdmin(): User
{
    $a = User::factory()->create();
    $a->assignRole('admin');

    return $a;
}

test('subscriptions are off by default: no plans shown, subscribing refused, default commission', function () {
    $store = makeTestStore();
    $plan = subSwitchPlan();

    expect(SubscriptionService::enabled())->toBeFalse();
    $this->getJson('/api/v1/packages')->assertOk()->assertJsonPath('data', []);
    $this->actingAs($store->owner)->postJson('/api/v1/account/subscriptions', ['store_id' => $store->id, 'package_id' => $plan->id], ['Idempotency-Key' => 'k-'.uniqid()])->assertStatus(404);
    expect(LedgerService::commissionBps($store))->toBe(1000);
});

test('admin switch needs permission and turns the feature on and off', function () {
    $this->actingAs(User::factory()->create())->putJson('/api/v1/admin/subscriptions/switch', ['enabled' => true])->assertStatus(403);

    $admin = subSwitchAdmin();
    $this->actingAs($admin)->getJson('/api/v1/admin/subscriptions/switch')->assertOk()->assertJsonPath('data.enabled', false);
    $this->actingAs($admin)->putJson('/api/v1/admin/subscriptions/switch', ['enabled' => true])->assertOk()->assertJsonPath('data.enabled', true);
    expect(SubscriptionService::enabled())->toBeTrue();
    $this->actingAs($admin)->putJson('/api/v1/admin/subscriptions/switch', ['enabled' => false])->assertOk();
    expect(SubscriptionService::enabled())->toBeFalse();
});

test('when on: plans listed, plan commission and product limit apply; switching off removes enforcement', function () {
    $store = makeTestStore();
    $plan = subSwitchPlan(1, 300);
    SubscriptionService::setEnabled(true);

    $this->getJson('/api/v1/packages')->assertOk()->assertJsonCount(1, 'data');
    $this->actingAs($store->owner)->postJson('/api/v1/account/subscriptions', ['store_id' => $store->id, 'package_id' => $plan->id], ['Idempotency-Key' => 'k-'.uniqid()])->assertStatus(201);

    expect(LedgerService::commissionBps($store))->toBe(300);
    $svc = app(SubscriptionService::class);
    expect($svc->limitFor($store, 'products'))->toBe(1);

    $mk = fn () => $store->products()->create(['name' => 'م', 'slug' => 'm-'.uniqid(), 'price_minor' => 1000, 'stock' => 1, 'status' => 'active']);
    $mk();
    $this->actingAs($store->owner)->postJson('/api/v1/account/store/products', ['store_id' => $store->id, 'name' => 'ثاني', 'slug' => 'second-'.uniqid(), 'price' => 5, 'stock' => 1,
        'brand_id' => \App\Models\Brand::create(['name' => 'ب', 'slug' => 'b-'.uniqid(), 'is_active' => true])->id,
        'category_id' => \App\Models\Category::create(['name' => 'ك', 'slug' => 'c-'.uniqid(), 'is_active' => true])->id,
    ])->assertStatus(403);

    SubscriptionService::setEnabled(false);
    expect(LedgerService::commissionBps($store))->toBe(1000)->and($svc->limitFor($store, 'products'))->toBeNull();
});

test('merchant subscriptions page data hides plans when off and shows them when on', function () {
    $store = makeTestStore();
    subSwitchPlan();

    $this->actingAs($store->owner)->getJson('/api/v1/account/subscriptions')->assertOk()
        ->assertJsonPath('data.enabled', false)->assertJsonPath('data.packages', []);

    SubscriptionService::setEnabled(true);
    $this->actingAs($store->owner)->getJson('/api/v1/account/subscriptions')->assertOk()
        ->assertJsonPath('data.enabled', true)->assertJsonCount(1, 'data.packages');
});
