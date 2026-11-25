import { u as useHead$1, N as NuxtLink } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { defineComponent, ref, reactive, withCtx, createTextVNode, unref, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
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
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VCard-DcnrgeKe.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';

//#region app/pages/account/store/brands/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "علامات متجري التجارية — شبكني" });
		const brands = ref([]);
		const meta = ref(null);
		const loading = ref(false);
		const error = ref("");
		const alert = ref("");
		const alertType = ref("success");
		const actingKey = ref("");
		const filters = reactive({ search: "" });
		function acting(id) {
			return actingKey.value === String(id);
		}
		function setAlert(message, type) {
			alert.value = message;
			alertType.value = type;
		}
		async function load(page = 1) {
			loading.value = true;
			error.value = "";
			try {
				const params = new URLSearchParams({
					page: String(page),
					per_page: "12"
				});
				if (filters.search.trim()) params.set("search", filters.search.trim());
				const res = await api(`/api/v1/account/store/brands?${params.toString()}`);
				brands.value = res.data;
				meta.value = res.meta.pagination;
			} catch (err) {
				error.value = mapFetchError(err).message;
			} finally {
				loading.value = false;
			}
		}
		async function remove(brand) {
			actingKey.value = String(brand.id);
			try {
				await api(`/api/v1/account/store/brands/${brand.id}`, { method: "DELETE" });
				setAlert(`تم حذف العلامة «${brand.name}».`, "success");
				load();
			} catch (err) {
				setAlert(mapFetchError(err).message, "error");
			} finally {
				actingKey.value = "";
			}
		}
		async function copy(brand) {
			actingKey.value = String(brand.id);
			try {
				await api(`/api/v1/account/store/brands/${brand.id}/duplicate`, { method: "POST" });
				setAlert(`تم نسخ العلامة «${brand.name}» كمسودة.`, "success");
				load();
			} catch (err) {
				setAlert(mapFetchError(err).message, "error");
			} finally {
				actingKey.value = "";
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseButton = BaseButton_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseBadge = BaseBadge_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-51c99e9f><div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800" data-v-51c99e9f><div class="d-flex align-center ga-3" data-v-51c99e9f><div class="shk-section-icon" data-v-51c99e9f>`);
			_push(ssrRenderComponent(VIcon, { size: "22" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`mdi-tag-heart-outline`);
					else return [createTextVNode("mdi-tag-heart-outline")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div data-v-51c99e9f><div class="text-h6 font-weight-bold" data-v-51c99e9f>علامات متجري التجارية</div><p class="text-body-2 text-slate-600 mb-0" data-v-51c99e9f>العلامات التي تظهر في المنصة وفي صفحة متجرك.</p></div></div>`);
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "علامة جديدة",
				color: "primary",
				"prepend-icon": "mdi-plus",
				to: "/account/store/brands/new",
				"min-height": "44"
			}, null, _parent));
			_push(`</div>`);
			if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
				"model-value": !!unref(alert),
				type: unref(alertType),
				title: unref(alertType) === "success" ? "تمت العملية" : "حدث خطأ",
				text: unref(alert),
				class: "mb-4",
				dismissible: "",
				"onUpdate:modelValue": ($event) => alert.value = ""
			}, null, _parent));
			else _push(`<!---->`);
			_push(`<div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6" data-aos="fade-down" data-v-51c99e9f>`);
			_push(ssrRenderComponent(_component_BaseTextField, {
				modelValue: unref(filters).search,
				"onUpdate:modelValue": ($event) => unref(filters).search = $event,
				placeholder: "بحث بالاسم...",
				clearable: "",
				"prepend-inner-icon": "mdi-magnify",
				"hide-details": "",
				class: "flex-grow-1",
				style: { "max-width": "360px" },
				onKeyup: ($event) => load(1)
			}, null, _parent));
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "بحث",
				"prepend-icon": "mdi-magnify",
				onClick: ($event) => load(1)
			}, null, _parent));
			_push(`</div>`);
			if (unref(loading) && !unref(brands).length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(error) && !unref(brands).length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل العلامات",
				description: unref(error),
				onRetry: ($event) => load(1)
			}, null, _parent));
			else if (!unref(brands).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-tag-remove-outline",
				title: "لا توجد علامات تجارية",
				text: "أضف علامات متجرك لتظهر للعملاء في المنصة وصفحة متجرك."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_BaseButton, {
						label: "إضافة علامة",
						color: "primary",
						"prepend-icon": "mdi-plus",
						to: "/account/store/brands/new"
					}, null, _parent, _scopeId));
					else return [createVNode(_component_BaseButton, {
						label: "إضافة علامة",
						color: "primary",
						"prepend-icon": "mdi-plus",
						to: "/account/store/brands/new"
					})];
				}),
				_: 1
			}, _parent));
			else {
				_push(`<div data-v-51c99e9f>`);
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "mb-6 overflow-hidden",
					"data-aos": "fade-up"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VTable, { class: "shk-brands-table" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<thead data-v-51c99e9f${_scopeId}><tr data-v-51c99e9f${_scopeId}><th class="text-center" style="${ssrRenderStyle({ "width": "64px" })}" data-v-51c99e9f${_scopeId}>الشعار</th><th class="text-right" data-v-51c99e9f${_scopeId}>الاسم</th><th class="text-right" data-v-51c99e9f${_scopeId}>الرابط (slug)</th><th class="text-right" data-v-51c99e9f${_scopeId}>الحالة</th><th class="text-left text-nowrap" style="${ssrRenderStyle({ "width": "1%" })}" data-v-51c99e9f${_scopeId}>إجراءات</th></tr></thead><tbody data-v-51c99e9f${_scopeId}><!--[-->`);
									ssrRenderList(unref(brands), (brand) => {
										_push(`<tr data-v-51c99e9f${_scopeId}><td class="text-center" data-v-51c99e9f${_scopeId}><div class="logo-thumb d-flex align-center justify-center" data-v-51c99e9f${_scopeId}>`);
										if (brand.logo_url) _push(ssrRenderComponent(VImg, {
											src: brand.logo_url,
											cover: ""
										}, null, _parent, _scopeId));
										else _push(ssrRenderComponent(VIcon, {
											size: "20",
											class: "text-slate-600"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`mdi-tag-heart-outline`);
												else return [createTextVNode("mdi-tag-heart-outline")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div></td><td data-v-51c99e9f${_scopeId}>`);
										_push(ssrRenderComponent(_component_NuxtLink, {
											to: `/account/store/brands/${brand.id}`,
											class: "font-weight-bold text-decoration-none text-ink"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(brand.name)}`);
												else return [createTextVNode(toDisplayString(brand.name), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</td><td class="text-caption text-slate-600" dir="ltr" data-v-51c99e9f${_scopeId}>${ssrInterpolate(brand.slug)}</td><td data-v-51c99e9f${_scopeId}>`);
										_push(ssrRenderComponent(_component_BaseBadge, {
											label: brand.is_active ? "ظاهرة" : "مخفية",
											color: brand.is_active ? "success" : "info",
											"text-color": "on-primary",
											size: "small"
										}, null, _parent, _scopeId));
										_push(`</td><td class="text-left" data-v-51c99e9f${_scopeId}><div class="d-flex align-center justify-end gx-1 text-nowrap" data-v-51c99e9f${_scopeId}>`);
										_push(ssrRenderComponent(VBtn, {
											to: `/account/store/brands/${brand.id}`,
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-pencil-outline"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` تعديل `);
												else return [createTextVNode(" تعديل ")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VBtn, {
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-content-copy",
											loading: acting(brand.id),
											onClick: ($event) => copy(brand)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` نسخ `);
												else return [createTextVNode(" نسخ ")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VBtn, {
											color: "error",
											variant: "tonal",
											size: "small",
											loading: acting(brand.id),
											onClick: ($event) => remove(brand)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` حذف `);
												else return [createTextVNode(" حذف ")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div></td></tr>`);
									});
									_push(`<!--]--></tbody>`);
								} else return [createVNode("thead", null, [createVNode("tr", null, [
									createVNode("th", {
										class: "text-center",
										style: { "width": "64px" }
									}, "الشعار"),
									createVNode("th", { class: "text-right" }, "الاسم"),
									createVNode("th", { class: "text-right" }, "الرابط (slug)"),
									createVNode("th", { class: "text-right" }, "الحالة"),
									createVNode("th", {
										class: "text-left text-nowrap",
										style: { "width": "1%" }
									}, "إجراءات")
								])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(brands), (brand) => {
									return openBlock(), createBlock("tr", { key: brand.id }, [
										createVNode("td", { class: "text-center" }, [createVNode("div", { class: "logo-thumb d-flex align-center justify-center" }, [brand.logo_url ? (openBlock(), createBlock(VImg, {
											key: 0,
											src: brand.logo_url,
											cover: ""
										}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
											key: 1,
											size: "20",
											class: "text-slate-600"
										}, {
											default: withCtx(() => [createTextVNode("mdi-tag-heart-outline")]),
											_: 1
										}))])]),
										createVNode("td", null, [createVNode(_component_NuxtLink, {
											to: `/account/store/brands/${brand.id}`,
											class: "font-weight-bold text-decoration-none text-ink"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(brand.name), 1)]),
											_: 2
										}, 1032, ["to"])]),
										createVNode("td", {
											class: "text-caption text-slate-600",
											dir: "ltr"
										}, toDisplayString(brand.slug), 1),
										createVNode("td", null, [createVNode(_component_BaseBadge, {
											label: brand.is_active ? "ظاهرة" : "مخفية",
											color: brand.is_active ? "success" : "info",
											"text-color": "on-primary",
											size: "small"
										}, null, 8, ["label", "color"])]),
										createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [
											createVNode(VBtn, {
												to: `/account/store/brands/${brand.id}`,
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-pencil-outline"
											}, {
												default: withCtx(() => [createTextVNode(" تعديل ")]),
												_: 1
											}, 8, ["to"]),
											createVNode(VBtn, {
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-content-copy",
												loading: acting(brand.id),
												onClick: ($event) => copy(brand)
											}, {
												default: withCtx(() => [createTextVNode(" نسخ ")]),
												_: 1
											}, 8, ["loading", "onClick"]),
											createVNode(VBtn, {
												color: "error",
												variant: "tonal",
												size: "small",
												loading: acting(brand.id),
												onClick: ($event) => remove(brand)
											}, {
												default: withCtx(() => [createTextVNode(" حذف ")]),
												_: 1
											}, 8, ["loading", "onClick"])
										])])
									]);
								}), 128))])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VTable, { class: "shk-brands-table" }, {
							default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
								createVNode("th", {
									class: "text-center",
									style: { "width": "64px" }
								}, "الشعار"),
								createVNode("th", { class: "text-right" }, "الاسم"),
								createVNode("th", { class: "text-right" }, "الرابط (slug)"),
								createVNode("th", { class: "text-right" }, "الحالة"),
								createVNode("th", {
									class: "text-left text-nowrap",
									style: { "width": "1%" }
								}, "إجراءات")
							])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(brands), (brand) => {
								return openBlock(), createBlock("tr", { key: brand.id }, [
									createVNode("td", { class: "text-center" }, [createVNode("div", { class: "logo-thumb d-flex align-center justify-center" }, [brand.logo_url ? (openBlock(), createBlock(VImg, {
										key: 0,
										src: brand.logo_url,
										cover: ""
									}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
										key: 1,
										size: "20",
										class: "text-slate-600"
									}, {
										default: withCtx(() => [createTextVNode("mdi-tag-heart-outline")]),
										_: 1
									}))])]),
									createVNode("td", null, [createVNode(_component_NuxtLink, {
										to: `/account/store/brands/${brand.id}`,
										class: "font-weight-bold text-decoration-none text-ink"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(brand.name), 1)]),
										_: 2
									}, 1032, ["to"])]),
									createVNode("td", {
										class: "text-caption text-slate-600",
										dir: "ltr"
									}, toDisplayString(brand.slug), 1),
									createVNode("td", null, [createVNode(_component_BaseBadge, {
										label: brand.is_active ? "ظاهرة" : "مخفية",
										color: brand.is_active ? "success" : "info",
										"text-color": "on-primary",
										size: "small"
									}, null, 8, ["label", "color"])]),
									createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [
										createVNode(VBtn, {
											to: `/account/store/brands/${brand.id}`,
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-pencil-outline"
										}, {
											default: withCtx(() => [createTextVNode(" تعديل ")]),
											_: 1
										}, 8, ["to"]),
										createVNode(VBtn, {
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-content-copy",
											loading: acting(brand.id),
											onClick: ($event) => copy(brand)
										}, {
											default: withCtx(() => [createTextVNode(" نسخ ")]),
											_: 1
										}, 8, ["loading", "onClick"]),
										createVNode(VBtn, {
											color: "error",
											variant: "tonal",
											size: "small",
											loading: acting(brand.id),
											onClick: ($event) => remove(brand)
										}, {
											default: withCtx(() => [createTextVNode(" حذف ")]),
											_: 1
										}, 8, ["loading", "onClick"])
									])])
								]);
							}), 128))])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				if (unref(meta) && unref(meta).last_page > 1) {
					_push(`<div class="d-flex justify-center mt-6" data-v-51c99e9f>`);
					_push(ssrRenderComponent(VPagination, {
						"model-value": unref(meta).current_page,
						length: unref(meta).last_page,
						rounded: "",
						"onUpdate:modelValue": ($event) => load(Number($event))
					}, null, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/store/brands/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/brands/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var brands_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-51c99e9f"]]);

export { brands_default as default };
//# sourceMappingURL=brands-DWC-4S15.mjs.map
