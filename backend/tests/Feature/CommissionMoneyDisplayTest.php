<?php

use App\Models\Commission;
use App\Models\Influencer;
use App\Models\InfluencerCampaign;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use App\Support\Influencers\InfluencerStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

/*
 * العمولة الثابتة والمبالغ تصل للواجهة بالوحدة الرئيسية وبعملة المنصة،
 * فلا تقسم الواجهة على 100 ولا تفترض الريال [2.2.6]. القيم القديمة
 * `*_minor` باقية كما هي.
 */

function moneyDisplayStore(): Store
{
    return Store::create([
        'user_id' => User::factory()->create()->id,
        'name' => 'متجر العرض',
        'slug' => 'money-display-store',
        'status' => 'active',
    ]);
}

test('a fixed campaign exposes its amount in major units with the platform currency', function () {
    $store = moneyDisplayStore();

    $this->actingAs($store->owner)
        ->postJson("/api/v1/account/store/{$store->id}/campaigns", [
            'name' => 'حملة بمبلغ ثابت',
            'commission_type' => 'fixed',
            'commission_value_minor' => 2500,
            'starts_at' => '2026-10-01 00:00:00',
            'ends_at' => '2026-11-01 00:00:00',
            'is_public_to_influencers' => true,
            'applies_to_all_products' => true,
        ])
        ->assertCreated()
        ->assertJsonPath('data.commission_value_minor', 2500)
        ->assertJsonPath('data.commission_amount', Money::toMajor(2500))
        ->assertJsonPath('data.currency', Money::code());
});

test('a percentage campaign has no money amount', function () {
    $store = moneyDisplayStore();

    $this->actingAs($store->owner)
        ->postJson("/api/v1/account/store/{$store->id}/campaigns", [
            'name' => 'حملة بنسبة',
            'commission_type' => 'percentage',
            'commission_value_minor' => 1100,
            'starts_at' => '2026-10-01 00:00:00',
            'ends_at' => '2026-11-01 00:00:00',
            'is_public_to_influencers' => true,
            'applies_to_all_products' => true,
        ])
        ->assertCreated()
        ->assertJsonPath('data.commission_value_minor', 1100)
        ->assertJsonPath('data.commission_amount', null);
});

test('the public campaign list carries the fixed amount and currency', function () {
    $store = moneyDisplayStore();

    InfluencerCampaign::create([
        'store_id' => $store->id,
        'public_id' => 'pubfixed0001',
        'name' => 'حملة عامة ثابتة',
        'status' => 'active',
        'commission_type' => 'fixed',
        'commission_value_minor' => 2500,
        'starts_at' => now()->subDay(),
        'ends_at' => now()->addMonth(),
        'is_public_to_influencers' => true,
        'applies_to_all_products' => true,
    ]);

    $this->getJson('/api/v1/influencer-campaigns')
        ->assertOk()
        ->assertJsonPath('data.0.commission_amount', Money::toMajor(2500))
        ->assertJsonPath('data.0.currency', Money::code());
});

test('commission totals and rows come in major units with the platform currency', function () {
    $user = User::factory()->create();
    $influencer = Influencer::factory()->create([
        'user_id' => $user->id,
        'status' => InfluencerStatus::Active,
        'username' => 'money_display',
    ]);

    Commission::create(['influencer_id' => $influencer->id, 'status' => 'pending', 'type' => 'fixed', 'value_minor' => 1500]);
    Commission::create(['influencer_id' => $influencer->id, 'status' => 'pending', 'type' => 'fixed', 'value_minor' => 1000]);
    Commission::create(['influencer_id' => $influencer->id, 'status' => 'payable', 'type' => 'percentage', 'value_minor' => 750]);

    $this->actingAs($user)
        ->getJson('/api/v1/account/influencer/commissions')
        ->assertOk()
        ->assertJsonPath('meta.summary.pending_minor', 2500)
        ->assertJsonPath('meta.summary.pending', Money::toMajor(2500))
        ->assertJsonPath('meta.summary.payable', Money::toMajor(750))
        ->assertJsonPath('meta.summary.paid', Money::toMajor(0))
        ->assertJsonPath('meta.currency', Money::code())
        ->assertJsonFragment(['value_minor' => 750, 'value' => Money::toMajor(750)]);
});
