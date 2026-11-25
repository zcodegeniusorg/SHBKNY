import { b as useRouter, a as useRoute, aD as useDirection, ab as useDisplay, N as NuxtLink, aK as ClientOnly } from '../virtual/entry.mjs';
import { V as VList, a as VListItem, c as VListItemTitle } from './VList-Cl9exoxr.mjs';
import { m as mapFetchError, a as api } from './http-CY3k4che.mjs';
import { u as useAuthStore, a as useCartStore } from './auth-xTqoD1xO.mjs';
import { i as isAdminRole, c as can, a as isDeveloperRole } from './admin-access-DCHDyI_R.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VSpacer } from './VSpacer-BH1aQJW2.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { a as VBadge } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VProgressCircular } from './VProgressCircular-BpY4aHkr.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { V as VMain } from './VMain-CZ5sLIA_.mjs';
import { V as VMenu } from './VMenu-nzdOoZcP.mjs';
import { V as VNavigationDrawer } from './VNavigationDrawer-DjaRClVh.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { u as usePublicSettings } from './usePublicSettings-ChS9r4CJ.mjs';
import { T as TheFooter_default, C as CartDrawer_default } from './CartDrawer-MPM0Xt0r.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { V as VCard } from './VCard-DcnrgeKe.mjs';
import { B as BaseDialog_default } from './BaseDialog-DC7b0kaz.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { V as VSnackbar } from './VSnackbar-CZmO4RgC.mjs';
import { defineComponent, computed, ref, watch, mergeProps, withCtx, createTextVNode, createVNode, unref, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, withModifiers, withDirectives, isRef, vModelText, withKeys, renderSlot, useSSRContext } from 'vue';
import { defineStore } from 'pinia';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderAttr, ssrRenderList, ssrRenderSlot } from 'vue/server-renderer';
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
import './VTextField-XB_xfb4H.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './seo-BCZKG3QB.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './BaseSkeleton-Cg5lzfLJ.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './money-CQVfVBzK.mjs';
import './VDialog-DKTNQXq5.mjs';
import './VAlert-DfwXkw-b.mjs';

//#region app/stores/consent.ts
var useConsentStore = defineStore("consent", () => {
	const required = ref([]);
	const loading = ref(false);
	const saving = ref(false);
	const error = ref("");
	const fetched = ref(false);
	const hasRequired = computed(() => required.value.length > 0);
	async function fetchRequired() {
		loading.value = true;
		error.value = "";
		try {
			const res = await api("/api/v1/profile/consents/required");
			required.value = res.data;
			fetched.value = true;
			return res.data;
		} catch (cause) {
			error.value = cause.message;
			throw cause;
		} finally {
			loading.value = false;
		}
	}
	async function sign(items) {
		saving.value = true;
		error.value = "";
		const signed = /* @__PURE__ */ new Set();
		try {
			for (const item of items) {
				await api("/api/v1/profile/consents", {
					method: "POST",
					body: item
				});
				signed.add(item.policy_key);
			}
			required.value = required.value.filter((entry) => !signed.has(entry.key));
		} catch (cause) {
			if (signed.size > 0) required.value = required.value.filter((entry) => !signed.has(entry.key));
			error.value = cause.message;
			throw cause;
		} finally {
			saving.value = false;
		}
	}
	function reset() {
		required.value = [];
		loading.value = false;
		saving.value = false;
		error.value = "";
		fetched.value = false;
	}
	return {
		required,
		loading,
		saving,
		error,
		fetched,
		hasRequired,
		fetchRequired,
		sign,
		reset
	};
});
//#endregion
//#region app/composables/useConsent.ts
/**
* Facade فوق مخزن الموافقات (السياسات الإلزامية للمستخدم الحالي).
*/
function useConsent() {
	return {
		store: useConsentStore(),
		toError: mapFetchError
	};
}
//#endregion
//#region app/components/feature/ConsentDialog.vue?vue&type=script&setup=true&lang.ts
var ConsentDialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ConsentDialog",
	__ssrInlineRender: true,
	props: { modelValue: { type: Boolean } },
	emits: ["update:modelValue", "accepted"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { store } = useConsent();
		async function accept() {
			try {
				await store.sign(store.required.map((entry) => ({
					policy_key: entry.key,
					policy_version: String(entry.version),
					consent_type: "agreement"
				})));
				if (!store.hasRequired) {
					emit("accepted");
					emit("update:modelValue", false);
				}
			} catch {}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseDialog = BaseDialog_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseButton = BaseButton_default;
			_push(ssrRenderComponent(_component_BaseDialog, mergeProps({
				"model-value": __props.modelValue,
				persistent: true,
				"hide-close": true,
				title: "تحديث الموافقات",
				"max-width": "560"
			}, _attrs), {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_BaseButton, {
						label: "الموافقة على الجميع",
						block: "",
						loading: unref(store).saving,
						disabled: unref(store).saving,
						"min-height": "48",
						onClick: accept
					}, null, _parent, _scopeId));
					else return [createVNode(_component_BaseButton, {
						label: "الموافقة على الجميع",
						block: "",
						loading: unref(store).saving,
						disabled: unref(store).saving,
						"min-height": "48",
						onClick: accept
					}, null, 8, ["loading", "disabled"])];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<p class="text-body-1 mb-4" data-v-396b6e9b${_scopeId}> تم تحديث بعض السياسات على منصة شبكني. للمتابعة، يرجى مراجعة النسخ الجديدة والموافقة عليها. </p><div class="d-flex flex-column ga-2 mb-2" data-v-396b6e9b${_scopeId}><!--[-->`);
						ssrRenderList(unref(store).required, (entry) => {
							_push(ssrRenderComponent(VCard, {
								key: entry.key,
								variant: "tonal",
								color: "surface-variant",
								rounded: "lg",
								class: "pa-3"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="d-flex align-center justify-space-between ga-2 flex-wrap" data-v-396b6e9b${_scopeId}>`);
										_push(ssrRenderComponent(_component_NuxtLink, {
											to: `/legal/${entry.key}`,
											target: "_blank",
											rel: "noopener",
											class: "link-legal"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(entry.title)} <span class="text-caption text-slate-600" data-v-396b6e9b${_scopeId}>(الإصدار ${ssrInterpolate(entry.version)})</span>`);
												else return [createTextVNode(toDisplayString(entry.title) + " ", 1), createVNode("span", { class: "text-caption text-slate-600" }, "(الإصدار " + toDisplayString(entry.version) + ")", 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(_component_NuxtLink, {
											to: `/legal/${entry.key}`,
											target: "_blank",
											rel: "noopener",
											class: "link-read"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` قراءة `);
												else return [createTextVNode(" قراءة ")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div>`);
									} else return [createVNode("div", { class: "d-flex align-center justify-space-between ga-2 flex-wrap" }, [createVNode(_component_NuxtLink, {
										to: `/legal/${entry.key}`,
										target: "_blank",
										rel: "noopener",
										class: "link-legal"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(entry.title) + " ", 1), createVNode("span", { class: "text-caption text-slate-600" }, "(الإصدار " + toDisplayString(entry.version) + ")", 1)]),
										_: 2
									}, 1032, ["to"]), createVNode(_component_NuxtLink, {
										to: `/legal/${entry.key}`,
										target: "_blank",
										rel: "noopener",
										class: "link-read"
									}, {
										default: withCtx(() => [createTextVNode(" قراءة ")]),
										_: 1
									}, 8, ["to"])])];
								}),
								_: 2
							}, _parent, _scopeId));
						});
						_push(`<!--]--></div>`);
						if (unref(store).error) _push(ssrRenderComponent(_component_BaseAlert, {
							"model-value": !!unref(store).error,
							type: "error",
							title: "تعذّر حفظ الموافقات",
							text: unref(store).error,
							class: "my-2"
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
					} else return [
						createVNode("p", { class: "text-body-1 mb-4" }, " تم تحديث بعض السياسات على منصة شبكني. للمتابعة، يرجى مراجعة النسخ الجديدة والموافقة عليها. "),
						createVNode("div", { class: "d-flex flex-column ga-2 mb-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(store).required, (entry) => {
							return openBlock(), createBlock(VCard, {
								key: entry.key,
								variant: "tonal",
								color: "surface-variant",
								rounded: "lg",
								class: "pa-3"
							}, {
								default: withCtx(() => [createVNode("div", { class: "d-flex align-center justify-space-between ga-2 flex-wrap" }, [createVNode(_component_NuxtLink, {
									to: `/legal/${entry.key}`,
									target: "_blank",
									rel: "noopener",
									class: "link-legal"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(entry.title) + " ", 1), createVNode("span", { class: "text-caption text-slate-600" }, "(الإصدار " + toDisplayString(entry.version) + ")", 1)]),
									_: 2
								}, 1032, ["to"]), createVNode(_component_NuxtLink, {
									to: `/legal/${entry.key}`,
									target: "_blank",
									rel: "noopener",
									class: "link-read"
								}, {
									default: withCtx(() => [createTextVNode(" قراءة ")]),
									_: 1
								}, 8, ["to"])])]),
								_: 2
							}, 1024);
						}), 128))]),
						unref(store).error ? (openBlock(), createBlock(_component_BaseAlert, {
							key: 0,
							"model-value": !!unref(store).error,
							type: "error",
							title: "تعذّر حفظ الموافقات",
							text: unref(store).error,
							class: "my-2"
						}, null, 8, ["model-value", "text"])) : createCommentVNode("", true)
					];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/feature/ConsentDialog.vue
