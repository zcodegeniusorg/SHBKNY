import { A as useRuntimeConfig, aF as useSeoMeta$1, u as useHead$1, aG as useAsyncData, aI as useNuxtApp, ab as useDisplay, aD as useDirection, N as NuxtLink, g as genericComponent, K as useProxiedModel, E as useLocale, O as injectNestedDefaults, f as useRender, j as convertToUnit, i as isString, p as propsFactory, I as IconValue } from '../virtual/entry.mjs';
import { V as VDefaultsProvider, s as VProgressLinear } from './ripple-CvOu6p4v.mjs';
import { m as mapFetchError, a as api } from './http-CY3k4che.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { i as isAdminRole } from './admin-access-DCHDyI_R.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VImg, m as makeVImgProps } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VProgressCircular } from './VProgressCircular-BpY4aHkr.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { i as ldOrganization, j as ldWebSite, c as absoluteUrl } from './seo-BCZKG3QB.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { u as usePublicSettings } from './usePublicSettings-ChS9r4CJ.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { V as VSnackbar } from './VSnackbar-CZmO4RgC.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { I as INFLUENCER_NICHE_LABEL } from './influencers-CzrOWd_l.mjs';
import { V as VWindow, a as VWindowItem, m as makeVWindowProps, b as makeVWindowItemProps } from './VWindowItem-BNxOn5rp.mjs';
import { a as promoStripText, w as writeDismissedStrips } from './promo-strips-CNpJd42L.mjs';
import { P as ProductCard_default } from './ProductCard-w1GhFn5U.mjs';
import { u as useTrackingLink, T as TrackingLinkDialog_default } from './useTrackingLink-CfgqwUOs.mjs';
import { p as productFromBrief } from './minimal-product-iKWoXMTX.mjs';
import { s as setInterval } from './interval-CHhETa5I.mjs';
import { s as safeRedirect } from './safe-redirect-CTWBiSTu.mjs';
import { S as SectionHeading_default, u as useAnalytics } from './SectionHeading-cQueESaT.mjs';
import { defineComponent, computed, withAsyncContext, mergeProps, unref, withCtx, openBlock, createBlock, Fragment, renderList, createVNode, ref, watch, createTextVNode, resolveDynamicComponent, toDisplayString, createCommentVNode, isRef, createSlots, renderSlot, createElementVNode, nextTick, useSSRContext } from 'vue';
import { defineStore } from 'pinia';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrRenderVNode, ssrIncludeBooleanAttr, ssrRenderSlot } from 'vue/server-renderer';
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
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './BaseButton-D2kebudy.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './VSpacer-BH1aQJW2.mjs';
import './VDialog-DKTNQXq5.mjs';
import './dialog-transition-DeHCs_RN.mjs';

//#region app/components/base/LoadingOverlay.vue?vue&type=script&setup=true&lang.ts
var LoadingOverlay_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "LoadingOverlay",
	__ssrInlineRender: true,
	props: {
		loading: { type: Boolean },
		label: { default: "" },
		delay: { default: 600 },
		minDuration: { default: 400 }
	},
	setup(__props) {
		/**
		* لودنج يغطي الصفحة بالكامل، لكنه لا يظهر إلا عند تأخّر الرد فعليًا:
		* `delay` هو عتبة التأخير — ما لم يستغرق الطلب هذه المدة فلا يظهر شيء إطلاقًا،
		* و`minDuration` يمنع وميض اللودنج فور ظهوره.
		*/
		const props = __props;
		const visible = ref(false);
		let showTimer;
		let hideTimer;
		let shownAt = 0;
		function clearShowTimer() {
			if (showTimer) {
				clearTimeout(showTimer);
				showTimer = void 0;
			}
		}
		function clearHideTimer() {
			if (hideTimer) {
				clearTimeout(hideTimer);
				hideTimer = void 0;
			}
		}
		watch(() => props.loading, (loading) => {
			if (loading) {
				clearHideTimer();
				clearShowTimer();
				if (props.delay > 0) {
					showTimer = setTimeout(() => {
						showTimer = void 0;
						visible.value = true;
						shownAt = Date.now();
					}, props.delay);
					return;
				}
				visible.value = true;
				shownAt = Date.now();
				return;
			}
			clearShowTimer();
			if (!visible.value) return;
			const remaining = props.minDuration - (Date.now() - shownAt);
			if (remaining <= 0) {
				visible.value = false;
				return;
			}
			clearHideTimer();
			hideTimer = setTimeout(() => {
				hideTimer = void 0;
				visible.value = false;
			}, remaining);
		}, { immediate: true });
		return (_ctx, _push, _parent, _attrs) => {
			if (unref(visible)) {
				_push(`<div${ssrRenderAttrs(mergeProps({
					class: "shk-page-overlay",
					role: "status",
					"aria-live": "polite",
					"aria-busy": "true",
					"aria-label": __props.label || "جارٍ التحميل"
				}, _attrs))} data-v-ae6bb924><div class="shk-overlay-content" data-v-ae6bb924><div class="shk-overlay-logo" data-v-ae6bb924><span class="shk-overlay-brand" data-v-ae6bb924>شبك<span data-v-ae6bb924>ني</span></span><span class="shk-overlay-latin" data-v-ae6bb924>SHBKNY</span></div>`);
				_push(ssrRenderComponent(VProgressCircular, {
					indeterminate: "",
					size: 44,
					width: 4,
					color: "accent",
					class: "shk-overlay-spinner"
				}, null, _parent));
				if (__props.label) _push(`<span class="shk-overlay-label" data-v-ae6bb924>${ssrInterpolate(__props.label)}</span>`);
				else _push(`<!---->`);
				_push(`</div></div>`);
			} else _push(`<!---->`);
		};
	}
});
//#endregion
//#region app/components/base/LoadingOverlay.vue
var _sfc_setup$20 = LoadingOverlay_vue_vue_type_script_setup_true_lang_default.setup;
LoadingOverlay_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/LoadingOverlay.vue");
	return _sfc_setup$20 ? _sfc_setup$20(props, ctx) : void 0;
};
var LoadingOverlay_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(LoadingOverlay_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ae6bb924"]]), { __name: "LoadingOverlay" });
//#endregion
//#region app/utils/public-link.ts
/** Destination for public content entered in the admin interface. */
function publicLink(value) {
	const link = value?.trim();
	if (!link || /[\x00-\x1f\x7f\\]/.test(link)) return null;
	if (safeRedirect(link)) return link;
	try {
		const url = new URL(link);
		return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password ? link : null;
	} catch {
		return null;
	}
}
//#endregion
//#region app/components/feature/HomeHero.vue?vue&type=script&setup=true&lang.ts
var skyline = "/images/hero-skyline.jpg";
var HomeHero_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "HomeHero",
	__ssrInlineRender: true,
	props: {
		banners: { default: () => [] },
		canBecomeMerchant: {
			type: Boolean,
			default: true
		}
	},
	setup(__props) {
		const props = __props;
		const site = usePublicSettings();
		const assetUrl = useAssetUrl();
		const { dir: direction } = useDirection();
		const current = ref(0);
		const paused = ref(false);
		ref(false);
		ref(false);
		const reduceMotion = ref(false);
		const imageFailed = ref(false);
		const banners = computed(() => props.banners.filter((b) => b.is_active && (b.image_desktop || b.image_mobile)));
		const slideCount = computed(() => banners.value.length + 1);
		const activeBanner = computed(() => banners.value[current.value - 1] ?? null);
		const offerLink = computed(() => publicLink(activeBanner.value?.link));
		const brandImage = computed(() => assetUrl(site.str("site.hero_background_url")) || skyline);
		const desktopImage = computed(() => {
			if (imageFailed.value) return skyline;
			const banner = activeBanner.value;
			return assetUrl(banner?.image_desktop || banner?.image_mobile) || brandImage.value;
		});
		const mobileImage = computed(() => !imageFailed.value && assetUrl(activeBanner.value?.image_mobile) || desktopImage.value);
		watch(() => [
			current.value,
			activeBanner.value?.id,
			brandImage.value
		], () => {
			imageFailed.value = false;
		});
		watch(slideCount, (count) => {
			if (current.value >= count) current.value = 0;
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<section${ssrRenderAttrs(mergeProps({
				class: "home-hero",
				dir: unref(direction),
				"aria-label": "واجهة شبكني"
			}, _attrs))} data-v-19ca4526><picture class="hero-media" aria-hidden="true" data-v-19ca4526>`);
			if (unref(mobileImage) !== unref(desktopImage)) _push(`<source media="(max-width: 599px)"${ssrRenderAttr("srcset", unref(mobileImage))} data-v-19ca4526>`);
			else _push(`<!---->`);
			_push(`<img class="hero-bg"${ssrRenderAttr("src", unref(desktopImage))} alt="" fetchpriority="high" data-v-19ca4526></picture>`);
			if (!unref(activeBanner)) _push(`<div class="hero-phone-frame" aria-hidden="true" data-v-19ca4526></div>`);
			else _push(`<!---->`);
			_push(`<div class="hero-overlay" aria-hidden="true" data-v-19ca4526></div>`);
			if (!unref(activeBanner)) _push(`<div class="hero-gold-wave" aria-hidden="true" data-v-19ca4526></div>`);
			else _push(`<!---->`);
			_push(`<div class="hero-inner" data-v-19ca4526><div class="hero-content" data-v-19ca4526><h1 class="${ssrRenderClass([{ "hero-title--hidden": unref(activeBanner) }, "hero-title"])}" data-v-19ca4526>SHBKNY</h1>`);
			if (!unref(activeBanner)) {
				_push(`<!--[--><p class="hero-subtitle" data-v-19ca4526>المنصة التجارية الشاملة</p><div class="hero-actions" data-v-19ca4526>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/products",
					class: "hero-action"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(VIcon, { icon: "mdi-cart-outline" }, null, _parent, _scopeId));
							_push(` تسوّق`);
						} else return [createVNode(VIcon, { icon: "mdi-cart-outline" }), createTextVNode(" تسوّق")];
					}),
					_: 1
				}, _parent));
				if (__props.canBecomeMerchant) _push(ssrRenderComponent(_component_NuxtLink, {
					to: "/store/create",
					class: "hero-action"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(VIcon, { icon: "mdi-store-outline" }, null, _parent, _scopeId));
							_push(` افتح متجرك`);
						} else return [createVNode(VIcon, { icon: "mdi-store-outline" }), createTextVNode(" افتح متجرك")];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/account/influencer",
					class: "hero-action"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(VIcon, { icon: "mdi-bullhorn-outline" }, null, _parent, _scopeId));
							_push(` سوّق واربح`);
						} else return [createVNode(VIcon, { icon: "mdi-bullhorn-outline" }), createTextVNode(" سوّق واربح")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/products",
					class: "hero-cta"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`ابدأ الآن`);
						else return [createTextVNode("ابدأ الآن")];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			} else {
				_push(`<!--[--><h2 class="hero-subtitle" data-v-19ca4526>${ssrInterpolate(unref(activeBanner).name_ar || unref(activeBanner).name_en)}</h2>`);
				if (unref(offerLink)) _push(ssrRenderComponent(_component_NuxtLink, {
					to: unref(offerLink),
					external: !unref(offerLink).startsWith("/"),
					class: "hero-cta"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`تسوّق الآن`);
						else return [createTextVNode("تسوّق الآن")];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<!--]-->`);
			}
			_push(`</div></div>`);
			if (unref(slideCount) > 1) {
				_push(`<!--[--><button type="button" class="hero-arrow hero-arrow--start" aria-label="السابق" data-v-19ca4526>`);
				_push(ssrRenderComponent(VIcon, { icon: unref(direction) === "rtl" ? "mdi-chevron-right" : "mdi-chevron-left" }, null, _parent));
				_push(`</button><button type="button" class="hero-arrow hero-arrow--end" aria-label="التالي" data-v-19ca4526>`);
				_push(ssrRenderComponent(VIcon, { icon: unref(direction) === "rtl" ? "mdi-chevron-left" : "mdi-chevron-right" }, null, _parent));
				_push(`</button><div class="hero-dots" data-v-19ca4526><!--[-->`);
				ssrRenderList(unref(slideCount), (index) => {
					_push(`<button type="button" class="${ssrRenderClass([{ "hero-dot--active": unref(current) === index - 1 }, "hero-dot"])}"${ssrRenderAttr("aria-label", "الشريحة " + index)}${ssrRenderAttr("aria-pressed", unref(current) === index - 1)} data-v-19ca4526></button>`);
				});
				_push(`<!--]-->`);
				if (!unref(reduceMotion)) {
					_push(`<button type="button" class="hero-play"${ssrRenderAttr("aria-label", unref(paused) ? "تشغيل الشرائح" : "إيقاف الشرائح مؤقتًا")} data-v-19ca4526>`);
					_push(ssrRenderComponent(VIcon, {
						icon: unref(paused) ? "mdi-play" : "mdi-pause",
						size: "16"
					}, null, _parent));
					_push(`</button>`);
				} else _push(`<!---->`);
				_push(`</div><!--]-->`);
			} else _push(`<!---->`);
			_push(`</section>`);
		};
	}
});
//#endregion
//#region app/components/feature/HomeHero.vue
var _sfc_setup$19 = HomeHero_vue_vue_type_script_setup_true_lang_default.setup;
HomeHero_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeHero.vue");
	return _sfc_setup$19 ? _sfc_setup$19(props, ctx) : void 0;
};
var HomeHero_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeHero_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-19ca4526"]]), { __name: "HomeHero" });
var PromoStripBar_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PromoStripBar",
	__ssrInlineRender: true,
	props: {
		strips: {},
		scope: { default: null }
	},
	setup(__props) {
		const props = __props;
		const { language } = useDirection();
		const analytics = useAnalytics();
		const labels = computed(() => language.value === "en" ? {
			region: "Store announcements",
			badge: "Moving ads",
			dismiss: "Dismiss announcement",
			restore: "Show announcements",
			next: "Next announcement"
		} : {
			region: "إعلانات المتجر",
			badge: "إعلانات متحركة",
			dismiss: "إخفاء الشريط",
			restore: "إظهار الإعلانات",
			next: "الإعلان التالي"
		});
		const dismissed = ref([]);
		const mounted = ref(false);
		const activeIndex = ref(0);
		const paused = ref(false);
		const reduceMotion = ref(false);
		let timer = null;
		const visible = computed(() => mounted.value ? props.strips.filter((strip) => !dismissed.value.includes(strip.id)) : props.strips);
		const current = computed(() => visible.value[activeIndex.value] ?? null);
		const dismissedCount = computed(() => dismissed.value.length);
		/** القائمة مُكرَّرة مرتين ليتمرّ الشريط بلا انقطاع. */
		const trackGroups = computed(() => visible.value.length ? [visible.value, visible.value] : []);
		function textOf(strip) {
			return promoStripText(strip, language.value);
		}
		/** يفصل اسم العلامة/المتجر (ذهبي) عن باقي النص (أبيض). */
		function splitText(value) {
			const match = value.match(/^(.+?)\s*(?:[-—–:]|،)\s*(.*)$/);
			if (!match) return {
				lead: value,
				rest: ""
			};
			return {
				lead: match[1] ?? "",
				rest: match[2] ?? ""
			};
		}
		function resolveLink(value) {
			const link = publicLink(value);
			return link ? link.startsWith("/") ? "NuxtLink" : "a" : "span";
		}
		function linkAttrs(value, duplicate) {
			const link = publicLink(value);
			if (!link) return void 0;
			const tabindex = duplicate ? -1 : void 0;
			return link.startsWith("/") ? {
				to: link,
				tabindex
			} : {
				href: link,
				tabindex,
				rel: "noopener"
			};
		}
		function stop() {
			if (timer) {
				clearInterval(timer);
				timer = null;
			}
		}
		function play() {
			stop();
			if (reduceMotion.value || paused.value || visible.value.length < 2) return;
			timer = setInterval();
		}
		function restore() {
			dismissed.value = [];
			writeDismissedStrips([], props.scope);
			activeIndex.value = 0;
			play();
		}
		function onClick(strip) {
			analytics.track("banner_click", {
				position: "promo_strip",
				strip_id: strip.id,
				scope: props.scope ?? "platform"
			});
		}
		watch(visible, () => {
			if (activeIndex.value >= visible.value.length) activeIndex.value = 0;
			play();
		});
		return (_ctx, _push, _parent, _attrs) => {
			if (unref(visible).length) {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-promo-strip" }, _attrs))} data-v-23098f00><div class="promo-strip" role="region"${ssrRenderAttr("aria-label", unref(labels).region)} data-v-23098f00><span class="promo-strip-badge" data-v-23098f00>`);
				_push(ssrRenderComponent(VIcon, {
					icon: "mdi-bullhorn",
					size: "13",
					class: "me-1"
				}, null, _parent));
				_push(` ${ssrInterpolate(unref(labels).badge)} <button type="button" class="promo-strip-close"${ssrRenderAttr("aria-label", unref(labels).dismiss)} data-v-23098f00>`);
				_push(ssrRenderComponent(VIcon, {
					icon: "mdi-close",
					size: "13"
				}, null, _parent));
				_push(`</button></span><div class="promo-strip-body" data-v-23098f00><div class="promo-strip-track" data-v-23098f00><!--[-->`);
				ssrRenderList(unref(trackGroups), (group, gi) => {
					_push(`<!--[--><!--[-->`);
					ssrRenderList(group, (item) => {
						_push(`<span class="${ssrRenderClass([{ "promo-strip-item--active": item.id === unref(current)?.id }, "promo-strip-item"])}"${ssrRenderAttr("aria-hidden", gi ? "true" : void 0)} data-v-23098f00>`);
						if (item.icon) _push(ssrRenderComponent(VIcon, {
							icon: item.icon,
							size: "15",
							class: "promo-strip-icon"
						}, null, _parent));
						else _push(`<!---->`);
						ssrRenderVNode(_push, createVNode(resolveDynamicComponent(resolveLink(item.link)), mergeProps({ ref_for: true }, linkAttrs(item.link, gi > 0), {
							class: "promo-strip-text",
							onClick: ($event) => unref(publicLink)(item.link) && onClick(item)
						}), {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<b class="promo-strip-lead" data-v-23098f00${_scopeId}>${ssrInterpolate(splitText(textOf(item)).lead)}</b><span data-v-23098f00${_scopeId}>${ssrInterpolate(splitText(textOf(item)).rest)}</span>`);
								else return [createVNode("b", { class: "promo-strip-lead" }, toDisplayString(splitText(textOf(item)).lead), 1), createVNode("span", null, toDisplayString(splitText(textOf(item)).rest), 1)];
							}),
							_: 2
						}), _parent);
						_push(`<span class="promo-strip-sep" aria-hidden="true" data-v-23098f00>|</span></span>`);
					});
					_push(`<!--]--><!--]-->`);
				});
				_push(`<!--]--></div></div><button type="button" class="promo-strip-nav"${ssrRenderAttr("aria-label", unref(labels).next)} data-v-23098f00>`);
				_push(ssrRenderComponent(VIcon, {
					icon: "mdi-chevron-double-left",
					size: "20"
				}, null, _parent));
				_push(`</button></div></div>`);
			} else if (unref(dismissedCount)) {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-promo-strip" }, _attrs))} data-v-23098f00><div class="promo-strip promo-strip--muted d-flex align-center justify-end ga-2 px-3 py-1" data-v-23098f00>`);
				_push(ssrRenderComponent(VBtn, {
					variant: "text",
					size: "x-small",
					"prepend-icon": "mdi-refresh",
					onClick: restore
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(unref(labels).restore)}`);
						else return [createTextVNode(toDisplayString(unref(labels).restore), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</div></div>`);
			} else _push(`<!---->`);
		};
	}
});
//#endregion
//#region app/components/feature/PromoStripBar.vue
var _sfc_setup$18 = PromoStripBar_vue_vue_type_script_setup_true_lang_default.setup;
PromoStripBar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/PromoStripBar.vue");
	return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
