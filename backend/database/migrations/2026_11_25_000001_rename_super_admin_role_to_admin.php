<?php

use Database\Seeders\RolePermissionSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

/**
 * The full-access role was renamed `super_admin` → `admin` in code (eb6cc05) without a data
 * change, so a database seeded before it keeps `super_admin`: its holders lose the admin panel
 * and never receive the new permissions (finance, coupons, invoices, returns, packages…).
 *
 * Renames the role in place (holders keep it), or — if both exist — moves the holders to `admin`
 * and deletes the then-empty `super_admin`.
 * Then makes sure every permission exists and `admin` has all of them. Touches no other role.
 * Does nothing on a database with neither role (a fresh install gets them from the seeder).
 */
return new class extends Migration
{
    public function up(): void
    {
        $guard = RolePermissionSeeder::GUARD;
        $old = Role::query()->where('name', 'super_admin')->where('guard_name', $guard)->first();
        $admin = Role::query()->where('name', 'admin')->where('guard_name', $guard)->first();

        if ($old === null && $admin === null) {
            return;
        }

        DB::transaction(function () use ($old, $admin, $guard): void {
            if ($old !== null && $admin === null) {
                $old->name = 'admin';
                $old->save();
                $admin = $old;
            } elseif ($old !== null && $admin !== null) {
                $holders = DB::table('model_has_roles')->where('role_id', $old->id)->get();
                foreach ($holders as $row) {
                    DB::table('model_has_roles')->insertOrIgnore([
                        'role_id' => $admin->id,
                        'model_type' => $row->model_type,
                        'model_id' => $row->model_id,
                    ]);
                }
                DB::table('model_has_roles')->where('role_id', $old->id)->delete();
                $old->delete();
            }

            foreach (RolePermissionSeeder::PERMISSIONS as $permission) {
                Permission::findOrCreate($permission, $guard);
            }
            $admin->givePermissionTo(RolePermissionSeeder::PERMISSIONS);
        });

        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }

    public function down(): void
    {
        // Irreversible on purpose: the code no longer knows `super_admin`.
    }
};