var _sfc_setup$1 = ConsentDialog_vue_vue_type_script_setup_true_lang_default.setup;
ConsentDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/ConsentDialog.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ConsentDialog_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(ConsentDialog_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-396b6e9b"]]), { __name: "ConsentDialog" });
//#endregion
//#region app/layouts/default.vue?vue&type=script&setup=true&lang.ts
var default_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "default",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		const route = useRoute();
		const authStore = useAuthStore();
		const cartStore = useCartStore();
		const direction = useDirection();
		const consent = useConsent();
		const { lgAndUp } = useDisplay();
		const site = usePublicSettings();
		const assetUrl = useAssetUrl();
		const logoSrc = computed(() => site.str("site.logo_url") ? assetUrl(site.str("site.logo_url")) : "/images/logo-sk.png");
		const drawer = ref(false);
		const query = ref("");
		const notifCount = ref(0);
		async function refreshNotifCount() {
			if (!authStore.isAuthenticated) {
				notifCount.value = 0;
				return;
			}
			try {
				const res = await api("/api/v1/account/notifications/unread-count");
				notifCount.value = res.data.count ?? 0;
			} catch {
				notifCount.value = 0;
			}
		}
		watch(() => authStore.isAuthenticated, () => refreshNotifCount());
		computed(() => lgAndUp.value);
		const isAdmin = computed(() => isAdminRole(authStore.user?.role));
		const adminNavItems = [
			{
				label: "نظرة عامة",
				to: "/admin",
				icon: "mdi-view-dashboard-outline",
				permission: "reports.manage"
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
			}
		];
		const adminAllowedItems = computed(() => adminNavItems.filter((item) => can(authStore.user?.role, item.permission)));
		const merchantNavItems = [
			{
				label: "متجري",
				to: "/account/store",
				icon: "mdi-store-outline"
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
				label: "علامات متجري التجارية",
				to: "/account/store/brands",
				icon: "mdi-tag-heart-outline"
			}
		];
		const isMerchant = computed(() => authStore.user?.role === "store");
		const isDeveloper = computed(() => isDeveloperRole(authStore.user?.role));
		const isInfluencer = computed(() => authStore.user?.has_influencer_profile === true);
		const influencerNavItems = [
			{
				label: "لوحة المشهور",
				to: "/account/influencer",
				icon: "mdi-star-circle-outline"
			},
			{
				label: "الحملات الإعلانية",
				to: "/account/influencer?tab=campaigns",
				icon: "mdi-bullhorn-outline"
			},
			{
				label: "روابط التتبع",
				to: "/account/influencer?tab=links",
				icon: "mdi-link-variant"
			},
			{
				label: "العمولات",
				to: "/account/influencer?tab=commissions",
				icon: "mdi-cash-multiple"
			}
		];
		const roleLabels = {
			admin: "مدير",
			finance: "المالية",
			moderation: "الإشراف والمحتوى",
			marketing: "التسويق",
			support: "الدعم",
			store_management: "إدارة المتاجر",
			store: "تاجر",
			customer: "عميل",
			developer: "مطور"
		};
		const roleLabel = computed(() => {
			const role = authStore.user?.role ?? "";
			return roleLabels[role] ?? (isAdminRole(role) ? role : "عميل");
		});
		const navItems = [
			{
				label: "الرئيسية",
				to: "/",
				icon: "mdi-home-variant-outline"
			},
			{
				label: "المتاجر",
				to: "/stores",
				icon: "mdi-storefront-outline"
			},
			{
				label: "المشاهير",
				to: "/influencers",
				icon: "mdi-account-group-outline"
			},
			{
				label: "العروض",
				to: "/offers",
				icon: "mdi-tag-outline"
			},
			{
				label: "الخدمات",
				to: "/services",
				icon: "mdi-layers-outline"
			}
		];
		const langLabel = computed(() => direction.language.value === "ar" ? "AR" : "EN");
		function toggleLanguage() {
			direction.setLanguage(direction.language.value === "ar" ? "en" : "ar");
		}
		function isActive(item) {
			return route.path === item.to || route.path.startsWith(`${item.to}/`);
		}
		const initials = computed(() => {
			return (authStore.user?.name ?? "؟").split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("");
		});
		const showConsentGate = ref(false);
		function openCart() {
			if (authStore.isAuthenticated) {
				cartStore.openDrawer();
				return;
			}
			router.push("/cart");
		}
		async function logout() {
			await authStore.logout();
			cartStore.reset();
			consent.store.reset();
			showConsentGate.value = false;
			await router.push("/login");
		}
		function submitSearch() {
			const term = query.value.trim();
			if (!term) return;
			drawer.value = false;
			router.push({
				path: "/search",
				query: { q: term }
			});
		}
		function onQueryChange(value) {
			query.value = String(value ?? "");
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_ClientOnly = ClientOnly;
			const _component_BaseTextField = BaseTextField_default;
			const _component_TheFooter = TheFooter_default;
			const _component_ConsentDialog = ConsentDialog_default;
			const _component_CartDrawer = CartDrawer_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-layout" }, _attrs))} data-v-f22ef667><div class="top-bar" data-v-f22ef667>`);
			_push(ssrRenderComponent(VContainer, {
				fluid: "",
				class: "top-bar-inner px-4 px-xl-12"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="top-bar-right d-none d-md-flex align-center ga-3" data-v-f22ef667${_scopeId}>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/guide",
							class: "top-bar-app",
							prefetch: false
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VIcon, {
										size: "14",
										class: "me-1"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`mdi-book-open-outline`);
											else return [createTextVNode("mdi-book-open-outline")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(` دليل الاستخدام `);
								} else return [createVNode(VIcon, {
									size: "14",
									class: "me-1"
								}, {
									default: withCtx(() => [createTextVNode("mdi-book-open-outline")]),
									_: 1
								}), createTextVNode(" دليل الاستخدام ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<span class="top-bar-sep" data-v-f22ef667${_scopeId}></span>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/account/orders",
							class: "top-bar-link",
							prefetch: false
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VIcon, {
										size: "14",
										class: "me-1"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`mdi-truck-fast-outline`);
											else return [createTextVNode("mdi-truck-fast-outline")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(` تتبع الطلب `);
								} else return [createVNode(VIcon, {
									size: "14",
									class: "me-1"
								}, {
									default: withCtx(() => [createTextVNode("mdi-truck-fast-outline")]),
									_: 1
								}), createTextVNode(" تتبع الطلب ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div><div class="top-bar-left d-flex align-center ga-2" data-v-f22ef667${_scopeId}><button class="top-bar-link" data-v-f22ef667${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "14",
							class: "me-1"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-web`);
								else return [createTextVNode("mdi-web")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(` ${ssrInterpolate(unref(langLabel))} `);
						_push(ssrRenderComponent(VIcon, {
							size: "12",
							class: "ms-1"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-chevron-down`);
								else return [createTextVNode("mdi-chevron-down")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</button><span class="top-bar-sep d-none d-md-inline-block" data-v-f22ef667${_scopeId}></span><span class="top-bar-link top-bar-currency d-none d-md-inline-flex" aria-label="الدينار الكويتي" data-v-f22ef667${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "14",
							class: "me-1"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-cash-multiple`);
								else return [createTextVNode("mdi-cash-multiple")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(` د.ك KD </span></div>`);
					} else return [createVNode("div", { class: "top-bar-right d-none d-md-flex align-center ga-3" }, [
						createVNode(_component_NuxtLink, {
							to: "/guide",
							class: "top-bar-app",
							prefetch: false
						}, {
							default: withCtx(() => [createVNode(VIcon, {
								size: "14",
								class: "me-1"
							}, {
								default: withCtx(() => [createTextVNode("mdi-book-open-outline")]),
								_: 1
							}), createTextVNode(" دليل الاستخدام ")]),
							_: 1
						}),
						createVNode("span", { class: "top-bar-sep" }),
						createVNode(_component_NuxtLink, {
							to: "/account/orders",
							class: "top-bar-link",
							prefetch: false
						}, {
							default: withCtx(() => [createVNode(VIcon, {
								size: "14",
								class: "me-1"
							}, {
								default: withCtx(() => [createTextVNode("mdi-truck-fast-outline")]),
								_: 1
							}), createTextVNode(" تتبع الطلب ")]),
							_: 1
						})
					]), createVNode("div", { class: "top-bar-left d-flex align-center ga-2" }, [
						createVNode("button", {
							class: "top-bar-link",
							onClick: toggleLanguage
						}, [
							createVNode(VIcon, {
								size: "14",
								class: "me-1"
							}, {
								default: withCtx(() => [createTextVNode("mdi-web")]),
								_: 1
							}),
							createTextVNode(" " + toDisplayString(unref(langLabel)) + " ", 1),
							createVNode(VIcon, {
								size: "12",
								class: "ms-1"
							}, {
								default: withCtx(() => [createTextVNode("mdi-chevron-down")]),
								_: 1
							})
						]),
						createVNode("span", { class: "top-bar-sep d-none d-md-inline-block" }),
						createVNode("span", {
							class: "top-bar-link top-bar-currency d-none d-md-inline-flex",
							"aria-label": "الدينار الكويتي"
						}, [createVNode(VIcon, {
							size: "14",
							class: "me-1"
						}, {
							default: withCtx(() => [createTextVNode("mdi-cash-multiple")]),
							_: 1
						}), createTextVNode(" د.ك KD ")])
					])];
				}),
				_: 1
			}, _parent));
			_push(`</div><header class="main-header" data-v-f22ef667>`);
			_push(ssrRenderComponent(VContainer, {
				fluid: "",
				class: "main-header-inner px-4 px-xl-12"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="header-actions d-flex align-center ga-1" data-v-f22ef667${_scopeId}><div class="header-icons d-flex align-center" data-v-f22ef667${_scopeId}>`);
						_push(ssrRenderComponent(VBtn, {
							icon: "",
							variant: "text",
							class: "text-white header-icon-btn d-none d-md-inline-flex",
							"aria-label": "الإشعارات",
							title: "الإشعارات",
							onClick: ($event) => unref(router).push("/account/notifications")
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VBadge, {
									content: unref(notifCount),
									"model-value": unref(notifCount) > 0,
									color: "error"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VIcon, { icon: "mdi-bell-outline" }, null, _parent, _scopeId));
										else return [createVNode(VIcon, { icon: "mdi-bell-outline" })];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(VBadge, {
									content: unref(notifCount),
									"model-value": unref(notifCount) > 0,
									color: "error"
								}, {
									default: withCtx(() => [createVNode(VIcon, { icon: "mdi-bell-outline" })]),
									_: 1
								}, 8, ["content", "model-value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VBtn, {
							icon: "",
							variant: "text",
							class: "text-white header-icon-btn",
							"aria-label": "السلة",
							title: "السلة",
							onClick: openCart
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VBadge, {
									content: unref(cartStore).productsCount,
									"model-value": unref(cartStore).productsCount > 0,
									color: "error"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VIcon, { icon: "mdi-cart-outline" }, null, _parent, _scopeId));
										else return [createVNode(VIcon, { icon: "mdi-cart-outline" })];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(VBadge, {
									content: unref(cartStore).productsCount,
									"model-value": unref(cartStore).productsCount > 0,
									color: "error"
								}, {
									default: withCtx(() => [createVNode(VIcon, { icon: "mdi-cart-outline" })]),
									_: 1
								}, 8, ["content", "model-value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
						if (unref(isAdmin)) _push(ssrRenderComponent(VBtn, {
							to: "/admin",
							variant: "tonal",
							color: "accent",
							size: "small",
							class: "admin-pill d-none d-lg-flex",
							"prepend-icon": "mdi-shield-crown-outline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` لوحة الإدارة `);
								else return [createTextVNode(" لوحة الإدارة ")];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(`<!---->`);
						_push(`<div class="auth-area d-flex align-center ga-2" data-v-f22ef667${_scopeId}>`);
						_push(ssrRenderComponent(_component_ClientOnly, null, { fallback: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div style="${ssrRenderStyle({
									"width": "140px",
									"height": "36px"
								})}" class="d-flex align-center justify-center" data-v-f22ef667${_scopeId}>`);
								_push(ssrRenderComponent(VProgressCircular, {
									indeterminate: "",
									color: "white",
									size: "20",
									width: "2"
								}, null, _parent, _scopeId));
								_push(`</div>`);
							} else return [createVNode("div", {
								style: {
									"width": "140px",
									"height": "36px"
								},
								class: "d-flex align-center justify-center"
							}, [createVNode(VProgressCircular, {
								indeterminate: "",
								color: "white",
								size: "20",
								width: "2"
							})])];
						}) }, _parent, _scopeId));
						_push(`</div></div><div class="main-search" data-v-f22ef667${_scopeId}><form class="search-wrap" role="search" data-v-f22ef667${_scopeId}><input${ssrRenderAttr("value", unref(query))} class="search-input" type="search" aria-label="ابحث عن منتج أو متجر أو مشهور أو خدمة" placeholder="ابحث عن منتج أو متجر أو مشهور أو خدمة…" dir="auto" data-v-f22ef667${_scopeId}><button type="submit" class="search-submit" aria-label="بحث" data-v-f22ef667${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, { size: "22" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-magnify`);
								else return [createTextVNode("mdi-magnify")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</button></form></div>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/",
							prefetch: false,
							class: "app-brand",
							dir: "ltr",
							"aria-label": "شبكني — الرئيسية"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<img${ssrRenderAttr("src", unref(logoSrc))} alt="" class="brand-mark" width="52" height="38" data-v-f22ef667${_scopeId}><span class="brand-lockup" data-v-f22ef667${_scopeId}><span class="brand-latin" data-v-f22ef667${_scopeId}>SHBKNY</span><span class="brand-ar" dir="rtl" data-v-f22ef667${_scopeId}>منصة المتاجر والمشاهير والخدمات</span></span>`);
								else return [createVNode("img", {
									src: unref(logoSrc),
									alt: "",
									class: "brand-mark",
									width: "52",
									height: "38"
								}, null, 8, ["src"]), createVNode("span", { class: "brand-lockup" }, [createVNode("span", { class: "brand-latin" }, "SHBKNY"), createVNode("span", {
									class: "brand-ar",
									dir: "rtl"
								}, "منصة المتاجر والمشاهير والخدمات")])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode("div", { class: "header-actions d-flex align-center ga-1" }, [
							createVNode("div", { class: "header-icons d-flex align-center" }, [createVNode(VBtn, {
								icon: "",
								variant: "text",
								class: "text-white header-icon-btn d-none d-md-inline-flex",
								"aria-label": "الإشعارات",
								title: "الإشعارات",
								onClick: ($event) => unref(router).push("/account/notifications")
							}, {
								default: withCtx(() => [createVNode(VBadge, {
									content: unref(notifCount),
									"model-value": unref(notifCount) > 0,
									color: "error"
								}, {
									default: withCtx(() => [createVNode(VIcon, { icon: "mdi-bell-outline" })]),
									_: 1
								}, 8, ["content", "model-value"])]),
								_: 1
							}, 8, ["onClick"]), createVNode(VBtn, {
								icon: "",
								variant: "text",
								class: "text-white header-icon-btn",
								"aria-label": "السلة",
								title: "السلة",
								onClick: openCart
							}, {
								default: withCtx(() => [createVNode(VBadge, {
									content: unref(cartStore).productsCount,
									"model-value": unref(cartStore).productsCount > 0,
									color: "error"
								}, {
									default: withCtx(() => [createVNode(VIcon, { icon: "mdi-cart-outline" })]),
									_: 1
								}, 8, ["content", "model-value"])]),
								_: 1
							})]),
							unref(isAdmin) ? (openBlock(), createBlock(VBtn, {
								key: 0,
								to: "/admin",
								variant: "tonal",
								color: "accent",
								size: "small",
								class: "admin-pill d-none d-lg-flex",
								"prepend-icon": "mdi-shield-crown-outline"
							}, {
								default: withCtx(() => [createTextVNode(" لوحة الإدارة ")]),
								_: 1
							})) : createCommentVNode("", true),
							createVNode("div", { class: "auth-area d-flex align-center ga-2" }, [createVNode(_component_ClientOnly, null, {
								fallback: withCtx(() => [createVNode("div", {
									style: {
										"width": "140px",
										"height": "36px"
									},
									class: "d-flex align-center justify-center"
								}, [createVNode(VProgressCircular, {
									indeterminate: "",
									color: "white",
									size: "20",
									width: "2"
								})])]),
								default: withCtx(() => [unref(authStore).isAuthenticated ? (openBlock(), createBlock(VMenu, {
									key: 0,
									location: "bottom end"
								}, {
									activator: withCtx(({ props }) => [createVNode(VBtn, mergeProps(props, {
										variant: "text",
										class: "account-chip"
									}), {
										default: withCtx(() => [createVNode(VIcon, {
											icon: "mdi-account-circle-outline",
											size: "26"
										}), createVNode("span", { class: "account-chip-label d-none d-lg-inline" }, "حسابي")]),
										_: 1
									}, 16)]),
									default: withCtx(() => [createVNode(VList, {
										density: "comfortable",
										"min-width": "240"
									}, {
										default: withCtx(() => [
											createVNode(VListItem, { class: "pe-4" }, {
												prepend: withCtx(() => [createVNode(VAvatar, {
													size: "36",
													color: "accent",
													class: "me-1"
												}, {
													default: withCtx(() => [createVNode("span", {
														class: "text-subtitle-2 font-weight-bold",
														style: { "color": "#0A152A" }
													}, toDisplayString(unref(initials)), 1)]),
													_: 1
												})]),
												default: withCtx(() => [createVNode("div", null, [createVNode("div", { class: "font-weight-bold text-body-2" }, toDisplayString(unref(authStore).user?.name), 1), createVNode("div", { class: "text-caption" }, toDisplayString(unref(roleLabel)), 1)])]),
												_: 1
											}),
											createVNode(VDivider, { class: "my-2" }),
											(openBlock(true), createBlock(Fragment, null, renderList(unref(adminAllowedItems), (item) => {
												return openBlock(), createBlock(VListItem, {
													key: item.to,
													to: item.to,
													class: "admin-dropdown-item"
												}, {
													prepend: withCtx(() => [createVNode(VIcon, {
														icon: item.icon,
														color: "accent"
													}, null, 8, ["icon"])]),
													default: withCtx(() => [createVNode(VListItemTitle, { class: "font-weight-bold" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1032, ["to"]);
											}), 128)),
											unref(isAdmin) ? (openBlock(), createBlock(VDivider, {
												key: 0,
												class: "my-2"
											})) : createCommentVNode("", true),
											unref(isMerchant) ? (openBlock(), createBlock(Fragment, { key: 1 }, renderList(merchantNavItems, (item) => {
												return createVNode(VListItem, {
													key: item.to,
													to: item.to,
													class: "merchant-dropdown-item"
												}, {
													prepend: withCtx(() => [createVNode(VIcon, {
														icon: item.icon,
														color: "primary"
													}, null, 8, ["icon"])]),
													default: withCtx(() => [createVNode(VListItemTitle, { class: "font-weight-bold" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1032, ["to"]);
											}), 64)) : createCommentVNode("", true),
											unref(isAdmin) || unref(isMerchant) ? (openBlock(), createBlock(VDivider, {
												key: 2,
												class: "my-2"
											})) : createCommentVNode("", true),
											unref(isInfluencer) ? (openBlock(), createBlock(Fragment, { key: 3 }, renderList(influencerNavItems, (item) => {
												return createVNode(VListItem, {
													key: item.to,
													to: item.to,
													class: "merchant-dropdown-item"
												}, {
													prepend: withCtx(() => [createVNode(VIcon, {
														icon: item.icon,
														color: "accent"
													}, null, 8, ["icon"])]),
													default: withCtx(() => [createVNode(VListItemTitle, { class: "font-weight-bold" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1032, ["to"]);
											}), 64)) : createCommentVNode("", true),
											unref(isAdmin) || unref(isMerchant) || unref(isInfluencer) ? (openBlock(), createBlock(VDivider, {
												key: 4,
												class: "my-2"
											})) : createCommentVNode("", true),
											unref(isDeveloper) ? (openBlock(), createBlock(VListItem, {
												key: 5,
												to: "/dev/plan",
												class: "merchant-dropdown-item"
											}, {
												prepend: withCtx(() => [createVNode(VIcon, {
													icon: "mdi-clipboard-list-outline",
													color: "accent"
												})]),
												default: withCtx(() => [createVNode(VListItemTitle, null, {
													default: withCtx(() => [createTextVNode("خطة التطوير")]),
													_: 1
												})]),
												_: 1
											})) : createCommentVNode("", true),
											createVNode(VListItem, { to: "/account/profile" }, {
												prepend: withCtx(() => [createVNode(VIcon, { icon: "mdi-account-outline" })]),
												default: withCtx(() => [createVNode(VListItemTitle, null, {
													default: withCtx(() => [createTextVNode("الملف الشخصي")]),
													_: 1
												})]),
												_: 1
											}),
											createVNode(VListItem, { to: "/account/addresses" }, {
												prepend: withCtx(() => [createVNode(VIcon, { icon: "mdi-map-marker-outline" })]),
												default: withCtx(() => [createVNode(VListItemTitle, null, {
													default: withCtx(() => [createTextVNode("دفتر العناوين")]),
													_: 1
												})]),
												_: 1
											}),
											createVNode(VListItem, { to: "/account/settings" }, {
												prepend: withCtx(() => [createVNode(VIcon, { icon: "mdi-cog-outline" })]),
												default: withCtx(() => [createVNode(VListItemTitle, null, {
													default: withCtx(() => [createTextVNode("الإعدادات")]),
													_: 1
												})]),
												_: 1
											}),
											createVNode(VDivider, { class: "my-2" }),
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
								})) : (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode(_component_NuxtLink, {
									to: "/login",
									prefetch: false,
									class: "btn-login d-none d-sm-inline-flex"
								}, {
									default: withCtx(() => [createVNode(VIcon, {
										size: "18",
										class: "me-1"
									}, {
										default: withCtx(() => [createTextVNode("mdi-account-circle-outline")]),
										_: 1
									}), createTextVNode(" تسجيل الدخول ")]),
									_: 1
								}), createVNode(_component_NuxtLink, {
									to: "/register",
									prefetch: false,
									class: "btn-register"
								}, {
									default: withCtx(() => [createVNode(VIcon, {
										size: "16",
										class: "me-1"
									}, {
										default: withCtx(() => [createTextVNode("mdi-account-plus-outline")]),
										_: 1
									}), createTextVNode(" إنشاء حساب ")]),
									_: 1
								})], 64))]),
								_: 1
							})])
						]),
						createVNode("div", { class: "main-search" }, [createVNode("form", {
							class: "search-wrap",
							role: "search",
							onSubmit: withModifiers(submitSearch, ["prevent"])
						}, [withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => isRef(query) ? query.value = $event : null,
							class: "search-input",
							type: "search",
							"aria-label": "ابحث عن منتج أو متجر أو مشهور أو خدمة",
							placeholder: "ابحث عن منتج أو متجر أو مشهور أو خدمة…",
							dir: "auto"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(query)]]), createVNode("button", {
							type: "submit",
							class: "search-submit",
							"aria-label": "بحث"
						}, [createVNode(VIcon, { size: "22" }, {
							default: withCtx(() => [createTextVNode("mdi-magnify")]),
							_: 1
						})])], 32)]),
						createVNode(_component_NuxtLink, {
							to: "/",
							prefetch: false,
							class: "app-brand",
							dir: "ltr",
							"aria-label": "شبكني — الرئيسية"
						}, {
							default: withCtx(() => [createVNode("img", {
								src: unref(logoSrc),
								alt: "",
								class: "brand-mark",
								width: "52",
								height: "38"
							}, null, 8, ["src"]), createVNode("span", { class: "brand-lockup" }, [createVNode("span", { class: "brand-latin" }, "SHBKNY"), createVNode("span", {
								class: "brand-ar",
								dir: "rtl"
							}, "منصة المتاجر والمشاهير والخدمات")])]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`</header><nav class="nav-bar" data-v-f22ef667>`);
			_push(ssrRenderComponent(VContainer, {
				fluid: "",
				class: "nav-bar-inner px-4 px-xl-12"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<button class="nav-menu-btn" aria-label="القائمة" data-v-f22ef667${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, { size: "24" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-menu`);
								else return [createTextVNode("mdi-menu")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</button><div class="nav-links d-flex align-center" data-v-f22ef667${_scopeId}><!--[-->`);
						ssrRenderList(navItems, (item) => {
							_push(ssrRenderComponent(_component_NuxtLink, {
								key: item.label,
								to: item.to,
								prefetch: false,
								class: ["nav-link", { "nav-link-active": isActive(item) }]
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VIcon, {
											icon: item.icon,
											size: "18",
											class: "me-1"
										}, null, _parent, _scopeId));
										_push(` ${ssrInterpolate(item.label)}`);
									} else return [createVNode(VIcon, {
										icon: item.icon,
										size: "18",
										class: "me-1"
									}, null, 8, ["icon"]), createTextVNode(" " + toDisplayString(item.label), 1)];
								}),
								_: 2
							}, _parent, _scopeId));
						});
						_push(`<!--]-->`);
						if (unref(authStore).isAuthenticated) _push(ssrRenderComponent(_component_NuxtLink, {
							to: "/account/orders",
							class: ["nav-link", { "nav-link-active": isActive({ to: "/account/orders" }) }]
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` طلباتي `);
								else return [createTextVNode(" طلباتي ")];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(`<!---->`);
						_push(`</div>`);
						_push(ssrRenderComponent(VSpacer, null, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent, _scopeId));
						_push(`<div class="nav-actions d-flex align-center ga-2 ms-3" data-v-f22ef667${_scopeId}>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/account/influencer",
							prefetch: false,
							class: "btn-join-influencer"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VIcon, {
										size: "16",
										class: "me-1"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`mdi-bullhorn-outline`);
											else return [createTextVNode("mdi-bullhorn-outline")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(` انضم إلى المشاهير `);
								} else return [createVNode(VIcon, {
									size: "16",
									class: "me-1"
								}, {
									default: withCtx(() => [createTextVNode("mdi-bullhorn-outline")]),
									_: 1
								}), createTextVNode(" انضم إلى المشاهير ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/store/create",
							prefetch: false,
							class: "btn-create-store"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VIcon, {
										size: "16",
										class: "me-1"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`mdi-store-plus-outline`);
											else return [createTextVNode("mdi-store-plus-outline")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(` أنشئ متجرك `);
								} else return [createVNode(VIcon, {
									size: "16",
									class: "me-1"
								}, {
									default: withCtx(() => [createTextVNode("mdi-store-plus-outline")]),
									_: 1
								}), createTextVNode(" أنشئ متجرك ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
					} else return [
						createVNode("button", {
							class: "nav-menu-btn",
							"aria-label": "القائمة",
							onClick: ($event) => drawer.value = true
						}, [createVNode(VIcon, { size: "24" }, {
							default: withCtx(() => [createTextVNode("mdi-menu")]),
							_: 1
						})], 8, ["onClick"]),
						createVNode("div", { class: "nav-links d-flex align-center" }, [(openBlock(), createBlock(Fragment, null, renderList(navItems, (item) => {
							return createVNode(_component_NuxtLink, {
								key: item.label,
								to: item.to,
								prefetch: false,
								class: ["nav-link", { "nav-link-active": isActive(item) }]
							}, {
								default: withCtx(() => [createVNode(VIcon, {
									icon: item.icon,
									size: "18",
									class: "me-1"
								}, null, 8, ["icon"]), createTextVNode(" " + toDisplayString(item.label), 1)]),
								_: 2
							}, 1032, ["to", "class"]);
						}), 64)), unref(authStore).isAuthenticated ? (openBlock(), createBlock(_component_NuxtLink, {
							key: 0,
							to: "/account/orders",
							class: ["nav-link", { "nav-link-active": isActive({ to: "/account/orders" }) }]
						}, {
							default: withCtx(() => [createTextVNode(" طلباتي ")]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)]),
						createVNode(VSpacer),
						createVNode(_component_ClientOnly, null, {
							default: withCtx(() => [unref(isInfluencer) ? (openBlock(), createBlock("div", {
								key: 0,
								class: "influencer-quicklinks d-flex align-center ga-1"
							}, [
								createVNode(VDivider, {
									vertical: "",
									class: "mx-1",
									style: {
										"opacity": "0.3",
										"height": "18px"
									}
								}),
								createVNode(_component_NuxtLink, {
									to: "/account/influencer",
									class: ["iq-link", { "iq-link--active": isActive({ to: "/account/influencer" }) }]
								}, {
									default: withCtx(() => [createVNode(VIcon, {
										size: "13",
										class: "me-1"
									}, {
										default: withCtx(() => [createTextVNode("mdi-star-circle-outline")]),
										_: 1
									}), createTextVNode("لوحتي ")]),
									_: 1
								}, 8, ["class"]),
								createVNode(_component_NuxtLink, {
									to: "/account/influencer?tab=links",
									class: ["iq-link", { "iq-link--active": _ctx.$route.query.tab === "links" }]
								}, {
									default: withCtx(() => [createVNode(VIcon, {
										size: "13",
										class: "me-1"
									}, {
										default: withCtx(() => [createTextVNode("mdi-link-variant")]),
										_: 1
									}), createTextVNode("روابطي ")]),
									_: 1
								}, 8, ["class"])
							])) : createCommentVNode("", true)]),
							_: 1
						}),
						createVNode("div", { class: "nav-actions d-flex align-center ga-2 ms-3" }, [createVNode(_component_NuxtLink, {
							to: "/account/influencer",
							prefetch: false,
							class: "btn-join-influencer"
						}, {
							default: withCtx(() => [createVNode(VIcon, {
								size: "16",
								class: "me-1"
							}, {
								default: withCtx(() => [createTextVNode("mdi-bullhorn-outline")]),
								_: 1
							}), createTextVNode(" انضم إلى المشاهير ")]),
							_: 1
						}), createVNode(_component_NuxtLink, {
							to: "/store/create",
							prefetch: false,
							class: "btn-create-store"
						}, {
							default: withCtx(() => [createVNode(VIcon, {
								size: "16",
								class: "me-1"
							}, {
								default: withCtx(() => [createTextVNode("mdi-store-plus-outline")]),
								_: 1
							}), createTextVNode(" أنشئ متجرك ")]),
							_: 1
						})])
					];
				}),
				_: 1
			}, _parent));
			_push(`</nav>`);
			_push(ssrRenderComponent(VNavigationDrawer, {
				modelValue: unref(drawer),
				"onUpdate:modelValue": ($event) => isRef(drawer) ? drawer.value = $event : null,
				temporary: "",
				location: "end",
				width: "300"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="pa-4" data-v-f22ef667${_scopeId}><div class="text-subtitle-1 font-weight-bold mb-3" data-v-f22ef667${_scopeId}>تصفّح شبكني</div>`);
						_push(ssrRenderComponent(_component_BaseTextField, {
							ref: "drawerSearch",
							modelValue: unref(query),
							"onUpdate:modelValue": [($event) => isRef(query) ? query.value = $event : null, onQueryChange],
							label: "ابحث عن منتج أو متجر أو مشهور أو خدمة…",
							variant: "solo",
							density: "compact",
							"hide-details": "",
							rounded: "pill",
							"prepend-inner-icon": "mdi-magnify",
							class: "mb-4",
							onKeyup: submitSearch
						}, null, _parent, _scopeId));
						_push(`<nav class="d-flex flex-column ga-1 mb-4" data-v-f22ef667${_scopeId}><!--[-->`);
						ssrRenderList(navItems, (item) => {
							_push(ssrRenderComponent(_component_NuxtLink, {
								key: item.label,
								to: item.to,
								prefetch: false,
								class: "drawer-link"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`${ssrInterpolate(item.label)}`);
									else return [createTextVNode(toDisplayString(item.label), 1)];
								}),
								_: 2
							}, _parent, _scopeId));
						});
						_push(`<!--]-->`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/guide",
							prefetch: false,
							class: "drawer-link"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`دليل الاستخدام`);
								else return [createTextVNode("دليل الاستخدام")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</nav>`);
						_push(ssrRenderComponent(VDivider, { class: "my-2" }, null, _parent, _scopeId));
						_push(`<div class="text-subtitle-1 font-weight-bold mb-1 mt-3" data-v-f22ef667${_scopeId}>حسابي</div><nav class="d-flex flex-column ga-1" data-v-f22ef667${_scopeId}>`);
						_push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent, _scopeId));
						_push(`</nav></div>`);
					} else return [createVNode("div", { class: "pa-4" }, [
						createVNode("div", { class: "text-subtitle-1 font-weight-bold mb-3" }, "تصفّح شبكني"),
						createVNode(_component_BaseTextField, {
							ref: "drawerSearch",
							modelValue: unref(query),
							"onUpdate:modelValue": [($event) => isRef(query) ? query.value = $event : null, onQueryChange],
							label: "ابحث عن منتج أو متجر أو مشهور أو خدمة…",
							variant: "solo",
							density: "compact",
							"hide-details": "",
							rounded: "pill",
							"prepend-inner-icon": "mdi-magnify",
							class: "mb-4",
							onKeyup: withKeys(submitSearch, ["enter"])
						}, null, 8, ["modelValue", "onUpdate:modelValue"]),
						createVNode("nav", { class: "d-flex flex-column ga-1 mb-4" }, [(openBlock(), createBlock(Fragment, null, renderList(navItems, (item) => {
							return createVNode(_component_NuxtLink, {
								key: item.label,
								to: item.to,
								prefetch: false,
								class: "drawer-link"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
								_: 2
							}, 1032, ["to"]);
						}), 64)), createVNode(_component_NuxtLink, {
							to: "/guide",
							prefetch: false,
							class: "drawer-link"
						}, {
							default: withCtx(() => [createTextVNode("دليل الاستخدام")]),
							_: 1
						})]),
						createVNode(VDivider, { class: "my-2" }),
						createVNode("div", { class: "text-subtitle-1 font-weight-bold mb-1 mt-3" }, "حسابي"),
						createVNode("nav", { class: "d-flex flex-column ga-1" }, [createVNode(_component_ClientOnly, null, {
							default: withCtx(() => [unref(authStore).isAuthenticated ? (openBlock(), createBlock(Fragment, { key: 0 }, [
								unref(isAdmin) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
									createVNode("div", { class: "text-subtitle-1 font-weight-bold mb-1 mt-2" }, "الإدارة"),
									(openBlock(true), createBlock(Fragment, null, renderList(unref(adminAllowedItems), (item) => {
										return openBlock(), createBlock(_component_NuxtLink, {
											key: item.to,
											to: item.to,
											prefetch: false,
											class: "drawer-link"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
											_: 2
										}, 1032, ["to"]);
									}), 128)),
									createVNode(VDivider, { class: "my-3" })
								], 64)) : createCommentVNode("", true),
								unref(isInfluencer) ? (openBlock(), createBlock(Fragment, { key: 1 }, [
									createVNode("div", { class: "text-subtitle-1 font-weight-bold mb-1 mt-2" }, "المشهور"),
									(openBlock(), createBlock(Fragment, null, renderList(influencerNavItems, (item) => {
										return createVNode(_component_NuxtLink, {
											key: item.to,
											to: item.to,
											prefetch: false,
											class: "drawer-link"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
											_: 2
										}, 1032, ["to"]);
									}), 64)),
									createVNode(VDivider, { class: "my-3" })
								], 64)) : createCommentVNode("", true),
								createVNode(_component_NuxtLink, {
									to: "/account/profile",
									prefetch: false,
									class: "drawer-link"
								}, {
									default: withCtx(() => [createTextVNode("الملف الشخصي")]),
									_: 1
								}),
								createVNode(_component_NuxtLink, {
									to: "/account/orders",
									prefetch: false,
									class: "drawer-link"
								}, {
									default: withCtx(() => [createTextVNode("طلباتي")]),
									_: 1
								}),
								createVNode(_component_NuxtLink, {
									to: "/account/addresses",
									prefetch: false,
									class: "drawer-link"
								}, {
									default: withCtx(() => [createTextVNode("دفتر العناوين")]),
									_: 1
								}),
								createVNode(_component_NuxtLink, {
									to: "/account/settings",
									prefetch: false,
									class: "drawer-link"
								}, {
									default: withCtx(() => [createTextVNode("الإعدادات")]),
									_: 1
								}),
								createVNode("button", {
									type: "button",
									class: "drawer-link drawer-action",
									onClick: logout
								}, "تسجيل الخروج")
							], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode(_component_NuxtLink, {
								to: "/login",
								prefetch: false,
								class: "drawer-link"
							}, {
								default: withCtx(() => [createTextVNode("تسجيل الدخول")]),
								_: 1
							}), createVNode(_component_NuxtLink, {
								to: "/register",
								prefetch: false,
								class: "drawer-link"
							}, {
								default: withCtx(() => [createTextVNode("إنشاء حساب")]),
								_: 1
							})], 64))]),
							_: 1
						})])
					])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(VMain, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default", {}, void 0, true)];
				}),
				_: 3
			}, _parent));
			_push(ssrRenderComponent(_component_TheFooter, null, null, _parent));
			_push(ssrRenderComponent(_component_ConsentDialog, {
				modelValue: unref(showConsentGate),
				"onUpdate:modelValue": ($event) => isRef(showConsentGate) ? showConsentGate.value = $event : null
			}, null, _parent));
			_push(ssrRenderComponent(_component_CartDrawer, null, null, _parent));
			_push(ssrRenderComponent(VSnackbar, {
				"model-value": unref(cartStore).noticeText !== "",
				color: unref(cartStore).noticeType === "error" ? "error" : "success",
				location: "bottom",
				timeout: 2600,
				"onUpdate:modelValue": ($event) => unref(cartStore).noticeText = ""
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(cartStore).noticeText)}`);
					else return [createTextVNode(toDisplayString(unref(cartStore).noticeText), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/layouts/default.vue
var _sfc_setup = default_vue_vue_type_script_setup_true_lang_default.setup;
default_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var default_default = /*#__PURE__*/ _plugin_vue_export_helper_default(default_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f22ef667"]]);

export { default_default as default };
//# sourceMappingURL=default-1XbszFc8.mjs.map
