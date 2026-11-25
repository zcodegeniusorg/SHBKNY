import { aF as useSeoMeta$1, A as useRuntimeConfig, u as useHead$1, a as useRoute, b as useRouter, aG as useAsyncData } from '../virtual/entry.mjs';
import { a as api } from './http-CY3k4che.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { i as isAdminRole } from './admin-access-DCHDyI_R.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { c as absoluteUrl } from './seo-BCZKG3QB.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { a as VCardText } from './VCard-DcnrgeKe.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { f as formatNumber } from './numbers-AL1AitRH.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { a as countryTitle } from './countries-Cfq1Dqlu.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { F as FilterRailLayout_default } from './FilterRailLayout-CT6QXMvS.mjs';
import { defineComponent, computed, ref, withAsyncContext, unref, withCtx, createVNode, createTextVNode, openBlock, createBlock, Fragment, renderList, isRef, toDisplayString, createCommentVNode, withKeys, mergeProps, withModifiers, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderList, ssrRenderStyle, ssrRenderAttr } from 'vue/server-renderer';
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
import './tag-1e3wh9iN.mjs';
import './density-DwNrJ-q5.mjs';
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './transitions-B-gL5Oud.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './VSelect-u-UCs2f0.mjs';
import './VList-Cl9exoxr.mjs';
import './VDivider-BADHi5Jd.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/utils/plural.ts
var rules = new Intl.PluralRules("ar");
function formatCount(count, kind) {
	const forms = kind === "product" ? {
		one: "منتج واحد",
		two: "منتجان",
		few: "منتجات",
		many: "منتجًا",
		other: "منتج"
	} : {
		one: "متابع واحد",
		two: "متابعان",
		few: "متابعين",
		many: "متابعًا",
		other: "متابع"
	};
	const category = rules.select(count);
	if (category === "one" || category === "two") return forms[category];
	return `${formatNumber(count)} ${category === "few" || category === "many" ? forms[category] : forms.other}`;
}
//#endregion
//#region app/components/feature/StoreCard.vue?vue&type=script&setup=true&lang.ts
var StoreCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreCard",
	__ssrInlineRender: true,
	props: {
		store: {},
		viewMode: { default: "grid" }
	},
	setup(__props) {
		const props = __props;
		const locationLabel = computed(() => {
			if (props.store.region && props.store.country) return `${props.store.region}، ${countryTitle(props.store.country)}`;
			return countryTitle(props.store.country ?? null) || props.store.region || "غير محدد";
		});
		const assetUrl = useAssetUrl();
		const coverSrc = computed(() => props.store.cover_url || props.store.logo_url || assetUrl(props.store.cover_path) || assetUrl(props.store.logo_path) || "/images/placeholders/store-cover.svg");
		const logoSrc = computed(() => props.store.logo_url || assetUrl(props.store.logo_path));
		function promoterAvatar(promoter) {
			return assetUrl(promoter.avatar) || void 0;
		}
		function onAvatarError(e) {
			const img = e.target;
			img.style.display = "none";
			const fallback = img.nextElementSibling;
			if (fallback) fallback.style.display = "inline-flex";
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(BaseCard_default, mergeProps({
				class: ["store-card d-flex flex-column", [__props.viewMode === "list" ? "flex-sm-row" : ""]],
				to: `/stores/${__props.store.slug}`
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="${ssrRenderClass([[__props.viewMode === "list" ? "list-cover" : ""], "store-cover-container"])}" data-v-678a3f9c${_scopeId}>`);
						_push(ssrRenderComponent(VImg, {
							src: coverSrc.value,
							cover: "",
							loading: "lazy",
							class: "store-cover",
							height: "120"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(VAvatar, {
							class: ["store-logo bg-surface", [__props.viewMode === "list" ? "logo-list" : "logo-grid"]],
							size: "48"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									if (logoSrc.value) _push(ssrRenderComponent(VImg, {
										src: logoSrc.value,
										loading: "lazy"
									}, null, _parent, _scopeId));
									else _push(ssrRenderComponent(VIcon, {
										size: "32",
										class: "text-slate-600"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`mdi-store-outline`);
											else return [createTextVNode("mdi-store-outline")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [logoSrc.value ? (openBlock(), createBlock(VImg, {
									key: 0,
									src: logoSrc.value,
									loading: "lazy"
								}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
									key: 1,
									size: "32",
									class: "text-slate-600"
								}, {
									default: withCtx(() => [createTextVNode("mdi-store-outline")]),
									_: 1
								}))];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
						_push(ssrRenderComponent(VCardText, { class: ["d-flex flex-column flex-grow-1", [__props.viewMode === "grid" ? "pt-8" : "pa-4"]] }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="d-flex justify-space-between align-start mb-1" data-v-678a3f9c${_scopeId}><div class="flex-grow-1 min-w-0 pr-12" data-v-678a3f9c${_scopeId}><div class="text-h6 font-weight-bold text-ink mb-1 line-clamp-1" data-v-678a3f9c${_scopeId}>${ssrInterpolate(__props.store.name)}</div><div class="text-caption text-slate-500 d-flex align-center" data-v-678a3f9c${_scopeId}>`);
									_push(ssrRenderComponent(VIcon, {
										size: "14",
										class: "me-1"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`mdi-map-marker-outline`);
											else return [createTextVNode("mdi-map-marker-outline")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(` ${ssrInterpolate(locationLabel.value)}</div></div></div><p class="text-body-2 text-slate-600 my-3 flex-grow-1 line-clamp-2" data-v-678a3f9c${_scopeId}>${ssrInterpolate(__props.store.description || "لا يوجد وصف متاح لهذا المتجر.")}</p>`);
									if (__props.store.promoters && __props.store.promoters.length > 0) {
										_push(`<div class="d-flex align-center mt-3 pt-3 border-t" style="${ssrRenderStyle({ "min-height": "45px" })}" data-v-678a3f9c${_scopeId}><span class="text-caption text-slate-500 me-2" style="${ssrRenderStyle({ "font-size": "10px !important" })}" data-v-678a3f9c${_scopeId}>ينصح به:</span><div class="d-flex align-center flex-wrap ga-1" data-v-678a3f9c${_scopeId}><!--[-->`);
										ssrRenderList(__props.store.promoters.slice(0, 3), (promoter, idx) => {
											_push(`<div class="promoter-avatar-wrap"${ssrRenderAttr("title", promoter.display_name)} data-v-678a3f9c${_scopeId}>`);
											if (promoterAvatar(promoter)) _push(`<img${ssrRenderAttr("src", promoterAvatar(promoter))} class="promoter-avatar-img" loading="lazy"${ssrRenderAttr("alt", promoter.display_name)} data-v-678a3f9c${_scopeId}>`);
											else {
												_push(`<span class="promoter-avatar-fallback" data-v-678a3f9c${_scopeId}>`);
												_push(ssrRenderComponent(VIcon, { size: "12" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`mdi-account`);
														else return [createTextVNode("mdi-account")];
													}),
													_: 2
												}, _parent, _scopeId));
												_push(`</span>`);
											}
											_push(`</div>`);
										});
										_push(`<!--]-->`);
										if (__props.store.promoters.length > 3) _push(`<div class="text-caption text-primary ms-1" style="${ssrRenderStyle({ "font-size": "10px !important" })}" data-v-678a3f9c${_scopeId}> +${ssrInterpolate(__props.store.promoters.length - 3)}</div>`);
										else _push(`<!---->`);
										_push(`</div></div>`);
									} else _push(`<!---->`);
									_push(`<div class="store-stats-pills mt-auto pt-4 border-t d-flex flex-wrap gap-2" data-v-678a3f9c${_scopeId}>`);
									if (__props.store.products_count) {
										_push(`<div class="stat-pill" data-v-678a3f9c${_scopeId}>`);
										_push(ssrRenderComponent(VIcon, {
											size: "14",
											color: "primary",
											class: "me-1"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`mdi-package-variant-closed`);
												else return [createTextVNode("mdi-package-variant-closed")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<span class="stat-val" data-v-678a3f9c${_scopeId}>${ssrInterpolate(unref(formatCount)(__props.store.products_count, "product"))}</span></div>`);
									} else _push(`<!---->`);
									if (__props.store.followers_count) {
										_push(`<div class="stat-pill" data-v-678a3f9c${_scopeId}>`);
										_push(ssrRenderComponent(VIcon, {
											size: "14",
											color: "accent",
											class: "me-1"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`mdi-account-group-outline`);
												else return [createTextVNode("mdi-account-group-outline")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<span class="stat-val" data-v-678a3f9c${_scopeId}>${ssrInterpolate(unref(formatCount)(__props.store.followers_count, "follower"))}</span></div>`);
									} else _push(`<!---->`);
									_push(`<div class="stat-pill ms-auto bg-warning-light" data-v-678a3f9c${_scopeId}>`);
									_push(ssrRenderComponent(VIcon, {
										size: "14",
										color: "warning",
										class: "me-1"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`mdi-star`);
											else return [createTextVNode("mdi-star")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`<span class="stat-val font-weight-bold" data-v-678a3f9c${_scopeId}>${ssrInterpolate(__props.store.rating ?? "جديد")}</span></div></div>`);
								} else return [
									createVNode("div", { class: "d-flex justify-space-between align-start mb-1" }, [createVNode("div", { class: "flex-grow-1 min-w-0 pr-12" }, [createVNode("div", { class: "text-h6 font-weight-bold text-ink mb-1 line-clamp-1" }, toDisplayString(__props.store.name), 1), createVNode("div", { class: "text-caption text-slate-500 d-flex align-center" }, [createVNode(VIcon, {
										size: "14",
										class: "me-1"
									}, {
										default: withCtx(() => [createTextVNode("mdi-map-marker-outline")]),
										_: 1
									}), createTextVNode(" " + toDisplayString(locationLabel.value), 1)])])]),
									createVNode("p", { class: "text-body-2 text-slate-600 my-3 flex-grow-1 line-clamp-2" }, toDisplayString(__props.store.description || "لا يوجد وصف متاح لهذا المتجر."), 1),
									__props.store.promoters && __props.store.promoters.length > 0 ? (openBlock(), createBlock("div", {
										key: 0,
										class: "d-flex align-center mt-3 pt-3 border-t",
										style: { "min-height": "45px" }
									}, [createVNode("span", {
										class: "text-caption text-slate-500 me-2",
										style: { "font-size": "10px !important" }
									}, "ينصح به:"), createVNode("div", { class: "d-flex align-center flex-wrap ga-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(__props.store.promoters.slice(0, 3), (promoter, idx) => {
										return openBlock(), createBlock("div", {
											key: idx,
											class: "promoter-avatar-wrap",
											title: promoter.display_name,
											onClick: withModifiers(($event) => _ctx.$router.push(`/${promoter.username}`), ["prevent", "stop"])
										}, [promoterAvatar(promoter) ? (openBlock(), createBlock("img", {
											key: 0,
											src: promoterAvatar(promoter),
											class: "promoter-avatar-img",
											loading: "lazy",
											alt: promoter.display_name,
											onError: onAvatarError
										}, null, 40, ["src", "alt"])) : (openBlock(), createBlock("span", {
											key: 1,
											class: "promoter-avatar-fallback"
										}, [createVNode(VIcon, { size: "12" }, {
											default: withCtx(() => [createTextVNode("mdi-account")]),
											_: 1
										})]))], 8, ["title", "onClick"]);
									}), 128)), __props.store.promoters.length > 3 ? (openBlock(), createBlock("div", {
										key: 0,
										class: "text-caption text-primary ms-1",
										style: { "font-size": "10px !important" }
									}, " +" + toDisplayString(__props.store.promoters.length - 3), 1)) : createCommentVNode("", true)])])) : createCommentVNode("", true),
									createVNode("div", { class: "store-stats-pills mt-auto pt-4 border-t d-flex flex-wrap gap-2" }, [
										__props.store.products_count ? (openBlock(), createBlock("div", {
											key: 0,
											class: "stat-pill"
										}, [createVNode(VIcon, {
											size: "14",
											color: "primary",
											class: "me-1"
										}, {
											default: withCtx(() => [createTextVNode("mdi-package-variant-closed")]),
											_: 1
										}), createVNode("span", { class: "stat-val" }, toDisplayString(unref(formatCount)(__props.store.products_count, "product")), 1)])) : createCommentVNode("", true),
										__props.store.followers_count ? (openBlock(), createBlock("div", {
											key: 1,
											class: "stat-pill"
										}, [createVNode(VIcon, {
											size: "14",
											color: "accent",
											class: "me-1"
										}, {
											default: withCtx(() => [createTextVNode("mdi-account-group-outline")]),
											_: 1
										}), createVNode("span", { class: "stat-val" }, toDisplayString(unref(formatCount)(__props.store.followers_count, "follower")), 1)])) : createCommentVNode("", true),
										createVNode("div", { class: "stat-pill ms-auto bg-warning-light" }, [createVNode(VIcon, {
											size: "14",
											color: "warning",
											class: "me-1"
										}, {
											default: withCtx(() => [createTextVNode("mdi-star")]),
											_: 1
										}), createVNode("span", { class: "stat-val font-weight-bold" }, toDisplayString(__props.store.rating ?? "جديد"), 1)])
									])
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode("div", { class: ["store-cover-container", [__props.viewMode === "list" ? "list-cover" : ""]] }, [createVNode(VImg, {
						src: coverSrc.value,
						cover: "",
						loading: "lazy",
						class: "store-cover",
						height: "120"
					}, null, 8, ["src"]), createVNode(VAvatar, {
						class: ["store-logo bg-surface", [__props.viewMode === "list" ? "logo-list" : "logo-grid"]],
						size: "48"
					}, {
						default: withCtx(() => [logoSrc.value ? (openBlock(), createBlock(VImg, {
							key: 0,
							src: logoSrc.value,
							loading: "lazy"
						}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
							key: 1,
							size: "32",
							class: "text-slate-600"
						}, {
							default: withCtx(() => [createTextVNode("mdi-store-outline")]),
							_: 1
						}))]),
						_: 1
					}, 8, ["class"])], 2), createVNode(VCardText, { class: ["d-flex flex-column flex-grow-1", [__props.viewMode === "grid" ? "pt-8" : "pa-4"]] }, {
						default: withCtx(() => [
							createVNode("div", { class: "d-flex justify-space-between align-start mb-1" }, [createVNode("div", { class: "flex-grow-1 min-w-0 pr-12" }, [createVNode("div", { class: "text-h6 font-weight-bold text-ink mb-1 line-clamp-1" }, toDisplayString(__props.store.name), 1), createVNode("div", { class: "text-caption text-slate-500 d-flex align-center" }, [createVNode(VIcon, {
								size: "14",
								class: "me-1"
							}, {
								default: withCtx(() => [createTextVNode("mdi-map-marker-outline")]),
								_: 1
							}), createTextVNode(" " + toDisplayString(locationLabel.value), 1)])])]),
							createVNode("p", { class: "text-body-2 text-slate-600 my-3 flex-grow-1 line-clamp-2" }, toDisplayString(__props.store.description || "لا يوجد وصف متاح لهذا المتجر."), 1),
							__props.store.promoters && __props.store.promoters.length > 0 ? (openBlock(), createBlock("div", {
								key: 0,
								class: "d-flex align-center mt-3 pt-3 border-t",
								style: { "min-height": "45px" }
							}, [createVNode("span", {
								class: "text-caption text-slate-500 me-2",
								style: { "font-size": "10px !important" }
							}, "ينصح به:"), createVNode("div", { class: "d-flex align-center flex-wrap ga-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(__props.store.promoters.slice(0, 3), (promoter, idx) => {
								return openBlock(), createBlock("div", {
									key: idx,
									class: "promoter-avatar-wrap",
									title: promoter.display_name,
									onClick: withModifiers(($event) => _ctx.$router.push(`/${promoter.username}`), ["prevent", "stop"])
								}, [promoterAvatar(promoter) ? (openBlock(), createBlock("img", {
									key: 0,
									src: promoterAvatar(promoter),
									class: "promoter-avatar-img",
									loading: "lazy",
									alt: promoter.display_name,
									onError: onAvatarError
								}, null, 40, ["src", "alt"])) : (openBlock(), createBlock("span", {
									key: 1,
									class: "promoter-avatar-fallback"
								}, [createVNode(VIcon, { size: "12" }, {
									default: withCtx(() => [createTextVNode("mdi-account")]),
									_: 1
								})]))], 8, ["title", "onClick"]);
							}), 128)), __props.store.promoters.length > 3 ? (openBlock(), createBlock("div", {
								key: 0,
								class: "text-caption text-primary ms-1",
								style: { "font-size": "10px !important" }
							}, " +" + toDisplayString(__props.store.promoters.length - 3), 1)) : createCommentVNode("", true)])])) : createCommentVNode("", true),
							createVNode("div", { class: "store-stats-pills mt-auto pt-4 border-t d-flex flex-wrap gap-2" }, [
								__props.store.products_count ? (openBlock(), createBlock("div", {
									key: 0,
									class: "stat-pill"
								}, [createVNode(VIcon, {
									size: "14",
									color: "primary",
									class: "me-1"
								}, {
									default: withCtx(() => [createTextVNode("mdi-package-variant-closed")]),
									_: 1
								}), createVNode("span", { class: "stat-val" }, toDisplayString(unref(formatCount)(__props.store.products_count, "product")), 1)])) : createCommentVNode("", true),
								__props.store.followers_count ? (openBlock(), createBlock("div", {
									key: 1,
									class: "stat-pill"
								}, [createVNode(VIcon, {
									size: "14",
									color: "accent",
									class: "me-1"
								}, {
									default: withCtx(() => [createTextVNode("mdi-account-group-outline")]),
									_: 1
								}), createVNode("span", { class: "stat-val" }, toDisplayString(unref(formatCount)(__props.store.followers_count, "follower")), 1)])) : createCommentVNode("", true),
								createVNode("div", { class: "stat-pill ms-auto bg-warning-light" }, [createVNode(VIcon, {
									size: "14",
									color: "warning",
									class: "me-1"
								}, {
									default: withCtx(() => [createTextVNode("mdi-star")]),
									_: 1
								}), createVNode("span", { class: "stat-val font-weight-bold" }, toDisplayString(__props.store.rating ?? "جديد"), 1)])
							])
						]),
						_: 1
					}, 8, ["class"])];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/feature/StoreCard.vue
