<?php

use App\Models\Store;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function campaignStore(string $slug = 'campaigns-store'): Store
{
    $owner = User::factory()->create();

    return Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر الحملات',
        'slug' => $slug,
        'status' => 'active',
    ]);
}

function campaignPayload(array $overrides = []): array
{
    return array_merge([
        'name' => 'حملة العودة للمدارس',
        'commission_type' => 'percentage',
        'commission_value_minor' => 1000,
        'starts_at' => '2026-10-01 00:00:00',
        'ends_at' => '2026-11-01 00:00:00',
        'is_public_to_influencers' => true,
        'applies_to_all_products' => true,
    ], $overrides);
}

test('campaign list returns the campaigns of the store as a flat data array', function () {
    $store = campaignStore();

    $this->actingAs($store->owner)
        ->postJson("/api/v1/account/store/{$store->id}/campaigns", campaignPayload())
        ->assertCreated()
        ->assertJsonPath('data.name', 'حملة العودة للمدارس')
        ->assertJsonPath('data.status', 'draft');

    $this->actingAs($store->owner)
        ->getJson("/api/v1/account/store/{$store->id}/campaigns")
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.name', 'حملة العودة للمدارس')
        ->assertJsonPath('data.0.status', 'draft');
});

test('campaign list is empty for a store without campaigns', function () {
    $store = campaignStore();

    $this->actingAs($store->owner)
        ->getJson("/api/v1/account/store/{$store->id}/campaigns")
        ->assertOk()
        ->assertJsonCount(0, 'data');
});

test('campaigns of another store never leak into the list', function () {
    $mine = campaignStore('mine');
    $other = campaignStore('other');

    $this->actingAs($other->owner)
        ->postJson("/api/v1/account/store/{$other->id}/campaigns", campaignPayload(['name' => 'حملة غيري']));

    $this->actingAs($mine->owner)
        ->getJson("/api/v1/account/store/{$mine->id}/campaigns")
        ->assertOk()
        ->assertJsonCount(0, 'data');
});

test('a non-member cannot read campaigns', function () {
    $store = campaignStore();
    $stranger = User::factory()->create();

    $this->actingAs($stranger)
        ->getJson("/api/v1/account/store/{$store->id}/campaigns")
        ->assertForbidden();
});

test('publishing a draft campaign marks it active', function () {
    $store = campaignStore();

    $created = $this->actingAs($store->owner)
        ->postJson("/api/v1/account/store/{$store->id}/campaigns", campaignPayload())
        ->assertCreated()
        ->json('data');

    $this->actingAs($store->owner)
        ->postJson("/api/v1/account/store/{$store->id}/campaigns/{$created['id']}/publish")
        ->assertOk()
        ->assertJsonPath('data.status', 'active');

    $this->actingAs($store->owner)
        ->getJson("/api/v1/account/store/{$store->id}/campaigns")
        ->assertOk()
        ->assertJsonPath('data.0.status', 'active');
});

test('a campaign of another store cannot be published through this store', function () {
    $mine = campaignStore('mine');
    $other = campaignStore('other');

    $created = $this->actingAs($other->owner)
        ->postJson("/api/v1/account/store/{$other->id}/campaigns", campaignPayload())
        ->assertCreated()
        ->json('data');

    $this->actingAs($mine->owner)
        ->postJson("/api/v1/account/store/{$mine->id}/campaigns/{$created['id']}/publish")
        ->assertNotFound();
});

test('a guest gets 401 — not 500 — when the campaigns list is unauthorized', function () {
    $store = campaignStore();

    $this->getJson("/api/v1/account/store/{$store->id}/campaigns")
        ->assertUnauthorized()
        ->assertJsonPath('errors.0.code', 'unauthenticated');
});

test('a non-member gets 403 — not 500 — on the campaigns list', function () {
    $store = campaignStore();
    $stranger = User::factory()->create();

    $this->actingAs($stranger)
        ->getJson("/api/v1/account/store/{$store->id}/campaigns")
        ->assertForbidden()
        ->assertJsonPath('errors.0.code', 'forbidden');
});
