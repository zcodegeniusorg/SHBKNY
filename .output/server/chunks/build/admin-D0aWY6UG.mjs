import { aF as useSeoMeta$1, a as useRoute, b as useRouter, ab as useDisplay, N as NuxtLink, aK as ClientOnly } from '../virtual/entry.mjs';
import { V as VList, a as VListItem, c as VListItemTitle } from './VList-Cl9exoxr.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { A as ADMIN_ROLE_NAMES } from './admin-access-DCHDyI_R.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VSpacer } from './VSpacer-BH1aQJW2.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { V as VLayout, a as VAppBar, b as VAppBarNavIcon } from './VLayout-CFV1AAlD.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VProgressCircular } from './VProgressCircular-BpY4aHkr.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { V as VMain } from './VMain-CZ5sLIA_.mjs';
import { V as VMenu } from './VMenu-nzdOoZcP.mjs';
import { V as VNavigationDrawer } from './VNavigationDrawer-DjaRClVh.mjs';
import { defineComponent, ref, computed, watch, mergeProps, withCtx, unref, createVNode, isRef, openBlock, createBlock, createCommentVNode, toDisplayString, createTextVNode, Fragment, renderList, renderSlot, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderStyle } from 'vue/server-renderer';
import 'nostics';
import 'nostics/formatters/ansi';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'vue-router';
import '../routes/renderer.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@vue/shared';
import 'pinia';
import 'fnv1a-64';
import 'object-identity';
import 'unhead/utils';
import './intersect-CAzPcS77.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './http-CY3k4che.mjs';
import './VTextField-XB_xfb4H.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './VBadge-D78xtx_J.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './dialog-transition-DeHCs_RN.mjs';

