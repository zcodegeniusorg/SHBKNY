<?php

use App\Domain\Users\Models\UserAddress;
use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('address index lists only the current user addresses', function () {
    $user = User::factory()->create();
    $other = User::factory()->create();

    UserAddress::factory()->for($user)->create(['label' => 'home']);
    UserAddress::factory()->for($other)->create(['label' => 'office']);

    $this->actingAs($user)->getJson('/api/v1/profile/addresses')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.label', 'home');
});

test('address store creates an address and sets default exclusivity', function () {
    $user = User::factory()->create();
    UserAddress::factory()->for($user)->create(['label' => 'office', 'is_default' => true]);

    $this->actingAs($user)->postJson('/api/v1/profile/addresses', [
        'label' => 'home',
        'name' => 'المستلم',
        'phone' => '1000000000',
        'address_line1' => 'شارع الاستقلال',
        'city' => 'الأسكندرية',
        'country' => 'KW',
        'is_default' => true,
    ])->assertStatus(201)
        ->assertJsonPath('data.label', 'home')
        ->assertJsonPath('data.is_default', true);

    expect(UserAddress::where('user_id', $user->id)->where('is_default', true)->count())->toBe(1)
        ->and(AuditLog::where('action', 'user.address.create')->count())->toBe(1);
});

test('address store validates required fields', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->postJson('/api/v1/profile/addresses', [
        'label' => 'شقة',
    ])->assertStatus(422);
});

test('address update modifies the address', function () {
    $user = User::factory()->create();
    $address = UserAddress::factory()->for($user)->create();

    $this->actingAs($user)->putJson("/api/v1/profile/addresses/{$address->id}", [
        'label' => 'office',
        'name' => 'محدث',
        'phone' => '1000000000',
        'address_line1' => 'شارع جديد',
        'city' => 'الجيزة',
    ])->assertOk()
        ->assertJsonPath('data.name', 'محدث')
        ->assertJsonPath('data.label', 'office');
});

test('address cannot be modified or deleted by another user', function () {
    $owner = User::factory()->create();
    $intruder = User::factory()->create();
    $address = UserAddress::factory()->for($owner)->create();

    $this->actingAs($intruder)->putJson("/api/v1/profile/addresses/{$address->id}", [
        'label' => 'office',
        'name' => 'مقتحم',
        'phone' => '1000000000',
        'address_line1' => 'شارع',
        'city' => 'مدينة',
    ])->assertStatus(403);

    $this->actingAs($intruder)->deleteJson("/api/v1/profile/addresses/{$address->id}")->assertStatus(403);

    expect(UserAddress::whereKey($address->id)->exists())->toBeTrue();
});

test('address destroy deletes the address and logs the audit entry', function () {
    $user = User::factory()->create();
    $address = UserAddress::factory()->for($user)->create();

    $this->actingAs($user)->deleteJson("/api/v1/profile/addresses/{$address->id}")->assertOk();

    expect(UserAddress::whereKey($address->id)->exists())->toBeFalse()
        ->and(AuditLog::where('action', 'user.address.delete')->count())->toBe(1);
});

test('address endpoints require authentication', function () {
    $this->getJson('/api/v1/profile/addresses')->assertStatus(401);
    $this->postJson('/api/v1/profile/addresses', [])->assertStatus(401);
});
