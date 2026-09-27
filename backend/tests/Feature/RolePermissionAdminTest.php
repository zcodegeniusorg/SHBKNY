<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;

uses(RefreshDatabase::class);

test('super_admin can read the roles and permissions lists', function () {
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    $this->actingAs($admin)->getJson('/api/v1/roles')
        ->assertOk()
        ->assertJsonPath('data.0.name', 'super_admin');

    $this->actingAs($admin)->getJson('/api/v1/permissions')
        ->assertOk()
        ->assertJsonPath('data.0.name', 'users.view');
});

test('an admin-panel role with the permission can read the lists', function () {
    $finance = User::factory()->create();
    $finance->assignRole('finance');

    $this->actingAs($finance)->getJson('/api/v1/roles')->assertOk();
    $this->actingAs($finance)->getJson('/api/v1/permissions')->assertOk();
});

test('a customer without the permission is forbidden', function () {
    $customer = User::factory()->create();

    $this->actingAs($customer)->getJson('/api/v1/roles')->assertStatus(403);
    $this->actingAs($customer)->getJson('/api/v1/permissions')->assertStatus(403);
});

test('roles endpoints require authentication', function () {
    $this->getJson('/api/v1/roles')->assertStatus(401);
    $this->getJson('/api/v1/permissions')->assertStatus(401);
});

test('seeder creates the documented roles', function () {
    expect(Role::pluck('name')->all())
        ->toContain('super_admin')
        ->toContain('finance')
        ->toContain('support')
        ->toContain('moderation')
        ->toContain('marketing')
        ->toContain('store_management');
});
