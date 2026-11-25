//#region app/utils/admin-access.ts
var ADMIN_ROLE_NAMES = [
	"admin",
	"finance",
	"moderation",
	"marketing",
	"support",
	"store_management"
];
/**
* دور المطور **ليس** دور لوحة إدارة: لا يظهر في `ADMIN_ROLE_NAMES` ولا يفتح
* `/admin`. فحصه قائم بذاته حتى لا يفتح `isAdminRole` بالخطأ.
*/
var DEVELOPER_ROLE_NAMES = ["developer"];
/**
* مرآة مصفوفة الأدوار/الصلاحيات في backend/database/seeders/RolePermissionSeeder.php
* تُستخدم لتصفية روابط لوحة الإدارة وحماية المسارات قبل (أو عند) وصول 403 من الخادم.
*/
var ROLE_PERMISSIONS = {
	admin: [
		"users.view",
		"users.manage",
		"roles.view",
		"roles.manage",
		"permissions.view",
		"permissions.manage",
		"settings.view",
		"settings.manage",
		"feature_flags.view",
		"feature_flags.manage",
		"legal_pages.view",
		"legal_pages.manage",
		"audit.view",
		"moderation.manage",
		"reports.manage",
		"stores.view",
		"stores.manage",
		"catalog.view",
		"catalog.manage",
		"home_sections.view",
		"home_sections.manage",
		"influencers.view",
		"influencers.manage",
		"coupons.view",
		"coupons.manage",
		"invoices.view",
		"invoices.manage",
		"returns.view",
		"returns.manage",
		"finance.view",
		"finance.manage",
		"packages.view",
		"packages.manage",
		"subscriptions.view",
		"subscriptions.manage",
		"dev_plans.view",
		"dev_plans.manage"
	],
	finance: [
		"users.view",
		"settings.view",
		"feature_flags.view",
		"legal_pages.view",
		"home_sections.view",
		"audit.view",
		"roles.view",
		"permissions.view",
		"stores.view",
		"finance.view",
		"finance.manage",
		"coupons.view",
		"invoices.view",
		"invoices.manage",
		"returns.view",
		"returns.manage",
		"packages.view",
		"subscriptions.view"
	],
	support: [
		"users.view",
		"audit.view",
		"roles.view",
		"permissions.view"
	],
	moderation: [
		"users.view",
		"users.manage",
		"moderation.manage",
		"reports.manage",
		"audit.view",
		"roles.view",
		"permissions.view",
		"stores.view",
		"stores.manage",
		"influencers.view"
	],
	marketing: [
		"users.view",
		"settings.view",
		"feature_flags.view",
		"audit.view",
		"roles.view",
		"permissions.view",
		"home_sections.view",
		"influencers.view",
		"influencers.manage",
		"coupons.view",
		"coupons.manage"
	],
	store_management: [
		"users.view",
		"settings.view",
		"feature_flags.view",
		"legal_pages.view",
		"audit.view",
		"roles.view",
		"permissions.view",
		"stores.view",
		"stores.manage",
		"catalog.view",
		"catalog.manage",
		"home_sections.view",
		"influencers.view"
	],
	developer: ["dev_plans.view", "dev_plans.manage"]
};
function isAdminRole(role) {
	return ADMIN_ROLE_NAMES.includes(role ?? "");
}
function isDeveloperRole(role) {
	return DEVELOPER_ROLE_NAMES.includes(role ?? "");
}
function permissionsForRole(role) {
	return (role && role in ROLE_PERMISSIONS ? ROLE_PERMISSIONS[role] : []) ?? [];
}
function can(role, permission) {
	return permissionsForRole(role).includes(permission);
}

export { ADMIN_ROLE_NAMES as A, isDeveloperRole as a, can as c, isAdminRole as i };
//# sourceMappingURL=admin-access-DCHDyI_R.mjs.map
