import { u as useHead$1, N as NuxtLink } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { p as promoStripSchedule } from './promo-strips-CNpJd42L.mjs';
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
import './VBadge-D78xtx_J.mjs';
import './VCard-DcnrgeKe.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';

//#region app/pages/account/store/promo-strips/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "شرائط متجري — شبكني" });
		const strips = ref([]);
		const meta = ref(null);
		const loading = ref(false);
		const error = ref("");
		const alert = ref("");
		const alertType = ref("success");
		const actingKey = ref("");
		function acting(id) {
			return actingKey.value === String(id);
		}
		function schedule(strip) {
			return promoStripSchedule(strip, /* @__PURE__ */ new Date());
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
				const res = await api(`/api/v1/account/store/promo-strips?${params.toString()}`);
				strips.value = res.data;
				meta.value = res.meta.pagination;
			} catch (err) {
				error.value = mapFetchError(err).message;
			} finally {
				loading.value = false;
			}
		}
		async function remove(strip) {
			actingKey.value = String(strip.id);
			try {
				await api(`/api/v1/account/store/promo-strips/${strip.id}`, { method: "DELETE" });
				setAlert(`تم حذف الشريط «${strip.text_ar}».`, "success");
				load();
			} catch (err) {
				setAlert(mapFetchError(err).message, "error");
			} finally {
				actingKey.value = "";
			}
		}
		async function copy(strip) {
			actingKey.value = String(strip.id);
			try {
				await api(`/api/v1/account/store/promo-strips/${strip.id}/duplicate`, { method: "POST" });
				setAlert(`تم نسخ الشريط «${strip.text_ar}» كمسودة.`, "success");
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
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-b84549b5><div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800" data-v-b84549b5><div class="d-flex align-center ga-3" data-v-b84549b5><div class="shk-section-icon" data-v-b84549b5>`);
			_push(ssrRenderComponent(VIcon, { size: "22" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`mdi-message-badge-outline`);
					else return [createTextVNode("mdi-message-badge-outline")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div data-v-b84549b5><div class="text-h6 font-weight-bold" data-v-b84549b5>شرائط ترويج متجري</div><p class="text-body-2 text-slate-600 mb-0" data-v-b84549b5>الرسائل الترويجية التي تظهر أعلى صفحة متجرك.</p></div></div>`);
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "شريط جديد",
				color: "primary",
				"prepend-icon": "mdi-plus",
				to: "/account/store/promo-strips/new",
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
			if (unref(loading) && !unref(strips).length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(error) && !unref(strips).length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل الشرائط",
				description: unref(error),
				onRetry: ($event) => load(1)
			}, null, _parent));
			else if (!unref(strips).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-message-off-outline",
				title: "لا توجد شرائط ترويج",
				text: "أضف شريطًا ليظهر أعلى صفحة متجرك ويتبدّل تلقائيًا كل 4 ثوانٍ."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_BaseButton, {
						label: "إضافة شريط",
						color: "primary",
						"prepend-icon": "mdi-plus",
						to: "/account/store/promo-strips/new"
					}, null, _parent, _scopeId));
					else return [createVNode(_component_BaseButton, {
						label: "إضافة شريط",
						color: "primary",
						"prepend-icon": "mdi-plus",
						to: "/account/store/promo-strips/new"
					})];
				}),
				_: 1
			}, _parent));
			else {
				_push(`<div data-v-b84549b5>`);
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "mb-6 overflow-hidden",
					"data-aos": "fade-up"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VTable, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<thead data-v-b84549b5${_scopeId}><tr data-v-b84549b5${_scopeId}><th class="text-right" style="${ssrRenderStyle({ "width": "1%" })}" data-v-b84549b5${_scopeId}>الترتيب</th><th class="text-right" data-v-b84549b5${_scopeId}>الرسالة</th><th class="text-right" data-v-b84549b5${_scopeId}>الأيقونة / الرابط</th><th class="text-right" data-v-b84549b5${_scopeId}>النافذة الزمنية</th><th class="text-right" data-v-b84549b5${_scopeId}>الحالة</th><th class="text-left text-nowrap" style="${ssrRenderStyle({ "width": "1%" })}" data-v-b84549b5${_scopeId}>إجراءات</th></tr></thead><tbody data-v-b84549b5${_scopeId}><!--[-->`);
									ssrRenderList(unref(strips), (strip) => {
										_push(`<tr data-v-b84549b5${_scopeId}><td class="text-body-2" data-v-b84549b5${_scopeId}>${ssrInterpolate(strip.sort_order)}</td><td data-v-b84549b5${_scopeId}>`);
										_push(ssrRenderComponent(_component_NuxtLink, {
											to: `/account/store/promo-strips/${strip.id}`,
											class: "font-weight-bold text-decoration-none text-ink"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(strip.text_ar)}`);
												else return [createTextVNode(toDisplayString(strip.text_ar), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										if (strip.text_en) _push(`<span class="text-caption text-slate-600 d-block" dir="ltr" data-v-b84549b5${_scopeId}>${ssrInterpolate(strip.text_en)}</span>`);
										else _push(`<!---->`);
										_push(`</td><td data-v-b84549b5${_scopeId}><div class="text-caption text-slate-600" dir="ltr" data-v-b84549b5${_scopeId}>`);
										if (strip.icon) _push(ssrRenderComponent(VIcon, {
											size: "16",
											class: "ml-1"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(strip.icon)}`);
												else return [createTextVNode(toDisplayString(strip.icon), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										else _push(`<!---->`);
										_push(`<span data-v-b84549b5${_scopeId}>${ssrInterpolate(strip.link || "—")}</span></div></td><td class="text-caption text-slate-600" data-v-b84549b5${_scopeId}><div dir="ltr" data-v-b84549b5${_scopeId}>${ssrInterpolate(schedule(strip).label)}</div></td><td data-v-b84549b5${_scopeId}>`);
										_push(ssrRenderComponent(_component_BaseBadge, {
											label: schedule(strip).badge.label,
											color: schedule(strip).badge.color,
											"text-color": "on-primary",
											size: "small"
										}, null, _parent, _scopeId));
										_push(`</td><td class="text-left" data-v-b84549b5${_scopeId}><div class="d-flex align-center justify-end gx-1 text-nowrap" data-v-b84549b5${_scopeId}>`);
										_push(ssrRenderComponent(VBtn, {
											to: `/account/store/promo-strips/${strip.id}`,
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
											loading: acting(strip.id),
											onClick: ($event) => copy(strip)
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
											loading: acting(strip.id),
											onClick: ($event) => remove(strip)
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
										class: "text-right",
										style: { "width": "1%" }
									}, "الترتيب"),
									createVNode("th", { class: "text-right" }, "الرسالة"),
									createVNode("th", { class: "text-right" }, "الأيقونة / الرابط"),
									createVNode("th", { class: "text-right" }, "النافذة الزمنية"),
									createVNode("th", { class: "text-right" }, "الحالة"),
									createVNode("th", {
										class: "text-left text-nowrap",
										style: { "width": "1%" }
									}, "إجراءات")
								])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(strips), (strip) => {
									return openBlock(), createBlock("tr", { key: strip.id }, [
										createVNode("td", { class: "text-body-2" }, toDisplayString(strip.sort_order), 1),
										createVNode("td", null, [createVNode(_component_NuxtLink, {
											to: `/account/store/promo-strips/${strip.id}`,
											class: "font-weight-bold text-decoration-none text-ink"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(strip.text_ar), 1)]),
											_: 2
										}, 1032, ["to"]), strip.text_en ? (openBlock(), createBlock("span", {
											key: 0,
											class: "text-caption text-slate-600 d-block",
											dir: "ltr"
										}, toDisplayString(strip.text_en), 1)) : createCommentVNode("", true)]),
										createVNode("td", null, [createVNode("div", {
											class: "text-caption text-slate-600",
											dir: "ltr"
										}, [strip.icon ? (openBlock(), createBlock(VIcon, {
											key: 0,
											size: "16",
											class: "ml-1"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(strip.icon), 1)]),
											_: 2
										}, 1024)) : createCommentVNode("", true), createVNode("span", null, toDisplayString(strip.link || "—"), 1)])]),
										createVNode("td", { class: "text-caption text-slate-600" }, [createVNode("div", { dir: "ltr" }, toDisplayString(schedule(strip).label), 1)]),
										createVNode("td", null, [createVNode(_component_BaseBadge, {
											label: schedule(strip).badge.label,
											color: schedule(strip).badge.color,
											"text-color": "on-primary",
											size: "small"
										}, null, 8, ["label", "color"])]),
										createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [
											createVNode(VBtn, {
												to: `/account/store/promo-strips/${strip.id}`,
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
												loading: acting(strip.id),
												onClick: ($event) => copy(strip)
											}, {
												default: withCtx(() => [createTextVNode(" نسخ ")]),
												_: 1
											}, 8, ["loading", "onClick"]),
											createVNode(VBtn, {
												color: "error",
												variant: "tonal",
												size: "small",
												loading: acting(strip.id),
												onClick: ($event) => remove(strip)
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
						else return [createVNode(VTable, null, {
							default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
								createVNode("th", {
									class: "text-right",
									style: { "width": "1%" }
								}, "الترتيب"),
								createVNode("th", { class: "text-right" }, "الرسالة"),
								createVNode("th", { class: "text-right" }, "الأيقونة / الرابط"),
								createVNode("th", { class: "text-right" }, "النافذة الزمنية"),
								createVNode("th", { class: "text-right" }, "الحالة"),
								createVNode("th", {
									class: "text-left text-nowrap",
									style: { "width": "1%" }
								}, "إجراءات")
							])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(strips), (strip) => {
								return openBlock(), createBlock("tr", { key: strip.id }, [
									createVNode("td", { class: "text-body-2" }, toDisplayString(strip.sort_order), 1),
									createVNode("td", null, [createVNode(_component_NuxtLink, {
										to: `/account/store/promo-strips/${strip.id}`,
										class: "font-weight-bold text-decoration-none text-ink"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(strip.text_ar), 1)]),
										_: 2
									}, 1032, ["to"]), strip.text_en ? (openBlock(), createBlock("span", {
										key: 0,
										class: "text-caption text-slate-600 d-block",
										dir: "ltr"
									}, toDisplayString(strip.text_en), 1)) : createCommentVNode("", true)]),
									createVNode("td", null, [createVNode("div", {
										class: "text-caption text-slate-600",
										dir: "ltr"
									}, [strip.icon ? (openBlock(), createBlock(VIcon, {
										key: 0,
										size: "16",
										class: "ml-1"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(strip.icon), 1)]),
										_: 2
									}, 1024)) : createCommentVNode("", true), createVNode("span", null, toDisplayString(strip.link || "—"), 1)])]),
									createVNode("td", { class: "text-caption text-slate-600" }, [createVNode("div", { dir: "ltr" }, toDisplayString(schedule(strip).label), 1)]),
									createVNode("td", null, [createVNode(_component_BaseBadge, {
										label: schedule(strip).badge.label,
										color: schedule(strip).badge.color,
										"text-color": "on-primary",
										size: "small"
									}, null, 8, ["label", "color"])]),
									createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [
										createVNode(VBtn, {
											to: `/account/store/promo-strips/${strip.id}`,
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
											loading: acting(strip.id),
											onClick: ($event) => copy(strip)
										}, {
											default: withCtx(() => [createTextVNode(" نسخ ")]),
											_: 1
										}, 8, ["loading", "onClick"]),
										createVNode(VBtn, {
											color: "error",
											variant: "tonal",
											size: "small",
											loading: acting(strip.id),
											onClick: ($event) => remove(strip)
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
					_push(`<div class="d-flex justify-center mt-6" data-v-b84549b5>`);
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
//#region app/pages/account/store/promo-strips/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/promo-strips/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var promo_strips_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b84549b5"]]);

export { promo_strips_default as default };
//# sourceMappingURL=promo-strips-CqNPCbxS.mjs.map
