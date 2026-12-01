<?php

use App\Models\AuthSession;
use App\Models\Store;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function controlAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    return $admin;
}

test('admin suspends a user with a reason and kills their tokens', function () {
    $admin = controlAdmin();
    $user = User::factory()->create();
    $user->createToken('t');

    $this->actingAs($admin)->postJson("/api/v1/admin/users/{$user->id}/suspend", ['reason' => 'مخالفة الشروط'])
        ->assertOk()
        ->assertJsonPath('data.is_active', false)
        ->assertJsonPath('data.suspension_reason', 'مخالفة الشروط');

    expect($user->fresh()->tokens()->count())->toBe(0);
    expect(AuthSession::query()->where('user_id', $user->id)->count())->toBe(0);
});

test('suspend requires a reason and cannot target yourself', function () {
    $admin = controlAdmin();
    $user = User::factory()->create();

    $this->actingAs($admin)->postJson("/api/v1/admin/users/{$user->id}/suspend", [])
        ->assertStatus(422);

    $this->actingAs($admin)->postJson("/api/v1/admin/users/{$admin->id}/suspend", ['reason' => 'اختبار'])
        ->assertStatus(409);
});

test('admin reactivates a suspended user', function () {
    $admin = controlAdmin();
    $user = User::factory()->create();

    $this->actingAs($admin)->postJson("/api/v1/admin/users/{$user->id}/suspend", ['reason' => 'اختبار'])->assertOk();
    $this->actingAs($admin)->postJson("/api/v1/admin/users/{$user->id}/reactivate")
        ->assertOk()
        ->assertJsonPath('data.is_active', true)
        ->assertJsonPath('data.suspension_reason', null);
});

test('admin resets a password and the old sessions end', function () {
    $admin = controlAdmin();
    $user = User::factory()->create();
    $user->createToken('t');

    $this->actingAs($admin)->postJson("/api/v1/admin/users/{$user->id}/password", ['password' => 'NewPassw0rd!'])
        ->assertOk();

    expect(Hash::check('NewPassw0rd!', $user->fresh()->password))->toBeTrue();
    expect($user->fresh()->tokens()->count())->toBe(0);

    $this->actingAs($admin)->postJson("/api/v1/admin/users/{$user->id}/password", ['password' => 'short'])
        ->assertStatus(422);
});

test('admin anonymizes a user and keeps the row', function () {
    $admin = controlAdmin();
    $user = User::factory()->create(['email' => 'real@example.com']);

    $this->actingAs($admin)->deleteJson("/api/v1/admin/users/{$user->id}")
        ->assertOk()
        ->assertJsonPath('data.is_active', false);

    $fresh = $user->fresh();
    expect($fresh)->not->toBeNull();
    expect($fresh->email)->not->toBe('real@example.com');
    expect($fresh->anonymized_at)->not->toBeNull();
    expect($fresh->phone)->toBeNull();
});

test('a store owner cannot be anonymized', function () {
    $admin = controlAdmin();
    $owner = User::factory()->create();
    Store::factory()->create(['user_id' => $owner->id]);

    $this->actingAs($admin)->deleteJson("/api/v1/admin/users/{$owner->id}")
        ->assertStatus(409);
});

test('user management needs users.manage', function () {
    $support = User::factory()->create();
    $support->assignRole('support');
    $target = User::factory()->create();

    $this->actingAs($support)->postJson("/api/v1/admin/users/{$target->id}/suspend", ['reason' => 'اختبار'])
        ->assertForbidden();
    $this->actingAs($support)->deleteJson("/api/v1/admin/users/{$target->id}")
        ->assertForbidden();
});

test('admin rejects a store with a reason and notifies the owner', function () {
    $admin = controlAdmin();
    $store = Store::factory()->create(['status' => 'pending']);

    $this->actingAs($admin)->postJson("/api/v1/admin/stores/{$store->id}/reject", ['reason' => 'بيانات ناقصة'])
        ->assertOk()
        ->assertJsonPath('data.status', 'rejected')
        ->assertJsonPath('data.moderation_note', 'بيانات ناقصة');

    $this->assertDatabaseHas('notifications', ['user_id' => $store->user_id, 'type' => 'store.rejected']);
});

test('admin edits store fields', function () {
    $admin = controlAdmin();
    $store = Store::factory()->create();

    $this->actingAs($admin)->putJson("/api/v1/admin/stores/{$store->id}", [
        'name' => 'اسم جديد',
        'contact_phone' => '+96550000000',
    ])->assertOk()->assertJsonPath('data.name', 'اسم جديد');

    expect($store->fresh()->contact_phone)->toBe('+96550000000');
});

test('admin changes store owner', function () {
    $admin = controlAdmin();
    $store = Store::factory()->create();
    $oldOwner = $store->owner;
    $newOwner = User::factory()->create();

    $this->actingAs($admin)->postJson("/api/v1/admin/stores/{$store->id}/owner", ['user_id' => $newOwner->id])
        ->assertOk();

    expect($store->fresh()->user_id)->toBe($newOwner->id);
    expect($newOwner->fresh()->hasRole('store'))->toBeTrue();
});

test('owner change is refused when the new owner already has a store', function () {
    $admin = controlAdmin();
    $store = Store::factory()->create();
    $other = Store::factory()->create();

    $this->actingAs($admin)->postJson("/api/v1/admin/stores/{$store->id}/owner", ['user_id' => $other->user_id])
        ->assertStatus(409);
});

test('admin deletes an empty store and it is archived', function () {
    $admin = controlAdmin();
    $store = Store::factory()->create();

    $this->actingAs($admin)->deleteJson("/api/v1/admin/stores/{$store->id}")->assertOk();

    expect(Store::query()->find($store->id))->toBeNull();
    expect(Store::withTrashed()->find($store->id))->not->toBeNull();
});
