<?php

use App\Models\Store;
use App\Models\StoreSectionSetting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function sectionSettingsStore(): Store
{
    $owner = User::factory()->create();

    return Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر الأقسام',
        'slug' => 'sections-store',
        'status' => 'active',
    ]);
}

test('owner without saved settings gets every section visible in default order', function () {
    $store = sectionSettingsStore();

    $this->actingAs($store->owner)->getJson("/api/v1/account/store/{$store->id}/sections")
        ->assertOk()
        ->assertJsonCount(3, 'data')
        ->assertJsonPath('data.0', ['section_type' => 'best_sellers', 'is_visible' => true, 'order' => 0])
        ->assertJsonPath('data.1', ['section_type' => 'offers', 'is_visible' => true, 'order' => 1])
        ->assertJsonPath('data.2', ['section_type' => 'new_arrivals', 'is_visible' => true, 'order' => 2]);
});

test('settings read back exactly what the owner saved', function () {
    $store = sectionSettingsStore();

    $this->actingAs($store->owner)->putJson("/api/v1/account/store/{$store->id}/sections", [
        'sections' => [
            ['section_type' => 'best_sellers', 'is_visible' => true, 'order' => 2],
            ['section_type' => 'offers', 'is_visible' => false, 'order' => 0],
            ['section_type' => 'new_arrivals', 'is_visible' => true, 'order' => 1],
        ],
    ])->assertOk();

    $this->actingAs($store->owner)->getJson("/api/v1/account/store/{$store->id}/sections")
        ->assertOk()
        ->assertJsonPath('data.0', ['section_type' => 'best_sellers', 'is_visible' => true, 'order' => 2])
        ->assertJsonPath('data.1', ['section_type' => 'offers', 'is_visible' => false, 'order' => 0])
        ->assertJsonPath('data.2', ['section_type' => 'new_arrivals', 'is_visible' => true, 'order' => 1]);
});

test('a section type without a saved row is hidden once any row exists', function () {
    $store = sectionSettingsStore();

    StoreSectionSetting::query()->create([
        'store_id' => $store->id,
        'section_type' => 'offers',
        'is_visible' => true,
        'order' => 5,
    ]);

    $this->actingAs($store->owner)->getJson("/api/v1/account/store/{$store->id}/sections")
        ->assertOk()
        ->assertJsonPath('data.0', ['section_type' => 'best_sellers', 'is_visible' => false, 'order' => 0])
        ->assertJsonPath('data.1', ['section_type' => 'offers', 'is_visible' => true, 'order' => 5])
        ->assertJsonPath('data.2', ['section_type' => 'new_arrivals', 'is_visible' => false, 'order' => 2]);
});

test('a non-owner cannot read section settings', function () {
    $store = sectionSettingsStore();
    $other = User::factory()->create();

    $this->actingAs($other)->getJson("/api/v1/account/store/{$store->id}/sections")
        ->assertStatus(403);
});

test('a guest cannot read section settings', function () {
    $store = sectionSettingsStore();

    $this->getJson("/api/v1/account/store/{$store->id}/sections")
        ->assertStatus(401);
});

test('section settings response conforms to the OpenAPI contract', function () {
    $store = sectionSettingsStore();

    $response = $this->actingAs($store->owner)->getJson("/api/v1/account/store/{$store->id}/sections");

    $response->assertOk();
    ApiContract::assertValid($response);
});