//#region app/layouts/admin.vue?vue&type=script&setup=true&lang.ts
var admin_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "admin",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta$1({ robots: "noindex, nofollow" });
		const route = useRoute();
		const router = useRouter();
		const { can } = useAdmin();
		const authStore = useAuthStore();
		const { lgAndUp } = useDisplay();
		const drawer = ref(lgAndUp.value);
		const quickSearch = ref("");
		const permanentNav = computed(() => lgAndUp.value);
		watch(lgAndUp, (val) => {
			if (val) drawer.value = true;
		});
		const roleLabels = {
			admin: "مدير",
			finance: "المالية",
			moderation: "الإشراف والمحتوى",
			marketing: "التسويق",
			support: "الدعم",
			store_management: "إدارة المتاجر",
			store: "تاجر",
			customer: "عميل"
		};
		const role = computed(() => authStore.user?.role ?? "");
		const roleLabel = computed(() => roleLabels[role.value] ?? (ADMIN_ROLE_NAMES.includes(role.value) ? role.value : "موظف"));
		const initials = computed(() => {
			return (authStore.user?.name ?? "؟").split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase();
		});
		const navItems = [
			{
				label: "نظرة عامة",
				to: "/admin",
				icon: "mdi-view-dashboard-outline",
				permission: "reports.manage"
			},
			{
				label: "إحصائيات المنصة",
				to: "/admin/stats",
				icon: "mdi-chart-box-outline",
				permission: "reports.manage"
			},
			{
				label: "المستخدمون",
				to: "/admin/users",
				icon: "mdi-account-group-outline",
				permission: "users.view"
			},
			{
				label: "الأدوار",
				to: "/admin/roles",
				icon: "mdi-shield-account-outline",
				permission: "roles.view"
			},
			{
				label: "البلاغات",
				to: "/admin/reports",
				icon: "mdi-flag-outline",
				permission: "reports.manage"
			},
			{
				label: "أقسام الصفحة الرئيسية",
				to: "/admin/home-sections",
				icon: "mdi-view-dashboard-outline",
				permission: "home_sections.view"
			},
			{
				label: "إدارة المتاجر",
				to: "/admin/stores",
				icon: "mdi-store-cog-outline",
				permission: "stores.view"
			},
			{
				label: "إدارة المشاهير",
				to: "/admin/influencers",
				icon: "mdi-account-star-outline",
				permission: "influencers.view"
			},
			{
				label: "بانرات المنصة",
				to: "/admin/banners",
				icon: "mdi-image-multiple-outline",
				permission: "home_sections.view"
			},
			{
				label: "شرائط الترويج",
				to: "/admin/promo-strips",
				icon: "mdi-message-badge-outline",
				permission: "home_sections.view"
			},
			{
				label: "العلامات التجارية",
				to: "/admin/brands",
				icon: "mdi-tag-heart-outline",
				permission: "catalog.view"
			},
			{
				label: "الكوبونات",
				to: "/admin/coupons",
				icon: "mdi-ticket-percent-outline",
				permission: "coupons.view"
			},
			{
				label: "طلبات السحب",
				to: "/admin/withdrawals",
				icon: "mdi-cash-remove",
				permission: "finance.view"
			},
			{
				label: "التصنيفات",
				to: "/admin/categories",
				icon: "mdi-shape-outline",
				permission: "catalog.view"
			},
			{
				label: "الصور والهوية",
				to: "/admin/branding",
				icon: "mdi-palette-swatch-outline",
				permission: "settings.view"
			},
			{
				label: "الإعدادات",
				to: "/admin/settings",
				icon: "mdi-cog-outline",
				permission: "settings.view"
			},
			{
				label: "مفاتيح الميزات",
				to: "/admin/feature-flags",
				icon: "mdi-flag-outline",
				permission: "feature_flags.view"
			},
			{
				label: "الصفحات القانونية",
				to: "/admin/legal-pages",
				icon: "mdi-file-document-edit-outline",
				permission: "legal_pages.view"
			},
			{
				label: "سجل التدقيق",
				to: "/admin/audit-log",
				icon: "mdi-history",
				permission: "audit.view"
			},
			{
				label: "دليل المستخدم",
				to: "/guide",
				icon: "mdi-help-circle-outline"
			}
		];
		const allowedItems = computed(() => navItems.filter((item) => !item.permission || can(item.permission)));
		function isActive(to) {
			return route.path === to;
		}
		async function logout() {
			await authStore.logout();
			await router.push("/login");
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_BaseTextField = BaseTextField_default;
			const _component_ClientOnly = ClientOnly;
			_push(ssrRenderComponent(VLayout, mergeProps({ class: "shk-admin-layout" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VAppBar, {
							elevation: "0",
							color: "surface",
							class: "border-b",
							height: 64
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VContainer, {
									fluid: "",
									class: "d-flex align-center px-4 appbar-container"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (!unref(permanentNav)) _push(ssrRenderComponent(VAppBarNavIcon, {
												color: "primary",
												"aria-label": "فهرس الإدارة",
												onClick: ($event) => drawer.value = true
											}, null, _parent, _scopeId));
											else _push(`<!---->`);
											_push(ssrRenderComponent(_component_NuxtLink, {
												to: "/admin",
												prefetch: false,
												class: "app-brand d-flex align-center text-decoration-none"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(VIcon, {
															icon: "mdi-hexagon-multiple",
															size: "26",
															class: "me-2 text-accent"
														}, null, _parent, _scopeId));
														_push(`<span class="font-weight-bold brand-name" data-v-1a34114f${_scopeId}>SHBKNY</span><span class="brand-sep" data-v-1a34114f${_scopeId}>•</span><span class="brand-sub font-weight-medium" data-v-1a34114f${_scopeId}>لوحة الإدارة</span>`);
													} else return [
														createVNode(VIcon, {
															icon: "mdi-hexagon-multiple",
															size: "26",
															class: "me-2 text-accent"
														}),
														createVNode("span", { class: "font-weight-bold brand-name" }, "SHBKNY"),
														createVNode("span", { class: "brand-sep" }, "•"),
														createVNode("span", { class: "brand-sub font-weight-medium" }, "لوحة الإدارة")
													];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(quickSearch),
												"onUpdate:modelValue": ($event) => isRef(quickSearch) ? quickSearch.value = $event : null,
												label: "بحث سريع…",
												variant: "solo",
												density: "compact",
												"hide-details": "",
												rounded: "pill",
												"prepend-inner-icon": "mdi-magnify",
												class: "quick-search d-none d-md-flex"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(VSpacer, null, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_NuxtLink, {
												to: "/",
												prefetch: false,
												class: "back-link d-none d-sm-flex align-center"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(VIcon, {
															icon: "mdi-storefront-outline",
															size: "20",
															class: "me-1"
														}, null, _parent, _scopeId));
														_push(`<span data-v-1a34114f${_scopeId}>المتجر</span>`);
													} else return [createVNode(VIcon, {
														icon: "mdi-storefront-outline",
														size: "20",
														class: "me-1"
													}), createVNode("span", null, "المتجر")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(_component_ClientOnly, null, { fallback: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(`<div style="${ssrRenderStyle({
														"width": "120px",
														"height": "32px"
													})}" class="d-flex align-center justify-center" data-v-1a34114f${_scopeId}>`);
													_push(ssrRenderComponent(VProgressCircular, {
														indeterminate: "",
														color: "primary",
														size: "20",
														width: "2"
													}, null, _parent, _scopeId));
													_push(`</div>`);
												} else return [createVNode("div", {
													style: {
														"width": "120px",
														"height": "32px"
													},
													class: "d-flex align-center justify-center"
												}, [createVNode(VProgressCircular, {
													indeterminate: "",
													color: "primary",
													size: "20",
													width: "2"
												})])];
											}) }, _parent, _scopeId));
										} else return [
											!unref(permanentNav) ? (openBlock(), createBlock(VAppBarNavIcon, {
												key: 0,
												color: "primary",
												"aria-label": "فهرس الإدارة",
												onClick: ($event) => drawer.value = true
											}, null, 8, ["onClick"])) : createCommentVNode("", true),
											createVNode(_component_NuxtLink, {
												to: "/admin",
												prefetch: false,
												class: "app-brand d-flex align-center text-decoration-none"
											}, {
												default: withCtx(() => [
													createVNode(VIcon, {
														icon: "mdi-hexagon-multiple",
														size: "26",
														class: "me-2 text-accent"
													}),
													createVNode("span", { class: "font-weight-bold brand-name" }, "SHBKNY"),
													createVNode("span", { class: "brand-sep" }, "•"),
													createVNode("span", { class: "brand-sub font-weight-medium" }, "لوحة الإدارة")
												]),
												_: 1
											}),
											createVNode(_component_BaseTextField, {
												modelValue: unref(quickSearch),
												"onUpdate:modelValue": ($event) => isRef(quickSearch) ? quickSearch.value = $event : null,
												label: "بحث سريع…",
												variant: "solo",
												density: "compact",
												"hide-details": "",
												rounded: "pill",
												"prepend-inner-icon": "mdi-magnify",
												class: "quick-search d-none d-md-flex"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											createVNode(VSpacer),
											createVNode(_component_NuxtLink, {
												to: "/",
												prefetch: false,
												class: "back-link d-none d-sm-flex align-center"
											}, {
												default: withCtx(() => [createVNode(VIcon, {
													icon: "mdi-storefront-outline",
													size: "20",
													class: "me-1"
												}), createVNode("span", null, "المتجر")]),
												_: 1
											}),
											createVNode(_component_ClientOnly, null, {
												fallback: withCtx(() => [createVNode("div", {
													style: {
														"width": "120px",
														"height": "32px"
													},
													class: "d-flex align-center justify-center"
												}, [createVNode(VProgressCircular, {
													indeterminate: "",
													color: "primary",
													size: "20",
													width: "2"
												})])]),
												default: withCtx(() => [createVNode(VMenu, { location: "bottom end" }, {
													activator: withCtx(({ props }) => [createVNode(VBtn, mergeProps(props, {
														variant: "tonal",
														class: "account-chip mx-1"
													}), {
														default: withCtx(() => [
															createVNode(VAvatar, {
																size: "30",
																color: "secondary",
																class: "me-2"
															}, {
																default: withCtx(() => [createVNode("span", { class: "text-body-2 font-weight-bold text-on-secondary" }, toDisplayString(unref(initials)), 1)]),
																_: 1
															}),
															createVNode("span", { class: "d-none d-sm-inline" }, toDisplayString(unref(authStore).user?.name), 1),
															createVNode(VIcon, {
																icon: "mdi-chevron-down",
																size: "18",
																class: "ms-1"
															})
														]),
														_: 1
													}, 16)]),
													default: withCtx(() => [createVNode(VList, null, {
														default: withCtx(() => [
															createVNode(VListItem, { class: "pe-4" }, {
																prepend: withCtx(() => [createVNode(VAvatar, {
																	size: "36",
																	color: "secondary",
																	class: "me-1"
																}, {
																	default: withCtx(() => [createVNode("span", { class: "text-subtitle-1 font-weight-bold text-on-secondary" }, toDisplayString(unref(initials)), 1)]),
																	_: 1
																})]),
																default: withCtx(() => [createVNode("div", null, [createVNode("div", { class: "font-weight-bold text-body-2" }, toDisplayString(unref(authStore).user?.name), 1), createVNode("div", { class: "text-caption" }, toDisplayString(unref(roleLabel)), 1)])]),
																_: 1
															}),
															createVNode(VDivider, { class: "my-2" }),
															createVNode(VListItem, { to: "/account/profile" }, {
																prepend: withCtx(() => [createVNode(VIcon, { icon: "mdi-account-outline" })]),
																default: withCtx(() => [createVNode(VListItemTitle, null, {
																	default: withCtx(() => [createTextVNode("حسابي")]),
																	_: 1
																})]),
																_: 1
															}),
															createVNode(VListItem, { onClick: logout }, {
																prepend: withCtx(() => [createVNode(VIcon, { icon: "mdi-logout" })]),
																default: withCtx(() => [createVNode(VListItemTitle, null, {
																	default: withCtx(() => [createTextVNode("تسجيل الخروج")]),
																	_: 1
																})]),
																_: 1
															})
														]),
														_: 1
													})]),
													_: 1
												})]),
												_: 1
											})
										];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(VContainer, {
									fluid: "",
									class: "d-flex align-center px-4 appbar-container"
								}, {
									default: withCtx(() => [
										!unref(permanentNav) ? (openBlock(), createBlock(VAppBarNavIcon, {
											key: 0,
											color: "primary",
											"aria-label": "فهرس الإدارة",
											onClick: ($event) => drawer.value = true
										}, null, 8, ["onClick"])) : createCommentVNode("", true),
										createVNode(_component_NuxtLink, {
											to: "/admin",
											prefetch: false,
											class: "app-brand d-flex align-center text-decoration-none"
										}, {
											default: withCtx(() => [
												createVNode(VIcon, {
													icon: "mdi-hexagon-multiple",
													size: "26",
													class: "me-2 text-accent"
												}),
												createVNode("span", { class: "font-weight-bold brand-name" }, "SHBKNY"),
												createVNode("span", { class: "brand-sep" }, "•"),
												createVNode("span", { class: "brand-sub font-weight-medium" }, "لوحة الإدارة")
											]),
											_: 1
										}),
										createVNode(_component_BaseTextField, {
											modelValue: unref(quickSearch),
											"onUpdate:modelValue": ($event) => isRef(quickSearch) ? quickSearch.value = $event : null,
											label: "بحث سريع…",
											variant: "solo",
											density: "compact",
											"hide-details": "",
											rounded: "pill",
											"prepend-inner-icon": "mdi-magnify",
											class: "quick-search d-none d-md-flex"
										}, null, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode(VSpacer),
										createVNode(_component_NuxtLink, {
											to: "/",
											prefetch: false,
											class: "back-link d-none d-sm-flex align-center"
										}, {
											default: withCtx(() => [createVNode(VIcon, {
												icon: "mdi-storefront-outline",
												size: "20",
												class: "me-1"
											}), createVNode("span", null, "المتجر")]),
											_: 1
										}),
										createVNode(_component_ClientOnly, null, {
											fallback: withCtx(() => [createVNode("div", {
												style: {
													"width": "120px",
													"height": "32px"
												},
												class: "d-flex align-center justify-center"
											}, [createVNode(VProgressCircular, {
												indeterminate: "",
												color: "primary",
												size: "20",
												width: "2"
											})])]),
											default: withCtx(() => [createVNode(VMenu, { location: "bottom end" }, {
												activator: withCtx(({ props }) => [createVNode(VBtn, mergeProps(props, {
													variant: "tonal",
													class: "account-chip mx-1"
												}), {
													default: withCtx(() => [
														createVNode(VAvatar, {
															size: "30",
															color: "secondary",
															class: "me-2"
														}, {
															default: withCtx(() => [createVNode("span", { class: "text-body-2 font-weight-bold text-on-secondary" }, toDisplayString(unref(initials)), 1)]),
															_: 1
														}),
														createVNode("span", { class: "d-none d-sm-inline" }, toDisplayString(unref(authStore).user?.name), 1),
														createVNode(VIcon, {
															icon: "mdi-chevron-down",
															size: "18",
															class: "ms-1"
														})
													]),
													_: 1
												}, 16)]),
												default: withCtx(() => [createVNode(VList, null, {
													default: withCtx(() => [
														createVNode(VListItem, { class: "pe-4" }, {
															prepend: withCtx(() => [createVNode(VAvatar, {
																size: "36",
																color: "secondary",
																class: "me-1"
															}, {
																default: withCtx(() => [createVNode("span", { class: "text-subtitle-1 font-weight-bold text-on-secondary" }, toDisplayString(unref(initials)), 1)]),
																_: 1
															})]),
															default: withCtx(() => [createVNode("div", null, [createVNode("div", { class: "font-weight-bold text-body-2" }, toDisplayString(unref(authStore).user?.name), 1), createVNode("div", { class: "text-caption" }, toDisplayString(unref(roleLabel)), 1)])]),
															_: 1
														}),
														createVNode(VDivider, { class: "my-2" }),
														createVNode(VListItem, { to: "/account/profile" }, {
															prepend: withCtx(() => [createVNode(VIcon, { icon: "mdi-account-outline" })]),
															default: withCtx(() => [createVNode(VListItemTitle, null, {
																default: withCtx(() => [createTextVNode("حسابي")]),
																_: 1
															})]),
															_: 1
														}),
														createVNode(VListItem, { onClick: logout }, {
															prepend: withCtx(() => [createVNode(VIcon, { icon: "mdi-logout" })]),
															default: withCtx(() => [createVNode(VListItemTitle, null, {
																default: withCtx(() => [createTextVNode("تسجيل الخروج")]),
																_: 1
															})]),
															_: 1
														})
													]),
													_: 1
												})]),
												_: 1
											})]),
											_: 1
										})
									]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VNavigationDrawer, {
							modelValue: unref(drawer),
							"onUpdate:modelValue": ($event) => isRef(drawer) ? drawer.value = $event : null,
							permanent: unref(permanentNav),
							temporary: !unref(permanentNav),
							width: 232,
							color: "primary",
							location: "start",
							class: "admin-drawer"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="drawer-inner" data-v-1a34114f${_scopeId}><div class="sidebar-brand d-flex align-center ga-2 px-4 py-5" data-v-1a34114f${_scopeId}><div class="brand-badge d-flex align-center justify-center" data-v-1a34114f${_scopeId}>`);
									_push(ssrRenderComponent(VIcon, {
										icon: "mdi-hexagon-multiple",
										size: "24",
										class: "text-on-primary"
									}, null, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(_component_NuxtLink, {
										to: "/admin",
										prefetch: false,
										class: "text-decoration-none"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`<div class="text-white font-weight-bold brand-name" data-v-1a34114f${_scopeId}>SHBKNY</div><div class="brand-caption" data-v-1a34114f${_scopeId}>لوحة الإدارة</div>`);
											else return [createVNode("div", { class: "text-white font-weight-bold brand-name" }, "SHBKNY"), createVNode("div", { class: "brand-caption" }, "لوحة الإدارة")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div><div class="nav-scroll-area" data-v-1a34114f${_scopeId}><div class="sidebar-section-label" data-v-1a34114f${_scopeId}>القائمة الرئيسية</div>`);
									_push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent, _scopeId));
									_push(`</div><div class="sidebar-footer" data-v-1a34114f${_scopeId}>`);
									_push(ssrRenderComponent(_component_NuxtLink, {
										to: "/",
										prefetch: false,
										class: "footer-store-link d-flex align-center ga-2"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(VIcon, {
													icon: "mdi-storefront-outline",
													size: "18"
												}, null, _parent, _scopeId));
												_push(`<span data-v-1a34114f${_scopeId}>العودة إلى المتجر</span>`);
											} else return [createVNode(VIcon, {
												icon: "mdi-storefront-outline",
												size: "18"
											}), createVNode("span", null, "العودة إلى المتجر")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div>`);
								} else return [createVNode("div", { class: "drawer-inner" }, [
									createVNode("div", { class: "sidebar-brand d-flex align-center ga-2 px-4 py-5" }, [createVNode("div", { class: "brand-badge d-flex align-center justify-center" }, [createVNode(VIcon, {
										icon: "mdi-hexagon-multiple",
										size: "24",
										class: "text-on-primary"
									})]), createVNode(_component_NuxtLink, {
										to: "/admin",
										prefetch: false,
										class: "text-decoration-none"
									}, {
										default: withCtx(() => [createVNode("div", { class: "text-white font-weight-bold brand-name" }, "SHBKNY"), createVNode("div", { class: "brand-caption" }, "لوحة الإدارة")]),
										_: 1
									})]),
									createVNode("div", { class: "nav-scroll-area" }, [createVNode("div", { class: "sidebar-section-label" }, "القائمة الرئيسية"), createVNode(_component_ClientOnly, null, {
										default: withCtx(() => [createVNode(VList, {
											density: "comfortable",
											class: "px-2"
										}, {
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(allowedItems), (item) => {
												return openBlock(), createBlock(VListItem, {
													key: item.to,
													to: item.to,
													active: isActive(item.to),
													"active-class": "admin-nav-active",
													rounded: "lg",
													class: "admin-nav-item"
												}, {
													prepend: withCtx(() => [createVNode(VIcon, {
														icon: item.icon,
														size: "20",
														class: "nav-icon"
													}, null, 8, ["icon"])]),
													default: withCtx(() => [createVNode(VListItemTitle, { class: "font-weight-medium nav-title" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1032, ["to", "active"]);
											}), 128))]),
											_: 1
										})]),
										_: 1
									})]),
									createVNode("div", { class: "sidebar-footer" }, [createVNode(_component_NuxtLink, {
										to: "/",
										prefetch: false,
										class: "footer-store-link d-flex align-center ga-2"
									}, {
										default: withCtx(() => [createVNode(VIcon, {
											icon: "mdi-storefront-outline",
											size: "18"
										}), createVNode("span", null, "العودة إلى المتجر")]),
										_: 1
									})])
								])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VMain, { class: "admin-main" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VContainer, {
									fluid: "",
									class: "py-6 admin-container"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(_component_ClientOnly, null, { fallback: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<div class="d-flex justify-center align-center h-100 py-12" data-v-1a34114f${_scopeId}>`);
												_push(ssrRenderComponent(VProgressCircular, {
													indeterminate: "",
													color: "primary"
												}, null, _parent, _scopeId));
												_push(`</div>`);
											} else return [createVNode("div", { class: "d-flex justify-center align-center h-100 py-12" }, [createVNode(VProgressCircular, {
												indeterminate: "",
												color: "primary"
											})])];
										}) }, _parent, _scopeId));
										else return [createVNode(_component_ClientOnly, null, {
											fallback: withCtx(() => [createVNode("div", { class: "d-flex justify-center align-center h-100 py-12" }, [createVNode(VProgressCircular, {
												indeterminate: "",
												color: "primary"
											})])]),
											default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
											_: 3
										})];
									}),
									_: 3
								}, _parent, _scopeId));
								else return [createVNode(VContainer, {
									fluid: "",
									class: "py-6 admin-container"
								}, {
									default: withCtx(() => [createVNode(_component_ClientOnly, null, {
										fallback: withCtx(() => [createVNode("div", { class: "d-flex justify-center align-center h-100 py-12" }, [createVNode(VProgressCircular, {
											indeterminate: "",
											color: "primary"
										})])]),
										default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
										_: 3
									})]),
									_: 3
								})];
							}),
							_: 3
						}, _parent, _scopeId));
					} else return [
						createVNode(VAppBar, {
							elevation: "0",
							color: "surface",
							class: "border-b",
							height: 64
						}, {
							default: withCtx(() => [createVNode(VContainer, {
								fluid: "",
								class: "d-flex align-center px-4 appbar-container"
							}, {
								default: withCtx(() => [
									!unref(permanentNav) ? (openBlock(), createBlock(VAppBarNavIcon, {
										key: 0,
										color: "primary",
										"aria-label": "فهرس الإدارة",
										onClick: ($event) => drawer.value = true
									}, null, 8, ["onClick"])) : createCommentVNode("", true),
									createVNode(_component_NuxtLink, {
										to: "/admin",
										prefetch: false,
										class: "app-brand d-flex align-center text-decoration-none"
									}, {
										default: withCtx(() => [
											createVNode(VIcon, {
												icon: "mdi-hexagon-multiple",
												size: "26",
												class: "me-2 text-accent"
											}),
											createVNode("span", { class: "font-weight-bold brand-name" }, "SHBKNY"),
											createVNode("span", { class: "brand-sep" }, "•"),
											createVNode("span", { class: "brand-sub font-weight-medium" }, "لوحة الإدارة")
										]),
										_: 1
									}),
									createVNode(_component_BaseTextField, {
										modelValue: unref(quickSearch),
										"onUpdate:modelValue": ($event) => isRef(quickSearch) ? quickSearch.value = $event : null,
										label: "بحث سريع…",
										variant: "solo",
										density: "compact",
										"hide-details": "",
										rounded: "pill",
										"prepend-inner-icon": "mdi-magnify",
										class: "quick-search d-none d-md-flex"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(VSpacer),
									createVNode(_component_NuxtLink, {
										to: "/",
										prefetch: false,
										class: "back-link d-none d-sm-flex align-center"
									}, {
										default: withCtx(() => [createVNode(VIcon, {
											icon: "mdi-storefront-outline",
											size: "20",
											class: "me-1"
										}), createVNode("span", null, "المتجر")]),
										_: 1
									}),
									createVNode(_component_ClientOnly, null, {
										fallback: withCtx(() => [createVNode("div", {
											style: {
												"width": "120px",
												"height": "32px"
											},
											class: "d-flex align-center justify-center"
										}, [createVNode(VProgressCircular, {
											indeterminate: "",
											color: "primary",
											size: "20",
											width: "2"
										})])]),
										default: withCtx(() => [createVNode(VMenu, { location: "bottom end" }, {
											activator: withCtx(({ props }) => [createVNode(VBtn, mergeProps(props, {
												variant: "tonal",
												class: "account-chip mx-1"
											}), {
												default: withCtx(() => [
													createVNode(VAvatar, {
														size: "30",
														color: "secondary",
														class: "me-2"
													}, {
														default: withCtx(() => [createVNode("span", { class: "text-body-2 font-weight-bold text-on-secondary" }, toDisplayString(unref(initials)), 1)]),
														_: 1
													}),
													createVNode("span", { class: "d-none d-sm-inline" }, toDisplayString(unref(authStore).user?.name), 1),
													createVNode(VIcon, {
														icon: "mdi-chevron-down",
														size: "18",
														class: "ms-1"
													})
												]),
												_: 1
											}, 16)]),
											default: withCtx(() => [createVNode(VList, null, {
												default: withCtx(() => [
													createVNode(VListItem, { class: "pe-4" }, {
														prepend: withCtx(() => [createVNode(VAvatar, {
															size: "36",
															color: "secondary",
															class: "me-1"
														}, {
															default: withCtx(() => [createVNode("span", { class: "text-subtitle-1 font-weight-bold text-on-secondary" }, toDisplayString(unref(initials)), 1)]),
															_: 1
														})]),
														default: withCtx(() => [createVNode("div", null, [createVNode("div", { class: "font-weight-bold text-body-2" }, toDisplayString(unref(authStore).user?.name), 1), createVNode("div", { class: "text-caption" }, toDisplayString(unref(roleLabel)), 1)])]),
														_: 1
													}),
													createVNode(VDivider, { class: "my-2" }),
													createVNode(VListItem, { to: "/account/profile" }, {
														prepend: withCtx(() => [createVNode(VIcon, { icon: "mdi-account-outline" })]),
														default: withCtx(() => [createVNode(VListItemTitle, null, {
															default: withCtx(() => [createTextVNode("حسابي")]),
															_: 1
														})]),
														_: 1
													}),
													createVNode(VListItem, { onClick: logout }, {
														prepend: withCtx(() => [createVNode(VIcon, { icon: "mdi-logout" })]),
														default: withCtx(() => [createVNode(VListItemTitle, null, {
															default: withCtx(() => [createTextVNode("تسجيل الخروج")]),
															_: 1
														})]),
														_: 1
													})
												]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									})
								]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(VNavigationDrawer, {
							modelValue: unref(drawer),
							"onUpdate:modelValue": ($event) => isRef(drawer) ? drawer.value = $event : null,
							permanent: unref(permanentNav),
							temporary: !unref(permanentNav),
							width: 232,
							color: "primary",
							location: "start",
							class: "admin-drawer"
						}, {
							default: withCtx(() => [createVNode("div", { class: "drawer-inner" }, [
								createVNode("div", { class: "sidebar-brand d-flex align-center ga-2 px-4 py-5" }, [createVNode("div", { class: "brand-badge d-flex align-center justify-center" }, [createVNode(VIcon, {
									icon: "mdi-hexagon-multiple",
									size: "24",
									class: "text-on-primary"
								})]), createVNode(_component_NuxtLink, {
									to: "/admin",
									prefetch: false,
									class: "text-decoration-none"
								}, {
									default: withCtx(() => [createVNode("div", { class: "text-white font-weight-bold brand-name" }, "SHBKNY"), createVNode("div", { class: "brand-caption" }, "لوحة الإدارة")]),
									_: 1
								})]),
								createVNode("div", { class: "nav-scroll-area" }, [createVNode("div", { class: "sidebar-section-label" }, "القائمة الرئيسية"), createVNode(_component_ClientOnly, null, {
									default: withCtx(() => [createVNode(VList, {
										density: "comfortable",
										class: "px-2"
									}, {
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(allowedItems), (item) => {
											return openBlock(), createBlock(VListItem, {
												key: item.to,
												to: item.to,
												active: isActive(item.to),
												"active-class": "admin-nav-active",
												rounded: "lg",
												class: "admin-nav-item"
											}, {
												prepend: withCtx(() => [createVNode(VIcon, {
													icon: item.icon,
													size: "20",
													class: "nav-icon"
												}, null, 8, ["icon"])]),
												default: withCtx(() => [createVNode(VListItemTitle, { class: "font-weight-medium nav-title" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1032, ["to", "active"]);
										}), 128))]),
										_: 1
									})]),
									_: 1
								})]),
								createVNode("div", { class: "sidebar-footer" }, [createVNode(_component_NuxtLink, {
									to: "/",
									prefetch: false,
									class: "footer-store-link d-flex align-center ga-2"
								}, {
									default: withCtx(() => [createVNode(VIcon, {
										icon: "mdi-storefront-outline",
										size: "18"
									}), createVNode("span", null, "العودة إلى المتجر")]),
									_: 1
								})])
							])]),
							_: 1
						}, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"permanent",
							"temporary"
						]),
						createVNode(VMain, { class: "admin-main" }, {
							default: withCtx(() => [createVNode(VContainer, {
								fluid: "",
								class: "py-6 admin-container"
							}, {
								default: withCtx(() => [createVNode(_component_ClientOnly, null, {
									fallback: withCtx(() => [createVNode("div", { class: "d-flex justify-center align-center h-100 py-12" }, [createVNode(VProgressCircular, {
										indeterminate: "",
										color: "primary"
									})])]),
									default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
									_: 3
								})]),
								_: 3
							})]),
							_: 3
						})
					];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/layouts/admin.vue
var _sfc_setup = admin_vue_vue_type_script_setup_true_lang_default.setup;
admin_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/admin.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var admin_default = /*#__PURE__*/ _plugin_vue_export_helper_default(admin_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1a34114f"]]);

export { admin_default as default };
//# sourceMappingURL=admin-D0aWY6UG.mjs.map