var PromoStripBar_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(PromoStripBar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-23098f00"]]), { __name: "PromoStripBar" });
//#endregion
//#region app/components/feature/HomeCategoryStrip.vue?vue&type=script&setup=true&lang.ts
var HomeCategoryStrip_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "HomeCategoryStrip",
	__ssrInlineRender: true,
	props: {
		categories: {},
		title: { default: "تسوّق حسب التصنيف" },
		subtitle: { default: "" },
		limit: { default: 9 }
	},
	setup(__props) {
		const assetUrl = useAssetUrl();
		const props = __props;
		/** عدد ثابت يحاكي شريط الموك-أب (9 تصنيفات + «كل الأقسام»). */
		const displayCategories = computed(() => props.categories.slice(0, props.limit));
		function categoryIcon(value) {
			return value?.startsWith("mdi-") ? value : "mdi-shape-outline";
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "home-cat-strip" }, _attrs))} data-v-3f8a4a54>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/categories",
				class: "text-decoration-none home-cat-item home-cat-item--all"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="home-cat-card home-cat-card--all" data-v-3f8a4a54${_scopeId}><div class="home-cat-icon home-cat-icon--all" data-v-3f8a4a54${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-view-grid",
							size: "22"
						}, null, _parent, _scopeId));
						_push(`</div><div class="home-cat-name home-cat-name--all" data-v-3f8a4a54${_scopeId}>كل الأقسام</div></div>`);
					} else return [createVNode("div", { class: "home-cat-card home-cat-card--all" }, [createVNode("div", { class: "home-cat-icon home-cat-icon--all" }, [createVNode(VIcon, {
						icon: "mdi-view-grid",
						size: "22"
					})]), createVNode("div", { class: "home-cat-name home-cat-name--all" }, "كل الأقسام")])];
				}),
				_: 1
			}, _parent));
			if (__props.categories.length) {
				_push(`<!--[-->`);
				ssrRenderList(unref(displayCategories), (item) => {
					_push(ssrRenderComponent(_component_NuxtLink, {
						key: item.id,
						to: `/categories/${encodeURIComponent(item.slug)}`,
						class: "text-decoration-none home-cat-item"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="home-cat-card" data-v-3f8a4a54${_scopeId}><div class="home-cat-icon" data-v-3f8a4a54${_scopeId}>`);
								if (item.image_url) _push(ssrRenderComponent(VImg, {
									src: unref(assetUrl)(item.image_url),
									alt: "",
									cover: "",
									eager: "",
									width: "30",
									height: "30",
									class: "category-image"
								}, {
									placeholder: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VIcon, {
											icon: categoryIcon(item.icon),
											size: "24"
										}, null, _parent, _scopeId));
										else return [createVNode(VIcon, {
											icon: categoryIcon(item.icon),
											size: "24"
										}, null, 8, ["icon"])];
									}),
									error: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VIcon, {
											icon: categoryIcon(item.icon),
											size: "24"
										}, null, _parent, _scopeId));
										else return [createVNode(VIcon, {
											icon: categoryIcon(item.icon),
											size: "24"
										}, null, 8, ["icon"])];
									}),
									_: 2
								}, _parent, _scopeId));
								else _push(ssrRenderComponent(VIcon, {
									icon: categoryIcon(item.icon),
									size: "24"
								}, null, _parent, _scopeId));
								_push(`</div><div class="home-cat-name" data-v-3f8a4a54${_scopeId}>${ssrInterpolate(item.name)}</div></div>`);
							} else return [createVNode("div", { class: "home-cat-card" }, [createVNode("div", { class: "home-cat-icon" }, [item.image_url ? (openBlock(), createBlock(VImg, {
								key: 0,
								src: unref(assetUrl)(item.image_url),
								alt: "",
								cover: "",
								eager: "",
								width: "30",
								height: "30",
								class: "category-image"
							}, {
								placeholder: withCtx(() => [createVNode(VIcon, {
									icon: categoryIcon(item.icon),
									size: "24"
								}, null, 8, ["icon"])]),
								error: withCtx(() => [createVNode(VIcon, {
									icon: categoryIcon(item.icon),
									size: "24"
								}, null, 8, ["icon"])]),
								_: 2
							}, 1032, ["src"])) : (openBlock(), createBlock(VIcon, {
								key: 1,
								icon: categoryIcon(item.icon),
								size: "24"
							}, null, 8, ["icon"]))]), createVNode("div", { class: "home-cat-name" }, toDisplayString(item.name), 1)])];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/feature/HomeCategoryStrip.vue
var _sfc_setup$17 = HomeCategoryStrip_vue_vue_type_script_setup_true_lang_default.setup;
HomeCategoryStrip_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeCategoryStrip.vue");
	return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
var HomeCategoryStrip_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeCategoryStrip_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3f8a4a54"]]), { __name: "HomeCategoryStrip" });
//#endregion
//#region app/components/feature/HomeCtaCards.vue?vue&type=script&setup=true&lang.ts
var HomeCtaCards_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	name: "HomeCtaCards",
	__name: "HomeCtaCards",
	__ssrInlineRender: true,
	setup(__props) {
		const site = usePublicSettings();
		const assetUrl = useAssetUrl();
		const storeCard = computed(() => ({
			title: site.str("site.cta_store_title") ?? "أنشئ متجرك الآن",
			subtitle: site.str("site.cta_store_subtitle") ?? "أطلق متجرك في دقائق وحقق مبيعات أكبر",
			action: site.str("site.cta_store_action") ?? "افتح متجرك مجانًا",
			image: site.str("site.cta_store_image_url") ? assetUrl(site.str("site.cta_store_image_url")) : "/images/cta-store.jpg"
		}));
		const marketerCard = computed(() => ({
			title: celebrityCta(site.str("site.cta_marketer_title")),
			subtitle: site.str("site.cta_marketer_subtitle") ?? "سوّق منتجات المتاجر واربح عمولة مجزية",
			action: celebrityCta(site.str("site.cta_marketer_action")),
			image: site.str("site.cta_marketer_image_url") ? assetUrl(site.str("site.cta_marketer_image_url")) : "/images/cta-marketer.jpg"
		}));
		function celebrityCta(value) {
			const text = value?.trim();
			const legacy = text?.replace(/[\u064B-\u065F]/g, "");
			return !text || legacy === "انضم كمسوق" ? "انضم إلى المشاهير" : text;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "home-cta-section" }, _attrs))} data-v-587e49de><div class="shk-page" data-v-587e49de><div class="cta-grid" data-v-587e49de><div class="cta-card cta-card--store" data-v-587e49de><div class="cta-card-content" data-v-587e49de><h3 class="cta-card-title" data-v-587e49de>${ssrInterpolate(unref(storeCard).title)}</h3><p class="cta-card-desc" data-v-587e49de>${ssrInterpolate(unref(storeCard).subtitle)}</p>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/store/create",
				class: "cta-card-btn"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(storeCard).action)}`);
					else return [createTextVNode(toDisplayString(unref(storeCard).action), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="cta-card-media" data-v-587e49de><img${ssrRenderAttr("src", unref(storeCard).image)} alt="متجر إلكتروني" class="cta-card-img" data-v-587e49de></div></div><div class="cta-card cta-card--marketer" data-v-587e49de><div class="cta-card-content" data-v-587e49de><h3 class="cta-card-title cta-card-title--gold" data-v-587e49de>${ssrInterpolate(unref(marketerCard).title)}</h3><p class="cta-card-desc" data-v-587e49de>${ssrInterpolate(unref(marketerCard).subtitle)}</p>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/influencer",
				class: "cta-card-btn"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(marketerCard).action)}`);
					else return [createTextVNode(toDisplayString(unref(marketerCard).action), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="cta-card-media cta-card-media--marketer" data-v-587e49de><img${ssrRenderAttr("src", unref(marketerCard).image)} alt="تسويق بالعمولة" class="cta-card-img" data-v-587e49de></div></div></div></div></section>`);
		};
	}
});
//#endregion
//#region app/components/feature/HomeCtaCards.vue
var _sfc_setup$16 = HomeCtaCards_vue_vue_type_script_setup_true_lang_default.setup;
HomeCtaCards_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeCtaCards.vue");
	return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
