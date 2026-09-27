<?php

use App\Models\Store;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function contractStoreFixture(): Store
{
    $owner = User::factory()->create();

    return Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر التعاقد',
        'slug' => 'contract-store',
        'description' => 'وصف المتجر',
        'country' => 'KW',
        'status' => 'active',
    ]);
}

test('public store list conforms to the OpenAPI contract', function () {
    contractStoreFixture();

    $response = $this->getJson('/api/v1/stores');

    $response->assertOk();
    ApiContract::assertValid($response);
    $response->assertJsonPath('data.0.slug', 'contract-store')
        ->assertJsonPath('data.0.status', 'active')
        ->assertJsonStructure(['meta' => ['pagination' => ['current_page', 'per_page', 'total']]]);
});

test('public store show conforms to the OpenAPI contract', function () {
    $store = contractStoreFixture();

    $response = $this->getJson('/api/v1/stores/'.$store->slug);

    $response->assertOk();
    ApiContract::assertValid($response);
    $response->assertJsonPath('data.slug', 'contract-store')
        ->assertJsonPath('data.status', 'active');
});
