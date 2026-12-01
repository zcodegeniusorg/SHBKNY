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

    /** Every permission the app checks; also used by the super_admin → admin migration. */
    public const array PERMISSIONS = [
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
        /* نطاق 5.1: curation المشاهير على مستوى المنصة + الفئات [43/48]. */
        'influencers.view',
        'influencers.manage',
        /* صفحة خطة التطوير — للمطور فقط، لا تُمنح لأي دور لوحات إدارة. */
        'dev_plans.view',
        'dev_plans.manage',
        /* S1 — الدفتر المالي: عرض القيود والأرصدة + معالجة طلبات السحب. */
        'finance.view',
        'finance.manage',
        /* إدارة الطلبات من لوحة الأدمن: عرض/تعديل الحالة والإلغاء والاسترداد والملاحظات. */
        'orders.view',
        'orders.manage',
        /* إدارة منتجات كل المتاجر من لوحة الأدمن. */
        'products.view',
        'products.manage',
        /* المحاسبة: عرض الدفاتر والتقارير، وقيود يدوية وتوريد COD. */
        'accounting.view',
        'accounting.manage',
        /* S2 — الكوبونات: عرض/إدارة كوبونات المنصة. */
        'coupons.view',
        'coupons.manage',
        /* S4 — الفواتير وإشعارات الدائن: عرض/إدارة (أدمن). */
        'invoices.view',
        'invoices.manage',
        /* S5 — المرتجعات/الاستبدال. */
        'returns.view',
        'returns.manage',
        /* S10 — الباقات والاشتراكات. */
        'packages.view',
        'packages.manage',
        'subscriptions.view',
        'subscriptions.manage',
    ];

    public function run(): void
    {
        $all = self::PERMISSIONS;

        foreach ($all as $permission) {
            Permission::findOrCreate($permission, self::GUARD);
        }

        $matrix = [
            'admin' => $all,
            'finance' => [
                'users.view', 'settings.view', 'feature_flags.view', 'legal_pages.view', 'home_sections.view',
                'audit.view', 'roles.view', 'permissions.view', 'stores.view',
                'finance.view', 'finance.manage',
                'accounting.view', 'accounting.manage',
                'orders.view',
                'products.view',
                'coupons.view',
                'invoices.view', 'invoices.manage',
                'returns.view', 'returns.manage',
                'packages.view', 'subscriptions.view',
            ],
            'support' => ['users.view', 'orders.view', 'audit.view', 'roles.view', 'permissions.view'],
            'moderation' => [
                'users.view', 'users.manage', 'moderation.manage', 'reports.manage',
                'audit.view', 'roles.view', 'permissions.view', 'stores.view', 'stores.manage',
                'influencers.view',
            ],
            'marketing' => [
                'users.view', 'settings.view', 'feature_flags.view', 'home_sections.view',
                'audit.view', 'roles.view', 'permissions.view',
                'influencers.view', 'influencers.manage',
                'coupons.view', 'coupons.manage',
            ],
            'store_management' => [
                'users.view', 'settings.view', 'feature_flags.view', 'legal_pages.view',
                'home_sections.view',
                'audit.view', 'roles.view', 'permissions.view', 'stores.view', 'stores.manage',
                'catalog.view', 'catalog.manage',
                /* التاجر يقيّم ويختار المشاهير — لكن داخل متجره فقط [2.1/50]. */
                'influencers.view',
            ],
            'customer' => [],
            /* التاجر يشتريون ب Tier لا بصلاحية: منح `influencers.manage` لأي
             * متجر يجعله يتجاوز StoreScope ويري كل المنصة — وهذا ممنوع [2.1]. */
            'store' => [],
            /* دور المشهور: ملفه هو صلاحيته. إدارة الملف تمرّ بملكية `user_id`. */
            'influencer' => [],
            /* دور المطور: صفحة خطة التطوير فقط. لا يفتح لوحات الإدارة ولا
             *Moderation؛ خطة التطوير أداة متابعة لا قناة صلاحيات. */
            'developer' => ['dev_plans.view', 'dev_plans.manage'],
        ];

        foreach ($matrix as $role => $permissions) {
            Role::findOrCreate($role, self::GUARD)->syncPermissions($permissions);
        }
    }
}
