import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseDialog_default } from './BaseDialog-DC7b0kaz.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { p as promoStripSchedule, t as toDateTimeLocal, f as fromDateTimeLocal } from './promo-strips-CNpJd42L.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, computed, ref, reactive, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, isRef, useSSRContext } from 'vue';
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
import './density-DwNrJ-q5.mjs';
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './transitions-B-gL5Oud.mjs';
import './auth-xTqoD1xO.mjs';
import './admin-access-DCHDyI_R.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VDialog-DKTNQXq5.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VAlert-DfwXkw-b.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/pages/admin/promo-strips.vue?vue&type=script&setup=true&lang.ts
var promo_strips_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "promo-strips",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "شرائط الترويج — الإدارة" });
		const { can } = useAdmin();
		const canView = computed(() => can("home_sections.view"));
		const canManage = computed(() => can("home_sections.manage"));
		const strips = ref([]);
		const meta = ref(null);
		const loading = ref(false);
		const error = ref("");
		const alert = ref("");
		const alertType = ref("success");
		const actingKey = ref("");
		const filters = reactive({ search: "" });
		const dialog = ref(false);
		const editing = ref(false);
		const editingStrip = ref(null);
		const saving = ref(false);
		const submitError = ref("");
		const fieldErrorsRaw = ref({});
		const form = reactive({
			text_ar: "",
			text_en: "",
			icon: "",
			link: "",
			sort_order: 0,
			is_active: true,
			starts_at: "",
			ends_at: ""
		});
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
		function fieldErrors(key) {
			return fieldErrorsRaw.value[key];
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
				const res = await api(`/api/v1/admin/promo-strips?${params.toString()}`);
				strips.value = res.data;
				meta.value = res.meta.pagination;
			} catch (err) {
				error.value = mapFetchError(err).message;
			} finally {
				loading.value = false;
			}
		}
		function resetForm() {
			form.text_ar = "";
			form.text_en = "";
			form.icon = "";
			form.link = "";
			form.sort_order = 0;
			form.is_active = true;
			form.starts_at = "";
			form.ends_at = "";
			fieldErrorsRaw.value = {};
			submitError.value = "";
		}
		function openCreate() {
			editing.value = false;
			editingStrip.value = null;
			resetForm();
			dialog.value = true;
		}
		function openEdit(strip) {
			editing.value = true;
			editingStrip.value = strip;
			resetForm();
			form.text_ar = strip.text_ar;
			form.text_en = strip.text_en ?? "";
			form.icon = strip.icon ?? "";
			form.link = strip.link ?? "";
			form.sort_order = strip.sort_order;
			form.is_active = strip.is_active;
			form.starts_at = toDateTimeLocal(strip.starts_at);
			form.ends_at = toDateTimeLocal(strip.ends_at);
			dialog.value = true;
		}
		function buildPayload() {
			return {
				text_ar: form.text_ar.trim(),
				text_en: form.text_en.trim() || null,
				icon: form.icon.trim() || null,
				link: form.link.trim() || null,
				is_active: form.is_active,
				sort_order: Number(form.sort_order),
				starts_at: fromDateTimeLocal(form.starts_at),
				ends_at: fromDateTimeLocal(form.ends_at)
			};
		}
		async function submit() {
			submitError.value = "";
			fieldErrorsRaw.value = {};
			if (!form.text_ar.trim()) {
				submitError.value = "نص الرسالة بالعربية مطلوب.";
				return;
			}
			saving.value = true;
			try {
				const path = editingStrip.value ? `/api/v1/admin/promo-strips/${editingStrip.value.id}` : "/api/v1/admin/promo-strips";
				const method = editingStrip.value ? "PUT" : "POST";
				await api(path, {
					method,
					body: buildPayload()
				});
				dialog.value = false;
				setAlert(editingStrip.value ? "تم تحديث الشريط." : "تمت إضافة الشريط.", "success");
				load();
			} catch (err) {
				const mapped = mapFetchError(err);
				fieldErrorsRaw.value = mapped.details;
				const keys = Object.keys(mapped.details);
				submitError.value = keys.length ? `تحقق من الحقول المميزة بالأحمر (${keys.join("، ")}).` : mapped.message;
			} finally {
				saving.value = false;
			}
		}
		async function remove(strip) {
			actingKey.value = String(strip.id);
			try {
				await api(`/api/v1/admin/promo-strips/${strip.id}`, { method: "DELETE" });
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
				await api(`/api/v1/admin/promo-strips/${strip.id}/duplicate`, { method: "POST" });
				setAlert(`تم نسخ الشريط «${strip.text_ar}» كمسودة.`, "success");
				load();
			} catch (err) {
				setAlert(mapFetchError(err).message, "error");
			} finally {
				actingKey.value = "";
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseBadge = BaseBadge_default;
			const _component_BaseDialog = BaseDialog_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "شرائط الترويج",
				subtitle: "الرسائل التي تظهر أعلى الصفحة الرئيسية أسفل الهيدر.",
				icon: "mdi-message-badge-outline",
				color: "info"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بعرض شرائط الترويج. تواصل مع مدير النظام.",
				class: "mb-4"
			}, null, _parent));
			else {
				_push(`<!--[-->`);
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
				_push(`<div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6">`);
				_push(ssrRenderComponent(_component_BaseTextField, {
					modelValue: unref(filters).search,
					"onUpdate:modelValue": ($event) => unref(filters).search = $event,
					placeholder: "بحث في نص الرسالة...",
					clearable: "",
					"prepend-inner-icon": "mdi-magnify",
					"hide-details": "",
					class: "flex-grow-1",
					style: { "max-width": "360px" },
					onKeyup: ($event) => load(1)
				}, null, _parent));
				if (unref(canManage)) _push(ssrRenderComponent(_component_BaseButton, {
					label: "إضافة شريط",
					color: "primary",
					"prepend-icon": "mdi-plus",
					onClick: openCreate
				}, null, _parent));
				else _push(`<!---->`);
				_push(`</div>`);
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
					text: "أضف شريطًا ليظهر أعلى الصفحة الرئيسية ويتبدّل تلقائيًا كل 4 ثوانٍ."
				}, null, _parent));
				else {
					_push(`<div>`);
					_push(ssrRenderComponent(_component_BaseCard, { class: "mb-6 overflow-hidden" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(VTable, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<thead${_scopeId}><tr${_scopeId}><th class="text-right" style="${ssrRenderStyle({ "width": "1%" })}"${_scopeId}>الترتيب</th><th class="text-right"${_scopeId}>الرسالة</th><th class="text-right"${_scopeId}>الأيقونة / الرابط</th><th class="text-right"${_scopeId}>النافذة الزمنية</th><th class="text-right"${_scopeId}>الحالة</th><th class="text-left text-nowrap" style="${ssrRenderStyle({ "width": "1%" })}"${_scopeId}>إجراءات</th></tr></thead><tbody${_scopeId}><!--[-->`);
										ssrRenderList(unref(strips), (strip) => {
											_push(`<tr${_scopeId}><td class="text-body-2"${_scopeId}>${ssrInterpolate(strip.sort_order)}</td><td${_scopeId}><div class="font-weight-bold text-ink"${_scopeId}>${ssrInterpolate(strip.text_ar)}</div>`);
											if (strip.text_en) _push(`<span class="text-caption text-slate-600 d-block" dir="ltr"${_scopeId}>${ssrInterpolate(strip.text_en)}</span>`);
											else _push(`<!---->`);
											_push(`</td><td${_scopeId}><div class="text-caption text-slate-600" dir="ltr"${_scopeId}>`);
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
											_push(`<span${_scopeId}>${ssrInterpolate(strip.link || "—")}</span></div></td><td class="text-caption text-slate-600"${_scopeId}><div dir="ltr"${_scopeId}>${ssrInterpolate(schedule(strip).label)}</div></td><td${_scopeId}>`);
											_push(ssrRenderComponent(_component_BaseBadge, {
												label: schedule(strip).badge.label,
												color: schedule(strip).badge.color,
												"text-color": "on-primary",
												size: "small"
											}, null, _parent, _scopeId));
											_push(`</td><td class="text-left"${_scopeId}><div class="d-flex align-center justify-end gx-1 text-nowrap"${_scopeId}>`);
											if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-pencil-outline",
												onClick: ($event) => openEdit(strip)
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` تعديل `);
													else return [createTextVNode(" تعديل ")];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(`<!---->`);
											if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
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
											else _push(`<!---->`);
											if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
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
											else _push(`<!---->`);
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
											createVNode("td", null, [createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(strip.text_ar), 1), strip.text_en ? (openBlock(), createBlock("span", {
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
												unref(canManage) ? (openBlock(), createBlock(VBtn, {
													key: 0,
													variant: "tonal",
													size: "small",
													"prepend-icon": "mdi-pencil-outline",
													onClick: ($event) => openEdit(strip)
												}, {
													default: withCtx(() => [createTextVNode(" تعديل ")]),
													_: 1
												}, 8, ["onClick"])) : createCommentVNode("", true),
												unref(canManage) ? (openBlock(), createBlock(VBtn, {
													key: 1,
													variant: "tonal",
													size: "small",
													"prepend-icon": "mdi-content-copy",
													loading: acting(strip.id),
													onClick: ($event) => copy(strip)
												}, {
													default: withCtx(() => [createTextVNode(" نسخ ")]),
													_: 1
												}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
												unref(canManage) ? (openBlock(), createBlock(VBtn, {
													key: 2,
													color: "error",
													variant: "tonal",
													size: "small",
													loading: acting(strip.id),
													onClick: ($event) => remove(strip)
												}, {
													default: withCtx(() => [createTextVNode(" حذف ")]),
													_: 1
												}, 8, ["loading", "onClick"])) : createCommentVNode("", true)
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
										createVNode("td", null, [createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(strip.text_ar), 1), strip.text_en ? (openBlock(), createBlock("span", {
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
											unref(canManage) ? (openBlock(), createBlock(VBtn, {
												key: 0,
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-pencil-outline",
												onClick: ($event) => openEdit(strip)
											}, {
												default: withCtx(() => [createTextVNode(" تعديل ")]),
												_: 1
											}, 8, ["onClick"])) : createCommentVNode("", true),
											unref(canManage) ? (openBlock(), createBlock(VBtn, {
												key: 1,
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-content-copy",
												loading: acting(strip.id),
												onClick: ($event) => copy(strip)
											}, {
												default: withCtx(() => [createTextVNode(" نسخ ")]),
												_: 1
											}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
											unref(canManage) ? (openBlock(), createBlock(VBtn, {
												key: 2,
												color: "error",
												variant: "tonal",
												size: "small",
												loading: acting(strip.id),
												onClick: ($event) => remove(strip)
											}, {
												default: withCtx(() => [createTextVNode(" حذف ")]),
												_: 1
											}, 8, ["loading", "onClick"])) : createCommentVNode("", true)
										])])
									]);
								}), 128))])]),
								_: 1
							})];
						}),
						_: 1
					}, _parent));
					if (unref(meta) && unref(meta).last_page > 1) {
						_push(`<div class="d-flex justify-center mt-6">`);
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
				_push(ssrRenderComponent(_component_BaseDialog, {
					modelValue: unref(dialog),
					"onUpdate:modelValue": ($event) => isRef(dialog) ? dialog.value = $event : null,
					"max-width": 640,
					title: unref(editing) ? "تعديل الشريط" : "إضافة شريط"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="pa-2"${_scopeId}>`);
							_push(ssrRenderComponent(VRow, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "7"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: unref(form).text_ar,
													"onUpdate:modelValue": ($event) => unref(form).text_ar = $event,
													label: "نص الرسالة بالعربية *",
													required: "",
													class: "mb-4",
													"error-messages": fieldErrors("text_ar")
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: unref(form).text_ar,
													"onUpdate:modelValue": ($event) => unref(form).text_ar = $event,
													label: "نص الرسالة بالعربية *",
													required: "",
													class: "mb-4",
													"error-messages": fieldErrors("text_ar")
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "5"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: unref(form).sort_order,
													"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
													label: "الترتيب",
													type: "number",
													min: "0",
													class: "mb-4",
													"error-messages": fieldErrors("sort_order")
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: unref(form).sort_order,
													"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
													label: "الترتيب",
													type: "number",
													min: "0",
													class: "mb-4",
													"error-messages": fieldErrors("sort_order")
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(VCol, {
										cols: "12",
										md: "7"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).text_ar,
											"onUpdate:modelValue": ($event) => unref(form).text_ar = $event,
											label: "نص الرسالة بالعربية *",
											required: "",
											class: "mb-4",
											"error-messages": fieldErrors("text_ar")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}), createVNode(VCol, {
										cols: "12",
										md: "5"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).sort_order,
											"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
											label: "الترتيب",
											type: "number",
											min: "0",
											class: "mb-4",
											"error-messages": fieldErrors("sort_order")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(_component_BaseTextField, {
								modelValue: unref(form).text_en,
								"onUpdate:modelValue": ($event) => unref(form).text_en = $event,
								label: "نص الرسالة بالإنجليزية",
								class: "mb-4",
								dir: "ltr",
								"error-messages": fieldErrors("text_en")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(VRow, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "6"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: unref(form).icon,
													"onUpdate:modelValue": ($event) => unref(form).icon = $event,
													label: "الأيقونة (MDI)",
													placeholder: "mdi-sale-outline",
													dir: "ltr",
													class: "mb-4",
													"error-messages": fieldErrors("icon")
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: unref(form).icon,
													"onUpdate:modelValue": ($event) => unref(form).icon = $event,
													label: "الأيقونة (MDI)",
													placeholder: "mdi-sale-outline",
													dir: "ltr",
													class: "mb-4",
													"error-messages": fieldErrors("icon")
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "6"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: unref(form).link,
													"onUpdate:modelValue": ($event) => unref(form).link = $event,
													label: "الرابط عند الضغط",
													placeholder: "/products",
													dir: "ltr",
													class: "mb-4",
													"error-messages": fieldErrors("link")
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: unref(form).link,
													"onUpdate:modelValue": ($event) => unref(form).link = $event,
													label: "الرابط عند الضغط",
													placeholder: "/products",
													dir: "ltr",
													class: "mb-4",
													"error-messages": fieldErrors("link")
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).icon,
											"onUpdate:modelValue": ($event) => unref(form).icon = $event,
											label: "الأيقونة (MDI)",
											placeholder: "mdi-sale-outline",
											dir: "ltr",
											class: "mb-4",
											"error-messages": fieldErrors("icon")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}), createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).link,
											"onUpdate:modelValue": ($event) => unref(form).link = $event,
											label: "الرابط عند الضغط",
											placeholder: "/products",
											dir: "ltr",
											class: "mb-4",
											"error-messages": fieldErrors("link")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`<div class="text-subtitle-2 font-weight-bold mb-2"${_scopeId}>النافذة الزمنية (اختياري)</div><p class="text-caption text-slate-600 mb-3"${_scopeId}> اترك الحقلين فارغين لعرض الشريط دائمًا، أو حدّد نافذة تبدأ/تنتهي بتوقيت محدد. </p>`);
							_push(ssrRenderComponent(VRow, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "6"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: unref(form).starts_at,
													"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
													label: "يبدأ العرض",
													type: "datetime-local",
													dir: "ltr",
													class: "mb-4",
													"error-messages": fieldErrors("starts_at")
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: unref(form).starts_at,
													"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
													label: "يبدأ العرض",
													type: "datetime-local",
													dir: "ltr",
													class: "mb-4",
													"error-messages": fieldErrors("starts_at")
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "6"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: unref(form).ends_at,
													"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
													label: "ينتهي العرض",
													type: "datetime-local",
													dir: "ltr",
													class: "mb-4",
													"error-messages": fieldErrors("ends_at")
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: unref(form).ends_at,
													"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
													label: "ينتهي العرض",
													type: "datetime-local",
													dir: "ltr",
													class: "mb-4",
													"error-messages": fieldErrors("ends_at")
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).starts_at,
											"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
											label: "يبدأ العرض",
											type: "datetime-local",
											dir: "ltr",
											class: "mb-4",
											"error-messages": fieldErrors("starts_at")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}), createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).ends_at,
											"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
											label: "ينتهي العرض",
											type: "datetime-local",
											dir: "ltr",
											class: "mb-4",
											"error-messages": fieldErrors("ends_at")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(VSwitch, {
								modelValue: unref(form).is_active,
								"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
								color: "success",
								label: "إظهار الشريط",
								"hide-details": ""
							}, null, _parent, _scopeId));
							if (unref(submitError)) _push(`<p class="text-error text-body-2 mt-3 mb-0"${_scopeId}>${ssrInterpolate(unref(submitError))}</p>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else return [createVNode("div", { class: "pa-2" }, [
							createVNode(VRow, null, {
								default: withCtx(() => [createVNode(VCol, {
									cols: "12",
									md: "7"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).text_ar,
										"onUpdate:modelValue": ($event) => unref(form).text_ar = $event,
										label: "نص الرسالة بالعربية *",
										required: "",
										class: "mb-4",
										"error-messages": fieldErrors("text_ar")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "5"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).sort_order,
										"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
										label: "الترتيب",
										type: "number",
										min: "0",
										class: "mb-4",
										"error-messages": fieldErrors("sort_order")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(_component_BaseTextField, {
								modelValue: unref(form).text_en,
								"onUpdate:modelValue": ($event) => unref(form).text_en = $event,
								label: "نص الرسالة بالإنجليزية",
								class: "mb-4",
								dir: "ltr",
								"error-messages": fieldErrors("text_en")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode(VRow, null, {
								default: withCtx(() => [createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).icon,
										"onUpdate:modelValue": ($event) => unref(form).icon = $event,
										label: "الأيقونة (MDI)",
										placeholder: "mdi-sale-outline",
										dir: "ltr",
										class: "mb-4",
										"error-messages": fieldErrors("icon")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).link,
										"onUpdate:modelValue": ($event) => unref(form).link = $event,
										label: "الرابط عند الضغط",
										placeholder: "/products",
										dir: "ltr",
										class: "mb-4",
										"error-messages": fieldErrors("link")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "النافذة الزمنية (اختياري)"),
							createVNode("p", { class: "text-caption text-slate-600 mb-3" }, " اترك الحقلين فارغين لعرض الشريط دائمًا، أو حدّد نافذة تبدأ/تنتهي بتوقيت محدد. "),
							createVNode(VRow, null, {
								default: withCtx(() => [createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).starts_at,
										"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
										label: "يبدأ العرض",
										type: "datetime-local",
										dir: "ltr",
										class: "mb-4",
										"error-messages": fieldErrors("starts_at")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).ends_at,
										"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
										label: "ينتهي العرض",
										type: "datetime-local",
										dir: "ltr",
										class: "mb-4",
										"error-messages": fieldErrors("ends_at")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(VSwitch, {
								modelValue: unref(form).is_active,
								"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
								color: "success",
								label: "إظهار الشريط",
								"hide-details": ""
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							unref(submitError) ? (openBlock(), createBlock("p", {
								key: 0,
								class: "text-error text-body-2 mt-3 mb-0"
							}, toDisplayString(unref(submitError)), 1)) : createCommentVNode("", true)
						])];
					}),
					actions: withCtx(({ close }, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(_component_BaseButton, {
								label: unref(editing) ? "حفظ التغييرات" : "إضافة الشريط",
								color: "primary",
								loading: unref(saving),
								onClick: submit
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(_component_BaseButton, {
								label: "إلغاء",
								variant: "outline",
								color: "info",
								onClick: close
							}, null, _parent, _scopeId));
						} else return [createVNode(_component_BaseButton, {
							label: unref(editing) ? "حفظ التغييرات" : "إضافة الشريط",
							color: "primary",
							loading: unref(saving),
							onClick: submit
						}, null, 8, ["label", "loading"]), createVNode(_component_BaseButton, {
							label: "إلغاء",
							variant: "outline",
							color: "info",
							onClick: close
						}, null, 8, ["onClick"])];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/promo-strips.vue
var _sfc_setup = promo_strips_vue_vue_type_script_setup_true_lang_default.setup;
promo_strips_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/promo-strips.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var promo_strips_default = promo_strips_vue_vue_type_script_setup_true_lang_default;

export { promo_strips_default as default };
//# sourceMappingURL=promo-strips-DNjiRH0q.mjs.map
