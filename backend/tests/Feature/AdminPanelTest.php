<?php

use App\Models\AuditLog;
use App\Models\User;
use App\Support\Audit\AuditService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function adminUser(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    return $admin;
}

test('super_admin can list, search and view users', function () {
    $admin = adminUser();
    User::factory()->create(['name' => 'أحمد محمد']);
    User::factory()->withRoles([User::ROLE_STORE])->create(['name' => 'سارة علي']);

    $this->actingAs($admin)->getJson('/api/v1/admin/users?role=store')
        ->assertOk()
        ->assertJsonStructure(['data', 'meta' => ['pagination'], 'errors'])
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.name', 'سارة علي');

    $this->actingAs($admin)->getJson('/api/v1/admin/users?search=أحمد')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.roles.0', 'customer');

    ApiContract::assertValid(
        $this->actingAs($admin)->getJson('/api/v1/admin/users?role=store'),
    );
});

test('admin user endpoints require users permission', function () {
    $support = User::factory()->create();
    $support->assignRole('support');

    User::factory()->create();

    $this->actingAs($support)->getJson('/api/v1/admin/users')->assertOk();

    $target = User::factory()->create();
    $this->actingAs($support)->putJson("/api/v1/admin/users/{$target->id}", ['is_active' => false])
        ->assertStatus(403);
});

test('customers are forbidden from the admin endpoints', function () {
    $customer = User::factory()->create();

    $this->actingAs($customer)->getJson('/api/v1/admin/users')->assertStatus(403);
    $this->actingAs($customer)->getJson('/api/v1/admin/audit-logs')->assertStatus(403);
    $this->actingAs($customer)->getJson('/api/v1/admin/roles')->assertStatus(403);
});

test('unauthenticated admin requests are rejected', function () {
    $this->getJson('/api/v1/admin/users')->assertStatus(401);
    $this->getJson('/api/v1/admin/audit-logs')->assertStatus(401);
});

test('super_admin can update a user status and roles', function () {
    $admin = adminUser();
    $target = User::factory()->create();

    $this->actingAs($admin)->putJson("/api/v1/admin/users/{$target->id}", [
        'is_active' => false,
        'roles' => ['support'],
    ])->assertOk()
        ->assertJsonPath('data.is_active', false)
        ->assertJsonPath('data.roles.0', 'support')
        ->assertJsonPath('data.role', 'support');

    expect($target->fresh()->is_active)->toBeFalse();

    expect(AuditLog::where('action', 'admin.user.update')->where('entity_id', (string) $target->id)->count())->toBe(1);
});

test('super_admin can create, update and delete a custom role', function () {
    $admin = adminUser();

    $created = $this->actingAs($admin)->postJson('/api/v1/admin/roles', [
        'name' => 'agent',
        'permissions' => ['users.view'],
    ])->assertStatus(201)
        ->assertJsonPath('data.name', 'agent')
        ->assertJsonPath('data.permissions.0', 'users.view');

    $roleId = $created->json('data.id');

    $this->actingAs($admin)->putJson("/api/v1/admin/roles/{$roleId}", [
        'name' => 'manager',
        'permissions' => ['users.view', 'audit.view'],
    ])->assertOk()
        ->assertJsonPath('data.name', 'manager')
        ->assertJsonCount(2, 'data.permissions');

    $this->actingAs($admin)->deleteJson("/api/v1/admin/roles/{$roleId}")->assertOk();

    expect(Role::whereKey($roleId)->exists())->toBeFalse();
});

test('role names must be unique', function () {
    $admin = adminUser();

    $this->actingAs($admin)->postJson('/api/v1/admin/roles', ['name' => 'support'])
        ->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');
});

test('system roles cannot be modified or deleted', function () {
    $admin = adminUser();
    $superAdmin = Role::where('name', 'super_admin')->firstOrFail();

    $this->actingAs($admin)->putJson("/api/v1/admin/roles/{$superAdmin->id}", ['name' => 'root'])
        ->assertStatus(403);

    $this->actingAs($admin)->deleteJson("/api/v1/admin/roles/{$superAdmin->id}")
        ->assertStatus(403);
});

test('a role assigned to users cannot be deleted', function () {
    $admin = adminUser();
    $finance = Role::where('name', 'finance')->firstOrFail();
    User::factory()->create()->assignRole('finance');

    $this->actingAs($admin)->deleteJson("/api/v1/admin/roles/{$finance->id}")
        ->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');
});

test('super_admin can list audit logs with filters', function () {
    $admin = adminUser();

    $target = User::factory()->create();
    AuditService::log('user.register', $target, [], ['role' => 'customer'], 'identity');

    $this->actingAs($admin)->getJson('/api/v1/admin/audit-logs?action=user.register')
        ->assertOk()
        ->assertJsonPath('data.0.action', 'user.register')
        ->assertJsonPath('data.0.entity_id', (string) $target->id);

    $this->actingAs($admin)->getJson('/api/v1/admin/audit-logs?ref=identity')
        ->assertOk()
        ->assertJsonPath('data.0.ref', 'identity');

    ApiContract::assertValid(
        $this->actingAs($admin)->getJson('/api/v1/admin/audit-logs?action=user.register'),
    );
});

test('audit logs require the audit permission', function () {
    $support = User::factory()->create();
    $support->assignRole('support');

    AuditService::log('user.register', User::factory()->create(), [], [], 'identity');

    $this->actingAs($support)->getJson('/api/v1/admin/audit-logs')->assertOk();
});