var HomeCtaCards_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeCtaCards_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-587e49de"]]), { __name: "HomeCtaCards" });
//#endregion
//#region app/components/feature/HomeInfluencersRow.vue?vue&type=script&setup=true&lang.ts
var title = "المشاهير";
var HomeInfluencersRow_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "HomeInfluencersRow",
	__ssrInlineRender: true,
	setup(__props) {
		const influencers = ref([]);
		const loading = ref(true);
		const error = ref(null);
		const assetUrl = useAssetUrl();
		function avatarSrc(inf) {
			return assetUrl(inf.avatar) || "";
		}
		function nicheLabel(inf) {
			return INFLUENCER_NICHE_LABEL[inf.niche ?? ""] ?? "";
		}
		function formatCount(value) {
			const n = value ?? 0;
			if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
			if (n >= 1e3) return (n / 1e3).toFixed(0) + "K";
			return new Intl.NumberFormat("ar-EG").format(n);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "home-influencers-section" }, _attrs))} data-v-de64f87b><div class="shk-page" data-v-de64f87b><div class="section-head" data-v-de64f87b><h2 class="section-head-title" data-v-de64f87b>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-fire",
				size: "20",
				class: "fire-icon",
				"aria-hidden": "true"
			}, null, _parent));
			_push(` ${ssrInterpolate(title)}</h2>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/influencers",
				class: "section-view-all"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`عرض كل المشاهير`);
					else return [createTextVNode("عرض كل المشاهير")];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			if (loading.value) {
				_push(`<div class="influencers-row" data-v-de64f87b><!--[-->`);
				ssrRenderList(5, (i) => {
					_push(`<div class="influencer-card-skeleton" data-v-de64f87b></div>`);
				});
				_push(`<!--]--></div>`);
			} else if (error.value) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل المشاهير",
				description: error.value
			}, null, _parent));
			else if (influencers.value.length > 0) {
				_push(`<div class="influencers-row" data-v-de64f87b><!--[-->`);
				ssrRenderList(influencers.value, (inf, index) => {
					_push(ssrRenderComponent(_component_NuxtLink, {
						key: inf.public_id,
						to: `/${encodeURIComponent(inf.username)}`,
						class: "influencer-card"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="rank-badge" data-v-de64f87b${_scopeId}>#${ssrInterpolate(index + 1)}</div><div class="influencer-avatar-wrap" data-v-de64f87b${_scopeId}>`);
								_push(ssrRenderComponent(VAvatar, {
									size: "58",
									rounded: "circle",
									class: "influencer-avatar"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (avatarSrc(inf)) _push(ssrRenderComponent(VImg, {
												src: avatarSrc(inf),
												alt: "",
												eager: "",
												cover: ""
											}, {
												placeholder: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VIcon, {
														icon: "mdi-account-circle-outline",
														size: "30"
													}, null, _parent, _scopeId));
													else return [createVNode(VIcon, {
														icon: "mdi-account-circle-outline",
														size: "30"
													})];
												}),
												error: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VIcon, {
														icon: "mdi-account-circle-outline",
														size: "30"
													}, null, _parent, _scopeId));
													else return [createVNode(VIcon, {
														icon: "mdi-account-circle-outline",
														size: "30"
													})];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(ssrRenderComponent(VIcon, {
												size: "30",
												class: "text-slate-400"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`mdi-account-circle-outline`);
													else return [createTextVNode("mdi-account-circle-outline")];
												}),
												_: 2
											}, _parent, _scopeId));
										} else return [avatarSrc(inf) ? (openBlock(), createBlock(VImg, {
											key: 0,
											src: avatarSrc(inf),
											alt: "",
											eager: "",
											cover: ""
										}, {
											placeholder: withCtx(() => [createVNode(VIcon, {
												icon: "mdi-account-circle-outline",
												size: "30"
											})]),
											error: withCtx(() => [createVNode(VIcon, {
												icon: "mdi-account-circle-outline",
												size: "30"
											})]),
											_: 1
										}, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
											key: 1,
											size: "30",
											class: "text-slate-400"
										}, {
											default: withCtx(() => [createTextVNode("mdi-account-circle-outline")]),
											_: 1
										}))];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</div><div class="influencer-name-row" data-v-de64f87b${_scopeId}><span class="influencer-name" data-v-de64f87b${_scopeId}>${ssrInterpolate(inf.display_name)}</span>`);
								if (inf.is_verified) _push(ssrRenderComponent(VIcon, {
									icon: "mdi-check-circle",
									size: "15",
									class: "verified-icon",
									"aria-label": "موثّق"
								}, null, _parent, _scopeId));
								else _push(`<!---->`);
								_push(`</div>`);
								if (nicheLabel(inf)) _push(`<div class="influencer-niche" data-v-de64f87b${_scopeId}>${ssrInterpolate(nicheLabel(inf))}</div>`);
								else _push(`<!---->`);
								_push(`<div class="influencer-stats" data-v-de64f87b${_scopeId}><span class="stat-item"${ssrRenderAttr("aria-label", `${formatCount(inf.sales_count)} عملية بيع`)} data-v-de64f87b${_scopeId}>`);
								_push(ssrRenderComponent(VIcon, {
									icon: "mdi-cart-outline",
									size: "14",
									class: "stat-icon-cart"
								}, null, _parent, _scopeId));
								_push(` ${ssrInterpolate(formatCount(inf.sales_count))}</span><span class="stat-sep" data-v-de64f87b${_scopeId}>|</span><span class="stat-item"${ssrRenderAttr("aria-label", `${formatCount(inf.followers_count)} متابع`)} data-v-de64f87b${_scopeId}>`);
								_push(ssrRenderComponent(VIcon, {
									icon: "mdi-eye-outline",
									size: "14",
									class: "stat-icon-eye"
								}, null, _parent, _scopeId));
								_push(` ${ssrInterpolate(formatCount(inf.followers_count))}</span></div>`);
							} else return [
								createVNode("div", { class: "rank-badge" }, "#" + toDisplayString(index + 1), 1),
								createVNode("div", { class: "influencer-avatar-wrap" }, [createVNode(VAvatar, {
									size: "58",
									rounded: "circle",
									class: "influencer-avatar"
								}, {
									default: withCtx(() => [avatarSrc(inf) ? (openBlock(), createBlock(VImg, {
										key: 0,
										src: avatarSrc(inf),
										alt: "",
										eager: "",
										cover: ""
									}, {
										placeholder: withCtx(() => [createVNode(VIcon, {
											icon: "mdi-account-circle-outline",
											size: "30"
										})]),
										error: withCtx(() => [createVNode(VIcon, {
											icon: "mdi-account-circle-outline",
											size: "30"
										})]),
										_: 1
									}, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
										key: 1,
										size: "30",
										class: "text-slate-400"
									}, {
										default: withCtx(() => [createTextVNode("mdi-account-circle-outline")]),
										_: 1
									}))]),
									_: 2
								}, 1024)]),
								createVNode("div", { class: "influencer-name-row" }, [createVNode("span", { class: "influencer-name" }, toDisplayString(inf.display_name), 1), inf.is_verified ? (openBlock(), createBlock(VIcon, {
									key: 0,
									icon: "mdi-check-circle",
									size: "15",
									class: "verified-icon",
									"aria-label": "موثّق"
								})) : createCommentVNode("", true)]),
								nicheLabel(inf) ? (openBlock(), createBlock("div", {
									key: 0,
									class: "influencer-niche"
								}, toDisplayString(nicheLabel(inf)), 1)) : createCommentVNode("", true),
								createVNode("div", { class: "influencer-stats" }, [
									createVNode("span", {
										class: "stat-item",
										"aria-label": `${formatCount(inf.sales_count)} عملية بيع`
									}, [createVNode(VIcon, {
										icon: "mdi-cart-outline",
										size: "14",
										class: "stat-icon-cart"
									}), createTextVNode(" " + toDisplayString(formatCount(inf.sales_count)), 1)], 8, ["aria-label"]),
									createVNode("span", { class: "stat-sep" }, "|"),
									createVNode("span", {
										class: "stat-item",
										"aria-label": `${formatCount(inf.followers_count)} متابع`
									}, [createVNode(VIcon, {
										icon: "mdi-eye-outline",
										size: "14",
										class: "stat-icon-eye"
									}), createTextVNode(" " + toDisplayString(formatCount(inf.followers_count)), 1)], 8, ["aria-label"])
								])
							];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			} else _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-account-star-outline",
				title: "لا يوجد مشاهير حاليًا",
				text: "ستظهر حسابات المشاهير هنا عند انضمامهم."
			}, null, _parent));
			_push(`</div></section>`);
		};
	}
});
//#endregion
//#region app/components/feature/HomeInfluencersRow.vue
var _sfc_setup$15 = HomeInfluencersRow_vue_vue_type_script_setup_true_lang_default.setup;
HomeInfluencersRow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeInfluencersRow.vue");
	return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
var HomeInfluencersRow_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeInfluencersRow_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-de64f87b"]]), { __name: "HomeInfluencersRow" });
//#endregion
//#region app/components/feature/HomeStoresGrid.vue?vue&type=script&setup=true&lang.ts
var HomeStoresGrid_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	name: "HomeStoresGrid",
	__name: "HomeStoresGrid",
	__ssrInlineRender: true,
	props: {
		stores: { default: () => [] },
		title: { default: "أبرز المتاجر" },
		subtitle: { default: "" },
		to: { default: "/stores" },
		label: { default: "عرض المزيد" }
	},
	setup(__props) {
		const props = __props;
		const assetUrl = useAssetUrl();
		const displayStores = computed(() => props.stores.filter((store) => store.slug?.trim()));
		function formatCount(val) {
			const n = val ?? 0;
			if (n >= 1e3) return (n / 1e3).toFixed(0) + "K";
			return String(n);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "home-stores-section" }, _attrs))} data-v-ad912267><div class="shk-page" data-v-ad912267><div class="section-head" data-v-ad912267><h2 class="section-head-title" data-v-ad912267>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-storefront-outline",
				size: "20",
				class: "verified-icon me-1",
				"aria-hidden": "true"
			}, null, _parent));
			_push(` ${ssrInterpolate(__props.title)}</h2>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: __props.to ?? "/stores",
				class: "section-view-all"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`عرض كل المتاجر`);
					else return [createTextVNode("عرض كل المتاجر")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="stores-row" data-v-ad912267><!--[-->`);
			ssrRenderList(unref(displayStores), (store) => {
				_push(ssrRenderComponent(_component_NuxtLink, {
					key: store.slug || store.id,
					to: `/stores/${encodeURIComponent(store.slug)}`,
					class: "store-card"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="store-icon" data-v-ad912267${_scopeId}>`);
							if (store.logo_url || store.logo_path) _push(ssrRenderComponent(VImg, {
								src: store.logo_url || unref(assetUrl)(store.logo_path),
								alt: "",
								cover: "",
								eager: "",
								width: "44",
								height: "44",
								class: "store-logo"
							}, {
								placeholder: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(VIcon, {
										icon: "mdi-store-outline",
										size: "28"
									}, null, _parent, _scopeId));
									else return [createVNode(VIcon, {
										icon: "mdi-store-outline",
										size: "28"
									})];
								}),
								error: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(VIcon, {
										icon: "mdi-store-outline",
										size: "28",
										class: "store-logo-fallback"
									}, null, _parent, _scopeId));
									else return [createVNode(VIcon, {
										icon: "mdi-store-outline",
										size: "28",
										class: "store-logo-fallback"
									})];
								}),
								_: 2
							}, _parent, _scopeId));
							else _push(ssrRenderComponent(VIcon, {
								icon: "mdi-store-outline",
								size: "28",
								class: "store-logo-fallback"
							}, null, _parent, _scopeId));
							_push(`</div><div class="store-name-row" data-v-ad912267${_scopeId}><span class="store-name" data-v-ad912267${_scopeId}>${ssrInterpolate(store.name)}</span>`);
							if (store.is_verified) _push(ssrRenderComponent(VIcon, {
								icon: "mdi-check-circle",
								size: "13",
								class: "store-verified",
								"aria-label": "متجر موثّق"
							}, null, _parent, _scopeId));
							else _push(`<!---->`);
							_push(`</div>`);
							if (store.products_count != null) _push(`<div class="store-count" data-v-ad912267${_scopeId}>${ssrInterpolate(formatCount(store.products_count))} منتج</div>`);
							else _push(`<!---->`);
						} else return [
							createVNode("div", { class: "store-icon" }, [store.logo_url || store.logo_path ? (openBlock(), createBlock(VImg, {
								key: 0,
								src: store.logo_url || unref(assetUrl)(store.logo_path),
								alt: "",
								cover: "",
								eager: "",
								width: "44",
								height: "44",
								class: "store-logo"
							}, {
								placeholder: withCtx(() => [createVNode(VIcon, {
									icon: "mdi-store-outline",
									size: "28"
								})]),
								error: withCtx(() => [createVNode(VIcon, {
									icon: "mdi-store-outline",
									size: "28",
									class: "store-logo-fallback"
								})]),
								_: 1
							}, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
								key: 1,
								icon: "mdi-store-outline",
								size: "28",
								class: "store-logo-fallback"
							}))]),
							createVNode("div", { class: "store-name-row" }, [createVNode("span", { class: "store-name" }, toDisplayString(store.name), 1), store.is_verified ? (openBlock(), createBlock(VIcon, {
								key: 0,
								icon: "mdi-check-circle",
								size: "13",
								class: "store-verified",
								"aria-label": "متجر موثّق"
							})) : createCommentVNode("", true)]),
							store.products_count != null ? (openBlock(), createBlock("div", {
								key: 0,
								class: "store-count"
							}, toDisplayString(formatCount(store.products_count)) + " منتج", 1)) : createCommentVNode("", true)
						];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></div></section>`);
		};
	}
});
//#endregion
//#region app/components/feature/HomeStoresGrid.vue
var _sfc_setup$14 = HomeStoresGrid_vue_vue_type_script_setup_true_lang_default.setup;
HomeStoresGrid_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeStoresGrid.vue");
	return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
var HomeStoresGrid_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeStoresGrid_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ad912267"]]), { __name: "HomeStoresGrid" });
//#endregion
//#region app/components/feature/HomeFeatures.vue?vue&type=script&setup=true&lang.ts
var HomeFeatures_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	name: "HomeFeatures",
	__name: "HomeFeatures",
	__ssrInlineRender: true,
	props: {
		features: { default: () => [] },
		title: { default: "مميزات شبكني" },
		subtitle: { default: "" }
	},
	setup(__props) {
		const STATIC_FEATURES = [
			{
				key: "f1",
				icon: "mdi-percent-outline",
				title: "عروض مستقرة",
				text: "وتخفيضات حقيقية"
			},
			{
				key: "f2",
				icon: "mdi-shield-check-outline",
				title: "متاجر موثوقة",
				text: "لضمان الجودة"
			},
			{
				key: "f3",
				icon: "mdi-truck-fast-outline",
				title: "شحن سريع",
				text: "داخل الكويت والخليج"
			},
			{
				key: "f4",
				icon: "mdi-credit-card-outline",
				title: "دفع آمن",
				text: "وطرق متعددة"
			},
			{
				key: "f5",
				icon: "mdi-headset",
				title: "دعم متواصل",
				text: "24/7"
			}
		];
		const props = __props;
		const displayFeatures = computed(() => props.features.length > 0 ? props.features : STATIC_FEATURES);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "home-features-section" }, _attrs))} data-v-4d694907><div class="shk-page" data-v-4d694907><div class="features-row" data-v-4d694907><!--[-->`);
			ssrRenderList(unref(displayFeatures), (feat, i) => {
				_push(`<div class="feature-item" data-aos="fade-up"${ssrRenderAttr("data-aos-delay", i * 80)} data-v-4d694907><div class="feature-icon-wrap" data-v-4d694907>`);
				_push(ssrRenderComponent(VIcon, {
					icon: feat.icon,
					size: "30"
				}, null, _parent));
				_push(`</div><div class="feature-info" data-v-4d694907><div class="feature-title" data-v-4d694907>${ssrInterpolate(feat.title)}</div>`);
				if (feat.text) _push(`<div class="feature-text" data-v-4d694907>${ssrInterpolate(feat.text)}</div>`);
				else _push(`<!---->`);
				_push(`</div></div>`);
			});
			_push(`<!--]--></div></div></section>`);
		};
	}
});
//#endregion
//#region app/components/feature/HomeFeatures.vue
var _sfc_setup$13 = HomeFeatures_vue_vue_type_script_setup_true_lang_default.setup;
HomeFeatures_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeFeatures.vue");
	return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
