import { aG as useAsyncData, N as NuxtLink, b as useRouter, a as useRoute, aK as ClientOnly } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { u as useAuthStore, a as useCartStore } from './auth-xTqoD1xO.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VNavigationDrawer } from './VNavigationDrawer-DjaRClVh.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { u as usePublicSettings } from './usePublicSettings-ChS9r4CJ.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { defineComponent, computed, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';

//#region app/components/feature/TheFooter.vue?vue&type=script&setup=true&lang.ts
var TheFooter_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TheFooter",
	__ssrInlineRender: true,
	setup(__props) {
		const year = (/* @__PURE__ */ new Date()).getFullYear();
		const site = usePublicSettings();
		const assetUrl = useAssetUrl();
		const logoSrc = computed(() => site.str("site.logo_url") ? assetUrl(site.str("site.logo_url")) : "/images/logo-sk.png");
		const { data: legalPages } = useAsyncData("footer-legal-pages", async () => {
			return (await api("/api/v1/legal-pages")).data ?? [];
		}, {
			lazy: true,
			default: () => []
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<footer${ssrRenderAttrs(mergeProps({ class: "shk-footer" }, _attrs))} data-v-47291cac><div class="footer-main" data-v-47291cac>`);
			_push(ssrRenderComponent(VContainer, {
				"max-width": "var(--shk-container-max-width)",
				fluid: "",
				class: "px-4"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="footer-grid" data-v-47291cac${_scopeId}><div class="footer-col footer-col--brand" data-v-47291cac${_scopeId}>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/",
							class: "footer-brand"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<img${ssrRenderAttr("src", unref(logoSrc))} alt="" class="footer-logo-mark" width="58" height="42" data-v-47291cac${_scopeId}><span class="footer-brand-text" data-v-47291cac${_scopeId}><span class="footer-logo-name" data-v-47291cac${_scopeId}>SHBKNY</span><span class="footer-logo-sub" data-v-47291cac${_scopeId}>منصة المتاجر والمشاهير والخدمات</span></span>`);
								else return [createVNode("img", {
									src: unref(logoSrc),
									alt: "",
									class: "footer-logo-mark",
									width: "58",
									height: "42"
								}, null, 8, ["src"]), createVNode("span", { class: "footer-brand-text" }, [createVNode("span", { class: "footer-logo-name" }, "SHBKNY"), createVNode("span", { class: "footer-logo-sub" }, "منصة المتاجر والمشاهير والخدمات")])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div><div class="footer-col" data-v-47291cac${_scopeId}><h2 class="footer-col-title" data-v-47291cac${_scopeId}>استكشف شبكني</h2><ul class="footer-links-list" data-v-47291cac${_scopeId}><li data-v-47291cac${_scopeId}>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/stores",
							class: "footer-link"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`المتاجر`);
								else return [createTextVNode("المتاجر")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</li><li data-v-47291cac${_scopeId}>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/influencers",
							class: "footer-link"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`المشاهير`);
								else return [createTextVNode("المشاهير")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</li><li data-v-47291cac${_scopeId}>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/services",
							class: "footer-link"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`الخدمات`);
								else return [createTextVNode("الخدمات")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</li></ul></div><div class="footer-col" data-v-47291cac${_scopeId}><h2 class="footer-col-title" data-v-47291cac${_scopeId}>الدعم والمساعدة</h2><ul class="footer-links-list" data-v-47291cac${_scopeId}><li data-v-47291cac${_scopeId}>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/guide",
							class: "footer-link"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`دليل الاستخدام`);
								else return [createTextVNode("دليل الاستخدام")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</li><li data-v-47291cac${_scopeId}>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/account/orders",
							class: "footer-link"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`تتبع الطلب`);
								else return [createTextVNode("تتبع الطلب")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</li></ul></div>`);
						if (unref(legalPages).length) {
							_push(`<div class="footer-col" data-v-47291cac${_scopeId}><h2 class="footer-col-title" data-v-47291cac${_scopeId}>سياسة الموقع</h2><ul class="footer-links-list" data-v-47291cac${_scopeId}><!--[-->`);
							ssrRenderList(unref(legalPages), (page) => {
								_push(`<li data-v-47291cac${_scopeId}>`);
								_push(ssrRenderComponent(_component_NuxtLink, {
									to: `/legal/${encodeURIComponent(page.key)}`,
									class: "footer-link"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(page.title)}`);
										else return [createTextVNode(toDisplayString(page.title), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</li>`);
							});
							_push(`<!--]--></ul></div>`);
						} else _push(`<!---->`);
						_push(`</div>`);
					} else return [createVNode("div", { class: "footer-grid" }, [
						createVNode("div", { class: "footer-col footer-col--brand" }, [createVNode(_component_NuxtLink, {
							to: "/",
							class: "footer-brand"
						}, {
							default: withCtx(() => [createVNode("img", {
								src: unref(logoSrc),
								alt: "",
								class: "footer-logo-mark",
								width: "58",
								height: "42"
							}, null, 8, ["src"]), createVNode("span", { class: "footer-brand-text" }, [createVNode("span", { class: "footer-logo-name" }, "SHBKNY"), createVNode("span", { class: "footer-logo-sub" }, "منصة المتاجر والمشاهير والخدمات")])]),
							_: 1
						})]),
						createVNode("div", { class: "footer-col" }, [createVNode("h2", { class: "footer-col-title" }, "استكشف شبكني"), createVNode("ul", { class: "footer-links-list" }, [
							createVNode("li", null, [createVNode(_component_NuxtLink, {
								to: "/stores",
								class: "footer-link"
							}, {
								default: withCtx(() => [createTextVNode("المتاجر")]),
								_: 1
							})]),
							createVNode("li", null, [createVNode(_component_NuxtLink, {
								to: "/influencers",
								class: "footer-link"
							}, {
								default: withCtx(() => [createTextVNode("المشاهير")]),
								_: 1
							})]),
							createVNode("li", null, [createVNode(_component_NuxtLink, {
								to: "/services",
								class: "footer-link"
							}, {
								default: withCtx(() => [createTextVNode("الخدمات")]),
								_: 1
							})])
						])]),
						createVNode("div", { class: "footer-col" }, [createVNode("h2", { class: "footer-col-title" }, "الدعم والمساعدة"), createVNode("ul", { class: "footer-links-list" }, [createVNode("li", null, [createVNode(_component_NuxtLink, {
							to: "/guide",
							class: "footer-link"
						}, {
							default: withCtx(() => [createTextVNode("دليل الاستخدام")]),
							_: 1
						})]), createVNode("li", null, [createVNode(_component_NuxtLink, {
							to: "/account/orders",
							class: "footer-link"
						}, {
							default: withCtx(() => [createTextVNode("تتبع الطلب")]),
							_: 1
						})])])]),
						unref(legalPages).length ? (openBlock(), createBlock("div", {
							key: 0,
							class: "footer-col"
						}, [createVNode("h2", { class: "footer-col-title" }, "سياسة الموقع"), createVNode("ul", { class: "footer-links-list" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(legalPages), (page) => {
							return openBlock(), createBlock("li", { key: page.key }, [createVNode(_component_NuxtLink, {
								to: `/legal/${encodeURIComponent(page.key)}`,
								class: "footer-link"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(page.title), 1)]),
								_: 2
							}, 1032, ["to"])]);
						}), 128))])])) : createCommentVNode("", true)
					])];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="footer-bottom" data-v-47291cac>`);
			_push(ssrRenderComponent(VContainer, {
				"max-width": "var(--shk-container-max-width)",
				fluid: "",
				class: "px-4"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="footer-bottom-inner" data-v-47291cac${_scopeId}><div class="footer-payment-icons" data-v-47291cac${_scopeId}><span class="payment-icon payment-knet" data-v-47291cac${_scopeId}>K-Net</span><span class="payment-icon payment-visa" data-v-47291cac${_scopeId}>VISA</span><span class="payment-icon payment-mc" data-v-47291cac${_scopeId}><span class="mc-circle mc-circle-1" data-v-47291cac${_scopeId}></span><span class="mc-circle mc-circle-2" data-v-47291cac${_scopeId}></span></span><span class="payment-icon payment-apple" data-v-47291cac${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-apple",
							size: "14"
						}, null, _parent, _scopeId));
						_push(`Pay</span><span class="payment-icon payment-gpay" data-v-47291cac${_scopeId}><b data-v-47291cac${_scopeId}>G</b> Pay</span></div><div class="footer-shield" data-v-47291cac${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-shield-check-outline",
							size: "16",
							class: "me-1"
						}, null, _parent, _scopeId));
						_push(`<span data-v-47291cac${_scopeId}>جميع الحقوق محفوظة © ${ssrInterpolate(unref(year))} SHBKNY</span></div></div>`);
					} else return [createVNode("div", { class: "footer-bottom-inner" }, [createVNode("div", { class: "footer-payment-icons" }, [
						createVNode("span", { class: "payment-icon payment-knet" }, "K-Net"),
						createVNode("span", { class: "payment-icon payment-visa" }, "VISA"),
						createVNode("span", { class: "payment-icon payment-mc" }, [createVNode("span", { class: "mc-circle mc-circle-1" }), createVNode("span", { class: "mc-circle mc-circle-2" })]),
						createVNode("span", { class: "payment-icon payment-apple" }, [createVNode(VIcon, {
							icon: "mdi-apple",
							size: "14"
						}), createTextVNode("Pay")]),
						createVNode("span", { class: "payment-icon payment-gpay" }, [createVNode("b", null, "G"), createTextVNode(" Pay")])
					]), createVNode("div", { class: "footer-shield" }, [createVNode(VIcon, {
						icon: "mdi-shield-check-outline",
						size: "16",
						class: "me-1"
					}), createVNode("span", null, "جميع الحقوق محفوظة © " + toDisplayString(unref(year)) + " SHBKNY", 1)])])];
				}),
				_: 1
			}, _parent));
			_push(`</div></footer>`);
		};
	}
});
//#endregion
//#region app/components/feature/TheFooter.vue
var _sfc_setup$1 = TheFooter_vue_vue_type_script_setup_true_lang_default.setup;
TheFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/TheFooter.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var TheFooter_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(TheFooter_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-47291cac"]]), { __name: "TheFooter" });
//#endregion
//#region app/components/feature/CartDrawer.vue?vue&type=script&setup=true&lang.ts
var CartDrawer_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CartDrawer",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		const route = useRoute();
		const authStore = useAuthStore();
		const cartStore = useCartStore();
		const assetUrl = useAssetUrl();
		function goLogin() {
			cartStore.closeDrawer();
			router.push({
				path: "/login",
				query: { redirect: route.fullPath }
			});
		}
		function goStores() {
			cartStore.closeDrawer();
			router.push("/stores");
		}
		function variantLabel(attributes) {
			if (attributes && Object.keys(attributes).length > 0) return Object.entries(attributes).map(([key, value]) => `${key}: ${value}`).join(" — ");
			return "";
		}
		async function changeQty(itemId, quantity) {
			try {
				await cartStore.updateQuantity(itemId, quantity);
			} catch (e) {
				if (mapFetchError(e).code === "insufficient_stock") await cartStore.refresh();
			}
		}
		async function removeLine(line) {
			try {
				await cartStore.remove(line.id);
			} catch {}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_ClientOnly = ClientOnly;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseButton = BaseButton_default;
			_push(ssrRenderComponent(VNavigationDrawer, mergeProps({
				"model-value": unref(cartStore).open,
				temporary: "",
				location: "end",
				width: "420",
				class: "cart-drawer",
				"onUpdate:modelValue": (v) => v ? unref(cartStore).openDrawer() : unref(cartStore).closeDrawer()
			}, _attrs), {
				append: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (unref(authStore).isAuthenticated && !unref(cartStore).isEmpty) {
							_push(`<div class="cart-drawer-footer" data-v-d0e28449${_scopeId}><div class="cart-drawer-total d-flex justify-space-between align-center" data-v-d0e28449${_scopeId}><span class="text-subtitle-2 font-weight-semibold text-slate-600" data-v-d0e28449${_scopeId}>الإجمالي</span><span class="text-h6 font-weight-bold text-primary" data-v-d0e28449${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency))}</span></div>`);
							_push(ssrRenderComponent(_component_NuxtLink, {
								to: "/cart",
								class: "text-decoration-none",
								onClick: ($event) => unref(cartStore).closeDrawer()
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(_component_BaseButton, {
										label: "عرض السلة الكاملة",
										variant: "outline",
										color: "primary",
										block: "",
										class: "mt-2"
									}, null, _parent, _scopeId));
									else return [createVNode(_component_BaseButton, {
										label: "عرض السلة الكاملة",
										variant: "outline",
										color: "primary",
										block: "",
										class: "mt-2"
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div>`);
						} else _push(`<!---->`);
					} else return [unref(authStore).isAuthenticated && !unref(cartStore).isEmpty ? (openBlock(), createBlock("div", {
						key: 0,
						class: "cart-drawer-footer"
					}, [createVNode("div", { class: "cart-drawer-total d-flex justify-space-between align-center" }, [createVNode("span", { class: "text-subtitle-2 font-weight-semibold text-slate-600" }, "الإجمالي"), createVNode("span", { class: "text-h6 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency)), 1)]), createVNode(_component_NuxtLink, {
						to: "/cart",
						class: "text-decoration-none",
						onClick: ($event) => unref(cartStore).closeDrawer()
					}, {
						default: withCtx(() => [createVNode(_component_BaseButton, {
							label: "عرض السلة الكاملة",
							variant: "outline",
							color: "primary",
							block: "",
							class: "mt-2"
						})]),
						_: 1
					}, 8, ["onClick"])])) : createCommentVNode("", true)];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="cart-drawer-header d-flex align-center justify-space-between" data-v-d0e28449${_scopeId}><div class="d-flex align-center ga-2" data-v-d0e28449${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-cart-outline",
							color: "primary"
						}, null, _parent, _scopeId));
						_push(`<span class="text-subtitle-1 font-weight-bold text-ink" data-v-d0e28449${_scopeId}>سلة التسوق</span>`);
						if (unref(cartStore).productsCount > 0) _push(`<span class="cart-count-chip" data-v-d0e28449${_scopeId}>${ssrInterpolate(unref(cartStore).productsCount)}</span>`);
						else _push(`<!---->`);
						_push(`</div>`);
						_push(ssrRenderComponent(VBtn, {
							icon: "",
							variant: "text",
							size: "small",
							"aria-label": "إغلاق السلة",
							onClick: ($event) => unref(cartStore).closeDrawer()
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VIcon, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`mdi-close`);
										else return [createTextVNode("mdi-close")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(VIcon, null, {
									default: withCtx(() => [createTextVNode("mdi-close")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
						_push(ssrRenderComponent(VDivider, null, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_ClientOnly, null, { fallback: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="cart-pane-body" data-v-d0e28449${_scopeId}>`);
								_push(ssrRenderComponent(_component_BaseSkeleton, {
									type: "list",
									lines: 3,
									class: "mx-3 mt-4"
								}, null, _parent, _scopeId));
								_push(`</div>`);
							} else return [createVNode("div", { class: "cart-pane-body" }, [createVNode(_component_BaseSkeleton, {
								type: "list",
								lines: 3,
								class: "mx-3 mt-4"
							})])];
						}) }, _parent, _scopeId));
					} else return [
						createVNode("div", { class: "cart-drawer-header d-flex align-center justify-space-between" }, [createVNode("div", { class: "d-flex align-center ga-2" }, [
							createVNode(VIcon, {
								icon: "mdi-cart-outline",
								color: "primary"
							}),
							createVNode("span", { class: "text-subtitle-1 font-weight-bold text-ink" }, "سلة التسوق"),
							unref(cartStore).productsCount > 0 ? (openBlock(), createBlock("span", {
								key: 0,
								class: "cart-count-chip"
							}, toDisplayString(unref(cartStore).productsCount), 1)) : createCommentVNode("", true)
						]), createVNode(VBtn, {
							icon: "",
							variant: "text",
							size: "small",
							"aria-label": "إغلاق السلة",
							onClick: ($event) => unref(cartStore).closeDrawer()
						}, {
							default: withCtx(() => [createVNode(VIcon, null, {
								default: withCtx(() => [createTextVNode("mdi-close")]),
								_: 1
							})]),
							_: 1
						}, 8, ["onClick"])]),
						createVNode(VDivider),
						createVNode(_component_ClientOnly, null, {
							fallback: withCtx(() => [createVNode("div", { class: "cart-pane-body" }, [createVNode(_component_BaseSkeleton, {
								type: "list",
								lines: 3,
								class: "mx-3 mt-4"
							})])]),
							default: withCtx(() => [!unref(authStore).isAuthenticated ? (openBlock(), createBlock("div", {
								key: 0,
								class: "cart-pane-gate"
							}, [createVNode(_component_BaseEmptyState, {
								icon: "mdi-lock-outline",
								title: "سجّل دخولك أولًا",
								text: "السلة مرتبطة بحسابك — يُرجى تسجيل الدخول لمتابعة التسوق.",
								"action-text": "تسجيل الدخول",
								onAction: goLogin
							})])) : unref(cartStore).loading && unref(cartStore).cart === null ? (openBlock(), createBlock("div", {
								key: 1,
								class: "cart-pane-body"
							}, [createVNode(_component_BaseSkeleton, {
								type: "list",
								lines: 4,
								class: "mx-3 mt-4"
							}), createVNode(_component_BaseSkeleton, {
								type: "card",
								lines: 2,
								class: "mx-3 mt-3"
							})])) : unref(cartStore).isEmpty ? (openBlock(), createBlock("div", {
								key: 2,
								class: "cart-pane-body"
							}, [createVNode(_component_BaseEmptyState, {
								icon: "mdi-cart-off",
								title: "سلتك فارغة",
								text: "لا توجد عناصر بعد — تصفّح المتاجر والمنتجات لتبدأ.",
								"action-text": "تصفّح المتاجر",
								onAction: goStores
							})])) : (openBlock(), createBlock("div", {
								key: 3,
								class: "cart-pane-body"
							}, [unref(cartStore).error ? (openBlock(), createBlock("div", {
								key: 0,
								class: "px-3 pt-3"
							}, [createVNode(_component_BaseAlert, {
								"model-value": true,
								type: "error",
								text: unref(cartStore).error,
								dismissible: "",
								"onUpdate:modelValue": ($event) => false
							}, null, 8, ["text"])])) : createCommentVNode("", true), createVNode("div", { class: "cart-groups" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
								return openBlock(), createBlock("div", {
									key: group.id,
									class: "cart-group"
								}, [
									createVNode(_component_NuxtLink, {
										to: `/stores/${group.slug}`,
										class: "cart-group-store text-decoration-none",
										onClick: ($event) => unref(cartStore).closeDrawer()
									}, {
										default: withCtx(() => [createVNode(VIcon, {
											size: "16",
											class: "cart-group-store-icon"
										}, {
											default: withCtx(() => [createTextVNode("mdi-storefront-outline")]),
											_: 1
										}), createVNode("span", { class: "text-body-2 font-weight-bold text-ink" }, toDisplayString(group.name), 1)]),
										_: 2
									}, 1032, ["to", "onClick"]),
									(openBlock(true), createBlock(Fragment, null, renderList(group.items, (line) => {
										return openBlock(), createBlock("div", {
											key: line.id,
											class: "cart-line"
										}, [createVNode(_component_NuxtLink, {
											to: `/products/${line.product.public_id}`,
											class: "cart-line-media",
											"aria-label": line.product.name,
											onClick: ($event) => unref(cartStore).closeDrawer()
										}, {
											default: withCtx(() => [line.product.main_image || line.variant?.image ? (openBlock(), createBlock(VImg, {
												key: 0,
												src: unref(assetUrl)(line.variant?.image ?? line.product.main_image),
												alt: line.product.name,
												cover: "",
												width: "56",
												height: "56"
											}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
												key: 1,
												class: "cart-line-media--placeholder"
											}, [createVNode(VIcon, { size: "22" }, {
												default: withCtx(() => [createTextVNode("mdi-image-outline")]),
												_: 1
											})]))]),
											_: 2
										}, 1032, [
											"to",
											"aria-label",
											"onClick"
										]), createVNode("div", { class: "cart-line-body" }, [
											createVNode(_component_NuxtLink, {
												to: `/products/${line.product.public_id}`,
												class: "cart-line-name text-decoration-none",
												onClick: ($event) => unref(cartStore).closeDrawer()
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(line.product.name), 1)]),
												_: 2
											}, 1032, ["to", "onClick"]),
											line.variant ? (openBlock(), createBlock("div", {
												key: 0,
												class: "cart-line-variant"
											}, toDisplayString(variantLabel(line.variant.attributes)), 1)) : createCommentVNode("", true),
											createVNode("div", { class: "cart-line-row" }, [
												createVNode("div", { class: "qty-stepper" }, [
													createVNode("button", {
														type: "button",
														class: "qty-btn",
														disabled: line.quantity <= 1 || unref(cartStore).isMutating(line.id),
														onClick: ($event) => changeQty(line.id, line.quantity - 1)
													}, [createVNode(VIcon, { size: "16" }, {
														default: withCtx(() => [createTextVNode("mdi-minus")]),
														_: 1
													})], 8, ["disabled", "onClick"]),
													createVNode("span", { class: "qty-value text-body-2 font-weight-bold" }, toDisplayString(line.quantity), 1),
													createVNode("button", {
														type: "button",
														class: "qty-btn",
														disabled: unref(cartStore).isMutating(line.id),
														onClick: ($event) => changeQty(line.id, line.quantity + 1)
													}, [createVNode(VIcon, { size: "16" }, {
														default: withCtx(() => [createTextVNode("mdi-plus")]),
														_: 1
													})], 8, ["disabled", "onClick"])
												]),
												createVNode("div", { class: "cart-line-pricing text-end" }, [createVNode("div", { class: "cart-line-total text-body-2 font-weight-bold text-ink" }, toDisplayString(unref(displayPrice)(line.line_total, unref(cartStore).currency)), 1), createVNode("div", { class: "text-caption text-slate-500" }, toDisplayString(unref(displayPrice)(line.unit_price, unref(cartStore).currency)) + " × " + toDisplayString(line.quantity), 1)]),
												createVNode(VBtn, {
													icon: "",
													variant: "text",
													size: "x-small",
													color: "error",
													loading: unref(cartStore).isMutating(line.id),
													"aria-label": "إزالة " + line.product.name,
													onClick: ($event) => removeLine(line)
												}, {
													default: withCtx(() => [createVNode(VIcon, { size: "18" }, {
														default: withCtx(() => [createTextVNode("mdi-trash-can-outline")]),
														_: 1
													})]),
													_: 1
												}, 8, [
													"loading",
													"aria-label",
													"onClick"
												])
											])
										])]);
									}), 128)),
									createVNode("div", { class: "cart-group-total text-body-2 font-weight-bold" }, [createVNode("span", null, "المجموع الفرعي"), createVNode("span", null, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)])
								]);
							}), 128))])]))]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/feature/CartDrawer.vue
var _sfc_setup = CartDrawer_vue_vue_type_script_setup_true_lang_default.setup;
CartDrawer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/CartDrawer.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var CartDrawer_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(CartDrawer_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d0e28449"]]), { __name: "CartDrawer" });

export { CartDrawer_default as C, TheFooter_default as T };
//# sourceMappingURL=CartDrawer-MPM0Xt0r.mjs.map
