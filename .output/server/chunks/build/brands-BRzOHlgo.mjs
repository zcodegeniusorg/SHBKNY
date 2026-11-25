import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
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
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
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
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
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
import './VSelect-u-UCs2f0.mjs';
import './VList-Cl9exoxr.mjs';
import './VDivider-BADHi5Jd.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/pages/admin/brands.vue?vue&type=script&setup=true&lang.ts
var brands_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "brands",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "العلامات التجارية — الإدارة" });
		const { can } = useAdmin();
		const canView = computed(() => can("catalog.view"));
		const canManage = computed(() => can("catalog.manage"));
		const brands = ref([]);
		const meta = ref(null);
		const loading = ref(false);
		const error = ref("");
		const alert = ref("");
		const alertType = ref("success");
		const actingKey = ref("");
		const filters = reactive({ search: "" });
		const dialog = ref(false);
		const saving = ref(false);
		const submitError = ref("");
		const fieldErrorsRaw = ref({});
		const form = reactive({
			name: "",
			slug: "",
			category_id: null,
			is_active: true
		});
		const categories = ref([]);
		const categoryOptions = computed(() => {
			const flat = [];
			const walk = (nodes, prefix) => {
				for (const node of nodes) {
					flat.push({
						id: node.id,
						label: `${prefix}${node.name}`
					});
					if (node.children?.length) walk(node.children, `${prefix}${node.name} / `);
				}
			};
			walk(categories.value, "");
			return flat;
		});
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
				const res = await api(`/api/v1/admin/brands?${params.toString()}`);
				brands.value = res.data;
				meta.value = res.meta.pagination;
			} catch (err) {
				error.value = mapFetchError(err).message;
			} finally {
				loading.value = false;
			}
		}
		function openCreate() {
			form.name = "";
			form.slug = "";
			form.category_id = null;
			form.is_active = true;
			fieldErrorsRaw.value = {};
			submitError.value = "";
			dialog.value = true;
		}
		async function submit() {
			submitError.value = "";
			fieldErrorsRaw.value = {};
			if (!form.name.trim()) {
				submitError.value = "الاسم مطلوب.";
				return;
			}
			if (!form.slug.trim()) {
				submitError.value = "الرابط (slug) مطلوب.";
				return;
			}
			if (!/^[a-z0-9-]+$/i.test(form.slug.trim())) {
				submitError.value = "الرابط يجب أن يحتوي حروف لاتينية وأرقام وشرطة فقط.";
				return;
			}
			if (!form.category_id) {
				submitError.value = "التصنيف مطلوب.";
				return;
			}
			saving.value = true;
			try {
				await api("/api/v1/admin/brands", {
					method: "POST",
					body: {
						name: form.name.trim(),
						slug: form.slug.trim(),
						category_id: form.category_id,
						is_active: form.is_active
					}
				});
				dialog.value = false;
				setAlert(`تمت إضافة العلامة «${form.name}».`, "success");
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
		async function remove(brand) {
			actingKey.value = String(brand.id);
			try {
				await api(`/api/v1/admin/brands/${brand.id}`, { method: "DELETE" });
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
				await api(`/api/v1/admin/brands/${brand.id}/duplicate`, { method: "POST" });
				setAlert(`تم نسخ العلامة «${brand.name}» كمسودة.`, "success");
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
			const _component_BaseSelect = BaseSelect_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-55843caf>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "العلامات التجارية",
				subtitle: "علامات المنصة العامة وعلامات المتاجر — تُظهر في المنصة وصفحات المتاجر.",
				icon: "mdi-tag-heart-outline",
				color: "info"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بعرض العلامات التجارية. تواصل مع مدير النظام.",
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
				_push(`<div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6" data-v-55843caf>`);
				_push(ssrRenderComponent(_component_BaseTextField, {
					modelValue: unref(filters).search,
					"onUpdate:modelValue": ($event) => unref(filters).search = $event,
					placeholder: "بحث بالاسم أو الرابط...",
					clearable: "",
					"prepend-inner-icon": "mdi-magnify",
					"hide-details": "",
					class: "flex-grow-1",
					style: { "max-width": "360px" },
					onKeyup: ($event) => load(1)
				}, null, _parent));
				if (unref(canManage)) _push(ssrRenderComponent(_component_BaseButton, {
					label: "إضافة علامة",
					color: "primary",
					"prepend-icon": "mdi-plus",
					onClick: openCreate
				}, null, _parent));
				else _push(`<!---->`);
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
					text: "أضف علامة تجارية عامة أو انتظر إضافات المتاجر لعلاماتها الخاصة."
				}, null, _parent));
				else {
					_push(`<div data-v-55843caf>`);
					_push(ssrRenderComponent(_component_BaseCard, { class: "mb-6 overflow-hidden" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(VTable, { class: "shk-brands-table" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<thead data-v-55843caf${_scopeId}><tr data-v-55843caf${_scopeId}><th class="text-right" data-v-55843caf${_scopeId}>الاسم</th><th class="text-right" data-v-55843caf${_scopeId}>المصدر</th><th class="text-right" data-v-55843caf${_scopeId}>التصنيف</th><th class="text-right" data-v-55843caf${_scopeId}>الرابط (slug)</th><th class="text-right" data-v-55843caf${_scopeId}>الحالة</th><th class="text-left text-nowrap" style="${ssrRenderStyle({ "width": "1%" })}" data-v-55843caf${_scopeId}>إجراءات</th></tr></thead><tbody data-v-55843caf${_scopeId}><!--[-->`);
										ssrRenderList(unref(brands), (brand) => {
											_push(`<tr data-v-55843caf${_scopeId}><td data-v-55843caf${_scopeId}><div class="d-flex align-center gap-3" data-v-55843caf${_scopeId}><div class="logo-thumb d-flex align-center justify-center flex-shrink-0" data-v-55843caf${_scopeId}>`);
											if (brand.logo_url) _push(ssrRenderComponent(VImg, {
												src: brand.logo_url,
												cover: ""
											}, null, _parent, _scopeId));
											else _push(ssrRenderComponent(VIcon, {
												size: "18",
												class: "text-slate-600"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`mdi-tag-heart-outline`);
													else return [createTextVNode("mdi-tag-heart-outline")];
												}),
												_: 2
											}, _parent, _scopeId));
											_push(`</div><div class="font-weight-bold text-ink" data-v-55843caf${_scopeId}>${ssrInterpolate(brand.name)}</div></div></td><td data-v-55843caf${_scopeId}>`);
											_push(ssrRenderComponent(_component_BaseBadge, {
												label: brand.store_id ? `متجر #${brand.store_id}` : "منصة عامة",
												color: brand.store_id ? "info" : "primary",
												"text-color": "on-primary",
												size: "small"
											}, null, _parent, _scopeId));
											_push(`</td><td class="text-body-2" data-v-55843caf${_scopeId}>${ssrInterpolate(brand.category?.name ?? "—")}</td><td class="text-caption text-slate-600" dir="ltr" data-v-55843caf${_scopeId}>${ssrInterpolate(brand.slug)}</td><td data-v-55843caf${_scopeId}>`);
											_push(ssrRenderComponent(_component_BaseBadge, {
												label: brand.is_active ? "نشطة" : "مخفية",
												color: brand.is_active ? "success" : "info",
												"text-color": "on-primary",
												size: "small"
											}, null, _parent, _scopeId));
											_push(`</td><td class="text-left" data-v-55843caf${_scopeId}><div class="d-flex align-center justify-end gx-1 text-nowrap" data-v-55843caf${_scopeId}>`);
											if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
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
											else _push(`<!---->`);
											if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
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
											else _push(`<!---->`);
											_push(`</div></td></tr>`);
										});
										_push(`<!--]--></tbody>`);
									} else return [createVNode("thead", null, [createVNode("tr", null, [
										createVNode("th", { class: "text-right" }, "الاسم"),
										createVNode("th", { class: "text-right" }, "المصدر"),
										createVNode("th", { class: "text-right" }, "التصنيف"),
										createVNode("th", { class: "text-right" }, "الرابط (slug)"),
										createVNode("th", { class: "text-right" }, "الحالة"),
										createVNode("th", {
											class: "text-left text-nowrap",
											style: { "width": "1%" }
										}, "إجراءات")
									])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(brands), (brand) => {
										return openBlock(), createBlock("tr", { key: brand.id }, [
											createVNode("td", null, [createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode("div", { class: "logo-thumb d-flex align-center justify-center flex-shrink-0" }, [brand.logo_url ? (openBlock(), createBlock(VImg, {
												key: 0,
												src: brand.logo_url,
												cover: ""
											}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
												key: 1,
												size: "18",
												class: "text-slate-600"
											}, {
												default: withCtx(() => [createTextVNode("mdi-tag-heart-outline")]),
												_: 1
											}))]), createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(brand.name), 1)])]),
											createVNode("td", null, [createVNode(_component_BaseBadge, {
												label: brand.store_id ? `متجر #${brand.store_id}` : "منصة عامة",
												color: brand.store_id ? "info" : "primary",
												"text-color": "on-primary",
												size: "small"
											}, null, 8, ["label", "color"])]),
											createVNode("td", { class: "text-body-2" }, toDisplayString(brand.category?.name ?? "—"), 1),
											createVNode("td", {
												class: "text-caption text-slate-600",
												dir: "ltr"
											}, toDisplayString(brand.slug), 1),
											createVNode("td", null, [createVNode(_component_BaseBadge, {
												label: brand.is_active ? "نشطة" : "مخفية",
												color: brand.is_active ? "success" : "info",
												"text-color": "on-primary",
												size: "small"
											}, null, 8, ["label", "color"])]),
											createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [unref(canManage) ? (openBlock(), createBlock(VBtn, {
												key: 0,
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-content-copy",
												loading: acting(brand.id),
												onClick: ($event) => copy(brand)
											}, {
												default: withCtx(() => [createTextVNode(" نسخ ")]),
												_: 1
											}, 8, ["loading", "onClick"])) : createCommentVNode("", true), unref(canManage) ? (openBlock(), createBlock(VBtn, {
												key: 1,
												color: "error",
												variant: "tonal",
												size: "small",
												loading: acting(brand.id),
												onClick: ($event) => remove(brand)
											}, {
												default: withCtx(() => [createTextVNode(" حذف ")]),
												_: 1
											}, 8, ["loading", "onClick"])) : createCommentVNode("", true)])])
										]);
									}), 128))])];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(VTable, { class: "shk-brands-table" }, {
								default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
									createVNode("th", { class: "text-right" }, "الاسم"),
									createVNode("th", { class: "text-right" }, "المصدر"),
									createVNode("th", { class: "text-right" }, "التصنيف"),
									createVNode("th", { class: "text-right" }, "الرابط (slug)"),
									createVNode("th", { class: "text-right" }, "الحالة"),
									createVNode("th", {
										class: "text-left text-nowrap",
										style: { "width": "1%" }
									}, "إجراءات")
								])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(brands), (brand) => {
									return openBlock(), createBlock("tr", { key: brand.id }, [
										createVNode("td", null, [createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode("div", { class: "logo-thumb d-flex align-center justify-center flex-shrink-0" }, [brand.logo_url ? (openBlock(), createBlock(VImg, {
											key: 0,
											src: brand.logo_url,
											cover: ""
										}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
											key: 1,
											size: "18",
											class: "text-slate-600"
										}, {
											default: withCtx(() => [createTextVNode("mdi-tag-heart-outline")]),
											_: 1
										}))]), createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(brand.name), 1)])]),
										createVNode("td", null, [createVNode(_component_BaseBadge, {
											label: brand.store_id ? `متجر #${brand.store_id}` : "منصة عامة",
											color: brand.store_id ? "info" : "primary",
											"text-color": "on-primary",
											size: "small"
										}, null, 8, ["label", "color"])]),
										createVNode("td", { class: "text-body-2" }, toDisplayString(brand.category?.name ?? "—"), 1),
										createVNode("td", {
											class: "text-caption text-slate-600",
											dir: "ltr"
										}, toDisplayString(brand.slug), 1),
										createVNode("td", null, [createVNode(_component_BaseBadge, {
											label: brand.is_active ? "نشطة" : "مخفية",
											color: brand.is_active ? "success" : "info",
											"text-color": "on-primary",
											size: "small"
										}, null, 8, ["label", "color"])]),
										createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 0,
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-content-copy",
											loading: acting(brand.id),
											onClick: ($event) => copy(brand)
										}, {
											default: withCtx(() => [createTextVNode(" نسخ ")]),
											_: 1
										}, 8, ["loading", "onClick"])) : createCommentVNode("", true), unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 1,
											color: "error",
											variant: "tonal",
											size: "small",
											loading: acting(brand.id),
											onClick: ($event) => remove(brand)
										}, {
											default: withCtx(() => [createTextVNode(" حذف ")]),
											_: 1
										}, 8, ["loading", "onClick"])) : createCommentVNode("", true)])])
									]);
								}), 128))])]),
								_: 1
							})];
						}),
						_: 1
					}, _parent));
					if (unref(meta) && unref(meta).last_page > 1) {
						_push(`<div class="d-flex justify-center mt-6" data-v-55843caf>`);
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
					"max-width": 480,
					title: "إضافة علامة تجارية عامة"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="pa-2" data-v-55843caf${_scopeId}>`);
							_push(ssrRenderComponent(_component_BaseTextField, {
								modelValue: unref(form).name,
								"onUpdate:modelValue": ($event) => unref(form).name = $event,
								label: "الاسم *",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("name")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(_component_BaseTextField, {
								modelValue: unref(form).slug,
								"onUpdate:modelValue": ($event) => unref(form).slug = $event,
								label: "الرابط (slug) *",
								placeholder: "electronics-brand",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("slug")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(_component_BaseSelect, {
								modelValue: unref(form).category_id,
								"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
								label: "التصنيف *",
								items: unref(categoryOptions),
								"item-title": "label",
								"item-value": "id",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("category_id")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(VSwitch, {
								modelValue: unref(form).is_active,
								"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
								color: "success",
								label: "نشطة وتظهر للمستخدمين",
								"hide-details": ""
							}, null, _parent, _scopeId));
							if (unref(submitError)) _push(`<p class="text-error text-body-2 mt-3 mb-0" data-v-55843caf${_scopeId}>${ssrInterpolate(unref(submitError))}</p>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else return [createVNode("div", { class: "pa-2" }, [
							createVNode(_component_BaseTextField, {
								modelValue: unref(form).name,
								"onUpdate:modelValue": ($event) => unref(form).name = $event,
								label: "الاسم *",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("name")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode(_component_BaseTextField, {
								modelValue: unref(form).slug,
								"onUpdate:modelValue": ($event) => unref(form).slug = $event,
								label: "الرابط (slug) *",
								placeholder: "electronics-brand",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("slug")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode(_component_BaseSelect, {
								modelValue: unref(form).category_id,
								"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
								label: "التصنيف *",
								items: unref(categoryOptions),
								"item-title": "label",
								"item-value": "id",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("category_id")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"items",
								"error-messages"
							]),
							createVNode(VSwitch, {
								modelValue: unref(form).is_active,
								"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
								color: "success",
								label: "نشطة وتظهر للمستخدمين",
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
								label: "إضافة العلامة",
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
							label: "إضافة العلامة",
							color: "primary",
							loading: unref(saving),
							onClick: submit
						}, null, 8, ["loading"]), createVNode(_component_BaseButton, {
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
//#region app/pages/admin/brands.vue
var _sfc_setup = brands_vue_vue_type_script_setup_true_lang_default.setup;
brands_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/brands.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var brands_default = /*#__PURE__*/ _plugin_vue_export_helper_default(brands_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-55843caf"]]);

export { brands_default as default };
//# sourceMappingURL=brands-BRzOHlgo.mjs.map