var HomeFeatures_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeFeatures_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4d694907"]]), { __name: "HomeFeatures" });
//#endregion
//#region app/components/feature/HomeDealsBanner.vue?vue&type=script&setup=true&lang.ts
var HomeDealsBanner_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	name: "HomeDealsBanner",
	__name: "HomeDealsBanner",
	__ssrInlineRender: true,
	props: {
		title: { default: "عروض اليوم" },
		subtitle: { default: "تخفيضات حصرية لفترة محدودة" },
		image: { default: null }
	},
	setup(__props) {
		const props = __props;
		const assetUrl = useAssetUrl();
		const bannerImageSrc = computed(() => props.image ? assetUrl(props.image) : "/images/deals-gift.jpg");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "home-deals-banner-section" }, _attrs))} data-v-8e42db4d><div class="shk-page" data-v-8e42db4d><div class="deals-banner" data-v-8e42db4d><div class="deals-gift" data-v-8e42db4d><img${ssrRenderAttr("src", unref(bannerImageSrc))}${ssrRenderAttr("alt", __props.title)} class="deals-gift-img" data-v-8e42db4d></div><div class="deals-banner-center" data-v-8e42db4d><div class="deals-percent-badge" data-v-8e42db4d>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-percent-outline",
				size: "32"
			}, null, _parent));
			_push(`</div><div class="deals-banner-text" data-v-8e42db4d><span class="deals-title" data-v-8e42db4d>${ssrInterpolate(__props.title)}</span><span class="deals-sub" data-v-8e42db4d>${ssrInterpolate(__props.subtitle)}</span></div></div>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/offers",
				class: "deals-shop-btn"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(` تسوّق الآن `);
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-chevron-left",
							size: "18",
							class: "ms-1"
						}, null, _parent, _scopeId));
					} else return [createTextVNode(" تسوّق الآن "), createVNode(VIcon, {
						icon: "mdi-chevron-left",
						size: "18",
						class: "ms-1"
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></section>`);
		};
	}
});
//#endregion
//#region app/components/feature/HomeDealsBanner.vue
var _sfc_setup$12 = HomeDealsBanner_vue_vue_type_script_setup_true_lang_default.setup;
HomeDealsBanner_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeDealsBanner.vue");
	return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var HomeDealsBanner_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeDealsBanner_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8e42db4d"]]), { __name: "HomeDealsBanner" });
