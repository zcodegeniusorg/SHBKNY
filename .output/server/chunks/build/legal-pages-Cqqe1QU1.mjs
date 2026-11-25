import { u as useHead$1 } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { a as VCardText, V as VCard } from './VCard-DcnrgeKe.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { V as VTextarea } from './VTextarea--gOFALk3.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, ref, computed, watch, unref, withCtx, createVNode, openBlock, createBlock, createCommentVNode, Fragment, createTextVNode, toDisplayString, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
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
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './transitions-B-gL5Oud.mjs';
import './http-CY3k4che.mjs';
import './auth-xTqoD1xO.mjs';
import './admin-access-DCHDyI_R.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VAlert-DfwXkw-b.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/pages/admin/legal-pages.vue?vue&type=script&setup=true&lang.ts
var legal_pages_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "legal-pages",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "الصفحات القانونية — لوحة الإدارة" });
		const { store, can, toError } = useAdmin();
		const canView = can("legal_pages.view");
		const canManage = can("legal_pages.manage");
		let idCounter = 0;
		const loading = ref(false);
		const saving = ref(false);
		const alert = ref("");
		const alertType = ref("error");
		const draft = ref([]);
		const baseline = ref({});
		const dirtyCount = computed(() => draft.value.filter((row) => isDirty(row)).length);
		function sync() {
			draft.value = store.legalPages.map((page) => ({
				id: ++idCounter,
				key: page.key,
				title: page.title,
				content: page.content,
				version: page.version,
				is_active: page.is_active,
				is_mandatory: page.is_mandatory,
				updated_at: page.updated_at ?? "",
				isNew: false
			}));
			baseline.value = Object.fromEntries(store.legalPages.map((page) => [page.key, {
				key: page.key,
				title: page.title,
				content: page.content,
				version: page.version,
				is_active: page.is_active,
				is_mandatory: page.is_mandatory,
				updated_at: page.updated_at ?? ""
			}]));
		}
		function addRow() {
			draft.value.push({
				id: ++idCounter,
				key: "",
				title: "",
				content: "",
				version: 1,
				is_active: false,
				is_mandatory: false,
				updated_at: "",
				isNew: true
			});
		}
		function removeRow(id) {
			draft.value = draft.value.filter((row) => row.id !== id);
		}
		function isDirty(row) {
			if (row.isNew) return row.key.trim() !== "" || row.title.trim() !== "" || row.content.trim() !== "" || row.is_active || row.is_mandatory;
			const base = baseline.value[row.key];
			if (!base) return true;
			return base.title !== row.title || base.content !== row.content || base.version !== row.version || base.is_active !== row.is_active || base.is_mandatory !== row.is_mandatory;
		}
		function formatDate(value) {
			if (!value) return "—";
			const date = new Date(value);
			return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("ar-EG", {
				year: "numeric",
				month: "short",
				day: "2-digit"
			}).format(date);
		}
		async function submit() {
			const items = draft.value.filter((row) => isDirty(row) && !row.isNew).map(({ key, title, content, version, is_active, is_mandatory }) => ({
				key,
				title,
				content,
				version,
				is_active,
				is_mandatory
			})).concat(draft.value.filter((row) => row.isNew && row.key.trim() !== "" && row.title.trim() !== "").map(({ key, title, content, version, is_active, is_mandatory }) => ({
				key: key.trim(),
				title: title.trim(),
				content,
				version,
				is_active,
				is_mandatory
			})));
			if (items.length === 0) return;
			alert.value = "";
			saving.value = true;
			try {
				const meta = await store.saveLegalPages(items);
				sync();
				alertType.value = "success";
				alert.value = `تم نشر ${meta.updated} صفحة بنجاح.`;
			} catch (error) {
				alertType.value = "error";
				alert.value = toError(error).message;
			} finally {
				saving.value = false;
			}
		}
		async function load() {
			loading.value = true;
			try {
				await store.fetchLegalPages();
				sync();
			} catch {} finally {
				loading.value = false;
			}
		}
		watch(() => store.legalPages, () => sync(), { deep: true });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "الصفحات القانونية",
				subtitle: "الشروط والسياسات العامة المعروضة للمستخدمين.",
				icon: "mdi-file-document-edit-outline",
				color: "info"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بعرض الصفحات القانونية. تواصل مع مدير النظام.",
				class: "mb-4"
			}, null, _parent));
			else {
				_push(`<!--[-->`);
				if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
					"model-value": !!unref(alert),
					type: unref(alertType),
					title: unref(alertType) === "success" ? "تم الحفظ" : "تعذّر الحفظ",
					text: unref(alert),
					class: "mb-4",
					dismissible: "",
					"onUpdate:modelValue": ($event) => alert.value = ""
				}, null, _parent));
				else _push(`<!---->`);
				if (unref(loading) && !unref(store).legalPages.length) _push(ssrRenderComponent(_component_BaseSkeleton, {
					type: "card",
					lines: 6
				}, null, _parent));
				else if (unref(store).legalPagesError && !unref(store).legalPages.length) _push(ssrRenderComponent(_component_BaseErrorState, {
					title: "تعذّر تحميل الصفحات القانونية",
					description: unref(store).legalPagesError,
					onRetry: load
				}, null, _parent));
				else if (unref(store).legalPages.length || !unref(loading)) _push(ssrRenderComponent(_component_BaseCard, { border: "" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VCardText, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="d-flex flex-wrap align-center ga-2 mb-4"${_scopeId}><div class="flex-grow-1"${_scopeId}><div class="text-h6 font-weight-bold"${_scopeId}>الصفحات</div><p class="text-body-2 text-slate-600 mb-0"${_scopeId}> كل صفحة لها مفتاح فريد يُستخدم في روابط \`/legal/{key}\`. </p></div>`);
									if (unref(canManage)) _push(ssrRenderComponent(_component_BaseButton, {
										label: "إضافة صفحة",
										variant: "soft",
										disabled: unref(saving),
										onClick: addRow
									}, null, _parent, _scopeId));
									else _push(`<!---->`);
									if (unref(canManage)) _push(ssrRenderComponent(_component_BaseButton, {
										label: "حفظ التغييرات",
										loading: unref(saving),
										disabled: unref(saving) || !unref(dirtyCount),
										onClick: submit
									}, null, _parent, _scopeId));
									else _push(`<!---->`);
									_push(`</div>`);
									if (!unref(loading) && unref(draft).length === 0) _push(ssrRenderComponent(_component_BaseEmptyState, {
										icon: "mdi-file-document-outline",
										title: "لا توجد صفحات قانونية",
										text: "أضف صفحة أولى مثل الشروط والأحكام أو سياسة الخصوصية."
									}, null, _parent, _scopeId));
									else _push(ssrRenderComponent(VRow, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<!--[-->`);
												ssrRenderList(unref(draft), (row) => {
													_push(ssrRenderComponent(VCol, {
														key: row.id,
														cols: "12",
														lg: "6"
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VCard, {
																variant: "flat",
																color: "grey-lighten-4",
																border: false,
																rounded: "lg",
																class: "pa-3 h-100"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(`<div class="d-flex align-center ga-2 mb-2"${_scopeId}>`);
																		_push(ssrRenderComponent(VTextField, {
																			modelValue: row.key,
																			"onUpdate:modelValue": ($event) => row.key = $event,
																			label: "المفتاح (key)",
																			readonly: !unref(canManage) || !row.isNew,
																			disabled: unref(saving),
																			"hide-details": "",
																			density: "compact"
																		}, null, _parent, _scopeId));
																		_push(ssrRenderComponent(VSwitch, {
																			modelValue: row.is_active,
																			"onUpdate:modelValue": ($event) => row.is_active = $event,
																			disabled: unref(saving) || !unref(canManage),
																			label: row.is_active ? "منشور" : "معطّل",
																			color: "accent",
																			"hide-details": "",
																			density: "compact"
																		}, null, _parent, _scopeId));
																		if (row.isNew) _push(ssrRenderComponent(VBtn, {
																			icon: "",
																			variant: "text",
																			color: "error",
																			size: "small",
																			disabled: unref(saving),
																			"aria-label": "حذف",
																			title: "حذف",
																			onClick: ($event) => removeRow(row.id)
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(VIcon, { icon: "mdi-close" }, null, _parent, _scopeId));
																				else return [createVNode(VIcon, { icon: "mdi-close" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		else _push(`<!---->`);
																		_push(`</div>`);
																		_push(ssrRenderComponent(VTextField, {
																			modelValue: row.title,
																			"onUpdate:modelValue": ($event) => row.title = $event,
																			label: "العنوان",
																			readonly: !unref(canManage),
																			disabled: unref(saving),
																			"hide-details": "",
																			density: "compact",
																			class: "mb-2"
																		}, null, _parent, _scopeId));
																		_push(`<div class="d-flex align-center ga-2 mb-2"${_scopeId}>`);
																		_push(ssrRenderComponent(VTextField, {
																			modelValue: row.version,
																			"onUpdate:modelValue": ($event) => row.version = $event,
																			modelModifiers: { number: true },
																			label: "الإصدار (version)",
																			type: "number",
																			min: "1",
																			readonly: !unref(canManage),
																			disabled: unref(saving),
																			"hide-details": "",
																			density: "compact",
																			style: { "max-width": "150px" }
																		}, null, _parent, _scopeId));
																		_push(ssrRenderComponent(VSwitch, {
																			modelValue: row.is_mandatory,
																			"onUpdate:modelValue": ($event) => row.is_mandatory = $event,
																			disabled: unref(saving) || !unref(canManage),
																			label: row.is_mandatory ? "موافقة إلزامية" : "اختياري",
																			color: "accent",
																			"hide-details": "",
																			density: "compact"
																		}, null, _parent, _scopeId));
																		_push(`</div>`);
																		_push(ssrRenderComponent(VTextarea, {
																			modelValue: row.content,
																			"onUpdate:modelValue": ($event) => row.content = $event,
																			label: "المحتوى",
																			readonly: !unref(canManage),
																			disabled: unref(saving),
																			rows: 6,
																			"no-resize": "",
																			class: "mb-1"
																		}, null, _parent, _scopeId));
																		_push(`<div class="d-flex align-center ga-2"${_scopeId}>`);
																		if (isDirty(row)) _push(ssrRenderComponent(VIcon, {
																			icon: "mdi-circle",
																			size: "12",
																			color: "warning"
																		}, null, _parent, _scopeId));
																		else _push(`<!---->`);
																		_push(`<span class="text-caption text-slate-600"${_scopeId}>`);
																		if (row.isNew) _push(`<!--[-->غير محفوظة بعد<!--]-->`);
																		else _push(`<!--[-->آخر تحديث: ${ssrInterpolate(formatDate(row.updated_at))}<!--]-->`);
																		_push(`</span></div>`);
																	} else return [
																		createVNode("div", { class: "d-flex align-center ga-2 mb-2" }, [
																			createVNode(VTextField, {
																				modelValue: row.key,
																				"onUpdate:modelValue": ($event) => row.key = $event,
																				label: "المفتاح (key)",
																				readonly: !unref(canManage) || !row.isNew,
																				disabled: unref(saving),
																				"hide-details": "",
																				density: "compact"
																			}, null, 8, [
																				"modelValue",
																				"onUpdate:modelValue",
																				"readonly",
																				"disabled"
																			]),
																			createVNode(VSwitch, {
																				modelValue: row.is_active,
																				"onUpdate:modelValue": ($event) => row.is_active = $event,
																				disabled: unref(saving) || !unref(canManage),
																				label: row.is_active ? "منشور" : "معطّل",
																				color: "accent",
																				"hide-details": "",
																				density: "compact"
																			}, null, 8, [
																				"modelValue",
																				"onUpdate:modelValue",
																				"disabled",
																				"label"
																			]),
																			row.isNew ? (openBlock(), createBlock(VBtn, {
																				key: 0,
																				icon: "",
																				variant: "text",
																				color: "error",
																				size: "small",
																				disabled: unref(saving),
																				"aria-label": "حذف",
																				title: "حذف",
																				onClick: ($event) => removeRow(row.id)
																			}, {
																				default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
																				_: 1
																			}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)
																		]),
																		createVNode(VTextField, {
																			modelValue: row.title,
																			"onUpdate:modelValue": ($event) => row.title = $event,
																			label: "العنوان",
																			readonly: !unref(canManage),
																			disabled: unref(saving),
																			"hide-details": "",
																			density: "compact",
																			class: "mb-2"
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"readonly",
																			"disabled"
																		]),
																		createVNode("div", { class: "d-flex align-center ga-2 mb-2" }, [createVNode(VTextField, {
																			modelValue: row.version,
																			"onUpdate:modelValue": ($event) => row.version = $event,
																			modelModifiers: { number: true },
																			label: "الإصدار (version)",
																			type: "number",
																			min: "1",
																			readonly: !unref(canManage),
																			disabled: unref(saving),
																			"hide-details": "",
																			density: "compact",
																			style: { "max-width": "150px" }
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"readonly",
																			"disabled"
																		]), createVNode(VSwitch, {
																			modelValue: row.is_mandatory,
																			"onUpdate:modelValue": ($event) => row.is_mandatory = $event,
																			disabled: unref(saving) || !unref(canManage),
																			label: row.is_mandatory ? "موافقة إلزامية" : "اختياري",
																			color: "accent",
																			"hide-details": "",
																			density: "compact"
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"disabled",
																			"label"
																		])]),
																		createVNode(VTextarea, {
																			modelValue: row.content,
																			"onUpdate:modelValue": ($event) => row.content = $event,
																			label: "المحتوى",
																			readonly: !unref(canManage),
																			disabled: unref(saving),
																			rows: 6,
																			"no-resize": "",
																			class: "mb-1"
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"readonly",
																			"disabled"
																		]),
																		createVNode("div", { class: "d-flex align-center ga-2" }, [isDirty(row) ? (openBlock(), createBlock(VIcon, {
																			key: 0,
																			icon: "mdi-circle",
																			size: "12",
																			color: "warning"
																		})) : createCommentVNode("", true), createVNode("span", { class: "text-caption text-slate-600" }, [row.isNew ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode("غير محفوظة بعد")], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createTextVNode("آخر تحديث: " + toDisplayString(formatDate(row.updated_at)), 1)], 64))])])
																	];
																}),
																_: 2
															}, _parent, _scopeId));
															else return [createVNode(VCard, {
																variant: "flat",
																color: "grey-lighten-4",
																border: false,
																rounded: "lg",
																class: "pa-3 h-100"
															}, {
																default: withCtx(() => [
																	createVNode("div", { class: "d-flex align-center ga-2 mb-2" }, [
																		createVNode(VTextField, {
																			modelValue: row.key,
																			"onUpdate:modelValue": ($event) => row.key = $event,
																			label: "المفتاح (key)",
																			readonly: !unref(canManage) || !row.isNew,
																			disabled: unref(saving),
																			"hide-details": "",
																			density: "compact"
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"readonly",
																			"disabled"
																		]),
																		createVNode(VSwitch, {
																			modelValue: row.is_active,
																			"onUpdate:modelValue": ($event) => row.is_active = $event,
																			disabled: unref(saving) || !unref(canManage),
																			label: row.is_active ? "منشور" : "معطّل",
																			color: "accent",
																			"hide-details": "",
																			density: "compact"
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"disabled",
																			"label"
																		]),
																		row.isNew ? (openBlock(), createBlock(VBtn, {
																			key: 0,
																			icon: "",
																			variant: "text",
																			color: "error",
																			size: "small",
																			disabled: unref(saving),
																			"aria-label": "حذف",
																			title: "حذف",
																			onClick: ($event) => removeRow(row.id)
																		}, {
																			default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
																			_: 1
																		}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)
																	]),
																	createVNode(VTextField, {
																		modelValue: row.title,
																		"onUpdate:modelValue": ($event) => row.title = $event,
																		label: "العنوان",
																		readonly: !unref(canManage),
																		disabled: unref(saving),
																		"hide-details": "",
																		density: "compact",
																		class: "mb-2"
																	}, null, 8, [
																		"modelValue",
																		"onUpdate:modelValue",
																		"readonly",
																		"disabled"
																	]),
																	createVNode("div", { class: "d-flex align-center ga-2 mb-2" }, [createVNode(VTextField, {
																		modelValue: row.version,
																		"onUpdate:modelValue": ($event) => row.version = $event,
																		modelModifiers: { number: true },
																		label: "الإصدار (version)",
																		type: "number",
																		min: "1",
																		readonly: !unref(canManage),
																		disabled: unref(saving),
																		"hide-details": "",
																		density: "compact",
																		style: { "max-width": "150px" }
																	}, null, 8, [
																		"modelValue",
																		"onUpdate:modelValue",
																		"readonly",
																		"disabled"
																	]), createVNode(VSwitch, {
																		modelValue: row.is_mandatory,
																		"onUpdate:modelValue": ($event) => row.is_mandatory = $event,
																		disabled: unref(saving) || !unref(canManage),
																		label: row.is_mandatory ? "موافقة إلزامية" : "اختياري",
																		color: "accent",
																		"hide-details": "",
																		density: "compact"
																	}, null, 8, [
																		"modelValue",
																		"onUpdate:modelValue",
																		"disabled",
																		"label"
																	])]),
																	createVNode(VTextarea, {
																		modelValue: row.content,
																		"onUpdate:modelValue": ($event) => row.content = $event,
																		label: "المحتوى",
																		readonly: !unref(canManage),
																		disabled: unref(saving),
																		rows: 6,
																		"no-resize": "",
																		class: "mb-1"
																	}, null, 8, [
																		"modelValue",
																		"onUpdate:modelValue",
																		"readonly",
																		"disabled"
																	]),
																	createVNode("div", { class: "d-flex align-center ga-2" }, [isDirty(row) ? (openBlock(), createBlock(VIcon, {
																		key: 0,
																		icon: "mdi-circle",
																		size: "12",
																		color: "warning"
																	})) : createCommentVNode("", true), createVNode("span", { class: "text-caption text-slate-600" }, [row.isNew ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode("غير محفوظة بعد")], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createTextVNode("آخر تحديث: " + toDisplayString(formatDate(row.updated_at)), 1)], 64))])])
																]),
																_: 2
															}, 1024)];
														}),
														_: 2
													}, _parent, _scopeId));
												});
												_push(`<!--]-->`);
											} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(draft), (row) => {
												return openBlock(), createBlock(VCol, {
													key: row.id,
													cols: "12",
													lg: "6"
												}, {
													default: withCtx(() => [createVNode(VCard, {
														variant: "flat",
														color: "grey-lighten-4",
														border: false,
														rounded: "lg",
														class: "pa-3 h-100"
													}, {
														default: withCtx(() => [
															createVNode("div", { class: "d-flex align-center ga-2 mb-2" }, [
																createVNode(VTextField, {
																	modelValue: row.key,
																	"onUpdate:modelValue": ($event) => row.key = $event,
																	label: "المفتاح (key)",
																	readonly: !unref(canManage) || !row.isNew,
																	disabled: unref(saving),
																	"hide-details": "",
																	density: "compact"
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"readonly",
																	"disabled"
																]),
																createVNode(VSwitch, {
																	modelValue: row.is_active,
																	"onUpdate:modelValue": ($event) => row.is_active = $event,
																	disabled: unref(saving) || !unref(canManage),
																	label: row.is_active ? "منشور" : "معطّل",
																	color: "accent",
																	"hide-details": "",
																	density: "compact"
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"disabled",
																	"label"
																]),
																row.isNew ? (openBlock(), createBlock(VBtn, {
																	key: 0,
																	icon: "",
																	variant: "text",
																	color: "error",
																	size: "small",
																	disabled: unref(saving),
																	"aria-label": "حذف",
																	title: "حذف",
																	onClick: ($event) => removeRow(row.id)
																}, {
																	default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
																	_: 1
																}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)
															]),
															createVNode(VTextField, {
																modelValue: row.title,
																"onUpdate:modelValue": ($event) => row.title = $event,
																label: "العنوان",
																readonly: !unref(canManage),
																disabled: unref(saving),
																"hide-details": "",
																density: "compact",
																class: "mb-2"
															}, null, 8, [
																"modelValue",
																"onUpdate:modelValue",
																"readonly",
																"disabled"
															]),
															createVNode("div", { class: "d-flex align-center ga-2 mb-2" }, [createVNode(VTextField, {
																modelValue: row.version,
																"onUpdate:modelValue": ($event) => row.version = $event,
																modelModifiers: { number: true },
																label: "الإصدار (version)",
																type: "number",
																min: "1",
																readonly: !unref(canManage),
																disabled: unref(saving),
																"hide-details": "",
																density: "compact",
																style: { "max-width": "150px" }
															}, null, 8, [
																"modelValue",
																"onUpdate:modelValue",
																"readonly",
																"disabled"
															]), createVNode(VSwitch, {
																modelValue: row.is_mandatory,
																"onUpdate:modelValue": ($event) => row.is_mandatory = $event,
																disabled: unref(saving) || !unref(canManage),
																label: row.is_mandatory ? "موافقة إلزامية" : "اختياري",
																color: "accent",
																"hide-details": "",
																density: "compact"
															}, null, 8, [
																"modelValue",
																"onUpdate:modelValue",
																"disabled",
																"label"
															])]),
															createVNode(VTextarea, {
																modelValue: row.content,
																"onUpdate:modelValue": ($event) => row.content = $event,
																label: "المحتوى",
																readonly: !unref(canManage),
																disabled: unref(saving),
																rows: 6,
																"no-resize": "",
																class: "mb-1"
															}, null, 8, [
																"modelValue",
																"onUpdate:modelValue",
																"readonly",
																"disabled"
															]),
															createVNode("div", { class: "d-flex align-center ga-2" }, [isDirty(row) ? (openBlock(), createBlock(VIcon, {
																key: 0,
																icon: "mdi-circle",
																size: "12",
																color: "warning"
															})) : createCommentVNode("", true), createVNode("span", { class: "text-caption text-slate-600" }, [row.isNew ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode("غير محفوظة بعد")], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createTextVNode("آخر تحديث: " + toDisplayString(formatDate(row.updated_at)), 1)], 64))])])
														]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024);
											}), 128))];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode("div", { class: "d-flex flex-wrap align-center ga-2 mb-4" }, [
									createVNode("div", { class: "flex-grow-1" }, [createVNode("div", { class: "text-h6 font-weight-bold" }, "الصفحات"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, " كل صفحة لها مفتاح فريد يُستخدم في روابط `/legal/{key}`. ")]),
									unref(canManage) ? (openBlock(), createBlock(_component_BaseButton, {
										key: 0,
										label: "إضافة صفحة",
										variant: "soft",
										disabled: unref(saving),
										onClick: addRow
									}, null, 8, ["disabled"])) : createCommentVNode("", true),
									unref(canManage) ? (openBlock(), createBlock(_component_BaseButton, {
										key: 1,
										label: "حفظ التغييرات",
										loading: unref(saving),
										disabled: unref(saving) || !unref(dirtyCount),
										onClick: submit
									}, null, 8, ["loading", "disabled"])) : createCommentVNode("", true)
								]), !unref(loading) && unref(draft).length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
									key: 0,
									icon: "mdi-file-document-outline",
									title: "لا توجد صفحات قانونية",
									text: "أضف صفحة أولى مثل الشروط والأحكام أو سياسة الخصوصية."
								})) : (openBlock(), createBlock(VRow, { key: 1 }, {
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(draft), (row) => {
										return openBlock(), createBlock(VCol, {
											key: row.id,
											cols: "12",
											lg: "6"
										}, {
											default: withCtx(() => [createVNode(VCard, {
												variant: "flat",
												color: "grey-lighten-4",
												border: false,
												rounded: "lg",
												class: "pa-3 h-100"
											}, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center ga-2 mb-2" }, [
														createVNode(VTextField, {
															modelValue: row.key,
															"onUpdate:modelValue": ($event) => row.key = $event,
															label: "المفتاح (key)",
															readonly: !unref(canManage) || !row.isNew,
															disabled: unref(saving),
															"hide-details": "",
															density: "compact"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"readonly",
															"disabled"
														]),
														createVNode(VSwitch, {
															modelValue: row.is_active,
															"onUpdate:modelValue": ($event) => row.is_active = $event,
															disabled: unref(saving) || !unref(canManage),
															label: row.is_active ? "منشور" : "معطّل",
															color: "accent",
															"hide-details": "",
															density: "compact"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"disabled",
															"label"
														]),
														row.isNew ? (openBlock(), createBlock(VBtn, {
															key: 0,
															icon: "",
															variant: "text",
															color: "error",
															size: "small",
															disabled: unref(saving),
															"aria-label": "حذف",
															title: "حذف",
															onClick: ($event) => removeRow(row.id)
														}, {
															default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
															_: 1
														}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)
													]),
													createVNode(VTextField, {
														modelValue: row.title,
														"onUpdate:modelValue": ($event) => row.title = $event,
														label: "العنوان",
														readonly: !unref(canManage),
														disabled: unref(saving),
														"hide-details": "",
														density: "compact",
														class: "mb-2"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"readonly",
														"disabled"
													]),
													createVNode("div", { class: "d-flex align-center ga-2 mb-2" }, [createVNode(VTextField, {
														modelValue: row.version,
														"onUpdate:modelValue": ($event) => row.version = $event,
														modelModifiers: { number: true },
														label: "الإصدار (version)",
														type: "number",
														min: "1",
														readonly: !unref(canManage),
														disabled: unref(saving),
														"hide-details": "",
														density: "compact",
														style: { "max-width": "150px" }
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"readonly",
														"disabled"
													]), createVNode(VSwitch, {
														modelValue: row.is_mandatory,
														"onUpdate:modelValue": ($event) => row.is_mandatory = $event,
														disabled: unref(saving) || !unref(canManage),
														label: row.is_mandatory ? "موافقة إلزامية" : "اختياري",
														color: "accent",
														"hide-details": "",
														density: "compact"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"disabled",
														"label"
													])]),
													createVNode(VTextarea, {
														modelValue: row.content,
														"onUpdate:modelValue": ($event) => row.content = $event,
														label: "المحتوى",
														readonly: !unref(canManage),
														disabled: unref(saving),
														rows: 6,
														"no-resize": "",
														class: "mb-1"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"readonly",
														"disabled"
													]),
													createVNode("div", { class: "d-flex align-center ga-2" }, [isDirty(row) ? (openBlock(), createBlock(VIcon, {
														key: 0,
														icon: "mdi-circle",
														size: "12",
														color: "warning"
													})) : createCommentVNode("", true), createVNode("span", { class: "text-caption text-slate-600" }, [row.isNew ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode("غير محفوظة بعد")], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createTextVNode("آخر تحديث: " + toDisplayString(formatDate(row.updated_at)), 1)], 64))])])
												]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1024);
									}), 128))]),
									_: 1
								}))];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VCardText, null, {
							default: withCtx(() => [createVNode("div", { class: "d-flex flex-wrap align-center ga-2 mb-4" }, [
								createVNode("div", { class: "flex-grow-1" }, [createVNode("div", { class: "text-h6 font-weight-bold" }, "الصفحات"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, " كل صفحة لها مفتاح فريد يُستخدم في روابط `/legal/{key}`. ")]),
								unref(canManage) ? (openBlock(), createBlock(_component_BaseButton, {
									key: 0,
									label: "إضافة صفحة",
									variant: "soft",
									disabled: unref(saving),
									onClick: addRow
								}, null, 8, ["disabled"])) : createCommentVNode("", true),
								unref(canManage) ? (openBlock(), createBlock(_component_BaseButton, {
									key: 1,
									label: "حفظ التغييرات",
									loading: unref(saving),
									disabled: unref(saving) || !unref(dirtyCount),
									onClick: submit
								}, null, 8, ["loading", "disabled"])) : createCommentVNode("", true)
							]), !unref(loading) && unref(draft).length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
								key: 0,
								icon: "mdi-file-document-outline",
								title: "لا توجد صفحات قانونية",
								text: "أضف صفحة أولى مثل الشروط والأحكام أو سياسة الخصوصية."
							})) : (openBlock(), createBlock(VRow, { key: 1 }, {
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(draft), (row) => {
									return openBlock(), createBlock(VCol, {
										key: row.id,
										cols: "12",
										lg: "6"
									}, {
										default: withCtx(() => [createVNode(VCard, {
											variant: "flat",
											color: "grey-lighten-4",
											border: false,
											rounded: "lg",
											class: "pa-3 h-100"
										}, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center ga-2 mb-2" }, [
													createVNode(VTextField, {
														modelValue: row.key,
														"onUpdate:modelValue": ($event) => row.key = $event,
														label: "المفتاح (key)",
														readonly: !unref(canManage) || !row.isNew,
														disabled: unref(saving),
														"hide-details": "",
														density: "compact"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"readonly",
														"disabled"
													]),
													createVNode(VSwitch, {
														modelValue: row.is_active,
														"onUpdate:modelValue": ($event) => row.is_active = $event,
														disabled: unref(saving) || !unref(canManage),
														label: row.is_active ? "منشور" : "معطّل",
														color: "accent",
														"hide-details": "",
														density: "compact"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"disabled",
														"label"
													]),
													row.isNew ? (openBlock(), createBlock(VBtn, {
														key: 0,
														icon: "",
														variant: "text",
														color: "error",
														size: "small",
														disabled: unref(saving),
														"aria-label": "حذف",
														title: "حذف",
														onClick: ($event) => removeRow(row.id)
													}, {
														default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
														_: 1
													}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)
												]),
												createVNode(VTextField, {
													modelValue: row.title,
													"onUpdate:modelValue": ($event) => row.title = $event,
													label: "العنوان",
													readonly: !unref(canManage),
													disabled: unref(saving),
													"hide-details": "",
													density: "compact",
													class: "mb-2"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"readonly",
													"disabled"
												]),
												createVNode("div", { class: "d-flex align-center ga-2 mb-2" }, [createVNode(VTextField, {
													modelValue: row.version,
													"onUpdate:modelValue": ($event) => row.version = $event,
													modelModifiers: { number: true },
													label: "الإصدار (version)",
													type: "number",
													min: "1",
													readonly: !unref(canManage),
													disabled: unref(saving),
													"hide-details": "",
													density: "compact",
													style: { "max-width": "150px" }
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"readonly",
													"disabled"
												]), createVNode(VSwitch, {
													modelValue: row.is_mandatory,
													"onUpdate:modelValue": ($event) => row.is_mandatory = $event,
													disabled: unref(saving) || !unref(canManage),
													label: row.is_mandatory ? "موافقة إلزامية" : "اختياري",
													color: "accent",
													"hide-details": "",
													density: "compact"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"disabled",
													"label"
												])]),
												createVNode(VTextarea, {
													modelValue: row.content,
													"onUpdate:modelValue": ($event) => row.content = $event,
													label: "المحتوى",
													readonly: !unref(canManage),
													disabled: unref(saving),
													rows: 6,
													"no-resize": "",
													class: "mb-1"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"readonly",
													"disabled"
												]),
												createVNode("div", { class: "d-flex align-center ga-2" }, [isDirty(row) ? (openBlock(), createBlock(VIcon, {
													key: 0,
													icon: "mdi-circle",
													size: "12",
													color: "warning"
												})) : createCommentVNode("", true), createVNode("span", { class: "text-caption text-slate-600" }, [row.isNew ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode("غير محفوظة بعد")], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createTextVNode("آخر تحديث: " + toDisplayString(formatDate(row.updated_at)), 1)], 64))])])
											]),
											_: 2
										}, 1024)]),
										_: 2
									}, 1024);
								}), 128))]),
								_: 1
							}))]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/legal-pages.vue
var _sfc_setup = legal_pages_vue_vue_type_script_setup_true_lang_default.setup;
legal_pages_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/legal-pages.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var legal_pages_default = legal_pages_vue_vue_type_script_setup_true_lang_default;

export { legal_pages_default as default };
//# sourceMappingURL=legal-pages-Cqqe1QU1.mjs.map
