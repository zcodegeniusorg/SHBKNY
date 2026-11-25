import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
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
import { V as VFileInput } from './VFileInput-emoouH3v.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, computed, ref, reactive, unref, withCtx, createTextVNode, createVNode, openBlock, createBlock, Fragment, renderList, toDisplayString, createCommentVNode, isRef, useSSRContext } from 'vue';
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
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VDialog-DKTNQXq5.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VAlert-DfwXkw-b.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/pages/admin/banners.vue?vue&type=script&setup=true&lang.ts
var banners_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "banners",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "بانرات المنصة — الإدارة" });
		const { can } = useAdmin();
		const canView = computed(() => can("home_sections.view"));
		const canManage = computed(() => can("home_sections.manage"));
		const banners = ref([]);
		const meta = ref(null);
		const loading = ref(false);
		const error = ref("");
		const alert = ref("");
		const alertType = ref("success");
		const actingKey = ref("");
		const filters = reactive({ search: "" });
		const dialog = ref(false);
		const editing = ref(false);
		const editingBanner = ref(null);
		const saving = ref(false);
		const submitError = ref("");
		const fieldErrorsRaw = ref({});
		const form = reactive({
			name_ar: "",
			name_en: "",
			link: "",
			sort_order: 0,
			is_active: true
		});
		const desktopFile = ref(null);
		const mobileFile = ref(null);
		function acting(id) {
			return actingKey.value === String(id);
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
				const res = await api(`/api/v1/admin/banners?${params.toString()}`);
				banners.value = res.data;
				meta.value = res.meta.pagination;
			} catch (err) {
				error.value = mapFetchError(err).message;
			} finally {
				loading.value = false;
			}
		}
		function resetForm() {
			form.name_ar = "";
			form.name_en = "";
			form.link = "";
			form.sort_order = 0;
			form.is_active = true;
			desktopFile.value = null;
			mobileFile.value = null;
			fieldErrorsRaw.value = {};
			submitError.value = "";
		}
		function openCreate() {
			editing.value = false;
			editingBanner.value = null;
			resetForm();
			dialog.value = true;
		}
		function openEdit(banner) {
			editing.value = true;
			editingBanner.value = banner;
			resetForm();
			form.name_ar = banner.name_ar;
			form.name_en = banner.name_en ?? "";
			form.link = banner.link ?? "";
			form.sort_order = banner.sort_order;
			form.is_active = banner.is_active;
			dialog.value = true;
		}
		function buildPayload() {
			const hasFiles = desktopFile.value instanceof File || mobileFile.value instanceof File;
			const payload = {
				name_ar: form.name_ar.trim(),
				name_en: form.name_en.trim() || null,
				link: form.link.trim() || null,
				sort_order: form.sort_order,
				is_active: form.is_active
			};
			if (!hasFiles) return payload;
			const fd = new FormData();
			const append = (key, value) => {
				if (value === null || value === void 0) return;
				if (value instanceof File) fd.append(key, value);
				else fd.append(key, typeof value === "boolean" ? value ? "1" : "0" : String(value));
			};
			for (const [key, value] of Object.entries(payload)) append(key, value);
			append("image_desktop", desktopFile.value);
			append("image_mobile", mobileFile.value);
			return fd;
		}
		async function submit() {
			submitError.value = "";
			fieldErrorsRaw.value = {};
			if (!form.name_ar.trim()) {
				submitError.value = "الاسم بالعربية مطلوب.";
				return;
			}
			const body = buildPayload();
			saving.value = true;
			try {
				const path = editingBanner.value ? `/api/v1/admin/banners/${editingBanner.value.id}` : "/api/v1/admin/banners";
				let method = editingBanner.value ? "PUT" : "POST";
				if (body instanceof FormData && editingBanner.value) {
					body.append("_method", "PUT");
					method = "POST";
				}
				await api(path, {
					method,
					body
				});
				dialog.value = false;
				setAlert(editingBanner.value ? "تم تحديث البانر." : "تمت إضافة البانر.", "success");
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
		async function remove(banner) {
			actingKey.value = String(banner.id);
			try {
				await api(`/api/v1/admin/banners/${banner.id}`, { method: "DELETE" });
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
				await api(`/api/v1/admin/banners/${banner.id}/duplicate`, { method: "POST" });
				setAlert(`تم نسخ البانر «${banner.name_ar}» كمسودة.`, "success");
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
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-0aebe1c7>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "بانرات المنصة",
				subtitle: "السلايدر الذي يظهر أعلى الصفحة الرئيسية.",
				icon: "mdi-image-multiple-outline",
				color: "info"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بإدارة بانرات المنصة. تواصل مع مدير النظام.",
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
				_push(`<div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6" data-v-0aebe1c7>`);
				_push(ssrRenderComponent(_component_BaseTextField, {
					modelValue: unref(filters).search,
					"onUpdate:modelValue": ($event) => unref(filters).search = $event,
					placeholder: "بحث بالاسم العربي أو الإنجليزي...",
					clearable: "",
					"prepend-inner-icon": "mdi-magnify",
					"hide-details": "",
					class: "flex-grow-1",
					style: { "max-width": "360px" },
					onKeyup: ($event) => load(1)
				}, null, _parent));
				_push(ssrRenderComponent(_component_BaseButton, {
					label: "إضافة بانر",
					color: "primary",
					"prepend-icon": "mdi-plus",
					onClick: openCreate
				}, null, _parent));
				_push(`</div>`);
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
					text: "أضف بانرًا ليظهر كسلايدر أعلى الصفحة الرئيسية."
				}, null, _parent));
				else {
					_push(`<div data-v-0aebe1c7>`);
					_push(ssrRenderComponent(_component_BaseCard, { class: "mb-6 overflow-hidden" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(VTable, { class: "shk-banners-table" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<thead data-v-0aebe1c7${_scopeId}><tr data-v-0aebe1c7${_scopeId}><th class="text-center" style="${ssrRenderStyle({ "width": "64px" })}" data-v-0aebe1c7${_scopeId}>الصورة</th><th class="text-right" data-v-0aebe1c7${_scopeId}>الاسم</th><th class="text-right" data-v-0aebe1c7${_scopeId}>الرابط</th><th class="text-right" data-v-0aebe1c7${_scopeId}>الترتيب</th><th class="text-right" data-v-0aebe1c7${_scopeId}>الحالة</th><th class="text-left text-nowrap" style="${ssrRenderStyle({ "width": "1%" })}" data-v-0aebe1c7${_scopeId}>إجراءات</th></tr></thead><tbody data-v-0aebe1c7${_scopeId}><!--[-->`);
										ssrRenderList(unref(banners), (banner) => {
											_push(`<tr data-v-0aebe1c7${_scopeId}><td class="text-center" data-v-0aebe1c7${_scopeId}><div class="banner-thumb d-flex align-center justify-center" data-v-0aebe1c7${_scopeId}>`);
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
											_push(`</div></td><td data-v-0aebe1c7${_scopeId}><div class="font-weight-bold text-ink" data-v-0aebe1c7${_scopeId}>${ssrInterpolate(banner.name_ar)}</div>`);
											if (banner.name_en) _push(`<span class="text-caption text-slate-600 d-block" data-v-0aebe1c7${_scopeId}>${ssrInterpolate(banner.name_en)}</span>`);
											else _push(`<!---->`);
											_push(`</td><td class="text-caption text-slate-600" dir="ltr" data-v-0aebe1c7${_scopeId}>${ssrInterpolate(banner.link || "—")}</td><td class="text-body-2" data-v-0aebe1c7${_scopeId}>${ssrInterpolate(banner.sort_order)}</td><td data-v-0aebe1c7${_scopeId}>`);
											_push(ssrRenderComponent(_component_BaseBadge, {
												label: banner.is_active ? "ظاهر" : "مخفي",
												color: banner.is_active ? "success" : "info",
												"text-color": "on-primary",
												size: "small"
											}, null, _parent, _scopeId));
											_push(`</td><td class="text-left" data-v-0aebe1c7${_scopeId}><div class="d-flex align-center justify-end gx-1 text-nowrap" data-v-0aebe1c7${_scopeId}>`);
											if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-pencil-outline",
												onClick: ($event) => openEdit(banner)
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
												loading: acting(banner.id),
												onClick: ($event) => copy(banner)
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
												loading: acting(banner.id),
												onClick: ($event) => remove(banner)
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
											class: "text-center",
											style: { "width": "64px" }
										}, "الصورة"),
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
											createVNode("td", { class: "text-center" }, [createVNode("div", { class: "banner-thumb d-flex align-center justify-center" }, [banner.image_desktop ? (openBlock(), createBlock(VImg, {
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
											createVNode("td", null, [createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(banner.name_ar), 1), banner.name_en ? (openBlock(), createBlock("span", {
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
												unref(canManage) ? (openBlock(), createBlock(VBtn, {
													key: 0,
													variant: "tonal",
													size: "small",
													"prepend-icon": "mdi-pencil-outline",
													onClick: ($event) => openEdit(banner)
												}, {
													default: withCtx(() => [createTextVNode(" تعديل ")]),
													_: 1
												}, 8, ["onClick"])) : createCommentVNode("", true),
												unref(canManage) ? (openBlock(), createBlock(VBtn, {
													key: 1,
													variant: "tonal",
													size: "small",
													"prepend-icon": "mdi-content-copy",
													loading: acting(banner.id),
													onClick: ($event) => copy(banner)
												}, {
													default: withCtx(() => [createTextVNode(" نسخ ")]),
													_: 1
												}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
												unref(canManage) ? (openBlock(), createBlock(VBtn, {
													key: 2,
													color: "error",
													variant: "tonal",
													size: "small",
													loading: acting(banner.id),
													onClick: ($event) => remove(banner)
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
							else return [createVNode(VTable, { class: "shk-banners-table" }, {
								default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
									createVNode("th", {
										class: "text-center",
										style: { "width": "64px" }
									}, "الصورة"),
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
										createVNode("td", { class: "text-center" }, [createVNode("div", { class: "banner-thumb d-flex align-center justify-center" }, [banner.image_desktop ? (openBlock(), createBlock(VImg, {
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
										createVNode("td", null, [createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(banner.name_ar), 1), banner.name_en ? (openBlock(), createBlock("span", {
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
											unref(canManage) ? (openBlock(), createBlock(VBtn, {
												key: 0,
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-pencil-outline",
												onClick: ($event) => openEdit(banner)
											}, {
												default: withCtx(() => [createTextVNode(" تعديل ")]),
												_: 1
											}, 8, ["onClick"])) : createCommentVNode("", true),
											unref(canManage) ? (openBlock(), createBlock(VBtn, {
												key: 1,
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-content-copy",
												loading: acting(banner.id),
												onClick: ($event) => copy(banner)
											}, {
												default: withCtx(() => [createTextVNode(" نسخ ")]),
												_: 1
											}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
											unref(canManage) ? (openBlock(), createBlock(VBtn, {
												key: 2,
												color: "error",
												variant: "tonal",
												size: "small",
												loading: acting(banner.id),
												onClick: ($event) => remove(banner)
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
						_push(`<div class="d-flex justify-center mt-6" data-v-0aebe1c7>`);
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
					title: unref(editing) ? "تعديل البانر" : "إضافة بانر"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="pa-2" data-v-0aebe1c7${_scopeId}>`);
							_push(ssrRenderComponent(VRow, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "6"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: unref(form).name_ar,
													"onUpdate:modelValue": ($event) => unref(form).name_ar = $event,
													label: "الاسم بالعربية *",
													required: "",
													class: "mb-4",
													"error-messages": fieldErrors("name_ar")
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: unref(form).name_ar,
													"onUpdate:modelValue": ($event) => unref(form).name_ar = $event,
													label: "الاسم بالعربية *",
													required: "",
													class: "mb-4",
													"error-messages": fieldErrors("name_ar")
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
													modelValue: unref(form).name_en,
													"onUpdate:modelValue": ($event) => unref(form).name_en = $event,
													label: "الاسم بالإنجليزية",
													class: "mb-4",
													"error-messages": fieldErrors("name_en")
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: unref(form).name_en,
													"onUpdate:modelValue": ($event) => unref(form).name_en = $event,
													label: "الاسم بالإنجليزية",
													class: "mb-4",
													"error-messages": fieldErrors("name_en")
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
											modelValue: unref(form).name_ar,
											"onUpdate:modelValue": ($event) => unref(form).name_ar = $event,
											label: "الاسم بالعربية *",
											required: "",
											class: "mb-4",
											"error-messages": fieldErrors("name_ar")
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
											modelValue: unref(form).name_en,
											"onUpdate:modelValue": ($event) => unref(form).name_en = $event,
											label: "الاسم بالإنجليزية",
											class: "mb-4",
											"error-messages": fieldErrors("name_en")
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
							_push(`<div class="text-subtitle-2 font-weight-bold mb-2" data-v-0aebe1c7${_scopeId}>صورة الشاشات الكبيرة</div>`);
							if (unref(editingBanner)?.image_desktop) {
								_push(`<div class="mb-2" data-v-0aebe1c7${_scopeId}>`);
								_push(ssrRenderComponent(VImg, {
									src: unref(editingBanner).image_desktop,
									height: "110",
									cover: "",
									class: "rounded"
								}, null, _parent, _scopeId));
								_push(`</div>`);
							} else _push(`<!---->`);
							_push(ssrRenderComponent(VFileInput, {
								modelValue: unref(desktopFile),
								"onUpdate:modelValue": ($event) => isRef(desktopFile) ? desktopFile.value = $event : null,
								accept: "image/*",
								"prepend-icon": "mdi-desktop-mac-dashboard",
								label: "اختر صورة (جديد أو استبدال)",
								density: "comfortable",
								variant: "outlined",
								"hide-details": "",
								class: "mb-4",
								"error-messages": fieldErrors("image_desktop")
							}, null, _parent, _scopeId));
							_push(`<div class="text-subtitle-2 font-weight-bold mb-2" data-v-0aebe1c7${_scopeId}>صورة الموبايل</div>`);
							if (unref(editingBanner)?.image_mobile) {
								_push(`<div class="mb-2" data-v-0aebe1c7${_scopeId}>`);
								_push(ssrRenderComponent(VImg, {
									src: unref(editingBanner).image_mobile,
									height: "110",
									cover: "",
									class: "rounded"
								}, null, _parent, _scopeId));
								_push(`</div>`);
							} else _push(`<!---->`);
							_push(ssrRenderComponent(VFileInput, {
								modelValue: unref(mobileFile),
								"onUpdate:modelValue": ($event) => isRef(mobileFile) ? mobileFile.value = $event : null,
								accept: "image/*",
								"prepend-icon": "mdi-cellphone",
								label: "اختر صورة (جديد أو استبدال)",
								density: "comfortable",
								variant: "outlined",
								"hide-details": "",
								class: "mb-4",
								"error-messages": fieldErrors("image_mobile")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(VRow, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "7"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: unref(form).link,
													"onUpdate:modelValue": ($event) => unref(form).link = $event,
													label: "الرابط عند الضغط",
													placeholder: "/products أو https://...",
													class: "mb-4",
													"error-messages": fieldErrors("link")
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: unref(form).link,
													"onUpdate:modelValue": ($event) => unref(form).link = $event,
													label: "الرابط عند الضغط",
													placeholder: "/products أو https://...",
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
											modelValue: unref(form).link,
											"onUpdate:modelValue": ($event) => unref(form).link = $event,
											label: "الرابط عند الضغط",
											placeholder: "/products أو https://...",
											class: "mb-4",
											"error-messages": fieldErrors("link")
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
							_push(ssrRenderComponent(VSwitch, {
								modelValue: unref(form).is_active,
								"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
								color: "success",
								label: "إظهار البانر",
								"hide-details": ""
							}, null, _parent, _scopeId));
							if (unref(submitError)) _push(`<p class="text-error text-body-2 mt-3 mb-0" data-v-0aebe1c7${_scopeId}>${ssrInterpolate(unref(submitError))}</p>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else return [createVNode("div", { class: "pa-2" }, [
							createVNode(VRow, null, {
								default: withCtx(() => [createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).name_ar,
										"onUpdate:modelValue": ($event) => unref(form).name_ar = $event,
										label: "الاسم بالعربية *",
										required: "",
										class: "mb-4",
										"error-messages": fieldErrors("name_ar")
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
										modelValue: unref(form).name_en,
										"onUpdate:modelValue": ($event) => unref(form).name_en = $event,
										label: "الاسم بالإنجليزية",
										class: "mb-4",
										"error-messages": fieldErrors("name_en")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "صورة الشاشات الكبيرة"),
							unref(editingBanner)?.image_desktop ? (openBlock(), createBlock("div", {
								key: 0,
								class: "mb-2"
							}, [createVNode(VImg, {
								src: unref(editingBanner).image_desktop,
								height: "110",
								cover: "",
								class: "rounded"
							}, null, 8, ["src"])])) : createCommentVNode("", true),
							createVNode(VFileInput, {
								modelValue: unref(desktopFile),
								"onUpdate:modelValue": ($event) => isRef(desktopFile) ? desktopFile.value = $event : null,
								accept: "image/*",
								"prepend-icon": "mdi-desktop-mac-dashboard",
								label: "اختر صورة (جديد أو استبدال)",
								density: "comfortable",
								variant: "outlined",
								"hide-details": "",
								class: "mb-4",
								"error-messages": fieldErrors("image_desktop")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "صورة الموبايل"),
							unref(editingBanner)?.image_mobile ? (openBlock(), createBlock("div", {
								key: 1,
								class: "mb-2"
							}, [createVNode(VImg, {
								src: unref(editingBanner).image_mobile,
								height: "110",
								cover: "",
								class: "rounded"
							}, null, 8, ["src"])])) : createCommentVNode("", true),
							createVNode(VFileInput, {
								modelValue: unref(mobileFile),
								"onUpdate:modelValue": ($event) => isRef(mobileFile) ? mobileFile.value = $event : null,
								accept: "image/*",
								"prepend-icon": "mdi-cellphone",
								label: "اختر صورة (جديد أو استبدال)",
								density: "comfortable",
								variant: "outlined",
								"hide-details": "",
								class: "mb-4",
								"error-messages": fieldErrors("image_mobile")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode(VRow, null, {
								default: withCtx(() => [createVNode(VCol, {
									cols: "12",
									md: "7"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).link,
										"onUpdate:modelValue": ($event) => unref(form).link = $event,
										label: "الرابط عند الضغط",
										placeholder: "/products أو https://...",
										class: "mb-4",
										"error-messages": fieldErrors("link")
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
							createVNode(VSwitch, {
								modelValue: unref(form).is_active,
								"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
								color: "success",
								label: "إظهار البانر",
								"hide-details": ""
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							unref(submitError) ? (openBlock(), createBlock("p", {
								key: 2,
								class: "text-error text-body-2 mt-3 mb-0"
							}, toDisplayString(unref(submitError)), 1)) : createCommentVNode("", true)
						])];
					}),
					actions: withCtx(({ close }, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(_component_BaseButton, {
								label: unref(editing) ? "حفظ التغييرات" : "إضافة البانر",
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
							label: unref(editing) ? "حفظ التغييرات" : "إضافة البانر",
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
//#region app/pages/admin/banners.vue
var _sfc_setup = banners_vue_vue_type_script_setup_true_lang_default.setup;
banners_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/banners.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var banners_default = /*#__PURE__*/ _plugin_vue_export_helper_default(banners_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-0aebe1c7"]]);

export { banners_default as default };
//# sourceMappingURL=banners-BUuMWBYD.mjs.map
