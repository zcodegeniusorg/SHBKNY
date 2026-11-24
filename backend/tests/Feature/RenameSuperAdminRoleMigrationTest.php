<?php

use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

uses(RefreshDatabase::class);

/** TestCase seeds the current roles; start instead from a database seeded before the rename. */
function preRenameRoles(): void
{
    Role::query()->delete();
    Permission::query()->delete();
    app(PermissionRegistrar::class)->forgetCachedPermissions();
    Permission::findOrCreate('users.view', 'web');
    Role::findOrCreate('customer', 'web'); // the User factory assigns it
}

function runRenameSuperAdminMigration(): void
{
    (require database_path('migrations/2026_11_25_000001_rename_super_admin_role_to_admin.php'))->up();
    app(PermissionRegistrar::class)->forgetCachedPermissions();
}

test('renames super_admin to admin, keeps its holders and grants every permission', function () {
    preRenameRoles();
    $old = Role::findOrCreate('super_admin', 'web');
    $old->syncPermissions(['users.view']);
    $owner = User::factory()->create();
    $owner->assignRole('super_admin');

    runRenameSuperAdminMigration();

    $owner->refresh();
    expect(Role::query()->where('name', 'super_admin')->exists())->toBeFalse()
        ->and($owner->getRoleNames()->sort()->values()->all())->toBe(['admin', 'customer'])
        ->and($owner->hasAllPermissions(RolePermissionSeeder::PERMISSIONS))->toBeTrue()
        ->and(Role::findByName('admin', 'web')->id)->toBe($old->id);
});

test('moves super_admin holders to an existing admin role', function () {
    preRenameRoles();
    Role::findOrCreate('admin', 'web');
    Role::findOrCreate('super_admin', 'web');
    $owner = User::factory()->create();
    $owner->assignRole('super_admin');
    $other = User::factory()->create();
    $other->assignRole(['super_admin', 'admin']);

    runRenameSuperAdminMigration();

    expect(Role::query()->where('name', 'super_admin')->exists())->toBeFalse()
        ->and($owner->refresh()->getRoleNames()->sort()->values()->all())->toBe(['admin', 'customer'])
        ->and($other->refresh()->getRoleNames()->sort()->values()->all())->toBe(['admin', 'customer'])
        ->and($owner->hasPermissionTo('finance.manage'))->toBeTrue();
});

test('does nothing when neither role exists', function () {
    preRenameRoles();

    runRenameSuperAdminMigration();

    expect(Role::query()->pluck('name')->all())->toBe(['customer'])
        ->and(Permission::query()->pluck('name')->all())->toBe(['users.view']);
});

test('leaves other roles untouched', function () {
    preRenameRoles();
    Role::findOrCreate('super_admin', 'web');
    $support = Role::findOrCreate('support', 'web');
    $support->syncPermissions(['users.view']);

    runRenameSuperAdminMigration();

    expect($support->refresh()->permissions->pluck('name')->all())->toBe(['users.view']);
});