//#endregion
//#region app/components/feature/HomeSectionBox.vue?vue&type=script&setup=true&lang.ts
var HomeSectionBox_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	name: "HomeSectionBox",
	__name: "HomeSectionBox",
	__ssrInlineRender: true,
	props: {
		title: { default: void 0 },
		subtitle: { default: void 0 },
		to: { default: void 0 },
		label: { default: "عرض الكل" }
	},
	setup(__props) {
		/**
		* الصندوق الموحّد لكل أقسام الصفحة الرئيسية.
		*
		* يبقى خارج الصندوق عمدًا: شريط الترويج، الـHero، شريط التصنيفات، والبانرات.
		*/
		return (_ctx, _push, _parent, _attrs) => {
			const _component_SectionHeading = SectionHeading_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-page home-section" }, _attrs))} data-v-def2fd93><section class="home-box" data-v-def2fd93>`);
			if (__props.title) {
				_push(`<header class="home-box-head" data-v-def2fd93>`);
				_push(ssrRenderComponent(_component_SectionHeading, {
					class: "home-box-heading mb-0",
					title: __props.title,
					subtitle: __props.subtitle,
					to: __props.to,
					label: __props.label
				}, createSlots({ _: 2 }, [_ctx.$slots.icon ? {
					name: "icon",
					fn: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) ssrRenderSlot(_ctx.$slots, "icon", {}, null, _push, _parent, _scopeId);
						else return [renderSlot(_ctx.$slots, "icon", {}, void 0, true)];
					}),
					key: "0"
				} : void 0]), _parent));
				if (_ctx.$slots.aside) {
					_push(`<div class="home-box-aside" data-v-def2fd93>`);
					ssrRenderSlot(_ctx.$slots, "aside", {}, null, _push, _parent);
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</header>`);
			} else _push(`<!---->`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</section></div>`);
		};
	}
});
//#endregion
//#region app/components/feature/HomeSectionBox.vue
var _sfc_setup$11 = HomeSectionBox_vue_vue_type_script_setup_true_lang_default.setup;
HomeSectionBox_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeSectionBox.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var HomeSectionBox_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeSectionBox_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-def2fd93"]]), { __name: "HomeSectionBox" });
//#endregion
//#region app/components/feature/HorizontalScroller.vue?vue&type=script&setup=true&lang.ts
var HorizontalScroller_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "HorizontalScroller",
	__ssrInlineRender: true,
	props: {
		to: { default: void 0 },
		label: { default: "عرض الكل" }
	},
	setup(__props) {
		const trackEl = ref(null);
		const canScroll = ref(false);
		const { language } = useDirection();
		const { smAndDown } = useDisplay();
		const prevIcon = computed(() => language.value === "en" ? "mdi-chevron-left" : "mdi-chevron-right");
		const nextIcon = computed(() => language.value === "en" ? "mdi-chevron-right" : "mdi-chevron-left");
		const isRTL = computed(() => language.value === "ar");
		const prevBtnClass = computed(() => isRTL.value ? "right-0" : "left-0");
		const nextBtnClass = computed(() => isRTL.value ? "left-0" : "right-0");
		function measure() {
			const el = trackEl.value;
			if (!el) return;
			canScroll.value = el.scrollWidth > el.clientWidth + 4;
		}
		function scrollBy(direction) {
			const el = trackEl.value;
			if (!el) return;
			const amount = el.clientWidth * .8;
			const delta = isRTL.value ? -direction * amount : direction * amount;
			el.scrollBy({
				left: delta,
				behavior: "smooth"
			});
		}
		watch(smAndDown, () => measure());
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-scroller position-relative" }, _attrs))} data-v-c8107e88><div class="shk-scroller-track d-flex overflow-x-auto" data-v-c8107e88>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
			if (unref(canScroll)) _push(ssrRenderComponent(VBtn, {
				icon: "",
				variant: "tonal",
				size: "small",
				class: ["shk-scroller-btn", unref(prevBtnClass)],
				"aria-label": "السابق",
				onClick: ($event) => scrollBy(-1)
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VIcon, {
						icon: unref(prevIcon),
						size: "18"
					}, null, _parent, _scopeId));
					else return [createVNode(VIcon, {
						icon: unref(prevIcon),
						size: "18"
					}, null, 8, ["icon"])];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			if (unref(canScroll)) _push(ssrRenderComponent(VBtn, {
				icon: "",
				variant: "tonal",
				size: "small",
				class: ["shk-scroller-btn", unref(nextBtnClass)],
				"aria-label": "التالي",
				onClick: ($event) => scrollBy(1)
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VIcon, {
						icon: unref(nextIcon),
						size: "18"
					}, null, _parent, _scopeId));
					else return [createVNode(VIcon, {
						icon: unref(nextIcon),
						size: "18"
					}, null, 8, ["icon"])];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/feature/HorizontalScroller.vue
var _sfc_setup$10 = HorizontalScroller_vue_vue_type_script_setup_true_lang_default.setup;
HorizontalScroller_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HorizontalScroller.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var HorizontalScroller_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HorizontalScroller_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c8107e88"]]), { __name: "HorizontalScroller" });
//#endregion
//#region app/components/feature/HomeDealsSection.vue?vue&type=script&setup=true&lang.ts
var HomeDealsSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	name: "HomeDealsSection",
	__name: "HomeDealsSection",
	__ssrInlineRender: true,
	props: {
		products: {},
		title: { default: "عروض اليوم" },
		subtitle: { default: "أفضل الخصومات من متاجر الكويت" },
		to: { default: "/products?sort=offers" },
		label: { default: "كل العروض" },
		badge: { default: "عرض اليوم" }
	},
	setup(__props) {
		/** يحتفظ بالمرجع ليعمل الفهرس التلقائي للمكونات في Nuxt. */
		return (_ctx, _push, _parent, _attrs) => {
			const _component_HomeSectionBox = HomeSectionBox_default;
			const _component_HorizontalScroller = HorizontalScroller_default;
			const _component_ProductCard = ProductCard_default;
			_push(ssrRenderComponent(_component_HomeSectionBox, mergeProps({
				title: __props.title,
				subtitle: __props.subtitle,
				to: __props.to,
				label: __props.label,
				tone: "coral"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_HorizontalScroller, {
						to: __props.to,
						label: __props.label
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<!--[-->`);
								ssrRenderList(__props.products, (product, index) => {
									_push(`<div class="home-box-item"${_scopeId}>`);
									_push(ssrRenderComponent(_component_ProductCard, {
										product,
										badge: __props.badge,
										"badge-tone": "discount"
									}, null, _parent, _scopeId));
									_push(`</div>`);
								});
								_push(`<!--]-->`);
							} else return [(openBlock(true), createBlock(Fragment, null, renderList(__props.products, (product, index) => {
								return openBlock(), createBlock("div", {
									key: product.public_id || product.id,
									class: "home-box-item"
								}, [createVNode(_component_ProductCard, {
									product,
									badge: __props.badge,
									"badge-tone": "discount"
								}, null, 8, ["product", "badge"])]);
							}), 128))];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(_component_HorizontalScroller, {
						to: __props.to,
						label: __props.label
					}, {
						default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(__props.products, (product, index) => {
							return openBlock(), createBlock("div", {
								key: product.public_id || product.id,
								class: "home-box-item"
							}, [createVNode(_component_ProductCard, {
								product,
								badge: __props.badge,
								"badge-tone": "discount"
							}, null, 8, ["product", "badge"])]);
						}), 128))]),
						_: 1
					}, 8, ["to", "label"])];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/feature/HomeDealsSection.vue
var _sfc_setup$9 = HomeDealsSection_vue_vue_type_script_setup_true_lang_default.setup;
HomeDealsSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeDealsSection.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var HomeDealsSection_default = Object.assign(HomeDealsSection_vue_vue_type_script_setup_true_lang_default, { __name: "HomeDealsSection" });
//#endregion
//#region app/components/feature/HomeBestSellers.vue?vue&type=script&setup=true&lang.ts
var HomeBestSellers_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	name: "HomeBestSellers",
	__name: "HomeBestSellers",
	__ssrInlineRender: true,
	props: {
		products: {},
		title: { default: "الأكثر مبيعًا" },
		subtitle: { default: "اختارها عملاؤنا أكثر من غيرها" },
		to: { default: "/products?sort=best-sellers" },
		label: { default: "عرض المزيد" },
		columns: { default: 2 }
	},
	setup(__props) {
		const assetUrl = useAssetUrl();
		function imageUrl(path) {
			return assetUrl(path);
		}
		/** ألوان المراكز الثلاثة الأولى كما في أمازون، ثم لون محايد. */
		function rankTone(rank) {
			if (rank === 1) return "gold";
			if (rank === 2) return "silver";
			if (rank === 3) return "bronze";
			return "default";
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_HomeSectionBox = HomeSectionBox_default;
			const _component_NuxtLink = NuxtLink;
			_push(ssrRenderComponent(_component_HomeSectionBox, mergeProps({
				title: __props.title,
				subtitle: __props.subtitle,
				to: __props.to,
				label: __props.label
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (__props.products.length) {
							_push(`<ol class="${ssrRenderClass([`best-list--${__props.columns}`, "best-list"])}" data-v-f715332b${_scopeId}><!--[-->`);
							ssrRenderList(__props.products, (product, index) => {
								_push(`<li class="best-item" data-v-f715332b${_scopeId}><span class="${ssrRenderClass([`best-rank--${rankTone(index + 1)}`, "best-rank"])}" data-v-f715332b${_scopeId}>${ssrInterpolate(index + 1)}</span>`);
								_push(ssrRenderComponent(_component_NuxtLink, {
									to: product.public_id ? `/products/${product.public_id}` : "",
									class: "best-link"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<div class="best-media" data-v-f715332b${_scopeId}>`);
											if (product.main_image) _push(ssrRenderComponent(VImg, {
												src: imageUrl(product.main_image),
												alt: product.name,
												cover: "",
												height: "72",
												class: "best-image"
											}, null, _parent, _scopeId));
											else {
												_push(`<div class="best-image best-image--placeholder d-flex align-center justify-center" data-v-f715332b${_scopeId}>`);
												_push(ssrRenderComponent(VIcon, { size: "22" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`mdi-image-outline`);
														else return [createTextVNode("mdi-image-outline")];
													}),
													_: 2
												}, _parent, _scopeId));
												_push(`</div>`);
											}
											_push(`</div><div class="best-body" data-v-f715332b${_scopeId}>`);
											if (product.store) _push(`<div class="best-store" data-v-f715332b${_scopeId}>${ssrInterpolate(product.store.name)}</div>`);
											else _push(`<!---->`);
											_push(`<div class="best-name" data-v-f715332b${_scopeId}>${ssrInterpolate(product.name)}</div><div class="best-price" data-v-f715332b${_scopeId}>${ssrInterpolate(unref(displayPrice)(product.price, product.currency))}</div></div>`);
										} else return [createVNode("div", { class: "best-media" }, [product.main_image ? (openBlock(), createBlock(VImg, {
											key: 0,
											src: imageUrl(product.main_image),
											alt: product.name,
											cover: "",
											height: "72",
											class: "best-image"
										}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
											key: 1,
											class: "best-image best-image--placeholder d-flex align-center justify-center"
										}, [createVNode(VIcon, { size: "22" }, {
											default: withCtx(() => [createTextVNode("mdi-image-outline")]),
											_: 1
										})]))]), createVNode("div", { class: "best-body" }, [
											product.store ? (openBlock(), createBlock("div", {
												key: 0,
												class: "best-store"
											}, toDisplayString(product.store.name), 1)) : createCommentVNode("", true),
											createVNode("div", { class: "best-name" }, toDisplayString(product.name), 1),
											createVNode("div", { class: "best-price" }, toDisplayString(unref(displayPrice)(product.price, product.currency)), 1)
										])];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</li>`);
							});
							_push(`<!--]--></ol>`);
						} else {
							_push(`<div class="best-empty" data-v-f715332b${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, {
								size: "26",
								class: "best-empty-icon"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-chart-line-variant`);
									else return [createTextVNode("mdi-chart-line-variant")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`<p class="best-empty-text" data-v-f715332b${_scopeId}>لا توجد مبيعات حتى الآن</p></div>`);
						}
					} else return [__props.products.length ? (openBlock(), createBlock("ol", {
						key: 0,
						class: ["best-list", `best-list--${__props.columns}`]
					}, [(openBlock(true), createBlock(Fragment, null, renderList(__props.products, (product, index) => {
						return openBlock(), createBlock("li", {
							key: product.public_id || product.id,
							class: "best-item"
						}, [createVNode("span", { class: ["best-rank", `best-rank--${rankTone(index + 1)}`] }, toDisplayString(index + 1), 3), createVNode(_component_NuxtLink, {
							to: product.public_id ? `/products/${product.public_id}` : "",
							class: "best-link"
						}, {
							default: withCtx(() => [createVNode("div", { class: "best-media" }, [product.main_image ? (openBlock(), createBlock(VImg, {
								key: 0,
								src: imageUrl(product.main_image),
								alt: product.name,
								cover: "",
								height: "72",
								class: "best-image"
							}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
								key: 1,
								class: "best-image best-image--placeholder d-flex align-center justify-center"
							}, [createVNode(VIcon, { size: "22" }, {
								default: withCtx(() => [createTextVNode("mdi-image-outline")]),
								_: 1
							})]))]), createVNode("div", { class: "best-body" }, [
								product.store ? (openBlock(), createBlock("div", {
									key: 0,
									class: "best-store"
								}, toDisplayString(product.store.name), 1)) : createCommentVNode("", true),
								createVNode("div", { class: "best-name" }, toDisplayString(product.name), 1),
								createVNode("div", { class: "best-price" }, toDisplayString(unref(displayPrice)(product.price, product.currency)), 1)
							])]),
							_: 2
						}, 1032, ["to"])]);
					}), 128))], 2)) : (openBlock(), createBlock("div", {
						key: 1,
						class: "best-empty"
					}, [createVNode(VIcon, {
						size: "26",
						class: "best-empty-icon"
					}, {
						default: withCtx(() => [createTextVNode("mdi-chart-line-variant")]),
						_: 1
					}), createVNode("p", { class: "best-empty-text" }, "لا توجد مبيعات حتى الآن")]))];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/feature/HomeBestSellers.vue
var _sfc_setup$8 = HomeBestSellers_vue_vue_type_script_setup_true_lang_default.setup;
HomeBestSellers_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeBestSellers.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var HomeBestSellers_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeBestSellers_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f715332b"]]), { __name: "HomeBestSellers" });
//#endregion
//#region app/components/feature/HomeCampaignsRow.vue?vue&type=script&setup=true&lang.ts
var HomeCampaignsRow_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "HomeCampaignsRow",
	__ssrInlineRender: true,
	setup(__props) {
		const campaigns = ref([]);
		const loading = ref(true);
		const error = ref(null);
		const snackbar = ref(false);
		const authStore = useAuthStore();
		const { pendingId, createdUrl, dialog, errorMessage, create } = useTrackingLink();
		/**
		* الحساب الذي يملك ملف مشهور فقط هو القادر على إنشاء رابط تتبع؛
		* أي زائر أو عميل آخر يُحوَّل إلى صفحة المشهور ليشترك فيها.
		*/
		const canCreateTrackingLink = computed(() => authStore.isAuthenticated && authStore.user?.has_influencer_profile === true);
		watch(errorMessage, (message) => {
			if (message) snackbar.value = true;
		});
		function createTrackingLink(campaignId) {
			return create(campaignId);
		}
		function formatCommission(campaign) {
			if (campaign.commission_type === "percentage") return `${(campaign.commission_value_minor / 100).toFixed(0)}٪ عمولة`;
			return displayPrice(campaign.commission_amount ?? "0", campaign.currency);
		}
		function formatDate(dateStr) {
			return new Date(dateStr).toLocaleDateString("ar-SA", {
				day: "numeric",
				month: "short"
			});
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_HomeSectionBox = HomeSectionBox_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_HorizontalScroller = HorizontalScroller_default;
			const _component_NuxtLink = NuxtLink;
			const _component_TrackingLinkDialog = TrackingLinkDialog_default;
			_push(`<!--[-->`);
			_push(ssrRenderComponent(_component_HomeSectionBox, {
				title: "فرص تسويقية للمشاهير",
				subtitle: "انضم إلى الحملات وابدأ اكتساب العمولات",
				to: "/campaigns",
				label: "عرض كل الفرص",
				class: "home-campaigns-row"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (loading.value) {
							_push(`<div class="d-flex ga-4 px-4 overflow-hidden" data-v-e90a0157${_scopeId}><!--[-->`);
							ssrRenderList(4, (i) => {
								_push(ssrRenderComponent(_component_BaseSkeleton, {
									key: i,
									type: "card",
									width: "280",
									height: "160"
								}, null, _parent, _scopeId));
							});
							_push(`<!--]--></div>`);
						} else if (error.value) _push(ssrRenderComponent(_component_BaseErrorState, {
							title: "عذراً، لم نتمكن من تحميل الحملات",
							description: error.value
						}, null, _parent, _scopeId));
						else if (campaigns.value.length === 0) _push(ssrRenderComponent(_component_BaseEmptyState, {
							icon: "mdi-bullhorn-outline",
							title: "لا توجد حملات متاحة حالياً",
							text: "قريباً سيضيف التجار حملات تسويقية للمشاهير."
						}, null, _parent, _scopeId));
						else _push(ssrRenderComponent(_component_HorizontalScroller, {
							to: "/campaigns",
							label: "عرض كل الفرص"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<!--[-->`);
									ssrRenderList(campaigns.value, (campaign, index) => {
										_push(`<div class="campaign-item" data-v-e90a0157${_scopeId}><div class="campaign-card" data-v-e90a0157${_scopeId}><div class="campaign-header" data-v-e90a0157${_scopeId}><div class="campaign-icon-wrap" data-v-e90a0157${_scopeId}>`);
										_push(ssrRenderComponent(VIcon, {
											icon: "mdi-bullhorn-outline",
											size: "24",
											class: "text-white"
										}, null, _parent, _scopeId));
										_push(`</div><div class="campaign-header-text" data-v-e90a0157${_scopeId}><div class="campaign-name" data-v-e90a0157${_scopeId}>${ssrInterpolate(campaign.name)}</div><div class="campaign-store" data-v-e90a0157${_scopeId}>${ssrInterpolate(campaign.store?.name)}</div></div></div><div class="campaign-body" data-v-e90a0157${_scopeId}><div class="commission-badge" data-v-e90a0157${_scopeId}>`);
										_push(ssrRenderComponent(VIcon, {
											icon: "mdi-cash-multiple",
											size: "14",
											class: "me-1"
										}, null, _parent, _scopeId));
										_push(` ${ssrInterpolate(formatCommission(campaign))}</div>`);
										if (campaign.ends_at) {
											_push(`<div class="campaign-deadline" data-v-e90a0157${_scopeId}>`);
											_push(ssrRenderComponent(VIcon, {
												icon: "mdi-clock-outline",
												size: "13",
												class: "me-1"
											}, null, _parent, _scopeId));
											_push(` ينتهي: ${ssrInterpolate(formatDate(campaign.ends_at))}</div>`);
										} else _push(`<!---->`);
										_push(`</div>`);
										if (unref(canCreateTrackingLink)) {
											_push(`<button type="button" class="campaign-cta"${ssrIncludeBooleanAttr(unref(pendingId) === campaign.id) ? " disabled" : ""} data-v-e90a0157${_scopeId}>`);
											_push(ssrRenderComponent(VIcon, {
												icon: unref(pendingId) === campaign.id ? "mdi-loading" : "mdi-link-plus",
												size: "14",
												class: "me-1"
											}, null, _parent, _scopeId));
											_push(` انضم الآن `);
											_push(ssrRenderComponent(VIcon, {
												icon: "mdi-arrow-left",
												size: "14",
												class: "ms-1"
											}, null, _parent, _scopeId));
											_push(`</button>`);
										} else _push(ssrRenderComponent(_component_NuxtLink, {
											to: "/account/influencer",
											class: "campaign-cta"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(VIcon, {
														icon: "mdi-link-variant",
														size: "14",
														class: "me-1"
													}, null, _parent, _scopeId));
													_push(` انضم الآن `);
													_push(ssrRenderComponent(VIcon, {
														icon: "mdi-arrow-left",
														size: "14",
														class: "ms-1"
													}, null, _parent, _scopeId));
												} else return [
													createVNode(VIcon, {
														icon: "mdi-link-variant",
														size: "14",
														class: "me-1"
													}),
													createTextVNode(" انضم الآن "),
													createVNode(VIcon, {
														icon: "mdi-arrow-left",
														size: "14",
														class: "ms-1"
													})
												];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div></div>`);
									});
									_push(`<!--]-->`);
								} else return [(openBlock(true), createBlock(Fragment, null, renderList(campaigns.value, (campaign, index) => {
									return openBlock(), createBlock("div", {
										key: campaign.id,
										class: "campaign-item"
									}, [createVNode("div", { class: "campaign-card" }, [
										createVNode("div", { class: "campaign-header" }, [createVNode("div", { class: "campaign-icon-wrap" }, [createVNode(VIcon, {
											icon: "mdi-bullhorn-outline",
											size: "24",
											class: "text-white"
										})]), createVNode("div", { class: "campaign-header-text" }, [createVNode("div", { class: "campaign-name" }, toDisplayString(campaign.name), 1), createVNode("div", { class: "campaign-store" }, toDisplayString(campaign.store?.name), 1)])]),
										createVNode("div", { class: "campaign-body" }, [createVNode("div", { class: "commission-badge" }, [createVNode(VIcon, {
											icon: "mdi-cash-multiple",
											size: "14",
											class: "me-1"
										}), createTextVNode(" " + toDisplayString(formatCommission(campaign)), 1)]), campaign.ends_at ? (openBlock(), createBlock("div", {
											key: 0,
											class: "campaign-deadline"
										}, [createVNode(VIcon, {
											icon: "mdi-clock-outline",
											size: "13",
											class: "me-1"
										}), createTextVNode(" ينتهي: " + toDisplayString(formatDate(campaign.ends_at)), 1)])) : createCommentVNode("", true)]),
										unref(canCreateTrackingLink) ? (openBlock(), createBlock("button", {
											key: 0,
											type: "button",
											class: "campaign-cta",
											disabled: unref(pendingId) === campaign.id,
											onClick: ($event) => createTrackingLink(campaign.id)
										}, [
											createVNode(VIcon, {
												icon: unref(pendingId) === campaign.id ? "mdi-loading" : "mdi-link-plus",
												size: "14",
												class: "me-1"
											}, null, 8, ["icon"]),
											createTextVNode(" انضم الآن "),
											createVNode(VIcon, {
												icon: "mdi-arrow-left",
												size: "14",
												class: "ms-1"
											})
										], 8, ["disabled", "onClick"])) : (openBlock(), createBlock(_component_NuxtLink, {
											key: 1,
											to: "/account/influencer",
											class: "campaign-cta"
										}, {
											default: withCtx(() => [
												createVNode(VIcon, {
													icon: "mdi-link-variant",
													size: "14",
													class: "me-1"
												}),
												createTextVNode(" انضم الآن "),
												createVNode(VIcon, {
													icon: "mdi-arrow-left",
													size: "14",
													class: "ms-1"
												})
											]),
											_: 1
										}))
									])]);
								}), 128))];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [loading.value ? (openBlock(), createBlock("div", {
						key: 0,
						class: "d-flex ga-4 px-4 overflow-hidden"
					}, [(openBlock(), createBlock(Fragment, null, renderList(4, (i) => {
						return createVNode(_component_BaseSkeleton, {
							key: i,
							type: "card",
							width: "280",
							height: "160"
						});
					}), 64))])) : error.value ? (openBlock(), createBlock(_component_BaseErrorState, {
						key: 1,
						title: "عذراً، لم نتمكن من تحميل الحملات",
						description: error.value
					}, null, 8, ["description"])) : campaigns.value.length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
						key: 2,
						icon: "mdi-bullhorn-outline",
						title: "لا توجد حملات متاحة حالياً",
						text: "قريباً سيضيف التجار حملات تسويقية للمشاهير."
					})) : (openBlock(), createBlock(_component_HorizontalScroller, {
						key: 3,
						to: "/campaigns",
						label: "عرض كل الفرص"
					}, {
						default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(campaigns.value, (campaign, index) => {
							return openBlock(), createBlock("div", {
								key: campaign.id,
								class: "campaign-item"
							}, [createVNode("div", { class: "campaign-card" }, [
								createVNode("div", { class: "campaign-header" }, [createVNode("div", { class: "campaign-icon-wrap" }, [createVNode(VIcon, {
									icon: "mdi-bullhorn-outline",
									size: "24",
									class: "text-white"
								})]), createVNode("div", { class: "campaign-header-text" }, [createVNode("div", { class: "campaign-name" }, toDisplayString(campaign.name), 1), createVNode("div", { class: "campaign-store" }, toDisplayString(campaign.store?.name), 1)])]),
								createVNode("div", { class: "campaign-body" }, [createVNode("div", { class: "commission-badge" }, [createVNode(VIcon, {
									icon: "mdi-cash-multiple",
									size: "14",
									class: "me-1"
								}), createTextVNode(" " + toDisplayString(formatCommission(campaign)), 1)]), campaign.ends_at ? (openBlock(), createBlock("div", {
									key: 0,
									class: "campaign-deadline"
								}, [createVNode(VIcon, {
									icon: "mdi-clock-outline",
									size: "13",
									class: "me-1"
								}), createTextVNode(" ينتهي: " + toDisplayString(formatDate(campaign.ends_at)), 1)])) : createCommentVNode("", true)]),
								unref(canCreateTrackingLink) ? (openBlock(), createBlock("button", {
									key: 0,
									type: "button",
									class: "campaign-cta",
									disabled: unref(pendingId) === campaign.id,
									onClick: ($event) => createTrackingLink(campaign.id)
								}, [
									createVNode(VIcon, {
										icon: unref(pendingId) === campaign.id ? "mdi-loading" : "mdi-link-plus",
										size: "14",
										class: "me-1"
									}, null, 8, ["icon"]),
									createTextVNode(" انضم الآن "),
									createVNode(VIcon, {
										icon: "mdi-arrow-left",
										size: "14",
										class: "ms-1"
									})
								], 8, ["disabled", "onClick"])) : (openBlock(), createBlock(_component_NuxtLink, {
									key: 1,
									to: "/account/influencer",
									class: "campaign-cta"
								}, {
									default: withCtx(() => [
										createVNode(VIcon, {
											icon: "mdi-link-variant",
											size: "14",
											class: "me-1"
										}),
										createTextVNode(" انضم الآن "),
										createVNode(VIcon, {
											icon: "mdi-arrow-left",
											size: "14",
											class: "ms-1"
										})
									]),
									_: 1
								}))
							])]);
						}), 128))]),
						_: 1
					}))];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_TrackingLinkDialog, {
				modelValue: unref(dialog),
				"onUpdate:modelValue": ($event) => isRef(dialog) ? dialog.value = $event : null,
				url: unref(createdUrl)
			}, null, _parent));
			_push(ssrRenderComponent(VSnackbar, {
				modelValue: snackbar.value,
				"onUpdate:modelValue": ($event) => snackbar.value = $event,
				color: "error",
				location: "bottom end",
				timeout: 4e3,
				rounded: "lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="d-flex align-center ga-2" data-v-e90a0157${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, { icon: "mdi-alert-circle" }, null, _parent, _scopeId));
						_push(` ${ssrInterpolate(unref(errorMessage))}</div>`);
					} else return [createVNode("div", { class: "d-flex align-center ga-2" }, [createVNode(VIcon, { icon: "mdi-alert-circle" }), createTextVNode(" " + toDisplayString(unref(errorMessage)), 1)])];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
});
//#endregion
//#region app/components/feature/HomeCampaignsRow.vue
var _sfc_setup$7 = HomeCampaignsRow_vue_vue_type_script_setup_true_lang_default.setup;
HomeCampaignsRow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeCampaignsRow.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var HomeCampaignsRow_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeCampaignsRow_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e90a0157"]]), { __name: "HomeCampaignsRow" });
//#endregion
//#region app/components/feature/BannerSlideMedia.vue?vue&type=script&setup=true&lang.ts
var BannerSlideMedia_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BannerSlideMedia",
	__ssrInlineRender: true,
	props: {
		eager: { type: Boolean },
		banner: {}
	},
	setup(__props) {
		const props = __props;
		const desktopImage = computed(() => props.banner.image_desktop || props.banner.image_mobile);
		const mobileImage = computed(() => props.banner.image_mobile || props.banner.image_desktop);
		const name = computed(() => props.banner.name_ar || props.banner.name_en || "");
		const alt = computed(() => name.value);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "banner-media position-relative h-100 w-100" }, _attrs))} data-v-bb8dc6fe>`);
			if (unref(desktopImage)) _push(ssrRenderComponent(VImg, {
				src: unref(desktopImage),
				cover: "",
				eager: __props.eager,
				loading: __props.eager ? "eager" : "lazy",
				class: "banner-img d-none d-md-block",
				alt: unref(alt)
			}, null, _parent));
			else _push(`<!---->`);
			if (unref(mobileImage)) _push(ssrRenderComponent(VImg, {
				src: unref(mobileImage),
				cover: "",
				eager: __props.eager,
				loading: __props.eager ? "eager" : "lazy",
				class: "banner-img d-md-none",
				alt: unref(alt)
			}, null, _parent));
			else if (!unref(desktopImage)) {
				_push(`<div class="banner-fallback position-absolute inset-0 d-flex align-center justify-center" data-v-bb8dc6fe><div class="text-center pa-4" data-v-bb8dc6fe>`);
				_push(ssrRenderComponent(VIcon, {
					icon: "mdi-image-outline",
					size: "40",
					class: "opacity-60"
				}, null, _parent));
				_push(`<div class="text-body-2 font-weight-semibold mt-2" data-v-bb8dc6fe>${ssrInterpolate(unref(name))}</div></div></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/feature/BannerSlideMedia.vue
var _sfc_setup$6 = BannerSlideMedia_vue_vue_type_script_setup_true_lang_default.setup;
BannerSlideMedia_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/BannerSlideMedia.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var BannerSlideMedia_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(BannerSlideMedia_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-bb8dc6fe"]]), { __name: "BannerSlideMedia" });
//#endregion
//#region app/components/feature/BannerSlide.vue?vue&type=script&setup=true&lang.ts
var BannerSlide_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BannerSlide",
	__ssrInlineRender: true,
	props: {
		banner: {},
		height: {},
		eager: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const { language } = useDirection();
		const NuxtLink$1 = NuxtLink;
		const displayName = computed(() => {
			const en = props.banner.name_en?.trim();
			return language.value === "en" && en ? en : props.banner.name_ar;
		});
		const target = computed(() => publicLink(props.banner.link));
		const external = computed(() => Boolean(target.value && !target.value.startsWith("/")));
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BannerSlideMedia = BannerSlideMedia_default;
			ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(target) ? unref(external) ? "a" : unref(NuxtLink$1) : "div"), mergeProps(unref(target) ? unref(external) ? {
				href: unref(target),
				rel: "noopener",
				"aria-label": unref(displayName)
			} : {
				to: unref(target),
				"aria-label": unref(displayName)
			} : {}, {
				class: "banner-slide d-block position-relative",
				style: { height: `${__props.height}px` }
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BannerSlideMedia, {
							banner: __props.banner,
							eager: __props.eager
						}, null, _parent, _scopeId));
						_push(`<div class="banner-overlay" data-v-664c30c6${_scopeId}><span class="banner-offer" data-v-664c30c6${_scopeId}>عرض</span><div class="banner-title" data-v-664c30c6${_scopeId}>${ssrInterpolate(unref(displayName))}</div>`);
						if (unref(target)) _push(`<span class="banner-cta" data-v-664c30c6${_scopeId}>تسوّق الآن</span>`);
						else _push(`<!---->`);
						_push(`</div>`);
					} else return [createVNode(_component_BannerSlideMedia, {
						banner: __props.banner,
						eager: __props.eager
					}, null, 8, ["banner", "eager"]), createVNode("div", { class: "banner-overlay" }, [
						createVNode("span", { class: "banner-offer" }, "عرض"),
						createVNode("div", { class: "banner-title" }, toDisplayString(unref(displayName)), 1),
						unref(target) ? (openBlock(), createBlock("span", {
							key: 0,
							class: "banner-cta"
						}, "تسوّق الآن")) : createCommentVNode("", true)
					])];
				}),
				_: 1
			}), _parent);
		};
	}
});
//#endregion
//#region app/components/feature/BannerSlide.vue
var _sfc_setup$5 = BannerSlide_vue_vue_type_script_setup_true_lang_default.setup;
BannerSlide_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/BannerSlide.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var BannerSlide_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(BannerSlide_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-664c30c6"]]), { __name: "BannerSlide" });
//#endregion
//#region node_modules/vuetify/lib/components/VCarousel/VCarousel.js
var makeVCarouselProps = propsFactory({
	color: String,
	cycle: Boolean,
	delimiterIcon: {
		type: IconValue,
		default: "$delimiter"
	},
	height: {
		type: [Number, String],
		default: 500
	},
	hideDelimiters: Boolean,
	hideDelimiterBackground: Boolean,
	interval: {
		type: [Number, String],
		default: 6e3,
		validator: (value) => Number(value) > 0
	},
	progress: [Boolean, String],
	verticalDelimiters: [Boolean, String],
	...makeVWindowProps({
		continuous: true,
		mandatory: "force",
		showArrows: true
	})
}, "VCarousel");
var VCarousel = genericComponent()({
	name: "VCarousel",
	props: makeVCarouselProps(),
	emits: { "update:modelValue": (value) => true },
	setup(props, { slots }) {
		const model = useProxiedModel(props, "modelValue");
		const { t } = useLocale();
		const windowRef = ref();
		const delimiterDefaults = injectNestedDefaults("VBtn");
		let slideTimeout = -1;
		watch(model, restartTimeout);
		watch(() => props.interval, restartTimeout);
		watch(() => props.cycle, (val) => {
			if (val) restartTimeout();
			else (void 0).clearTimeout(slideTimeout);
		});
		function startTimeout() {
			if (!props.cycle || !windowRef.value) return;
			slideTimeout = (void 0).setTimeout(windowRef.value.group.next, Number(props.interval) > 0 ? Number(props.interval) : 6e3);
		}
		function restartTimeout() {
			(void 0).clearTimeout(slideTimeout);
			(void 0).requestAnimationFrame(startTimeout);
		}
		function onDelimiterKeyDown(e, group) {
			if (props.direction === "horizontal" && e.key === "ArrowLeft" || props.direction === "vertical" && e.key === "ArrowUp") {
				e.preventDefault();
				group.prev();
				nextTick(() => windowRef.value?.$el.querySelector(".v-btn--active")?.focus());
			}
			if (props.direction === "horizontal" && e.key === "ArrowRight" || props.direction === "vertical" && e.key === "ArrowDown") {
				e.preventDefault();
				group.next();
				nextTick(() => windowRef.value?.$el.querySelector(".v-btn--active")?.focus());
			}
		}
		useRender(() => {
			const windowProps = VWindow.filterProps(props);
			return createVNode(VWindow, mergeProps({ "ref": windowRef }, windowProps, {
				"modelValue": model.value,
				"onUpdate:modelValue": ($event) => model.value = $event,
				"class": [
					"v-carousel",
					{
						"v-carousel--hide-delimiter-background": props.hideDelimiterBackground,
						"v-carousel--vertical-delimiters": props.verticalDelimiters
					},
					props.class
				],
				"style": [{ height: convertToUnit(props.height) }, props.style]
			}), {
				default: slots.default,
				additional: ({ group }) => createElementVNode(Fragment, null, [!props.hideDelimiters && createElementVNode("div", {
					"class": "v-carousel__controls",
					"style": {
						left: props.verticalDelimiters === "left" && props.verticalDelimiters ? 0 : "auto",
						right: props.verticalDelimiters === "right" ? 0 : "auto"
					}
				}, [group.items.value.length > 0 && createVNode(VDefaultsProvider, {
					"defaults": { VBtn: {
						color: props.color,
						icon: props.delimiterIcon,
						size: delimiterDefaults.value?.size ?? "x-small",
						variant: delimiterDefaults.value?.variant ?? "text"
					} },
					"scoped": true
				}, { default: () => [group.items.value.map((item, index) => {
					const props = {
						id: `carousel-item-${item.id}`,
						"aria-label": t("$vuetify.carousel.ariaLabel.delimiter", index + 1, group.items.value.length),
						class: ["v-carousel__controls__item", group.isSelected(item.id) && "v-btn--active"],
						onClick: () => group.select(item.id, true),
						onKeydown: (e) => onDelimiterKeyDown(e, group)
					};
					return slots.item ? slots.item({
						props,
						item
					}) : createVNode(VBtn, mergeProps(item, props), null);
				})] })]), props.progress && createVNode(VProgressLinear, {
					"absolute": true,
					"class": "v-carousel__progress",
					"color": isString(props.progress) ? props.progress : void 0,
					"modelValue": (group.getItemIndex(model.value) + 1) / group.items.value.length * 100
				}, null)]),
				prev: slots.prev,
				next: slots.next
			});
		});
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VCarousel/VCarouselItem.js
var makeVCarouselItemProps = propsFactory({
	...makeVImgProps(),
	...makeVWindowItemProps()
}, "VCarouselItem");
var VCarouselItem = genericComponent()({
	name: "VCarouselItem",
	inheritAttrs: false,
	props: makeVCarouselItemProps(),
	setup(props, { slots, attrs }) {
		useRender(() => {
			const imgProps = VImg.filterProps(props);
			const windowItemProps = VWindowItem.filterProps(props);
			return createVNode(VWindowItem, mergeProps({ "class": ["v-carousel-item", props.class] }, windowItemProps), { default: () => [createVNode(VImg, mergeProps(attrs, imgProps), slots)] });
		});
	}
});
//#endregion
//#region app/components/feature/BannerSlider.vue?vue&type=script&setup=true&lang.ts
var BannerSlider_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BannerSlider",
	__ssrInlineRender: true,
	props: {
		banners: {},
		contained: {
			type: Boolean,
			default: false
		},
		height: {}
	},
	setup(__props) {
		const props = __props;
		const { smAndDown, width } = useDisplay();
		const activeSlide = ref(0);
		const visibleBanners = computed(() => props.contained && width.value >= 1024 ? props.banners.slice(0, 1) : props.banners);
		const carouselHeight = computed(() => props.height ?? (props.contained && width.value < 1024 ? 160 : smAndDown.value ? 220 : 380));
		const firstBanner = computed(() => props.banners[0]);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BannerSlide = BannerSlide_default;
			if (__props.banners.length) {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: ["shk-banner-slider", { "shk-banner-slider--contained": __props.contained }] }, _attrs))} data-v-2c28ebae>`);
				ssrRenderVNode(_push, createVNode(resolveDynamicComponent(__props.contained ? "div" : "VContainer"), {
					"max-width": __props.contained ? void 0 : "var(--shk-container-max-width)",
					class: "px-md-0"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							if (unref(visibleBanners).length > 1) _push(ssrRenderComponent(VCarousel, {
								modelValue: unref(activeSlide),
								"onUpdate:modelValue": ($event) => isRef(activeSlide) ? activeSlide.value = $event : null,
								"show-arrows": !__props.contained || unref(width) >= 1024,
								cycle: true,
								interval: 6e3,
								height: unref(carouselHeight),
								"hide-delimiters": "",
								class: "rounded-xl overflow-hidden",
								"prev-icon": "mdi-chevron-right",
								"next-icon": "mdi-chevron-left"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<!--[-->`);
										ssrRenderList(unref(visibleBanners), (banner, index) => {
											_push(ssrRenderComponent(VCarouselItem, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(_component_BannerSlide, {
														banner,
														height: unref(carouselHeight),
														eager: index === 0
													}, null, _parent, _scopeId));
													else return [createVNode(_component_BannerSlide, {
														banner,
														height: unref(carouselHeight),
														eager: index === 0
													}, null, 8, [
														"banner",
														"height",
														"eager"
													])];
												}),
												_: 2
											}, _parent, _scopeId));
										});
										_push(`<!--]-->`);
									} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(visibleBanners), (banner, index) => {
										return openBlock(), createBlock(VCarouselItem, { key: banner.id }, {
											default: withCtx(() => [createVNode(_component_BannerSlide, {
												banner,
												height: unref(carouselHeight),
												eager: index === 0
											}, null, 8, [
												"banner",
												"height",
												"eager"
											])]),
											_: 2
										}, 1024);
									}), 128))];
								}),
								_: 1
							}, _parent, _scopeId));
							else {
								_push(`<div class="rounded-xl overflow-hidden" data-v-2c28ebae${_scopeId}>`);
								_push(ssrRenderComponent(_component_BannerSlide, {
									banner: unref(firstBanner),
									height: unref(carouselHeight),
									eager: ""
								}, null, _parent, _scopeId));
								_push(`</div>`);
							}
							if (unref(visibleBanners).length > 1) {
								_push(`<div class="banner-dots" aria-label="شرائح البانر" data-v-2c28ebae${_scopeId}><!--[-->`);
								ssrRenderList(unref(visibleBanners), (banner, index) => {
									_push(`<button type="button"${ssrRenderAttr("aria-label", `الشريحة ${index + 1}`)}${ssrRenderAttr("aria-current", unref(activeSlide) === index ? "true" : void 0)} class="${ssrRenderClass([{ "banner-dot--active": unref(activeSlide) === index }, "banner-dot"])}" data-v-2c28ebae${_scopeId}></button>`);
								});
								_push(`<!--]--></div>`);
							} else _push(`<!---->`);
						} else return [unref(visibleBanners).length > 1 ? (openBlock(), createBlock(VCarousel, {
							key: 0,
							modelValue: unref(activeSlide),
							"onUpdate:modelValue": ($event) => isRef(activeSlide) ? activeSlide.value = $event : null,
							"show-arrows": !__props.contained || unref(width) >= 1024,
							cycle: true,
							interval: 6e3,
							height: unref(carouselHeight),
							"hide-delimiters": "",
							class: "rounded-xl overflow-hidden",
							"prev-icon": "mdi-chevron-right",
							"next-icon": "mdi-chevron-left"
						}, {
							default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(visibleBanners), (banner, index) => {
								return openBlock(), createBlock(VCarouselItem, { key: banner.id }, {
									default: withCtx(() => [createVNode(_component_BannerSlide, {
										banner,
										height: unref(carouselHeight),
										eager: index === 0
									}, null, 8, [
										"banner",
										"height",
										"eager"
									])]),
									_: 2
								}, 1024);
							}), 128))]),
							_: 1
						}, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"show-arrows",
							"height"
						])) : (openBlock(), createBlock("div", {
							key: 1,
							class: "rounded-xl overflow-hidden"
						}, [createVNode(_component_BannerSlide, {
							banner: unref(firstBanner),
							height: unref(carouselHeight),
							eager: ""
						}, null, 8, ["banner", "height"])])), unref(visibleBanners).length > 1 ? (openBlock(), createBlock("div", {
							key: 2,
							class: "banner-dots",
							"aria-label": "شرائح البانر"
						}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(visibleBanners), (banner, index) => {
							return openBlock(), createBlock("button", {
								key: banner.id,
								type: "button",
								"aria-label": `الشريحة ${index + 1}`,
								"aria-current": unref(activeSlide) === index ? "true" : void 0,
								class: ["banner-dot", { "banner-dot--active": unref(activeSlide) === index }],
								onClick: ($event) => activeSlide.value = index
							}, null, 10, [
								"aria-label",
								"aria-current",
								"onClick"
							]);
						}), 128))])) : createCommentVNode("", true)];
					}),
					_: 1
				}), _parent);
				_push(`</div>`);
			} else _push(`<!---->`);
		};
	}
});
//#endregion
//#region app/components/feature/BannerSlider.vue
var _sfc_setup$4 = BannerSlider_vue_vue_type_script_setup_true_lang_default.setup;
BannerSlider_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/BannerSlider.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var BannerSlider_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(BannerSlider_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2c28ebae"]]), { __name: "BannerSlider" });
//#endregion
//#region app/components/feature/HomeWideBanner.vue?vue&type=script&setup=true&lang.ts
var HomeWideBanner_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	name: "HomeWideBanner",
	__name: "HomeWideBanner",
	__ssrInlineRender: true,
	props: {
		banners: {},
		height: { default: 200 }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BannerSlider = BannerSlider_default;
			if (__props.banners.length) {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-page home-wide-banner" }, _attrs))} data-v-1ddf6340>`);
				_push(ssrRenderComponent(_component_BannerSlider, {
					banners: __props.banners,
					contained: "",
					height: __props.height
				}, null, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
		};
	}
});
//#endregion
//#region app/components/feature/HomeWideBanner.vue
var _sfc_setup$3 = HomeWideBanner_vue_vue_type_script_setup_true_lang_default.setup;
HomeWideBanner_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeWideBanner.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var HomeWideBanner_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeWideBanner_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1ddf6340"]]), { __name: "HomeWideBanner" });
//#endregion
//#region app/components/feature/HomeProductShelf.vue?vue&type=script&setup=true&lang.ts
/** رف منتجات أفقي قابل لإعادة الاستخدام (وصل حديثًا، مختارات، الأكثر بحثًا). */
var HomeProductShelf_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	name: "HomeProductShelf",
	__name: "HomeProductShelf",
	__ssrInlineRender: true,
	props: {
		products: {},
		title: { default: "مختارات لك" },
		subtitle: { default: "اختيارات بناءً على اهتماماتك" },
		to: { default: "/products" },
		label: { default: "عرض المزيد" },
		badge: { default: null },
		badgeTone: { default: "accent" }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _component_HomeSectionBox = HomeSectionBox_default;
			const _component_HorizontalScroller = HorizontalScroller_default;
			const _component_ProductCard = ProductCard_default;
			_push(ssrRenderComponent(_component_HomeSectionBox, mergeProps({
				title: __props.title,
				subtitle: __props.subtitle,
				to: __props.to,
				label: __props.label
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_HorizontalScroller, {
						to: __props.to,
						label: __props.label
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<!--[-->`);
								ssrRenderList(__props.products, (product, index) => {
									_push(`<div class="home-box-item"${_scopeId}>`);
									_push(ssrRenderComponent(_component_ProductCard, {
										product,
										badge: __props.badge,
										"badge-tone": __props.badgeTone
									}, null, _parent, _scopeId));
									_push(`</div>`);
								});
								_push(`<!--]-->`);
							} else return [(openBlock(true), createBlock(Fragment, null, renderList(__props.products, (product, index) => {
								return openBlock(), createBlock("div", {
									key: product.public_id || product.id,
									class: "home-box-item"
								}, [createVNode(_component_ProductCard, {
									product,
									badge: __props.badge,
									"badge-tone": __props.badgeTone
								}, null, 8, [
									"product",
									"badge",
									"badge-tone"
								])]);
							}), 128))];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(_component_HorizontalScroller, {
						to: __props.to,
						label: __props.label
					}, {
						default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(__props.products, (product, index) => {
							return openBlock(), createBlock("div", {
								key: product.public_id || product.id,
								class: "home-box-item"
							}, [createVNode(_component_ProductCard, {
								product,
								badge: __props.badge,
								"badge-tone": __props.badgeTone
							}, null, 8, [
								"product",
								"badge",
								"badge-tone"
							])]);
						}), 128))]),
						_: 1
					}, 8, ["to", "label"])];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/feature/HomeProductShelf.vue
var _sfc_setup$2 = HomeProductShelf_vue_vue_type_script_setup_true_lang_default.setup;
HomeProductShelf_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeProductShelf.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var HomeProductShelf_default = Object.assign(HomeProductShelf_vue_vue_type_script_setup_true_lang_default, { __name: "HomeProductShelf" });
//#endregion
//#region app/components/feature/HomeBrandsRow.vue?vue&type=script&setup=true&lang.ts
var HomeBrandsRow_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	name: "HomeBrandsRow",
	__name: "HomeBrandsRow",
	__ssrInlineRender: true,
	props: {
		brands: {},
		title: { default: "تسوّق حسب العلامات التجارية" },
		subtitle: { default: "علامات موثوقة من متاجر شبكني" },
		to: { default: "/products" },
		label: { default: "كل العلامات" }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _component_HomeSectionBox = HomeSectionBox_default;
			const _component_HorizontalScroller = HorizontalScroller_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseCard = BaseCard_default;
			if (__props.brands.length) _push(ssrRenderComponent(_component_HomeSectionBox, mergeProps({
				title: __props.title,
				subtitle: __props.subtitle,
				to: __props.to,
				label: __props.label
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_HorizontalScroller, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<!--[-->`);
								ssrRenderList(__props.brands, (brand, index) => {
									_push(`<div class="home-box-item" data-v-2e75d2eb${_scopeId}>`);
									_push(ssrRenderComponent(_component_NuxtLink, {
										to: `/products?brand=${brand.slug}`,
										class: "brand-link"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "brand-chip" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														if (brand.logo_url) _push(ssrRenderComponent(VImg, {
															src: brand.logo_url,
															alt: brand.name,
															width: "38",
															height: "38",
															cover: "",
															class: "rounded"
														}, null, _parent, _scopeId));
														else {
															_push(`<span class="brand-fallback" data-v-2e75d2eb${_scopeId}>`);
															_push(ssrRenderComponent(VIcon, {
																icon: "mdi-tag-heart-outline",
																size: "20"
															}, null, _parent, _scopeId));
															_push(`</span>`);
														}
														_push(`<span class="brand-name" data-v-2e75d2eb${_scopeId}>${ssrInterpolate(brand.name)}</span>`);
													} else return [brand.logo_url ? (openBlock(), createBlock(VImg, {
														key: 0,
														src: brand.logo_url,
														alt: brand.name,
														width: "38",
														height: "38",
														cover: "",
														class: "rounded"
													}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("span", {
														key: 1,
														class: "brand-fallback"
													}, [createVNode(VIcon, {
														icon: "mdi-tag-heart-outline",
														size: "20"
													})])), createVNode("span", { class: "brand-name" }, toDisplayString(brand.name), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "brand-chip" }, {
												default: withCtx(() => [brand.logo_url ? (openBlock(), createBlock(VImg, {
													key: 0,
													src: brand.logo_url,
													alt: brand.name,
													width: "38",
													height: "38",
													cover: "",
													class: "rounded"
												}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("span", {
													key: 1,
													class: "brand-fallback"
												}, [createVNode(VIcon, {
													icon: "mdi-tag-heart-outline",
													size: "20"
												})])), createVNode("span", { class: "brand-name" }, toDisplayString(brand.name), 1)]),
												_: 2
											}, 1024)];
										}),
										_: 2
									}, _parent, _scopeId));
									_push(`</div>`);
								});
								_push(`<!--]-->`);
							} else return [(openBlock(true), createBlock(Fragment, null, renderList(__props.brands, (brand, index) => {
								return openBlock(), createBlock("div", {
									key: brand.id,
									class: "home-box-item"
								}, [createVNode(_component_NuxtLink, {
									to: `/products?brand=${brand.slug}`,
									class: "brand-link"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "brand-chip" }, {
										default: withCtx(() => [brand.logo_url ? (openBlock(), createBlock(VImg, {
											key: 0,
											src: brand.logo_url,
											alt: brand.name,
											width: "38",
											height: "38",
											cover: "",
											class: "rounded"
										}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("span", {
											key: 1,
											class: "brand-fallback"
										}, [createVNode(VIcon, {
											icon: "mdi-tag-heart-outline",
											size: "20"
										})])), createVNode("span", { class: "brand-name" }, toDisplayString(brand.name), 1)]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1032, ["to"])]);
							}), 128))];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(_component_HorizontalScroller, null, {
						default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(__props.brands, (brand, index) => {
							return openBlock(), createBlock("div", {
								key: brand.id,
								class: "home-box-item"
							}, [createVNode(_component_NuxtLink, {
								to: `/products?brand=${brand.slug}`,
								class: "brand-link"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { class: "brand-chip" }, {
									default: withCtx(() => [brand.logo_url ? (openBlock(), createBlock(VImg, {
										key: 0,
										src: brand.logo_url,
										alt: brand.name,
										width: "38",
										height: "38",
										cover: "",
										class: "rounded"
									}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("span", {
										key: 1,
										class: "brand-fallback"
									}, [createVNode(VIcon, {
										icon: "mdi-tag-heart-outline",
										size: "20"
									})])), createVNode("span", { class: "brand-name" }, toDisplayString(brand.name), 1)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1032, ["to"])]);
						}), 128))]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
		};
	}
});
//#endregion
//#region app/components/feature/HomeBrandsRow.vue
var _sfc_setup$1 = HomeBrandsRow_vue_vue_type_script_setup_true_lang_default.setup;
HomeBrandsRow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/HomeBrandsRow.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var HomeBrandsRow_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(HomeBrandsRow_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2e75d2eb"]]), { __name: "HomeBrandsRow" });
//#endregion
//#region app/stores/home.ts
var useHomeStore = defineStore("home", () => {
	const sections = ref([]);
	const banners = ref([]);
	const brands = ref([]);
	const promoStrips = ref([]);
	const loading = ref(false);
	const error = ref("");
	const hasSections = computed(() => sections.value.length > 0);
	const hasPromoStrips = computed(() => promoStrips.value.length > 0);
	async function fetchHome() {
		loading.value = true;
		error.value = "";
		try {
			const res = await api("/api/v1/home");
			sections.value = res.data;
			banners.value = res.meta.banners ?? [];
			brands.value = res.meta.brands ?? [];
			promoStrips.value = res.meta.promo_strips ?? [];
			return res.data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	}
	function reset() {
		sections.value = [];
		banners.value = [];
		brands.value = [];
		promoStrips.value = [];
		loading.value = false;
		error.value = "";
	}
	return {
		sections,
		banners,
		brands,
		promoStrips,
		loading,
		error,
		hasSections,
		hasPromoStrips,
		fetchHome,
		reset
	};
});
//#endregion
//#region app/utils/home-items.ts
/** أنواع الأقسام التي تُعرض بمكونات الـRedesign المخصّصة. */
var REDESIGNED_SECTION_TYPES = [
	"categories",
	"offers",
	"best_sellers",
	"popular_products",
	"featured_stores",
	"new_products",
	"recommended",
	"features",
	"services"
];
/** يرجّع أول قسم من النوع المطلوب (يتجاهل الأقسام الفارغة). */
function findSection(sections, ...types) {
	return types.map((type) => sections.find((section) => section.type === type)).find((section) => section?.items.length);
}
/** يحذف الأقسام التي استهلكها مكونات الـRedesign حتى لا تُكرَّر في الحلقة الديناميكية. */
function excludeSections(sections, types) {
	return sections.filter((section) => !types.includes(section.type) || section.items.length === 0);
}
/** يحوّل مرجع المنتج المبسّط في أقسام الصفحة الرئيسية إلى كائن `Product` كامل. */
function productFromHomeItem(item) {
	const product = item.product;
	if (!product?.id) return null;
	return productFromBrief({
		id: product.id,
		public_id: product.public_id,
		slug: product.slug,
		name: product.name,
		price: product.price,
		price_minor: product.price_minor,
		price_prev: product.price_prev,
		price_prev_minor: product.price_prev_minor,
		discount_percent: product.discount_percent,
		currency: product.currency,
		stock: product.stock,
		store: product.store,
		main_image: product.main_image,
		promoters: product.promoters,
		variants: product.variants
	});
}
/** يحوّل مرجع المنتج في قسم إلى `Product` أو `null` (يتجاهل العناصر الناقصة). */
function productListFromSection(section) {
	if (!section) return [];
	return section.items.map((item) => productFromHomeItem(item)).filter((product) => product !== null);
}
//#endregion
//#region app/pages/index.vue?vue&type=script&setup=true&lang.ts
var QUICK_CATEGORY_LIMIT = 9;
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const DEFAULT_SUBTITLES = {
			categories: "كل تصنيفات التسوّق في مكان واحد",
			featured_stores: "متاجر موثوقة ومقيّمة من مجتمع شبكني",
			popular_products: "الأكثر بحثًا هذا الأسبوع",
			offers: "خصومات محدودة بوقت — بادر بالشراء",
			new_products: "أحدث المنتجات على المنصة",
			best_sellers: "اختارها عملاؤنا أكثر من غيرها",
			recommended: "اختيارات بناءً على اهتماماتك",
			features: "مزايا تجعل تجربة تسوّقك أذكى وأسهل"
		};
		const siteUrl = useRuntimeConfig().public.siteUrl;
		const authStore = useAuthStore();
		const canBecomeMerchant = computed(() => !authStore.user || !isAdminRole(authStore.user.role) && authStore.user.role !== "store");
		useSeoMeta$1({
			title: "شبكني — SHBKNY",
			description: "منصة شبكني — كل ما تحتاجه من متاجر موثوقة في مكان واحد: وصل، ادفع بأمان، قيّم تجربتك، واكسب النقاط مع كل عملية شراء.",
			ogTitle: "شبكني — SHBKNY",
			ogDescription: "تسوّق من المتاجر الموثوقة في الكويت والمنطقة بثقة وأمان.",
			ogType: "website"
		});
		useHead$1({
			link: () => [{
				rel: "canonical",
				href: absoluteUrl("/", siteUrl)
			}],
			script: () => [{
				type: "application/ld+json",
				innerHTML: JSON.stringify([ldOrganization(siteUrl), ldWebSite(siteUrl)]),
				key: "ld-schema"
			}]
		});
		const homeStore = useHomeStore();
		const { pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("home", () => homeStore.fetchHome(), { lazy: true })), __temp = await __temp, __restore(), __temp);
		/**
		* اللودنج للزيارة الأولى (تحميل الصفحة) فقط، ولا يظهر أبدًا أثناء التنقل بين الصفحات.
		* يُلتقط كقيمة عادية وقت الإعداد لأن `isHydrating` يصبح `false` بعد انتهاء الترطيب.
		*/
		const isFirstVisit = useNuxtApp().isHydrating ?? false;
		/** البانرات تصل مع `/api/v1/home` في `meta.banners`، والمكوّن يعرض نفسه فقط بعد تجاوز عتبة التأخير. */
		const showBannerLoader = computed(() => isFirstVisit && (pending.value || homeStore.loading));
		const sections = computed(() => homeStore.sections);
		const dealsSection = computed(() => findSection(sections.value, "offers"));
		const bestSellersSection = computed(() => findSection(sections.value, "best_sellers", "popular_products"));
		const featuredStoresSection = computed(() => findSection(sections.value, "featured_stores"));
		const newArrivalsSection = computed(() => findSection(sections.value, "new_products"));
		const selectionsSection = computed(() => findSection(sections.value, "recommended"));
		const featuresSection = computed(() => findSection(sections.value, "features"));
		const dealsProducts = computed(() => productListFromSection(dealsSection.value));
		const bestSellersProducts = computed(() => productListFromSection(bestSellersSection.value));
		const newArrivalsProducts = computed(() => productListFromSection(newArrivalsSection.value));
		const selectionsProducts = computed(() => productListFromSection(selectionsSection.value));
		/** يحوّل عناصر `features` إلى شكل المكوّن (يتجاهل العناصر بلا عنوان). */
		const features = computed(() => (featuresSection.value?.items ?? []).map((item, index) => ({
			key: `feature-${index}`,
			icon: item.custom?.icon ?? "mdi-heart-outline",
			title: item.custom?.title?.trim() ?? "",
			text: item.custom?.text?.trim() || void 0
		})).filter((feature) => feature.title !== ""));
		/** مرجع المتجر في الـHome يفي بـ`MerchantStore` بعد A3 (logo_path/cover_path). */
		const featuredStores = computed(() => (featuredStoresSection.value?.items ?? []).map((item) => item.store).filter((store) => Boolean(store?.slug)));
		const publicSettings = usePublicSettings();
		const dealsTitle = computed(() => dealsSection.value?.title?.trim() || publicSettings.str("site.deals_title") || "عروض اليوم");
		const dealsSubtitle = computed(() => sectionSubtitleOf(dealsSection.value) || publicSettings.str("site.deals_subtitle") || "تخفيضات حصرية لفترة محدودة");
		const dealsBannerImage = computed(() => publicSettings.str("site.deals_banner_url"));
		const bestSellersTitle = computed(() => bestSellersSection.value?.title?.trim() || "الأكثر مبيعًا");
		const featuredStoresTitle = computed(() => featuredStoresSection.value?.title?.trim() || "أبرز المتاجر");
		const newArrivalsSubtitle = computed(() => sectionSubtitleOf(newArrivalsSection.value) || "أحدث المنتجات على المنصة");
		const selectionsTitle = computed(() => selectionsSection.value?.title?.trim() || "مختارات لك");
		const selectionsSubtitle = computed(() => sectionSubtitleOf(selectionsSection.value) || "اختيارات بناءً على اهتماماتك");
		const selectionsMoreLink = computed(() => sectionMoreLink("recommended") ?? "/products");
		const featuresTitle = computed(() => featuresSection.value?.title?.trim() || "مميزات شبكني");
		const featuresSubtitle = computed(() => sectionSubtitleOf(featuresSection.value) || "مزايا تجعل تجربة تسوّقك أذكى وأسهل");
		const activeBanners = computed(() => homeStore.banners.filter((b) => b.is_active && (b.image_desktop || b.image_mobile)));
		const heroBanners = computed(() => activeBanners.value.slice(0, 1));
		const wideBanners = computed(() => activeBanners.value.slice(1));
		const categoriesSection = computed(() => sections.value.find((section) => section.type === "categories"));
		const allCategories = computed(() => (categoriesSection.value?.items ?? []).map((item) => item.category).filter((category) => Boolean(category?.slug)));
		const quickCategories = computed(() => allCategories.value.slice(0, QUICK_CATEGORY_LIMIT));
		const categoriesTitle = computed(() => categoriesSection.value?.title?.trim() || "تسوّق حسب التصنيف");
		const categoriesSubtitle = computed(() => {
			const section = categoriesSection.value;
			return section ? sectionSubtitle(section) : "";
		});
		/** الأقسام التي لم تستهلكها مكوّنات الـRedesign (أنواع جديدة يضبطها الأدمن). */
		const fallbackSections = computed(() => excludeSections(sections.value, REDESIGNED_SECTION_TYPES).filter((section) => section.items.length > 0));
		const errorCode = computed(() => error.value ? mapFetchError(error.value).code : "");
		const errorMessage = computed(() => error.value ? mapFetchError(error.value).message : "");
		/** ارتفاع البانر العريض حسب حجم الشاشة. */
		const { width: viewportWidth } = useDisplay();
		const wideBannerHeight = computed(() => {
			const width = viewportWidth.value;
			return width >= 1280 ? 200 : width >= 768 ? 160 : 120;
		});
		function sectionSubtitle(section) {
			const contentSubtitle = section.content?.subtitle;
			if (typeof contentSubtitle === "string" && contentSubtitle.trim()) return contentSubtitle;
			return DEFAULT_SUBTITLES[section.type] ?? "";
		}
		function sectionSubtitleOf(section) {
			return section ? sectionSubtitle(section) : void 0;
		}
		const SECTION_MORE_LINKS = {
			categories: "/categories",
			featured_stores: "/stores",
			popular_products: "/products",
			offers: "/products?sort=offers",
			new_products: "/products?sort=newest",
			best_sellers: "/best-sellers",
			recommended: "/products"
		};
		function sectionMoreLink(type) {
			return SECTION_MORE_LINKS[type];
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_LoadingOverlay = LoadingOverlay_default;
			const _component_HomeHero = HomeHero_default;
			const _component_PromoStripBar = PromoStripBar_default;
			const _component_HomeCategoryStrip = HomeCategoryStrip_default;
			const _component_HomeCtaCards = HomeCtaCards_default;
			const _component_HomeInfluencersRow = HomeInfluencersRow_default;
			const _component_HomeStoresGrid = HomeStoresGrid_default;
			const _component_HomeFeatures = HomeFeatures_default;
			const _component_HomeDealsBanner = HomeDealsBanner_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_HomeDealsSection = HomeDealsSection_default;
			const _component_HomeBestSellers = HomeBestSellers_default;
			const _component_HomeCampaignsRow = HomeCampaignsRow_default;
			const _component_HomeWideBanner = HomeWideBanner_default;
			const _component_HomeProductShelf = HomeProductShelf_default;
			const _component_HomeBrandsRow = HomeBrandsRow_default;
			const _component_HomeSectionBox = HomeSectionBox_default;
			const _component_HorizontalScroller = HorizontalScroller_default;
			const _component_ProductCard = ProductCard_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-home" }, _attrs))} data-v-b51feebb>`);
			_push(ssrRenderComponent(_component_LoadingOverlay, {
				loading: unref(showBannerLoader),
				label: "جارٍ تحميل الصفحة الرئيسية…"
			}, null, _parent));
			_push(ssrRenderComponent(_component_HomeHero, {
				banners: unref(heroBanners),
				"can-become-merchant": unref(canBecomeMerchant)
			}, null, _parent));
			_push(ssrRenderComponent(_component_PromoStripBar, { strips: unref(homeStore).promoStrips }, null, _parent));
			_push(`<div class="shk-page home-cat-strip-wrap" data-v-b51feebb>`);
			_push(ssrRenderComponent(_component_HomeCategoryStrip, {
				categories: unref(quickCategories),
				title: unref(categoriesTitle),
				subtitle: unref(categoriesSubtitle)
			}, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_component_HomeCtaCards, null, null, _parent));
			_push(ssrRenderComponent(_component_HomeInfluencersRow, null, null, _parent));
			if (unref(featuredStores).length) _push(ssrRenderComponent(_component_HomeStoresGrid, {
				stores: unref(featuredStores),
				title: unref(featuredStoresTitle),
				subtitle: sectionSubtitleOf(unref(featuredStoresSection)),
				to: sectionMoreLink("featured_stores")
			}, null, _parent));
			else _push(`<!---->`);
			if (unref(features).length) _push(ssrRenderComponent(_component_HomeFeatures, {
				features: unref(features),
				title: unref(featuresTitle),
				subtitle: unref(featuresSubtitle)
			}, null, _parent));
			else _push(`<!---->`);
			_push(ssrRenderComponent(_component_HomeDealsBanner, {
				title: unref(dealsTitle),
				subtitle: unref(dealsSubtitle),
				image: unref(dealsBannerImage)
			}, null, _parent));
			if (unref(pending) && !unref(sections).length) {
				_push(`<section class="section-block shk-page" data-v-b51feebb><!--[-->`);
				ssrRenderList(3, (n) => {
					_push(`<div class="section-block" data-v-b51feebb>`);
					_push(ssrRenderComponent(_component_BaseSkeleton, {
						type: "list",
						lines: 1
					}, null, _parent));
					_push(`<div class="d-flex flex-wrap gap-3" data-v-b51feebb><!--[-->`);
					ssrRenderList(4, (m) => {
						_push(ssrRenderComponent(_component_BaseSkeleton, {
							key: m,
							type: "card",
							class: "skeleton-item"
						}, null, _parent));
					});
					_push(`<!--]--></div></div>`);
				});
				_push(`<!--]--></section>`);
			} else if (unref(error)) {
				_push(`<section class="section-block shk-page" data-v-b51feebb>`);
				_push(ssrRenderComponent(_component_BaseErrorState, {
					code: unref(errorCode),
					title: "تعذّر تحميل الصفحة الرئيسية",
					description: unref(errorMessage),
					onRetry: unref(refresh)
				}, null, _parent));
				_push(`</section>`);
			} else if (!unref(sections).length) {
				_push(`<section class="section-block shk-page" data-v-b51feebb>`);
				_push(ssrRenderComponent(_component_BaseEmptyState, {
					icon: "mdi-view-dashboard-outline",
					title: "لا توجد أقسام بعد",
					text: "ستظهر أقسام الصفحة الرئيسية هنا بمجرد إعدادها من لوحة الإدارة."
				}, null, _parent));
				_push(`</section>`);
			} else {
				_push(`<!--[-->`);
				if (unref(dealsProducts).length) _push(ssrRenderComponent(_component_HomeDealsSection, {
					products: unref(dealsProducts),
					title: unref(dealsTitle),
					subtitle: unref(dealsSubtitle),
					to: sectionMoreLink("offers")
				}, null, _parent));
				else _push(`<!---->`);
				if (unref(bestSellersSection)) _push(ssrRenderComponent(_component_HomeBestSellers, {
					products: unref(bestSellersProducts),
					title: unref(bestSellersTitle),
					subtitle: sectionSubtitleOf(unref(bestSellersSection)),
					to: sectionMoreLink(unref(bestSellersSection)?.type ?? "best_sellers")
				}, null, _parent));
				else _push(`<!---->`);
				_push(ssrRenderComponent(_component_HomeCampaignsRow, null, null, _parent));
				_push(ssrRenderComponent(_component_HomeWideBanner, {
					banners: unref(wideBanners),
					height: unref(wideBannerHeight)
				}, null, _parent));
				if (unref(newArrivalsProducts).length) _push(ssrRenderComponent(_component_HomeProductShelf, {
					products: unref(newArrivalsProducts),
					title: "وصل حديثًا",
					subtitle: unref(newArrivalsSubtitle),
					to: "/products?sort=newest",
					badge: "جديد",
					"badge-tone": "accent"
				}, null, _parent));
				else _push(`<!---->`);
				if (unref(selectionsProducts).length) _push(ssrRenderComponent(_component_HomeProductShelf, {
					products: unref(selectionsProducts),
					title: unref(selectionsTitle),
					subtitle: unref(selectionsSubtitle),
					to: unref(selectionsMoreLink)
				}, null, _parent));
				else _push(`<!---->`);
				_push(ssrRenderComponent(_component_HomeBrandsRow, { brands: unref(homeStore).brands }, null, _parent));
				_push(`<!--[-->`);
				ssrRenderList(unref(fallbackSections), (section) => {
					_push(ssrRenderComponent(_component_HomeSectionBox, {
						key: section.slug,
						title: section.title,
						subtitle: sectionSubtitle(section),
						to: sectionMoreLink(section.type),
						label: "عرض المزيد"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(_component_HorizontalScroller, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<!--[-->`);
										ssrRenderList(unref(productListFromSection)(section), (product, index) => {
											_push(`<div class="home-box-item" data-aos="zoom-in"${ssrRenderAttr("data-aos-delay", index * 100)} data-v-b51feebb${_scopeId}>`);
											_push(ssrRenderComponent(_component_ProductCard, { product }, null, _parent, _scopeId));
											_push(`</div>`);
										});
										_push(`<!--]-->`);
									} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(productListFromSection)(section), (product, index) => {
										return openBlock(), createBlock("div", {
											key: product.public_id || product.id,
											class: "home-box-item",
											"data-aos": "zoom-in",
											"data-aos-delay": index * 100
										}, [createVNode(_component_ProductCard, { product }, null, 8, ["product"])], 8, ["data-aos-delay"]);
									}), 128))];
								}),
								_: 2
							}, _parent, _scopeId));
							else return [createVNode(_component_HorizontalScroller, null, {
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(productListFromSection)(section), (product, index) => {
									return openBlock(), createBlock("div", {
										key: product.public_id || product.id,
										class: "home-box-item",
										"data-aos": "zoom-in",
										"data-aos-delay": index * 100
									}, [createVNode(_component_ProductCard, { product }, null, 8, ["product"])], 8, ["data-aos-delay"]);
								}), 128))]),
								_: 2
							}, 1024)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var pages_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b51feebb"]]);

export { pages_default as default };
//# sourceMappingURL=pages-C73Yh8X5.mjs.map
