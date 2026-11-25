import { aF as useSeoMeta$1, a as useRoute, b as useRouter, ab as useDisplay, N as NuxtLink, aK as ClientOnly } from '../virtual/entry.mjs';
import { V as VList, a as VListItem, c as VListItemTitle } from './VList-Cl9exoxr.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VSpacer } from './VSpacer-BH1aQJW2.mjs';
import { V as VLayout, a as VAppBar, b as VAppBarNavIcon } from './VLayout-CFV1AAlD.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VProgressCircular } from './VProgressCircular-BpY4aHkr.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { V as VMain } from './VMain-CZ5sLIA_.mjs';
import { V as VMenu } from './VMenu-nzdOoZcP.mjs';
import { V as VNavigationDrawer } from './VNavigationDrawer-DjaRClVh.mjs';
import { u as useMerchantStoreState } from './merchant-DBvshUVU.mjs';
import { defineComponent, ref, computed, watch, mergeProps, withCtx, unref, createVNode, openBlock, createBlock, createCommentVNode, toDisplayString, createTextVNode, isRef, Fragment, renderList, renderSlot, useSSRContext } from 'vue';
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
import './VBadge-D78xtx_J.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './dialog-transition-DeHCs_RN.mjs';

//#region app/layouts/merchant.vue?vue&type=script&setup=true&lang.ts
var roleLabel = "تاجر";
var merchant_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "merchant",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta$1({ robots: "noindex, nofollow" });
		const route = useRoute();
		const router = useRouter();
		const authStore = useAuthStore();
		const merchantState = useMerchantStoreState();
		const { lgAndUp } = useDisplay();
		const drawer = ref(lgAndUp.value);
		const permanentNav = computed(() => lgAndUp.value);
		watch(lgAndUp, (val) => {
			if (val) drawer.value = true;
		});
		const initials = computed(() => {
			return (authStore.user?.name ?? "؟").split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase();
		});
		const navItems = [
			{
				label: "نظرة عامة",
				to: "/account/store",
				icon: "mdi-store-outline"
			},
			{
				label: "الطلبات",
				to: "/account/store/orders",
				icon: "mdi-clipboard-text-outline"
			},
			{
				label: "المنتجات",
				to: "/account/store/products",
				icon: "mdi-package-variant-closed"
			},
			{
				label: "حملات المشاهير",
				to: "/account/store/campaigns",
				icon: "mdi-bullhorn-outline"
			},
			{
				label: "مؤثري المتجر",
				to: "/account/store/influencers",
				icon: "mdi-account-star-outline"
			},
			{
				label: "بانرات المتجر",
				to: "/account/store/banners",
				icon: "mdi-image-multiple-outline"
			},
			{
				label: "شرائط الترويج",
				to: "/account/store/promo-strips",
				icon: "mdi-message-badge-outline"
			},
			{
				label: "علاماتي التجارية",
				to: "/account/store/brands",
				icon: "mdi-tag-heart-outline"
			},
			{
				label: "مالية المتجر",
				to: "/account/store/finance",
				icon: "mdi-cash-multiple"
			},
			{
				label: "فواتير المتجر",
				to: "/account/store/invoices",
				icon: "mdi-file-document-outline"
			},
			{
				label: "مرتجعات المتجر",
				to: "/account/store/returns",
				icon: "mdi-undo-variant"
			},
			{
				label: "باقات واشتراكات",
				to: "/account/store/subscription",
				icon: "mdi-palette-swatch"
			},
			{
				label: "إعدادات المتجر",
				to: "/account/store/settings",
				icon: "mdi-store-cog-outline"
			}
		];
		const storeSlug = computed(() => merchantState.store?.slug ?? null);
		const isActive = (to) => route.path === to || to !== "/account/store" && route.path.startsWith(`${to}/`);
		async function logout() {
			await authStore.logout();
			await router.push("/login");
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_ClientOnly = ClientOnly;
			_push(ssrRenderComponent(VLayout, mergeProps({ class: "shk-merchant-layout" }, _attrs), {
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
												"aria-label": "فهرس التاجر",
												onClick: ($event) => drawer.value = true
											}, null, _parent, _scopeId));
											else _push(`<!---->`);
											_push(ssrRenderComponent(_component_NuxtLink, {
												to: "/account/store",
												prefetch: false,
												class: "app-brand d-flex align-center text-decoration-none"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(VIcon, {
															icon: "mdi-store-outline",
															size: "26",
															class: "me-2 text-accent"
														}, null, _parent, _scopeId));
														_push(`<span class="font-weight-bold brand-name" data-v-12e8a01e${_scopeId}>SHBKNY</span><span class="brand-sep" data-v-12e8a01e${_scopeId}>•</span><span class="brand-sub font-weight-medium" data-v-12e8a01e${_scopeId}>لوحة التاجر</span>`);
													} else return [
														createVNode(VIcon, {
															icon: "mdi-store-outline",
															size: "26",
															class: "me-2 text-accent"
														}),
														createVNode("span", { class: "font-weight-bold brand-name" }, "SHBKNY"),
														createVNode("span", { class: "brand-sep" }, "•"),
														createVNode("span", { class: "brand-sub font-weight-medium" }, "لوحة التاجر")
													];
												}),
												_: 1
											}, _parent, _scopeId));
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
														_push(`<span data-v-12e8a01e${_scopeId}>المنصة</span>`);
													} else return [createVNode(VIcon, {
														icon: "mdi-storefront-outline",
														size: "20",
														class: "me-1"
													}), createVNode("span", null, "المنصة")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(_component_ClientOnly, null, { fallback: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(`<div style="${ssrRenderStyle({
														"width": "120px",
														"height": "32px"
													})}" class="d-flex align-center justify-center" data-v-12e8a01e${_scopeId}>`);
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
												"aria-label": "فهرس التاجر",
												onClick: ($event) => drawer.value = true
											}, null, 8, ["onClick"])) : createCommentVNode("", true),
											createVNode(_component_NuxtLink, {
												to: "/account/store",
												prefetch: false,
												class: "app-brand d-flex align-center text-decoration-none"
											}, {
												default: withCtx(() => [
													createVNode(VIcon, {
														icon: "mdi-store-outline",
														size: "26",
														class: "me-2 text-accent"
													}),
													createVNode("span", { class: "font-weight-bold brand-name" }, "SHBKNY"),
													createVNode("span", { class: "brand-sep" }, "•"),
													createVNode("span", { class: "brand-sub font-weight-medium" }, "لوحة التاجر")
												]),
												_: 1
											}),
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
												}), createVNode("span", null, "المنصة")]),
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
																default: withCtx(() => [createVNode("div", null, [createVNode("div", { class: "font-weight-bold text-body-2" }, toDisplayString(unref(authStore).user?.name), 1), createVNode("div", { class: "text-caption" }, toDisplayString(roleLabel))])]),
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
											"aria-label": "فهرس التاجر",
											onClick: ($event) => drawer.value = true
										}, null, 8, ["onClick"])) : createCommentVNode("", true),
										createVNode(_component_NuxtLink, {
											to: "/account/store",
											prefetch: false,
											class: "app-brand d-flex align-center text-decoration-none"
										}, {
											default: withCtx(() => [
												createVNode(VIcon, {
													icon: "mdi-store-outline",
													size: "26",
													class: "me-2 text-accent"
												}),
												createVNode("span", { class: "font-weight-bold brand-name" }, "SHBKNY"),
												createVNode("span", { class: "brand-sep" }, "•"),
												createVNode("span", { class: "brand-sub font-weight-medium" }, "لوحة التاجر")
											]),
											_: 1
										}),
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
											}), createVNode("span", null, "المنصة")]),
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
															default: withCtx(() => [createVNode("div", null, [createVNode("div", { class: "font-weight-bold text-body-2" }, toDisplayString(unref(authStore).user?.name), 1), createVNode("div", { class: "text-caption" }, toDisplayString(roleLabel))])]),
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
							class: "merchant-drawer"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="drawer-inner" data-v-12e8a01e${_scopeId}><div class="sidebar-brand d-flex align-center ga-2 px-4 py-5" data-v-12e8a01e${_scopeId}><div class="brand-badge d-flex align-center justify-center" data-v-12e8a01e${_scopeId}>`);
									_push(ssrRenderComponent(VIcon, {
										icon: "mdi-store-outline",
										size: "24",
										class: "text-on-primary"
									}, null, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(_component_NuxtLink, {
										to: "/account/store",
										prefetch: false,
										class: "text-decoration-none"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`<div class="text-white font-weight-bold brand-name" data-v-12e8a01e${_scopeId}>SHBKNY</div><div class="brand-caption" data-v-12e8a01e${_scopeId}>لوحة التاجر</div>`);
											else return [createVNode("div", { class: "text-white font-weight-bold brand-name" }, "SHBKNY"), createVNode("div", { class: "brand-caption" }, "لوحة التاجر")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div><div class="nav-scroll-area" data-v-12e8a01e${_scopeId}><div class="sidebar-section-label" data-v-12e8a01e${_scopeId}>متجري</div>`);
									_push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent, _scopeId));
									_push(`<div class="sidebar-section-label" data-v-12e8a01e${_scopeId}>المنصة</div>`);
									_push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent, _scopeId));
									_push(`</div><div class="sidebar-footer" data-v-12e8a01e${_scopeId}>`);
									_push(ssrRenderComponent(_component_NuxtLink, {
										to: "/",
										prefetch: false,
										class: "footer-platform-link d-flex align-center ga-2"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(VIcon, {
													icon: "mdi-storefront-outline",
													size: "18"
												}, null, _parent, _scopeId));
												_push(`<span data-v-12e8a01e${_scopeId}>العودة إلى المنصة</span>`);
											} else return [createVNode(VIcon, {
												icon: "mdi-storefront-outline",
												size: "18"
											}), createVNode("span", null, "العودة إلى المنصة")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div>`);
								} else return [createVNode("div", { class: "drawer-inner" }, [
									createVNode("div", { class: "sidebar-brand d-flex align-center ga-2 px-4 py-5" }, [createVNode("div", { class: "brand-badge d-flex align-center justify-center" }, [createVNode(VIcon, {
										icon: "mdi-store-outline",
										size: "24",
										class: "text-on-primary"
									})]), createVNode(_component_NuxtLink, {
										to: "/account/store",
										prefetch: false,
										class: "text-decoration-none"
									}, {
										default: withCtx(() => [createVNode("div", { class: "text-white font-weight-bold brand-name" }, "SHBKNY"), createVNode("div", { class: "brand-caption" }, "لوحة التاجر")]),
										_: 1
									})]),
									createVNode("div", { class: "nav-scroll-area" }, [
										createVNode("div", { class: "sidebar-section-label" }, "متجري"),
										createVNode(_component_ClientOnly, null, {
											default: withCtx(() => [createVNode(VList, {
												density: "comfortable",
												class: "px-2"
											}, {
												default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(navItems, (item) => {
													return createVNode(VListItem, {
														key: item.to,
														to: item.to,
														active: isActive(item.to),
														"active-class": "merchant-nav-active",
														rounded: "lg",
														class: "merchant-nav-item"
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
												}), 64))]),
												_: 1
											})]),
											_: 1
										}),
										createVNode("div", { class: "sidebar-section-label" }, "المنصة"),
										createVNode(_component_ClientOnly, null, {
											default: withCtx(() => [createVNode(VList, {
												density: "comfortable",
												class: "px-2"
											}, {
												default: withCtx(() => [createVNode(VListItem, {
													to: unref(storeSlug) ? `/stores/${unref(storeSlug)}` : "/",
													"active-class": "merchant-nav-active",
													rounded: "lg",
													class: "merchant-nav-item"
												}, {
													prepend: withCtx(() => [createVNode(VIcon, {
														icon: `${unref(storeSlug) ? "mdi-open-in-new" : "mdi-storefront-outline"}`,
														size: "20",
														class: "nav-icon"
													}, null, 8, ["icon"])]),
													default: withCtx(() => [createVNode(VListItemTitle, { class: "font-weight-medium nav-title" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(storeSlug) ? "عرض متجري للعملاء" : "منصة شبكني"), 1)]),
														_: 1
													})]),
													_: 1
												}, 8, ["to"]), createVNode(VListItem, {
													to: "/",
													"active-class": "merchant-nav-active",
													rounded: "lg",
													class: "merchant-nav-item"
												}, {
													prepend: withCtx(() => [createVNode(VIcon, {
														icon: "mdi-view-grid-outline",
														size: "20",
														class: "nav-icon"
													})]),
													default: withCtx(() => [createVNode(VListItemTitle, { class: "font-weight-medium nav-title" }, {
														default: withCtx(() => [createTextVNode("تصفّح المتجر")]),
														_: 1
													})]),
													_: 1
												})]),
												_: 1
											})]),
											_: 1
										})
									]),
									createVNode("div", { class: "sidebar-footer" }, [createVNode(_component_NuxtLink, {
										to: "/",
										prefetch: false,
										class: "footer-platform-link d-flex align-center ga-2"
									}, {
										default: withCtx(() => [createVNode(VIcon, {
											icon: "mdi-storefront-outline",
											size: "18"
										}), createVNode("span", null, "العودة إلى المنصة")]),
										_: 1
									})])
								])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VMain, { class: "merchant-main" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VContainer, {
									fluid: "",
									class: "py-6 merchant-container"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(_component_ClientOnly, null, { fallback: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<div class="d-flex justify-center align-center h-100 py-12" data-v-12e8a01e${_scopeId}>`);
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
									class: "py-6 merchant-container"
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
										"aria-label": "فهرس التاجر",
										onClick: ($event) => drawer.value = true
									}, null, 8, ["onClick"])) : createCommentVNode("", true),
									createVNode(_component_NuxtLink, {
										to: "/account/store",
										prefetch: false,
										class: "app-brand d-flex align-center text-decoration-none"
									}, {
										default: withCtx(() => [
											createVNode(VIcon, {
												icon: "mdi-store-outline",
												size: "26",
												class: "me-2 text-accent"
											}),
											createVNode("span", { class: "font-weight-bold brand-name" }, "SHBKNY"),
											createVNode("span", { class: "brand-sep" }, "•"),
											createVNode("span", { class: "brand-sub font-weight-medium" }, "لوحة التاجر")
										]),
										_: 1
									}),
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
										}), createVNode("span", null, "المنصة")]),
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
														default: withCtx(() => [createVNode("div", null, [createVNode("div", { class: "font-weight-bold text-body-2" }, toDisplayString(unref(authStore).user?.name), 1), createVNode("div", { class: "text-caption" }, toDisplayString(roleLabel))])]),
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
							class: "merchant-drawer"
						}, {
							default: withCtx(() => [createVNode("div", { class: "drawer-inner" }, [
								createVNode("div", { class: "sidebar-brand d-flex align-center ga-2 px-4 py-5" }, [createVNode("div", { class: "brand-badge d-flex align-center justify-center" }, [createVNode(VIcon, {
									icon: "mdi-store-outline",
									size: "24",
									class: "text-on-primary"
								})]), createVNode(_component_NuxtLink, {
									to: "/account/store",
									prefetch: false,
									class: "text-decoration-none"
								}, {
									default: withCtx(() => [createVNode("div", { class: "text-white font-weight-bold brand-name" }, "SHBKNY"), createVNode("div", { class: "brand-caption" }, "لوحة التاجر")]),
									_: 1
								})]),
								createVNode("div", { class: "nav-scroll-area" }, [
									createVNode("div", { class: "sidebar-section-label" }, "متجري"),
									createVNode(_component_ClientOnly, null, {
										default: withCtx(() => [createVNode(VList, {
											density: "comfortable",
											class: "px-2"
										}, {
											default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(navItems, (item) => {
												return createVNode(VListItem, {
													key: item.to,
													to: item.to,
													active: isActive(item.to),
													"active-class": "merchant-nav-active",
													rounded: "lg",
													class: "merchant-nav-item"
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
											}), 64))]),
											_: 1
										})]),
										_: 1
									}),
									createVNode("div", { class: "sidebar-section-label" }, "المنصة"),
									createVNode(_component_ClientOnly, null, {
										default: withCtx(() => [createVNode(VList, {
											density: "comfortable",
											class: "px-2"
										}, {
											default: withCtx(() => [createVNode(VListItem, {
												to: unref(storeSlug) ? `/stores/${unref(storeSlug)}` : "/",
												"active-class": "merchant-nav-active",
												rounded: "lg",
												class: "merchant-nav-item"
											}, {
												prepend: withCtx(() => [createVNode(VIcon, {
													icon: `${unref(storeSlug) ? "mdi-open-in-new" : "mdi-storefront-outline"}`,
													size: "20",
													class: "nav-icon"
												}, null, 8, ["icon"])]),
												default: withCtx(() => [createVNode(VListItemTitle, { class: "font-weight-medium nav-title" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(storeSlug) ? "عرض متجري للعملاء" : "منصة شبكني"), 1)]),
													_: 1
												})]),
												_: 1
											}, 8, ["to"]), createVNode(VListItem, {
												to: "/",
												"active-class": "merchant-nav-active",
												rounded: "lg",
												class: "merchant-nav-item"
											}, {
												prepend: withCtx(() => [createVNode(VIcon, {
													icon: "mdi-view-grid-outline",
													size: "20",
													class: "nav-icon"
												})]),
												default: withCtx(() => [createVNode(VListItemTitle, { class: "font-weight-medium nav-title" }, {
													default: withCtx(() => [createTextVNode("تصفّح المتجر")]),
													_: 1
												})]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									})
								]),
								createVNode("div", { class: "sidebar-footer" }, [createVNode(_component_NuxtLink, {
									to: "/",
									prefetch: false,
									class: "footer-platform-link d-flex align-center ga-2"
								}, {
									default: withCtx(() => [createVNode(VIcon, {
										icon: "mdi-storefront-outline",
										size: "18"
									}), createVNode("span", null, "العودة إلى المنصة")]),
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
						createVNode(VMain, { class: "merchant-main" }, {
							default: withCtx(() => [createVNode(VContainer, {
								fluid: "",
								class: "py-6 merchant-container"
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
//#region app/layouts/merchant.vue
var _sfc_setup = merchant_vue_vue_type_script_setup_true_lang_default.setup;
merchant_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/merchant.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var merchant_default = /*#__PURE__*/ _plugin_vue_export_helper_default(merchant_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-12e8a01e"]]);

export { merchant_default as default };
//# sourceMappingURL=merchant-Dwk_GCg-.mjs.map