var _sfc_setup$1 = StoreCard_vue_vue_type_script_setup_true_lang_default.setup;
StoreCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/StoreCard.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var StoreCard_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(StoreCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-678a3f9c"]]), { __name: "StoreCard" });
//#endregion
//#region app/pages/stores/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		useSeoMeta$1({
			title: "المتاجر | SHBKNY",
			description: "تصفح المتاجر واكتشف أحدث المنتجات.",
			ogTitle: "المتاجر | SHBKNY",
			ogDescription: "تصفح المتاجر واكتشف أحدث المنتجات على منصة شبكني.",
			ogType: "website"
		});
		const siteUrl = useRuntimeConfig().public.siteUrl;
		useHead$1({ link: () => [{
			rel: "canonical",
			href: absoluteUrl("/stores", siteUrl)
		}] });
		const route = useRoute();
		const router = useRouter();
		const authStore = useAuthStore();
		const canBecomeMerchant = computed(() => !authStore.user || !isAdminRole(authStore.user.role) && authStore.user.role !== "store");
		const viewMode = ref("grid");
		const page = ref(Number(route.query.page) || 1);
		const filters = ref({
			search: route.query.search || "",
			country: route.query.country || null,
			sort: route.query.sort || "latest"
		});
		const sortOptions = [
			{
				title: "الأحدث أولاً",
				value: "latest"
			},
			{
				title: "الأقدم أولاً",
				value: "oldest"
			},
			{
				title: "الأكثر منتجات",
				value: "most_products"
			}
		];
		const countryOptions = [
			{
				title: "السعودية",
				value: "السعودية"
			},
			{
				title: "الإمارات",
				value: "الإمارات"
			},
			{
				title: "الكويت",
				value: "الكويت"
			},
			{
				title: "مصر",
				value: "مصر"
			}
		];
		const hasActiveFilters = computed(() => {
			return !!filters.value.search || !!filters.value.country || filters.value.sort !== "latest";
		});
		const { data, status, error, refresh } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("stores", async () => {
			const params = new URLSearchParams({
				page: String(page.value),
				per_page: "12"
			});
			if (filters.value.search) params.set("search", filters.value.search);
			if (filters.value.country) params.set("country", filters.value.country);
			if (filters.value.sort) params.set("sort", filters.value.sort);
			return await api(`/api/v1/stores?${params.toString()}`);
		}, {
			lazy: true,
			watch: [page]
		})), __temp = await __temp, __restore(), __temp);
		const stores = computed(() => data.value?.data || []);
		const meta = computed(() => data.value?.meta?.pagination || null);
		function applyFilters() {
			if (page.value !== 1) page.value = 1;
			const query = { page: String(page.value) };
			if (filters.value.search) query.search = filters.value.search;
			if (filters.value.country) query.country = filters.value.country;
			if (filters.value.sort !== "latest") query.sort = filters.value.sort;
			router.push({ query });
			refresh();
		}
		function resetFilters() {
			filters.value = {
				search: "",
				country: null,
				sort: "latest"
			};
			applyFilters();
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_FilterRailLayout = FilterRailLayout_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseSelect = BaseSelect_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-3cf08593><section class="stores-hero mb-8 shk-hero" data-v-3cf08593><div class="stores-hero-inner shk-hero-inner" data-aos="fade-down" data-aos-duration="800" data-v-3cf08593><div class="stores-hero-badge mb-3" data-v-3cf08593>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-storefront-outline",
				size: "15",
				class: "me-1"
			}, null, _parent));
			_push(` متاجر موثوقة </div><h1 class="stores-hero-title mb-2" data-v-3cf08593>اكتشف المتاجر</h1><p class="stores-hero-sub mb-0" data-v-3cf08593> تصفّح أفضل المتاجر والماركات في مكان واحد — المتاجر الموثوقة فقط. </p>`);
			if (unref(canBecomeMerchant)) {
				_push(`<div class="stores-hero-actions mt-5" data-v-3cf08593>`);
				_push(ssrRenderComponent(VBtn, {
					color: "accent",
					size: "x-large",
					rounded: "lg",
					class: "hero-btn-primary",
					elevation: "0",
					to: "/store/create"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(VIcon, {
								icon: "mdi-storefront-plus-outline",
								class: "me-2"
							}, null, _parent, _scopeId));
							_push(` افتح متجرك على شبكني `);
						} else return [createVNode(VIcon, {
							icon: "mdi-storefront-plus-outline",
							class: "me-2"
						}), createTextVNode(" افتح متجرك على شبكني ")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div></section>`);
			_push(ssrRenderComponent(_component_FilterRailLayout, null, {
				rail: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_BaseCard, {
						class: "pa-4 filter-sidebar",
						"data-aos": "fade-up"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between mb-4" data-v-3cf08593${_scopeId}><span class="text-h6 font-weight-bold" data-v-3cf08593${_scopeId}>تصفية النتائج</span>`);
								if (unref(hasActiveFilters)) _push(ssrRenderComponent(_component_BaseButton, {
									label: "إعادة ضبط",
									variant: "ghost",
									size: "small",
									color: "primary",
									onClick: resetFilters
								}, null, _parent, _scopeId));
								else _push(`<!---->`);
								_push(`</div>`);
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: unref(filters).search,
									"onUpdate:modelValue": ($event) => unref(filters).search = $event,
									placeholder: "ابحث عن متجر...",
									"prepend-inner-icon": "mdi-magnify",
									variant: "outlined",
									class: "mb-6",
									"hide-details": "",
									onKeyup: applyFilters
								}, null, _parent, _scopeId));
								_push(`<div class="mb-6" data-v-3cf08593${_scopeId}><div class="text-subtitle-2 font-weight-bold mb-3" data-v-3cf08593${_scopeId}>الدولة</div>`);
								_push(ssrRenderComponent(_component_BaseSelect, {
									modelValue: unref(filters).country,
									"onUpdate:modelValue": [($event) => unref(filters).country = $event, applyFilters],
									items: countryOptions,
									itemTitle: "title",
									itemValue: "value",
									placeholder: "اختر الدولة",
									variant: "outlined",
									density: "compact",
									"hide-details": "",
									clearable: ""
								}, null, _parent, _scopeId));
								_push(`</div>`);
								_push(ssrRenderComponent(_component_BaseButton, {
									label: "تطبيق الفلاتر",
									block: "",
									color: "primary",
									onClick: applyFilters
								}, null, _parent, _scopeId));
							} else return [
								createVNode("div", { class: "d-flex align-center justify-space-between mb-4" }, [createVNode("span", { class: "text-h6 font-weight-bold" }, "تصفية النتائج"), unref(hasActiveFilters) ? (openBlock(), createBlock(_component_BaseButton, {
									key: 0,
									label: "إعادة ضبط",
									variant: "ghost",
									size: "small",
									color: "primary",
									onClick: resetFilters
								})) : createCommentVNode("", true)]),
								createVNode(_component_BaseTextField, {
									modelValue: unref(filters).search,
									"onUpdate:modelValue": ($event) => unref(filters).search = $event,
									placeholder: "ابحث عن متجر...",
									"prepend-inner-icon": "mdi-magnify",
									variant: "outlined",
									class: "mb-6",
									"hide-details": "",
									onKeyup: withKeys(applyFilters, ["enter"])
								}, null, 8, ["modelValue", "onUpdate:modelValue"]),
								createVNode("div", { class: "mb-6" }, [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-3" }, "الدولة"), createVNode(_component_BaseSelect, {
									modelValue: unref(filters).country,
									"onUpdate:modelValue": [($event) => unref(filters).country = $event, applyFilters],
									items: countryOptions,
									itemTitle: "title",
									itemValue: "value",
									placeholder: "اختر الدولة",
									variant: "outlined",
									density: "compact",
									"hide-details": "",
									clearable: ""
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode(_component_BaseButton, {
									label: "تطبيق الفلاتر",
									block: "",
									color: "primary",
									onClick: applyFilters
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(_component_BaseCard, {
						class: "pa-4 filter-sidebar",
						"data-aos": "fade-up"
					}, {
						default: withCtx(() => [
							createVNode("div", { class: "d-flex align-center justify-space-between mb-4" }, [createVNode("span", { class: "text-h6 font-weight-bold" }, "تصفية النتائج"), unref(hasActiveFilters) ? (openBlock(), createBlock(_component_BaseButton, {
								key: 0,
								label: "إعادة ضبط",
								variant: "ghost",
								size: "small",
								color: "primary",
								onClick: resetFilters
							})) : createCommentVNode("", true)]),
							createVNode(_component_BaseTextField, {
								modelValue: unref(filters).search,
								"onUpdate:modelValue": ($event) => unref(filters).search = $event,
								placeholder: "ابحث عن متجر...",
								"prepend-inner-icon": "mdi-magnify",
								variant: "outlined",
								class: "mb-6",
								"hide-details": "",
								onKeyup: withKeys(applyFilters, ["enter"])
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode("div", { class: "mb-6" }, [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-3" }, "الدولة"), createVNode(_component_BaseSelect, {
								modelValue: unref(filters).country,
								"onUpdate:modelValue": [($event) => unref(filters).country = $event, applyFilters],
								items: countryOptions,
								itemTitle: "title",
								itemValue: "value",
								placeholder: "اختر الدولة",
								variant: "outlined",
								density: "compact",
								"hide-details": "",
								clearable: ""
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode(_component_BaseButton, {
								label: "تطبيق الفلاتر",
								block: "",
								color: "primary",
								onClick: applyFilters
							})
						]),
						_: 1
					})];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="results-toolbar d-flex flex-wrap align-center justify-space-between pa-3 mb-6 gap-4" data-aos="fade-down" data-v-3cf08593${_scopeId}><div class="text-body-2 text-slate-600" data-v-3cf08593${_scopeId}> عرض <strong class="text-ink" data-v-3cf08593${_scopeId}>${ssrInterpolate(unref(meta)?.total || 0)}</strong> متجر </div><div class="d-flex align-center gap-4" data-v-3cf08593${_scopeId}>`);
						_push(ssrRenderComponent(_component_BaseSelect, {
							modelValue: unref(filters).sort,
							"onUpdate:modelValue": [($event) => unref(filters).sort = $event, applyFilters],
							items: sortOptions,
							itemTitle: "title",
							itemValue: "value",
							variant: "outlined",
							density: "compact",
							"hide-details": "",
							style: { width: "180px" }
						}, null, _parent, _scopeId));
						_push(`<div class="view-toggle d-flex align-center pa-1" data-v-3cf08593${_scopeId}><button type="button" class="${ssrRenderClass([{ "view-toggle-btn--active": unref(viewMode) === "grid" }, "view-toggle-btn"])}" data-v-3cf08593${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, { size: "20" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-view-grid-outline`);
								else return [createTextVNode("mdi-view-grid-outline")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</button><button type="button" class="${ssrRenderClass([{ "view-toggle-btn--active": unref(viewMode) === "list" }, "view-toggle-btn"])}" data-v-3cf08593${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, { size: "20" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-view-list-outline`);
								else return [createTextVNode("mdi-view-list-outline")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</button></div></div></div>`);
						if (unref(status) === "pending") _push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<!--[-->`);
									ssrRenderList(6, (i) => {
										_push(ssrRenderComponent(VCol, {
											key: i,
											cols: "12",
											sm: unref(viewMode) === "grid" ? 6 : 12,
											md: unref(viewMode) === "grid" ? 4 : 12
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseSkeleton, {
													type: "card",
													lines: 3
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseSkeleton, {
													type: "card",
													lines: 3
												})];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]-->`);
								} else return [(openBlock(), createBlock(Fragment, null, renderList(6, (i) => {
									return createVNode(VCol, {
										key: i,
										cols: "12",
										sm: unref(viewMode) === "grid" ? 6 : 12,
										md: unref(viewMode) === "grid" ? 4 : 12
									}, {
										default: withCtx(() => [createVNode(_component_BaseSkeleton, {
											type: "card",
											lines: 3
										})]),
										_: 1
									}, 8, ["sm", "md"]);
								}), 64))];
							}),
							_: 1
						}, _parent, _scopeId));
						else if (unref(error)) _push(ssrRenderComponent(_component_BaseErrorState, {
							title: "تعذّر تحميل المتاجر",
							description: unref(error).message,
							onRetry: unref(refresh),
							class: "my-8"
						}, null, _parent, _scopeId));
						else if (!unref(stores).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
							icon: "mdi-store-search-outline",
							title: "لا توجد نتائج",
							text: "لم نعثر على متاجر تطابق معايير البحث الخاصة بك."
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_BaseButton, {
									label: "مسح الفلاتر",
									variant: "outline",
									onClick: resetFilters
								}, null, _parent, _scopeId));
								else return [createVNode(_component_BaseButton, {
									label: "مسح الفلاتر",
									variant: "outline",
									onClick: resetFilters
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						else {
							_push(`<div data-v-3cf08593${_scopeId}>`);
							_push(ssrRenderComponent(VRow, {
								dense: unref(viewMode) === "list",
								class: "ga-4"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<!--[-->`);
										ssrRenderList(unref(stores), (store, index) => {
											_push(ssrRenderComponent(VCol, {
												key: store.id,
												cols: "12",
												sm: unref(viewMode) === "grid" ? 6 : 12,
												md: unref(viewMode) === "grid" ? 4 : 12,
												"data-aos": "fade-up",
												"data-aos-delay": index % 12 * 100
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(StoreCard_default, {
														store,
														"view-mode": unref(viewMode)
													}, null, _parent, _scopeId));
													else return [createVNode(StoreCard_default, {
														store,
														"view-mode": unref(viewMode)
													}, null, 8, ["store", "view-mode"])];
												}),
												_: 2
											}, _parent, _scopeId));
										});
										_push(`<!--]-->`);
									} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(stores), (store, index) => {
										return openBlock(), createBlock(VCol, {
											key: store.id,
											cols: "12",
											sm: unref(viewMode) === "grid" ? 6 : 12,
											md: unref(viewMode) === "grid" ? 4 : 12,
											"data-aos": "fade-up",
											"data-aos-delay": index % 12 * 100
										}, {
											default: withCtx(() => [createVNode(StoreCard_default, {
												store,
												"view-mode": unref(viewMode)
											}, null, 8, ["store", "view-mode"])]),
											_: 2
										}, 1032, [
											"sm",
											"md",
											"data-aos-delay"
										]);
									}), 128))];
								}),
								_: 1
							}, _parent, _scopeId));
							if (unref(meta) && unref(meta).last_page > 1) {
								_push(`<div class="d-flex justify-center mt-12 mb-6" data-v-3cf08593${_scopeId}>`);
								_push(ssrRenderComponent(VPagination, {
									modelValue: unref(page),
									"onUpdate:modelValue": [($event) => isRef(page) ? page.value = $event : null, applyFilters],
									length: unref(meta).last_page,
									"total-visible": 7,
									"active-color": "primary"
								}, null, _parent, _scopeId));
								_push(`</div>`);
							} else _push(`<!---->`);
							_push(`</div>`);
						}
					} else return [createVNode("div", {
						class: "results-toolbar d-flex flex-wrap align-center justify-space-between pa-3 mb-6 gap-4",
						"data-aos": "fade-down"
					}, [createVNode("div", { class: "text-body-2 text-slate-600" }, [
						createTextVNode(" عرض "),
						createVNode("strong", { class: "text-ink" }, toDisplayString(unref(meta)?.total || 0), 1),
						createTextVNode(" متجر ")
					]), createVNode("div", { class: "d-flex align-center gap-4" }, [createVNode(_component_BaseSelect, {
						modelValue: unref(filters).sort,
						"onUpdate:modelValue": [($event) => unref(filters).sort = $event, applyFilters],
						items: sortOptions,
						itemTitle: "title",
						itemValue: "value",
						variant: "outlined",
						density: "compact",
						"hide-details": "",
						style: { width: "180px" }
					}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode("div", { class: "view-toggle d-flex align-center pa-1" }, [createVNode("button", {
						type: "button",
						class: ["view-toggle-btn", { "view-toggle-btn--active": unref(viewMode) === "grid" }],
						onClick: ($event) => viewMode.value = "grid"
					}, [createVNode(VIcon, { size: "20" }, {
						default: withCtx(() => [createTextVNode("mdi-view-grid-outline")]),
						_: 1
					})], 10, ["onClick"]), createVNode("button", {
						type: "button",
						class: ["view-toggle-btn", { "view-toggle-btn--active": unref(viewMode) === "list" }],
						onClick: ($event) => viewMode.value = "list"
					}, [createVNode(VIcon, { size: "20" }, {
						default: withCtx(() => [createTextVNode("mdi-view-list-outline")]),
						_: 1
					})], 10, ["onClick"])])])]), unref(status) === "pending" ? (openBlock(), createBlock(VRow, { key: 0 }, {
						default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(6, (i) => {
							return createVNode(VCol, {
								key: i,
								cols: "12",
								sm: unref(viewMode) === "grid" ? 6 : 12,
								md: unref(viewMode) === "grid" ? 4 : 12
							}, {
								default: withCtx(() => [createVNode(_component_BaseSkeleton, {
									type: "card",
									lines: 3
								})]),
								_: 1
							}, 8, ["sm", "md"]);
						}), 64))]),
						_: 1
					})) : unref(error) ? (openBlock(), createBlock(_component_BaseErrorState, {
						key: 1,
						title: "تعذّر تحميل المتاجر",
						description: unref(error).message,
						onRetry: unref(refresh),
						class: "my-8"
					}, null, 8, ["description", "onRetry"])) : !unref(stores).length ? (openBlock(), createBlock(_component_BaseEmptyState, {
						key: 2,
						icon: "mdi-store-search-outline",
						title: "لا توجد نتائج",
						text: "لم نعثر على متاجر تطابق معايير البحث الخاصة بك."
					}, {
						default: withCtx(() => [createVNode(_component_BaseButton, {
							label: "مسح الفلاتر",
							variant: "outline",
							onClick: resetFilters
						})]),
						_: 1
					})) : (openBlock(), createBlock("div", { key: 3 }, [createVNode(VRow, {
						dense: unref(viewMode) === "list",
						class: "ga-4"
					}, {
						default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(stores), (store, index) => {
							return openBlock(), createBlock(VCol, {
								key: store.id,
								cols: "12",
								sm: unref(viewMode) === "grid" ? 6 : 12,
								md: unref(viewMode) === "grid" ? 4 : 12,
								"data-aos": "fade-up",
								"data-aos-delay": index % 12 * 100
							}, {
								default: withCtx(() => [createVNode(StoreCard_default, {
									store,
									"view-mode": unref(viewMode)
								}, null, 8, ["store", "view-mode"])]),
								_: 2
							}, 1032, [
								"sm",
								"md",
								"data-aos-delay"
							]);
						}), 128))]),
						_: 1
					}, 8, ["dense"]), unref(meta) && unref(meta).last_page > 1 ? (openBlock(), createBlock("div", {
						key: 0,
						class: "d-flex justify-center mt-12 mb-6"
					}, [createVNode(VPagination, {
						modelValue: unref(page),
						"onUpdate:modelValue": [($event) => isRef(page) ? page.value = $event : null, applyFilters],
						length: unref(meta).last_page,
						"total-visible": 7,
						"active-color": "primary"
					}, null, 8, [
						"modelValue",
						"onUpdate:modelValue",
						"length"
					])])) : createCommentVNode("", true)]))];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/stores/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/stores/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var stores_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3cf08593"]]);

export { stores_default as default };
//# sourceMappingURL=stores-Dk_0sYHs.mjs.map
