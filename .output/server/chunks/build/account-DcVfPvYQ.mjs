import { aF as useSeoMeta$1, aJ as nuxt_layout_default, a as useRoute, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { i as isAdminRole } from './admin-access-DCHDyI_R.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { defineComponent, mergeProps, withCtx, createVNode, renderSlot, createTextVNode, computed, unref, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot, ssrRenderAttrs, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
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
import './http-CY3k4che.mjs';
import './tag-1e3wh9iN.mjs';
import './density-DwNrJ-q5.mjs';

//#region app/components/account/AccountNav.vue?vue&type=script&setup=true&lang.ts
var AccountNav_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AccountNav",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const authStore = useAuthStore();
		const isAdmin = computed(() => isAdminRole(authStore.user?.role));
		const isMerchant = computed(() => authStore.user?.role === "store");
		const baseItems = [
			{
				label: "الملف الشخصي",
				to: "/account/profile",
				icon: "mdi-account-outline"
			},
			{
				label: "طلباتي",
				to: "/account/orders",
				icon: "mdi-clipboard-text-outline"
			},
			{
				label: "فواتيري",
				to: "/account/invoices",
				icon: "mdi-file-document-outline"
			},
			{
				label: "نقاط الولاء",
				to: "/account/loyalty",
				icon: "mdi-star-outline"
			},
			{
				label: "مرتجعاتي",
				to: "/account/returns",
				icon: "mdi-undo-variant"
			},
			{
				label: "مالية المشهور",
				to: "/account/influencer/finance",
				icon: "mdi-cash-multiple"
			},
			{
				label: "الإعدادات والإشعارات",
				to: "/account/settings",
				icon: "mdi-cog-outline"
			},
			{
				label: "إشعاراتي",
				to: "/account/notifications",
				icon: "mdi-bell-outline"
			},
			{
				label: "دفتر العناوين",
				to: "/account/addresses",
				icon: "mdi-map-marker-outline"
			},
			{
				label: "تغيير كلمة المرور",
				to: "/account/change-password",
				icon: "mdi-lock-outline"
			},
			{
				label: "لوحة المشهور",
				to: "/account/influencer",
				icon: "mdi-account-star-outline",
				dividerBefore: true
			}
		];
		const merchantItems = [
			{
				label: "متجري",
				to: "/account/store",
				icon: "mdi-store-outline",
				dividerBefore: true
			},
			{
				label: "طلبات متجري",
				to: "/account/store/orders",
				icon: "mdi-clipboard-text-outline"
			},
			{
				label: "باقات واشتراكات",
				to: "/account/store/subscription",
				icon: "mdi-palette-swatch"
			},
			{
				label: "فواتير متجري",
				to: "/account/store/invoices",
				icon: "mdi-file-document-outline"
			},
			{
				label: "مرتجعات متجري",
				to: "/account/store/returns",
				icon: "mdi-undo-variant"
			},
			{
				label: "مالية متجرك",
				to: "/account/store/finance",
				icon: "mdi-cash-multiple"
			},
			{
				label: "منتجات متجري",
				to: "/account/store/products",
				icon: "mdi-package-variant-closed"
			},
			{
				label: "مؤثري المتجر",
				to: "/account/store/influencers",
				icon: "mdi-account-star-outline"
			},
			{
				label: "بانرات متجري",
				to: "/account/store/banners",
				icon: "mdi-image-edit-outline"
			},
			{
				label: "شرائط متجري",
				to: "/account/store/promo-strips",
				icon: "mdi-message-badge-outline"
			},
			{
				label: "علامات متجري التجارية",
				to: "/account/store/brands",
				icon: "mdi-tag-heart-outline"
			},
			{
				label: "حملات المشاهير",
				to: "/account/store/campaigns",
				icon: "mdi-bullhorn-outline"
			}
		];
		const items = computed(() => isMerchant.value ? [...baseItems, ...merchantItems] : baseItems);
		function isActive(to) {
			return route.path === to;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<nav${ssrRenderAttrs(mergeProps({ class: "d-flex flex-column ga-1" }, _attrs))} data-v-296d89ad>`);
			if (unref(isAdmin)) {
				_push(`<!--[-->`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/admin",
					class: ["account-nav-link account-nav-admin", { "account-nav-link-active": isActive("/admin") }]
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(VIcon, {
								icon: "mdi-shield-crown-outline",
								size: "20",
								class: "me-2"
							}, null, _parent, _scopeId));
							_push(`<span data-v-296d89ad${_scopeId}>لوحة الإدارة</span>`);
						} else return [createVNode(VIcon, {
							icon: "mdi-shield-crown-outline",
							size: "20",
							class: "me-2"
						}), createVNode("span", null, "لوحة الإدارة")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(VDivider, { class: "my-2" }, null, _parent));
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`<!--[-->`);
			ssrRenderList(unref(items), (item) => {
				_push(`<!--[-->`);
				if (item.dividerBefore) _push(ssrRenderComponent(VDivider, { class: "my-2" }, null, _parent));
				else _push(`<!---->`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: item.to,
					class: ["account-nav-link", { "account-nav-link-active": isActive(item.to) }]
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(VIcon, {
								icon: item.icon,
								size: "20",
								class: "me-2"
							}, null, _parent, _scopeId));
							_push(`<span data-v-296d89ad${_scopeId}>${ssrInterpolate(item.label)}</span>`);
						} else return [createVNode(VIcon, {
							icon: item.icon,
							size: "20",
							class: "me-2"
						}, null, 8, ["icon"]), createVNode("span", null, toDisplayString(item.label), 1)];
					}),
					_: 2
				}, _parent));
				_push(`<!--]-->`);
			});
			_push(`<!--]--></nav>`);
		};
	}
});
//#endregion
//#region app/components/account/AccountNav.vue
var _sfc_setup$1 = AccountNav_vue_vue_type_script_setup_true_lang_default.setup;
AccountNav_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/account/AccountNav.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AccountNav_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AccountNav_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-296d89ad"]]), { __name: "AccountNav" });
//#endregion
//#region app/layouts/account.vue?vue&type=script&setup=true&lang.ts
var account_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "account",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta$1({ robots: "noindex, nofollow" });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLayout = nuxt_layout_default;
			const _component_AccountNav = AccountNav_default;
			_push(ssrRenderComponent(_component_NuxtLayout, mergeProps({ name: "default" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<section class="account-hero shk-hero" data-v-d848c930${_scopeId}><div class="account-hero-inner shk-hero-inner d-flex align-center flex-wrap ga-4" data-v-d848c930${_scopeId}><div class="account-hero-icon" data-v-d848c930${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-account-circle-outline",
							size: "30"
						}, null, _parent, _scopeId));
						_push(`</div><div data-v-d848c930${_scopeId}><div class="account-hero-badge mb-2" data-v-d848c930${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-shield-account-outline",
							size: "14",
							class: "me-1"
						}, null, _parent, _scopeId));
						_push(` منطقة خاصة </div><h1 class="account-hero-title mb-0" data-v-d848c930${_scopeId}>حسابي</h1><p class="account-hero-sub mb-0 mt-1" data-v-d848c930${_scopeId}> إدارة بياناتك الشخصية وعناوينك وإعداداتك. </p></div></div></section>`);
						_push(ssrRenderComponent(VContainer, {
							"max-width": "var(--shk-container-max-width)",
							class: "py-8"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VRow, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VCol, {
												cols: "12",
												md: "4",
												lg: "2"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(_component_AccountNav, { class: "mb-4" }, null, _parent, _scopeId));
													else return [createVNode(_component_AccountNav, { class: "mb-4" })];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VCol, {
												cols: "12",
												md: "8",
												lg: "10"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
													else return [renderSlot(_ctx.$slots, "default", {}, void 0, true)];
												}),
												_: 3
											}, _parent, _scopeId));
										} else return [createVNode(VCol, {
											cols: "12",
											md: "4",
											lg: "2"
										}, {
											default: withCtx(() => [createVNode(_component_AccountNav, { class: "mb-4" })]),
											_: 1
										}), createVNode(VCol, {
											cols: "12",
											md: "8",
											lg: "10"
										}, {
											default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
											_: 3
										})];
									}),
									_: 3
								}, _parent, _scopeId));
								else return [createVNode(VRow, null, {
									default: withCtx(() => [createVNode(VCol, {
										cols: "12",
										md: "4",
										lg: "2"
									}, {
										default: withCtx(() => [createVNode(_component_AccountNav, { class: "mb-4" })]),
										_: 1
									}), createVNode(VCol, {
										cols: "12",
										md: "8",
										lg: "10"
									}, {
										default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
										_: 3
									})]),
									_: 3
								})];
							}),
							_: 3
						}, _parent, _scopeId));
					} else return [createVNode("section", { class: "account-hero shk-hero" }, [createVNode("div", { class: "account-hero-inner shk-hero-inner d-flex align-center flex-wrap ga-4" }, [createVNode("div", { class: "account-hero-icon" }, [createVNode(VIcon, {
						icon: "mdi-account-circle-outline",
						size: "30"
					})]), createVNode("div", null, [
						createVNode("div", { class: "account-hero-badge mb-2" }, [createVNode(VIcon, {
							icon: "mdi-shield-account-outline",
							size: "14",
							class: "me-1"
						}), createTextVNode(" منطقة خاصة ")]),
						createVNode("h1", { class: "account-hero-title mb-0" }, "حسابي"),
						createVNode("p", { class: "account-hero-sub mb-0 mt-1" }, " إدارة بياناتك الشخصية وعناوينك وإعداداتك. ")
					])])]), createVNode(VContainer, {
						"max-width": "var(--shk-container-max-width)",
						class: "py-8"
					}, {
						default: withCtx(() => [createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "4",
								lg: "2"
							}, {
								default: withCtx(() => [createVNode(_component_AccountNav, { class: "mb-4" })]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "8",
								lg: "10"
							}, {
								default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
								_: 3
							})]),
							_: 3
						})]),
						_: 3
					})];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/layouts/account.vue
var _sfc_setup = account_vue_vue_type_script_setup_true_lang_default.setup;
account_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/account.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var account_default = /*#__PURE__*/ _plugin_vue_export_helper_default(account_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d848c930"]]);

export { account_default as default };
//# sourceMappingURL=account-DcVfPvYQ.mjs.map
