import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VSpacer } from './VSpacer-BH1aQJW2.mjs';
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
import { V as VCheckbox } from './VCheckbox-BTrl3qNH.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { V as VTextarea } from './VTextarea--gOFALk3.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, computed, ref, reactive, unref, isRef, withCtx, createTextVNode, createVNode, openBlock, createBlock, Fragment, renderList, toDisplayString, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderList } from 'vue/server-renderer';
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
import './createSimpleFunctional-0YMUCo57.mjs';
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './dimensions-BH5nq_OX.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './auth-xTqoD1xO.mjs';
import './admin-access-DCHDyI_R.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './VCard-DcnrgeKe.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VDialog-DKTNQXq5.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VAlert-DfwXkw-b.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/pages/admin/packages.vue?vue&type=script&setup=true&lang.ts
var packages_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "packages",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "الباقات — الإدارة" });
		const { can } = useAdmin();
		const canView = computed(() => can("packages.view"));
		const canManage = computed(() => can("packages.manage"));
		const loading = ref(true);
		const error = ref("");
		const alert = ref("");
		const alertType = ref("success");
		const acting = ref(null);
		const onlyActive = ref(false);
		const page = ref(1);
		const totalPage = ref(1);
		const currency = ref("EGP");
		const rows = ref([]);
		const dialog = ref(false);
		const saving = ref(false);
		const editing = ref(null);
		const submitError = ref("");
		const fieldErrorsRaw = ref({});
		const form = reactive({
			name: "",
			slug: "",
			description: "",
			price: 0,
			duration_days: 365,
			is_active: true,
			sort_order: 0
		});
		const features = ref([]);
		function setAlert(message, type) {
			alert.value = message;
			alertType.value = type;
		}
		async function load() {
			loading.value = true;
			error.value = "";
			try {
				const params = new URLSearchParams({
					per_page: "20",
					page: String(page.value)
				});
				if (onlyActive.value) params.set("active", "1");
				const res = await api(`/api/v1/admin/packages?${params.toString()}`);
				rows.value = res.data ?? [];
				page.value = res.meta?.current_page ?? page.value;
				totalPage.value = res.meta?.last_page ?? 1;
				if (rows.value[0]) currency.value = rows.value[0].currency;
			} catch (err) {
				error.value = mapFetchError(err).message;
			} finally {
				loading.value = false;
			}
		}
		function openCreate() {
			editing.value = null;
			form.name = "";
			form.slug = "";
			form.description = "";
			form.price = 0;
			form.duration_days = 365;
			form.is_active = true;
			form.sort_order = (rows.value.length + 1) * 10;
			features.value = [];
			submitError.value = "";
			fieldErrorsRaw.value = {};
			dialog.value = true;
		}
		function openEdit(row) {
			editing.value = row;
			form.name = row.name;
			form.slug = row.slug;
			form.description = row.description ?? "";
			form.price = Number(row.price);
			form.duration_days = row.duration_days;
			form.is_active = row.is_active;
			form.sort_order = row.sort_order;
			features.value = row.features.map((f) => ({
				...f,
				limit: f.limit ?? 0
			}));
			submitError.value = "";
			fieldErrorsRaw.value = {};
			dialog.value = true;
		}
		function fieldErrors(key) {
			return fieldErrorsRaw.value[key];
		}
		function addFeature() {
			features.value.push({
				key: "",
				label: "",
				enabled: true,
				limit: 0
			});
		}
		function removeFeature(index) {
			features.value.splice(index, 1);
		}
		async function submit() {
			submitError.value = "";
			fieldErrorsRaw.value = {};
			if (!form.name.trim()) {
				submitError.value = "اسم الباقة مطلوب.";
				return;
			}
			if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug.trim())) {
				submitError.value = "الرابط يجب أن يكون أحرفًا لاتينية صغيرة وأرقام وشواشر فقط (مثل pro).";
				return;
			}
			if (!Number.isFinite(form.price) || form.price < 0) {
				submitError.value = "السعر يجب أن يكون رقمًا موجبًا أو صفرًا (للباقة المجانية).";
				return;
			}
			if (!Number.isInteger(form.duration_days) || form.duration_days < 1) {
				submitError.value = "المدة يجب أن تكون يومًا واحدًا فأكثر.";
				return;
			}
			if (features.value.some((f) => !f.key.trim() || !f.label.trim())) {
				submitError.value = "كل ميزة تحتاج مفتاحًا ووصفًا بالعربية.";
				return;
			}
			saving.value = true;
			try {
				const body = {
					name: form.name.trim(),
					slug: form.slug.trim(),
					description: form.description.trim() || null,
					price_minor: Math.round(Number(form.price) * 100),
					duration_days: form.duration_days,
					is_active: form.is_active,
					sort_order: Number(form.sort_order) || 0,
					features: features.value.map((f) => ({
						key: f.key.trim(),
						label: f.label.trim(),
						enabled: f.enabled,
						limit_value: !f.limit || Number.isNaN(Number(f.limit)) ? null : Number(f.limit)
					}))
				};
				if (editing.value) {
					await api(`/api/v1/admin/packages/${editing.value.id}`, {
						method: "PUT",
						body
					});
					setAlert(`تم تحديث الباقة «${body.name}».`, "success");
				} else {
					await api("/api/v1/admin/packages", {
						method: "POST",
						body
					});
					setAlert(`تمت إضافة الباقة «${body.name}».`, "success");
				}
				dialog.value = false;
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
		async function remove(row) {
			if (!confirm(`حذف الباقة «${row.name}»؟ لا يُحذف ما له اشتراكات.`)) return;
			acting.value = row.id;
			try {
				await api(`/api/v1/admin/packages/${row.id}`, { method: "DELETE" });
				setAlert(`تم حذف الباقة «${row.name}».`, "success");
				load();
			} catch (err) {
				setAlert(mapFetchError(err).message, "error");
			} finally {
				acting.value = null;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseBadge = BaseBadge_default;
			const _component_BaseDialog = BaseDialog_default;
			const _component_BaseTextField = BaseTextField_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "الباقات والاشتراكات",
				subtitle: "تعريفات باقات المتاجر: الأسعار والمِدد والميزات كلها من قاعدة البيانات — لا قيم ثابتة في الكود.",
				icon: "mdi-palette-swatch",
				color: "primary"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بعرض الباقات. تواصل مع مدير النظام.",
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
				_push(`<div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6"><span class="text-body-2 text-slate-600">العملة المعروضة: ${ssrInterpolate(unref(currency))}</span>`);
				_push(ssrRenderComponent(VSpacer, null, null, _parent));
				_push(ssrRenderComponent(VSwitch, {
					modelValue: unref(onlyActive),
					"onUpdate:modelValue": [($event) => isRef(onlyActive) ? onlyActive.value = $event : null, load],
					label: "النشطة فقط",
					"hide-details": "",
					color: "primary",
					class: "me-2"
				}, null, _parent));
				if (unref(canManage)) _push(ssrRenderComponent(_component_BaseButton, {
					label: "إضافة باقة",
					color: "primary",
					"prepend-icon": "mdi-plus",
					onClick: openCreate
				}, null, _parent));
				else _push(`<!---->`);
				_push(`</div>`);
				if (unref(loading) && !unref(rows).length) _push(ssrRenderComponent(_component_BaseSkeleton, {
					type: "card",
					lines: 5
				}, null, _parent));
				else if (unref(error) && !unref(rows).length) _push(ssrRenderComponent(_component_BaseErrorState, {
					title: "تعذّر تحميل الباقات",
					description: unref(error),
					onRetry: load
				}, null, _parent));
				else if (!unref(rows).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
					icon: "mdi-palette-swatch",
					title: unref(onlyActive) ? "لا توجد باقات نشطة" : "لا توجد باقات بعد",
					text: "أضف أول باقة ليتمكن المتاجر من الاشتراك."
				}, null, _parent));
				else {
					_push(`<div>`);
					_push(ssrRenderComponent(_component_BaseCard, { class: "mb-4 overflow-hidden" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(VTable, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<thead${_scopeId}><tr${_scopeId}><th class="text-right"${_scopeId}>الباقة</th><th class="text-right"${_scopeId}>السعر</th><th class="text-right"${_scopeId}>المدة</th><th class="text-right"${_scopeId}>الميزات</th><th class="text-right"${_scopeId}>الترتيب</th><th class="text-right"${_scopeId}>الحالة</th><th class="text-left text-nowrap" style="${ssrRenderStyle({ "width": "1%" })}"${_scopeId}>إجراءات</th></tr></thead><tbody${_scopeId}><!--[-->`);
										ssrRenderList(unref(rows), (row) => {
											_push(`<tr${_scopeId}><td${_scopeId}><div class="font-weight-bold text-ink"${_scopeId}>${ssrInterpolate(row.name)}</div><div class="text-caption text-slate-500" dir="ltr"${_scopeId}>${ssrInterpolate(row.slug)}</div></td><td class="font-weight-bold text-primary"${_scopeId}>${ssrInterpolate(row.price === 0 ? "مجانية" : row.price)}</td><td class="text-body-2"${_scopeId}>${ssrInterpolate(row.duration_days)} يومًا</td><td${_scopeId}><div class="d-flex flex-wrap gap-1"${_scopeId}><!--[-->`);
											ssrRenderList(row.features, (feature) => {
												_push(ssrRenderComponent(_component_BaseBadge, {
													key: feature.key,
													label: feature.enabled ? `${feature.label}${feature.limit ?? ""}` : "—",
													color: feature.enabled ? "primary" : "info",
													"text-color": "on-primary",
													size: "small"
												}, null, _parent, _scopeId));
											});
											_push(`<!--]--></div></td><td class="text-body-2"${_scopeId}>${ssrInterpolate(row.sort_order)}</td><td${_scopeId}>`);
											_push(ssrRenderComponent(_component_BaseBadge, {
												label: row.is_active ? "نشطة" : "معطّلة",
												color: row.is_active ? "success" : "info",
												"text-color": "on-primary",
												size: "small"
											}, null, _parent, _scopeId));
											_push(`</td><td class="text-left"${_scopeId}><div class="d-flex align-center justify-end gx-1 text-nowrap"${_scopeId}>`);
											if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-pencil-outline",
												onClick: ($event) => openEdit(row)
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` تحرير `);
													else return [createTextVNode(" تحرير ")];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(`<!---->`);
											if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
												color: "error",
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-delete-outline",
												loading: unref(acting) === row.id,
												onClick: ($event) => remove(row)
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
										createVNode("th", { class: "text-right" }, "الباقة"),
										createVNode("th", { class: "text-right" }, "السعر"),
										createVNode("th", { class: "text-right" }, "المدة"),
										createVNode("th", { class: "text-right" }, "الميزات"),
										createVNode("th", { class: "text-right" }, "الترتيب"),
										createVNode("th", { class: "text-right" }, "الحالة"),
										createVNode("th", {
											class: "text-left text-nowrap",
											style: { "width": "1%" }
										}, "إجراءات")
									])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (row) => {
										return openBlock(), createBlock("tr", { key: row.id }, [
											createVNode("td", null, [createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(row.name), 1), createVNode("div", {
												class: "text-caption text-slate-500",
												dir: "ltr"
											}, toDisplayString(row.slug), 1)]),
											createVNode("td", { class: "font-weight-bold text-primary" }, toDisplayString(row.price === 0 ? "مجانية" : row.price), 1),
											createVNode("td", { class: "text-body-2" }, toDisplayString(row.duration_days) + " يومًا", 1),
											createVNode("td", null, [createVNode("div", { class: "d-flex flex-wrap gap-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(row.features, (feature) => {
												return openBlock(), createBlock(_component_BaseBadge, {
													key: feature.key,
													label: feature.enabled ? `${feature.label}${feature.limit ?? ""}` : "—",
													color: feature.enabled ? "primary" : "info",
													"text-color": "on-primary",
													size: "small"
												}, null, 8, ["label", "color"]);
											}), 128))])]),
											createVNode("td", { class: "text-body-2" }, toDisplayString(row.sort_order), 1),
											createVNode("td", null, [createVNode(_component_BaseBadge, {
												label: row.is_active ? "نشطة" : "معطّلة",
												color: row.is_active ? "success" : "info",
												"text-color": "on-primary",
												size: "small"
											}, null, 8, ["label", "color"])]),
											createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [unref(canManage) ? (openBlock(), createBlock(VBtn, {
												key: 0,
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-pencil-outline",
												onClick: ($event) => openEdit(row)
											}, {
												default: withCtx(() => [createTextVNode(" تحرير ")]),
												_: 1
											}, 8, ["onClick"])) : createCommentVNode("", true), unref(canManage) ? (openBlock(), createBlock(VBtn, {
												key: 1,
												color: "error",
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-delete-outline",
												loading: unref(acting) === row.id,
												onClick: ($event) => remove(row)
											}, {
												default: withCtx(() => [createTextVNode(" حذف ")]),
												_: 1
											}, 8, ["loading", "onClick"])) : createCommentVNode("", true)])])
										]);
									}), 128))])];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(VTable, null, {
								default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
									createVNode("th", { class: "text-right" }, "الباقة"),
									createVNode("th", { class: "text-right" }, "السعر"),
									createVNode("th", { class: "text-right" }, "المدة"),
									createVNode("th", { class: "text-right" }, "الميزات"),
									createVNode("th", { class: "text-right" }, "الترتيب"),
									createVNode("th", { class: "text-right" }, "الحالة"),
									createVNode("th", {
										class: "text-left text-nowrap",
										style: { "width": "1%" }
									}, "إجراءات")
								])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (row) => {
									return openBlock(), createBlock("tr", { key: row.id }, [
										createVNode("td", null, [createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(row.name), 1), createVNode("div", {
											class: "text-caption text-slate-500",
											dir: "ltr"
										}, toDisplayString(row.slug), 1)]),
										createVNode("td", { class: "font-weight-bold text-primary" }, toDisplayString(row.price === 0 ? "مجانية" : row.price), 1),
										createVNode("td", { class: "text-body-2" }, toDisplayString(row.duration_days) + " يومًا", 1),
										createVNode("td", null, [createVNode("div", { class: "d-flex flex-wrap gap-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(row.features, (feature) => {
											return openBlock(), createBlock(_component_BaseBadge, {
												key: feature.key,
												label: feature.enabled ? `${feature.label}${feature.limit ?? ""}` : "—",
												color: feature.enabled ? "primary" : "info",
												"text-color": "on-primary",
												size: "small"
											}, null, 8, ["label", "color"]);
										}), 128))])]),
										createVNode("td", { class: "text-body-2" }, toDisplayString(row.sort_order), 1),
										createVNode("td", null, [createVNode(_component_BaseBadge, {
											label: row.is_active ? "نشطة" : "معطّلة",
											color: row.is_active ? "success" : "info",
											"text-color": "on-primary",
											size: "small"
										}, null, 8, ["label", "color"])]),
										createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 0,
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-pencil-outline",
											onClick: ($event) => openEdit(row)
										}, {
											default: withCtx(() => [createTextVNode(" تحرير ")]),
											_: 1
										}, 8, ["onClick"])) : createCommentVNode("", true), unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 1,
											color: "error",
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-delete-outline",
											loading: unref(acting) === row.id,
											onClick: ($event) => remove(row)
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
					if (unref(page) < unref(totalPage)) {
						_push(`<div class="d-flex justify-end">`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "التالي",
							variant: "outline",
							color: "primary",
							onClick: ($event) => {
								page.value += 1;
								load();
							}
						}, null, _parent));
						_push(`</div>`);
					} else _push(`<!---->`);
					_push(`</div>`);
				}
				_push(ssrRenderComponent(_component_BaseDialog, {
					modelValue: unref(dialog),
					"onUpdate:modelValue": ($event) => isRef(dialog) ? dialog.value = $event : null,
					"max-width": 640,
					title: unref(editing) ? "تحرير الباقة" : "إضافة باقة جديدة"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="pa-2"${_scopeId}>`);
							_push(ssrRenderComponent(_component_BaseTextField, {
								modelValue: unref(form).name,
								"onUpdate:modelValue": ($event) => unref(form).name = $event,
								label: "اسم الباقة *",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("name")
							}, null, _parent, _scopeId));
							_push(`<div class="d-flex gap-4"${_scopeId}>`);
							_push(ssrRenderComponent(_component_BaseTextField, {
								modelValue: unref(form).slug,
								"onUpdate:modelValue": ($event) => unref(form).slug = $event,
								label: "الرابط (slug) *",
								placeholder: "pro",
								dir: "ltr",
								required: "",
								class: "flex-grow-1 mb-4",
								"error-messages": fieldErrors("slug")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(_component_BaseTextField, {
								modelValue: unref(form).sort_order,
								"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
								modelModifiers: { number: true },
								label: "الترتيب",
								type: "number",
								min: "0",
								style: { "max-width": "130px" },
								class: "mb-4",
								"error-messages": fieldErrors("sort_order")
							}, null, _parent, _scopeId));
							_push(`</div>`);
							_push(ssrRenderComponent(_component_BaseTextField, {
								modelValue: unref(form).price,
								"onUpdate:modelValue": ($event) => unref(form).price = $event,
								modelModifiers: { number: true },
								label: "السعر (للشهر-الدورة، بالعملة الرئيسية) *",
								type: "number",
								min: "0",
								step: "0.01",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("price")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(_component_BaseTextField, {
								modelValue: unref(form).duration_days,
								"onUpdate:modelValue": ($event) => unref(form).duration_days = $event,
								modelModifiers: { number: true },
								label: "المدة (بالأيام) *",
								type: "number",
								min: "1",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("duration_days")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(VTextarea, {
								modelValue: unref(form).description,
								"onUpdate:modelValue": ($event) => unref(form).description = $event,
								label: "الوصف (اختياري)",
								rows: "2",
								counter: "2000",
								variant: "outlined",
								density: "comfortable",
								class: "mb-4",
								"error-messages": fieldErrors("description")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(VSwitch, {
								modelValue: unref(form).is_active,
								"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
								color: "success",
								label: "نشطة ومتاحة للاشتراك",
								"hide-details": "",
								class: "mb-4"
							}, null, _parent, _scopeId));
							_push(`<div class="d-flex align-center justify-space-between mb-2"${_scopeId}><div class="font-weight-bold text-ink"${_scopeId}>الميزات والحدود</div>`);
							_push(ssrRenderComponent(VBtn, {
								variant: "text",
								size: "small",
								color: "primary",
								"prepend-icon": "mdi-plus",
								onClick: addFeature
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(` إضافة ميزة `);
									else return [createTextVNode(" إضافة ميزة ")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div>`);
							if (!unref(features).length) _push(`<div class="text-caption text-slate-500 mb-2"${_scopeId}>لا ميزات مضافة. الميزة المفتوحة بلا حد تعني «غير محدودة».</div>`);
							else _push(`<!---->`);
							_push(`<!--[-->`);
							ssrRenderList(unref(features), (feature, i) => {
								_push(`<div class="d-flex gap-2 align-center mb-2 flex-wrap"${_scopeId}>`);
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: feature.key,
									"onUpdate:modelValue": ($event) => feature.key = $event,
									label: "المفتاح",
									dir: "ltr",
									placeholder: "products",
									"hide-details": "",
									class: "flex-grow-1",
									style: { "min-width": "140px" }
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: feature.label,
									"onUpdate:modelValue": ($event) => feature.label = $event,
									label: "الوصف",
									placeholder: "عدد المنتجات",
									"hide-details": "",
									class: "flex-grow-1",
									style: { "min-width": "160px" }
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: feature.limit,
									"onUpdate:modelValue": ($event) => feature.limit = $event,
									modelModifiers: { number: true },
									label: "الحد",
									type: "number",
									min: "0",
									placeholder: "∞",
									"hide-details": "",
									style: { "max-width": "110px" }
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(VCheckbox, {
									modelValue: feature.enabled,
									"onUpdate:modelValue": ($event) => feature.enabled = $event,
									label: "",
									density: "compact",
									"hide-details": "",
									class: "mt-0 ma-0"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(VBtn, {
									icon: "mdi-close",
									size: "small",
									variant: "text",
									color: "error",
									onClick: ($event) => removeFeature(i)
								}, null, _parent, _scopeId));
								_push(`</div>`);
							});
							_push(`<!--]-->`);
							if (unref(submitError)) _push(`<p class="text-error text-body-2 mt-3 mb-0"${_scopeId}>${ssrInterpolate(unref(submitError))}</p>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else return [createVNode("div", { class: "pa-2" }, [
							createVNode(_component_BaseTextField, {
								modelValue: unref(form).name,
								"onUpdate:modelValue": ($event) => unref(form).name = $event,
								label: "اسم الباقة *",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("name")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode("div", { class: "d-flex gap-4" }, [createVNode(_component_BaseTextField, {
								modelValue: unref(form).slug,
								"onUpdate:modelValue": ($event) => unref(form).slug = $event,
								label: "الرابط (slug) *",
								placeholder: "pro",
								dir: "ltr",
								required: "",
								class: "flex-grow-1 mb-4",
								"error-messages": fieldErrors("slug")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]), createVNode(_component_BaseTextField, {
								modelValue: unref(form).sort_order,
								"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
								modelModifiers: { number: true },
								label: "الترتيب",
								type: "number",
								min: "0",
								style: { "max-width": "130px" },
								class: "mb-4",
								"error-messages": fieldErrors("sort_order")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							])]),
							createVNode(_component_BaseTextField, {
								modelValue: unref(form).price,
								"onUpdate:modelValue": ($event) => unref(form).price = $event,
								modelModifiers: { number: true },
								label: "السعر (للشهر-الدورة، بالعملة الرئيسية) *",
								type: "number",
								min: "0",
								step: "0.01",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("price")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode(_component_BaseTextField, {
								modelValue: unref(form).duration_days,
								"onUpdate:modelValue": ($event) => unref(form).duration_days = $event,
								modelModifiers: { number: true },
								label: "المدة (بالأيام) *",
								type: "number",
								min: "1",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("duration_days")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode(VTextarea, {
								modelValue: unref(form).description,
								"onUpdate:modelValue": ($event) => unref(form).description = $event,
								label: "الوصف (اختياري)",
								rows: "2",
								counter: "2000",
								variant: "outlined",
								density: "comfortable",
								class: "mb-4",
								"error-messages": fieldErrors("description")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode(VSwitch, {
								modelValue: unref(form).is_active,
								"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
								color: "success",
								label: "نشطة ومتاحة للاشتراك",
								"hide-details": "",
								class: "mb-4"
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode("div", { class: "font-weight-bold text-ink" }, "الميزات والحدود"), createVNode(VBtn, {
								variant: "text",
								size: "small",
								color: "primary",
								"prepend-icon": "mdi-plus",
								onClick: addFeature
							}, {
								default: withCtx(() => [createTextVNode(" إضافة ميزة ")]),
								_: 1
							})]),
							!unref(features).length ? (openBlock(), createBlock("div", {
								key: 0,
								class: "text-caption text-slate-500 mb-2"
							}, "لا ميزات مضافة. الميزة المفتوحة بلا حد تعني «غير محدودة».")) : createCommentVNode("", true),
							(openBlock(true), createBlock(Fragment, null, renderList(unref(features), (feature, i) => {
								return openBlock(), createBlock("div", {
									key: i,
									class: "d-flex gap-2 align-center mb-2 flex-wrap"
								}, [
									createVNode(_component_BaseTextField, {
										modelValue: feature.key,
										"onUpdate:modelValue": ($event) => feature.key = $event,
										label: "المفتاح",
										dir: "ltr",
										placeholder: "products",
										"hide-details": "",
										class: "flex-grow-1",
										style: { "min-width": "140px" }
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(_component_BaseTextField, {
										modelValue: feature.label,
										"onUpdate:modelValue": ($event) => feature.label = $event,
										label: "الوصف",
										placeholder: "عدد المنتجات",
										"hide-details": "",
										class: "flex-grow-1",
										style: { "min-width": "160px" }
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(_component_BaseTextField, {
										modelValue: feature.limit,
										"onUpdate:modelValue": ($event) => feature.limit = $event,
										modelModifiers: { number: true },
										label: "الحد",
										type: "number",
										min: "0",
										placeholder: "∞",
										"hide-details": "",
										style: { "max-width": "110px" }
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(VCheckbox, {
										modelValue: feature.enabled,
										"onUpdate:modelValue": ($event) => feature.enabled = $event,
										label: "",
										density: "compact",
										"hide-details": "",
										class: "mt-0 ma-0"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(VBtn, {
										icon: "mdi-close",
										size: "small",
										variant: "text",
										color: "error",
										onClick: ($event) => removeFeature(i)
									}, null, 8, ["onClick"])
								]);
							}), 128)),
							unref(submitError) ? (openBlock(), createBlock("p", {
								key: 1,
								class: "text-error text-body-2 mt-3 mb-0"
							}, toDisplayString(unref(submitError)), 1)) : createCommentVNode("", true)
						])];
					}),
					actions: withCtx(({ close }, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(_component_BaseButton, {
								label: unref(editing) ? "حفظ التعديلات" : "إضافة الباقة",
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
							label: unref(editing) ? "حفظ التعديلات" : "إضافة الباقة",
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
//#region app/pages/admin/packages.vue
var _sfc_setup = packages_vue_vue_type_script_setup_true_lang_default.setup;
packages_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/packages.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var packages_default = packages_vue_vue_type_script_setup_true_lang_default;

export { packages_default as default };
//# sourceMappingURL=packages-qnT0OuiP.mjs.map
