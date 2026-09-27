<?php

use App\Models\Store;
use App\Models\StoreFollower;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function followStore(): Store
{
    $owner = User::factory()->create();

    return Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر المتابعة',
        'slug' => 'follow-store',
        'status' => 'active',
    ]);
}

test('following a store requires authentication', function () {
    $store = followStore();

    $this->postJson("/api/v1/stores/{$store->slug}/follow")->assertStatus(401);
    $this->deleteJson("/api/v1/stores/{$store->slug}/follow")->assertStatus(401);
});

test('a user can follow, not twice, and unfollow a store', function () {
    $user = User::factory()->create();
    $store = followStore();

    $this->actingAs($user)->postJson("/api/v1/stores/{$store->slug}/follow")
        ->assertStatus(201)
        ->assertJsonPath('data.followers_count', 1);

    $this->actingAs($user)->postJson("/api/v1/stores/{$store->slug}/follow")
        ->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'ALREADY_FOLLOWING');

    expect(StoreFollower::where('user_id', $user->id)->where('store_id', $store->id)->count())->toBe(1);

    $this->actingAs($user)->deleteJson("/api/v1/stores/{$store->slug}/follow")
        ->assertOk()
        ->assertJsonPath('data.followers_count', 0);

    expect(StoreFollower::where('user_id', $user->id)->where('store_id', $store->id)->count())->toBe(0);
});

test('follow state is isolated per user', function () {
    $alice = User::factory()->create();
    $bob = User::factory()->create();
    $store = followStore();

    $this->actingAs($alice)->postJson("/api/v1/stores/{$store->slug}/follow")
        ->assertStatus(201)
        ->assertJsonPath('data.followers_count', 1);

    $this->actingAs($bob)->getJson("/api/v1/stores/{$store->slug}")
        ->assertOk()
        ->assertJsonPath('data.is_followed', false);

    $this->actingAs($bob)->postJson("/api/v1/stores/{$store->slug}/follow")
        ->assertStatus(201)
        ->assertJsonPath('data.followers_count', 2);

    $this->actingAs($alice)->getJson("/api/v1/stores/{$store->slug}")
        ->assertOk()
        ->assertJsonPath('data.is_followed', true);
});

test('follow responses conform to the OpenAPI contract', function () {
    $user = User::factory()->create();
    $store = followStore();

    $follow = $this->actingAs($user)->postJson("/api/v1/stores/{$store->slug}/follow");
    $follow->assertStatus(201);
    ApiContract::assertValid($follow);

    $unfollow = $this->actingAs($user)->deleteJson("/api/v1/stores/{$store->slug}/follow");
    $unfollow->assertOk();
    ApiContract::assertValid($unfollow);
});
