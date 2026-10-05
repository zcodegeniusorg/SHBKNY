import type { AdminRole } from '~/types/admin'

export const ADMIN_ROLE_NAMES: readonly string[] = [
  'super_admin',
  'finance',
  'moderation',
  'marketing',
  'support',
  'store_management',
]

/**
 * دور المطور **ليس** دور لوحة إدارة: لا يظهر في `ADMIN_ROLE_NAMES` ولا يفتح
 * `/admin`. فحصه قائم بذاته حتى لا يفتح `isAdminRole` بالخطأ.
 */
export const DEVELOPER_ROLE_NAMES: readonly string[] = ['developer']

export type AdminPermission =
  | 'users.view'
  | 'users.manage'
  | 'roles.view'
  | 'roles.manage'
  | 'permissions.view'
  | 'permissions.manage'
  | 'settings.view'
  | 'settings.manage'
  | 'feature_flags.view'
  | 'feature_flags.manage'
  | 'legal_pages.view'
  | 'legal_pages.manage'
  | 'audit.view'
  | 'moderation.manage'
  | 'reports.manage'
  | 'stores.view'
  | 'stores.manage'
  | 'catalog.view'
  | 'catalog.manage'
  | 'home_sections.view'
  | 'home_sections.manage'
  | 'influencers.view'
  | 'influencers.manage'
  | 'dev_plans.view'
  | 'dev_plans.manage'

export const ALL_ADMIN_PERMISSIONS: readonly AdminPermission[] = [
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
  'audit.view',
  'moderation.manage',
  'reports.manage',
  'stores.view',
  'stores.manage',
  'catalog.view',
  'catalog.manage',
  'home_sections.view',
  'home_sections.manage',
  'influencers.view',
  'influencers.manage',
  'dev_plans.view',
  'dev_plans.manage',
]

/**
 * مرآة مصفوفة الأدوار/الصلاحيات في backend/database/seeders/RolePermissionSeeder.php
 * تُستخدم لتصفية روابط لوحة الإدارة وحماية المسارات قبل (أو عند) وصول 403 من الخادم.
 */
export const ROLE_PERMISSIONS: Record<AdminRole, readonly AdminPermission[]> = {
  super_admin: ALL_ADMIN_PERMISSIONS,
  finance: [
    'users.view',
    'settings.view',
    'feature_flags.view',
    'legal_pages.view',
    'audit.view',
    'roles.view',
    'permissions.view',
    'stores.view',
    'home_sections.view',
  ],
  support: ['users.view', 'audit.view', 'roles.view', 'permissions.view'],
  moderation: [
    'users.view',
    'users.manage',
    'moderation.manage',
    'reports.manage',
    'audit.view',
    'roles.view',
    'permissions.view',
    'stores.view',
    'stores.manage',
    'influencers.view',
  ],
  marketing: [
    'users.view',
    'settings.view',
    'feature_flags.view',
    'audit.view',
    'roles.view',
    'permissions.view',
    'home_sections.view',
    'influencers.view',
    'influencers.manage',
  ],
  store_management: [
    'users.view',
    'settings.view',
    'feature_flags.view',
    'legal_pages.view',
    'audit.view',
    'roles.view',
    'permissions.view',
    'stores.view',
    'stores.manage',
    'catalog.view',
    'catalog.manage',
    'home_sections.view',
    // مطابقة `RolePermissionSeeder`: مدير المتجر يشوف المشاهير ولا يديرهم.
    'influencers.view',
  ],
  developer: ['dev_plans.view', 'dev_plans.manage'],
}

export function isAdminRole(role: string | undefined | null): boolean {
  return ADMIN_ROLE_NAMES.includes(role ?? '')
}

export function isDeveloperRole(role: string | undefined | null): boolean {
  return DEVELOPER_ROLE_NAMES.includes(role ?? '')
}

export function permissionsForRole(role: string | undefined | null): readonly AdminPermission[] {
  return (role && role in ROLE_PERMISSIONS ? ROLE_PERMISSIONS[role as AdminRole] : []) ?? []
}

export function can(role: string | undefined | null, permission: AdminPermission): boolean {
  return permissionsForRole(role).includes(permission)
}