<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

/**
 * الأدوار والصلاحيات الأولية (Spatie) — قائمة قسم 108 + صلاحيات لوحات الإدارة.
 * تُفحص الصلاحية لا الدور [2.4]. أرقام/قوائم الأدوار عند الاقتضاء تُدار من
 * لوحة الإدارة لاحقًا (نطاق 1.6)، والقاعدة الأساسية تنشأ هنا.
 */
final class RolePermissionSeeder extends Seeder
{
    public const string GUARD = 'web';

    public function run(): void
    {
        $all = [
            'users.view',
            'users.manage',
            'roles.view',
            'roles.manage',
            'permissions.view',
            'permissions.manage',
            'settings.view',
            'settings.manage',
            'feature_flags.view',
            'feature_flags.manage',
            'legal_pages.view',
            'legal_pages.manage',
            'home_sections.view',
            'home_sections.manage',
            'audit.view',
            'moderation.manage',
            'reports.manage',
            'stores.view',
            'stores.manage',
            'catalog.view',
            'catalog.manage',
        ];

        foreach ($all as $permission) {
            Permission::findOrCreate($permission, self::GUARD);
        }

        $matrix = [
            'super_admin' => $all,
            'finance' => [
                'users.view', 'settings.view', 'feature_flags.view', 'legal_pages.view', 'home_sections.view',
                'audit.view', 'roles.view', 'permissions.view', 'stores.view',
            ],
            'support' => ['users.view', 'audit.view', 'roles.view', 'permissions.view'],
            'moderation' => [
                'users.view', 'users.manage', 'moderation.manage', 'reports.manage',
                'audit.view', 'roles.view', 'permissions.view', 'stores.view', 'stores.manage',
            ],
            'marketing' => [
                'users.view', 'settings.view', 'feature_flags.view', 'home_sections.view',
                'audit.view', 'roles.view', 'permissions.view',
            ],
            'store_management' => [
                'users.view', 'settings.view', 'feature_flags.view', 'legal_pages.view',
                'home_sections.view',
                'audit.view', 'roles.view', 'permissions.view', 'stores.view', 'stores.manage',
                'catalog.view', 'catalog.manage',
            ],
            'customer' => [],
            'store' => [],
        ];

        foreach ($matrix as $role => $permissions) {
            Role::findOrCreate($role, self::GUARD)->syncPermissions($permissions);
        }
    }
}
