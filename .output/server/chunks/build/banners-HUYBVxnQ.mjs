import { u as useHead$1, N as NuxtLink } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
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
import { defineComponent, ref, withCtx, createTextVNode, unref, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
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
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VCard-DcnrgeKe.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';

//#region app/pages/account/store/banners/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "بانرات متجري — شبكني" });
		const banners = ref([]);
		const meta = ref(null);
		const loading = ref(false);
		const error = ref("");
		const alert = ref("");
		const alertType = ref("success");
		const actingKey = ref("");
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
				const res = await api(`/api/v1/account/store/banners?${params.toString()}`);
				banners.value = res.data;
				meta.value = res.meta.pagination;
			} catch (err) {
				error.value = mapFetchError(err).message;
			} finally {
				loading.value = false;
			}
		}
		async function remove(banner) {
			actingKey.value = String(banner.id);
			try {
				await api(`/api/v1/account/store/banners/${banner.id}`, { method: "DELETE" });
				setAlert(`تم حذف البانر «${banner.name_ar}».`, "success");
				load();
			} catch (err) {
				setAlert(mapFetchError(err).message, "error");
			} finally {
				actingKey.value = "";
			}
		}
		async function copy(banner) {
			actingKey.value = String(banner.id);
			try {
				await api(`/api/v1/account/store/banners/${banner.id}/duplicate`, { method: "POST" });
				setAlert(`تم نسخ البانر «${banner.name_ar}» كمسودة.`, "success");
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
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseBadge = BaseBadge_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-c50a2c86><div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800" data-v-c50a2c86><div class="d-flex align-center ga-3" data-v-c50a2c86><div class="shk-section-icon" data-v-c50a2c86>`);
			_push(ssrRenderComponent(VIcon, { size: "22" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`mdi-image-edit-outline`);
					else return [createTextVNode("mdi-image-edit-outline")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div data-v-c50a2c86><div class="text-h6 font-weight-bold" data-v-c50a2c86>بانرات متجري</div><p class="text-body-2 text-slate-600 mb-0" data-v-c50a2c86>بانرات السلايدر التي تظهر أعلى صفحة متجرك.</p></div></div>`);
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "بانر جديد",
				color: "primary",
				"prepend-icon": "mdi-plus",
				to: "/account/store/banners/new",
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
			if (unref(loading) && !unref(banners).length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(error) && !unref(banners).length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل البانرات",
				description: unref(error),
				onRetry: ($event) => load(1)
			}, null, _parent));
			else if (!unref(banners).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-image-off-outline",
				title: "لا توجد بانرات",
				text: "أضف بانرًا ليظهر كسلايدر أعلى صفحة متجرك."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_BaseButton, {
						label: "إضافة بانر",
						color: "primary",
						"prepend-icon": "mdi-plus",
						to: "/account/store/banners/new"
					}, null, _parent, _scopeId));
					else return [createVNode(_component_BaseButton, {
						label: "إضافة بانر",
						color: "primary",
						"prepend-icon": "mdi-plus",
						to: "/account/store/banners/new"
					})];
				}),
				_: 1
			}, _parent));
			else {
				_push(`<div data-v-c50a2c86>`);
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "mb-6 overflow-hidden",
					"data-aos": "fade-up"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VTable, { class: "shk-banners-table" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<thead data-v-c50a2c86${_scopeId}><tr data-v-c50a2c86${_scopeId}><th class="text-center" style="${ssrRenderStyle({ "width": "64px" })}" data-v-c50a2c86${_scopeId}>صورة الديسكتوب</th><th class="text-right" data-v-c50a2c86${_scopeId}>الاسم</th><th class="text-right" data-v-c50a2c86${_scopeId}>الرابط</th><th class="text-right" data-v-c50a2c86${_scopeId}>الترتيب</th><th class="text-right" data-v-c50a2c86${_scopeId}>الحالة</th><th class="text-left text-nowrap" style="${ssrRenderStyle({ "width": "1%" })}" data-v-c50a2c86${_scopeId}>إجراءات</th></tr></thead><tbody data-v-c50a2c86${_scopeId}><!--[-->`);
									ssrRenderList(unref(banners), (banner) => {
										_push(`<tr data-v-c50a2c86${_scopeId}><td class="text-center" data-v-c50a2c86${_scopeId}><div class="product-thumb d-flex align-center justify-center" data-v-c50a2c86${_scopeId}>`);
										if (banner.image_desktop) _push(ssrRenderComponent(VImg, {
											src: banner.image_desktop,
											cover: ""
										}, null, _parent, _scopeId));
										else _push(ssrRenderComponent(VIcon, {
											size: "22",
											class: "text-slate-600"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`mdi-image-off-outline`);
												else return [createTextVNode("mdi-image-off-outline")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div></td><td data-v-c50a2c86${_scopeId}>`);
										_push(ssrRenderComponent(_component_NuxtLink, {
											to: `/account/store/banners/${banner.id}`,
											class: "font-weight-bold text-decoration-none text-ink"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(banner.name_ar)}`);
												else return [createTextVNode(toDisplayString(banner.name_ar), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										if (banner.name_en) _push(`<span class="text-caption text-slate-600 d-block" data-v-c50a2c86${_scopeId}>${ssrInterpolate(banner.name_en)}</span>`);
										else _push(`<!---->`);
										_push(`</td><td class="text-caption text-slate-600" dir="ltr" data-v-c50a2c86${_scopeId}>${ssrInterpolate(banner.link || "—")}</td><td class="text-body-2" data-v-c50a2c86${_scopeId}>${ssrInterpolate(banner.sort_order)}</td><td data-v-c50a2c86${_scopeId}>`);
										_push(ssrRenderComponent(_component_BaseBadge, {
											label: banner.is_active ? "ظاهر" : "مخفي",
											color: banner.is_active ? "success" : "info",
											"text-color": "on-primary",
											size: "small"
										}, null, _parent, _scopeId));
										_push(`</td><td class="text-left" data-v-c50a2c86${_scopeId}><div class="d-flex align-center justify-end gx-1 text-nowrap" data-v-c50a2c86${_scopeId}>`);
										_push(ssrRenderComponent(VBtn, {
											to: `/account/store/banners/${banner.id}`,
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
											loading: acting(banner.id),
											onClick: ($event) => copy(banner)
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
											loading: acting(banner.id),
											onClick: ($event) => remove(banner)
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
									}, "صورة الديسكتوب"),
									createVNode("th", { class: "text-right" }, "الاسم"),
									createVNode("th", { class: "text-right" }, "الرابط"),
									createVNode("th", { class: "text-right" }, "الترتيب"),
									createVNode("th", { class: "text-right" }, "الحالة"),
									createVNode("th", {
										class: "text-left text-nowrap",
										style: { "width": "1%" }
									}, "إجراءات")
								])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(banners), (banner) => {
									return openBlock(), createBlock("tr", { key: banner.id }, [
										createVNode("td", { class: "text-center" }, [createVNode("div", { class: "product-thumb d-flex align-center justify-center" }, [banner.image_desktop ? (openBlock(), createBlock(VImg, {
											key: 0,
											src: banner.image_desktop,
											cover: ""
										}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
											key: 1,
											size: "22",
											class: "text-slate-600"
										}, {
											default: withCtx(() => [createTextVNode("mdi-image-off-outline")]),
											_: 1
										}))])]),
										createVNode("td", null, [createVNode(_component_NuxtLink, {
											to: `/account/store/banners/${banner.id}`,
											class: "font-weight-bold text-decoration-none text-ink"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(banner.name_ar), 1)]),
											_: 2
										}, 1032, ["to"]), banner.name_en ? (openBlock(), createBlock("span", {
											key: 0,
											class: "text-caption text-slate-600 d-block"
										}, toDisplayString(banner.name_en), 1)) : createCommentVNode("", true)]),
										createVNode("td", {
											class: "text-caption text-slate-600",
											dir: "ltr"
										}, toDisplayString(banner.link || "—"), 1),
										createVNode("td", { class: "text-body-2" }, toDisplayString(banner.sort_order), 1),
										createVNode("td", null, [createVNode(_component_BaseBadge, {
											label: banner.is_active ? "ظاهر" : "مخفي",
											color: banner.is_active ? "success" : "info",
											"text-color": "on-primary",
											size: "small"
										}, null, 8, ["label", "color"])]),
										createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [
											createVNode(VBtn, {
												to: `/account/store/banners/${banner.id}`,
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
												loading: acting(banner.id),
												onClick: ($event) => copy(banner)
											}, {
												default: withCtx(() => [createTextVNode(" نسخ ")]),
												_: 1
											}, 8, ["loading", "onClick"]),
											createVNode(VBtn, {
												color: "error",
												variant: "tonal",
												size: "small",
												loading: acting(banner.id),
												onClick: ($event) => remove(banner)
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
						else return [createVNode(VTable, { class: "shk-banners-table" }, {
							default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
								createVNode("th", {
									class: "text-center",
									style: { "width": "64px" }
								}, "صورة الديسكتوب"),
								createVNode("th", { class: "text-right" }, "الاسم"),
								createVNode("th", { class: "text-right" }, "الرابط"),
								createVNode("th", { class: "text-right" }, "الترتيب"),
								createVNode("th", { class: "text-right" }, "الحالة"),
								createVNode("th", {
									class: "text-left text-nowrap",
									style: { "width": "1%" }
								}, "إجراءات")
							])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(banners), (banner) => {
								return openBlock(), createBlock("tr", { key: banner.id }, [
									createVNode("td", { class: "text-center" }, [createVNode("div", { class: "product-thumb d-flex align-center justify-center" }, [banner.image_desktop ? (openBlock(), createBlock(VImg, {
										key: 0,
										src: banner.image_desktop,
										cover: ""
									}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
										key: 1,
										size: "22",
										class: "text-slate-600"
									}, {
										default: withCtx(() => [createTextVNode("mdi-image-off-outline")]),
										_: 1
									}))])]),
									createVNode("td", null, [createVNode(_component_NuxtLink, {
										to: `/account/store/banners/${banner.id}`,
										class: "font-weight-bold text-decoration-none text-ink"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(banner.name_ar), 1)]),
										_: 2
									}, 1032, ["to"]), banner.name_en ? (openBlock(), createBlock("span", {
										key: 0,
										class: "text-caption text-slate-600 d-block"
									}, toDisplayString(banner.name_en), 1)) : createCommentVNode("", true)]),
									createVNode("td", {
										class: "text-caption text-slate-600",
										dir: "ltr"
									}, toDisplayString(banner.link || "—"), 1),
									createVNode("td", { class: "text-body-2" }, toDisplayString(banner.sort_order), 1),
									createVNode("td", null, [createVNode(_component_BaseBadge, {
										label: banner.is_active ? "ظاهر" : "مخفي",
										color: banner.is_active ? "success" : "info",
										"text-color": "on-primary",
										size: "small"
									}, null, 8, ["label", "color"])]),
									createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [
										createVNode(VBtn, {
											to: `/account/store/banners/${banner.id}`,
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
											loading: acting(banner.id),
											onClick: ($event) => copy(banner)
										}, {
											default: withCtx(() => [createTextVNode(" نسخ ")]),
											_: 1
										}, 8, ["loading", "onClick"]),
										createVNode(VBtn, {
											color: "error",
											variant: "tonal",
											size: "small",
											loading: acting(banner.id),
											onClick: ($event) => remove(banner)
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
					_push(`<div class="d-flex justify-center mt-6" data-v-c50a2c86>`);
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
//#region app/pages/account/store/banners/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/banners/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var banners_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c50a2c86"]]);

export { banners_default as default };
//# sourceMappingURL=banners-HUYBVxnQ.mjs.map
