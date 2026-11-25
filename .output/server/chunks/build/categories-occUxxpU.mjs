import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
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
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { V as VTextarea } from './VTextarea--gOFALk3.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, computed, ref, reactive, unref, isRef, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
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
import './VBadge-D78xtx_J.mjs';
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

//#region app/pages/admin/categories.vue?vue&type=script&setup=true&lang.ts
var categories_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "categories",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "التصنيفات — الإدارة" });
		const { can } = useAdmin();
		const canView = computed(() => can("catalog.view"));
		const canManage = computed(() => can("catalog.manage"));
		const tree = ref([]);
		const loading = ref(false);
		const error = ref("");
		const alert = ref("");
		const alertType = ref("success");
		const actingKey = ref("");
		const filter = ref("");
		const dialog = ref(false);
		const saving = ref(false);
		const submitError = ref("");
		const fieldErrorsRaw = ref({});
		const editing = ref(null);
		const form = reactive({
			name: "",
			slug: "",
			parent_id: null,
			icon: "",
			sort_order: 0,
			description: "",
			is_active: true
		});
		const rows = computed(() => {
			const q = filter.value.trim().toLowerCase();
			const out = [];
			const walk = (nodes, depth) => {
				if (!Array.isArray(nodes)) return;
				for (const node of nodes) {
					if (!q || node.category.name.toLowerCase().includes(q) || node.category.slug.toLowerCase().includes(q)) out.push({
						node,
						depth
					});
					walk(node.children, depth + 1);
				}
			};
			walk(tree.value, 0);
			return out;
		});
		function parentLabel(row) {
			if (!row.node.category.parent_id) return "—";
			return findName(tree.value, row.node.category.parent_id) ?? "—";
		}
		function findName(nodes, id) {
			if (!Array.isArray(nodes)) return null;
			for (const node of nodes) {
				if (node.category.id === id) return node.category.name;
				const hit = findName(node.children, id);
				if (hit) return hit;
			}
			return null;
		}
		function subtreeIds(node) {
			const ids = /* @__PURE__ */ new Set([node.category.id]);
			for (const child of node.children) for (const id of subtreeIds(child)) ids.add(id);
			return ids;
		}
		const parentOptions = computed(() => {
			const exclude = editing.value ? subtreeIds(editing.value) : /* @__PURE__ */ new Set();
			const options = [{
				id: null,
				label: "لا يوجد (تصنيف رئيسي)"
			}];
			const walk = (nodes, prefix) => {
				for (const node of nodes) {
					if (!exclude.has(node.category.id)) options.push({
						id: node.category.id,
						label: `${prefix}${node.category.name}`
					});
					walk(node.children, exclude.has(node.category.id) ? prefix : `${prefix}${node.category.name} / `);
				}
			};
			walk(tree.value, "");
			return options;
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
		async function load() {
			loading.value = true;
			error.value = "";
			try {
				const res = await api("/api/v1/admin/categories");
				tree.value = res.data ?? [];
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
			form.parent_id = null;
			form.icon = "";
			form.sort_order = 0;
			form.description = "";
			form.is_active = true;
			fieldErrorsRaw.value = {};
			submitError.value = "";
			dialog.value = true;
		}
		function openEdit(row) {
			editing.value = row.node;
			form.name = row.node.category.name;
			form.slug = row.node.category.slug;
			form.parent_id = row.node.category.parent_id;
			form.icon = row.node.category.icon ?? "";
			form.sort_order = row.node.category.sort_order;
			form.description = row.node.category.description ?? "";
			form.is_active = row.node.category.is_active;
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
			saving.value = true;
			try {
				const body = {
					name: form.name.trim(),
					slug: form.slug.trim(),
					parent_id: form.parent_id,
					icon: form.icon.trim() || null,
					sort_order: Number(form.sort_order) || 0,
					description: form.description.trim() || null,
					is_active: form.is_active
				};
				if (editing.value) {
					await api(`/api/v1/admin/categories/${editing.value.category.id}`, {
						method: "PUT",
						body
					});
					setAlert(`تم تحديث التصنيف «${body.name}».`, "success");
				} else {
					await api("/api/v1/admin/categories", {
						method: "POST",
						body
					});
					setAlert(`تمت إضافة التصنيف «${body.name}».`, "success");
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
		async function remove(category) {
			actingKey.value = String(category.id);
			try {
				await api(`/api/v1/admin/categories/${category.id}`, { method: "DELETE" });
				setAlert(`تم حذف التصنيف «${category.name}».`, "success");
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
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-3f599813>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "التصنيفات",
				subtitle: "شجرة تصنيفات المنصة — رئيسي وفرعي حتى 3 مستويات، تظهر في الرئيسية والتصفح وصفحات التاجر.",
				icon: "mdi-shape-outline",
				color: "primary"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بعرض التصنيفات. تواصل مع مدير النظام.",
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
				_push(`<div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6" data-v-3f599813>`);
				_push(ssrRenderComponent(_component_BaseTextField, {
					modelValue: unref(filter),
					"onUpdate:modelValue": ($event) => isRef(filter) ? filter.value = $event : null,
					placeholder: "تصفية بالاسم أو الرابط...",
					clearable: "",
					"prepend-inner-icon": "mdi-magnify",
					"hide-details": "",
					class: "flex-grow-1",
					style: { "max-width": "360px" }
				}, null, _parent));
				if (unref(canManage)) _push(ssrRenderComponent(_component_BaseButton, {
					label: "إضافة تصنيف",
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
					title: "تعذّر تحميل التصنيفات",
					description: unref(error),
					onRetry: load
				}, null, _parent));
				else if (!unref(rows).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
					icon: "mdi-shape-outline",
					title: unref(filter) ? "لا نتائج مطابقة" : "لا توجد تصنيفات بعد",
					text: unref(filter) ? "جرّب كلمة أخرى." : "أضف أول تصنيف رئيسي ثم ابنِ تحته الفرعية."
				}, null, _parent));
				else {
					_push(`<div data-v-3f599813>`);
					_push(ssrRenderComponent(_component_BaseCard, { class: "mb-6 overflow-hidden" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(VTable, { class: "shk-categories-table" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<thead data-v-3f599813${_scopeId}><tr data-v-3f599813${_scopeId}><th class="text-right" data-v-3f599813${_scopeId}>الاسم</th><th class="text-right" data-v-3f599813${_scopeId}>الأب</th><th class="text-right" data-v-3f599813${_scopeId}>الرابط (slug)</th><th class="text-right" data-v-3f599813${_scopeId}>الأيقونة</th><th class="text-right" data-v-3f599813${_scopeId}>الترتيب</th><th class="text-right" data-v-3f599813${_scopeId}>الحالة</th><th class="text-left text-nowrap" style="${ssrRenderStyle({ "width": "1%" })}" data-v-3f599813${_scopeId}>إجراءات</th></tr></thead><tbody data-v-3f599813${_scopeId}><!--[-->`);
										ssrRenderList(unref(rows), (row) => {
											_push(`<tr data-v-3f599813${_scopeId}><td data-v-3f599813${_scopeId}><div class="d-flex align-center gap-2" style="${ssrRenderStyle({ paddingInlineStart: `${row.depth * 24}px` })}" data-v-3f599813${_scopeId}>`);
											if (row.depth > 0) _push(ssrRenderComponent(VIcon, {
												size: "16",
												class: "text-slate-600 flex-shrink-0"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` mdi-subdirectory-arrow-right `);
													else return [createTextVNode(" mdi-subdirectory-arrow-right ")];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(`<!---->`);
											_push(`<span class="font-weight-bold text-ink" data-v-3f599813${_scopeId}>${ssrInterpolate(row.node.category.name)}</span>`);
											if (row.node.children.length) _push(ssrRenderComponent(_component_BaseBadge, {
												label: `${row.node.children.length} فرعي`,
												color: "primary",
												"text-color": "on-primary",
												size: "small"
											}, null, _parent, _scopeId));
											else _push(`<!---->`);
											_push(`</div></td><td class="text-body-2" data-v-3f599813${_scopeId}>${ssrInterpolate(parentLabel(row))}</td><td class="text-caption text-slate-600" dir="ltr" data-v-3f599813${_scopeId}>${ssrInterpolate(row.node.category.slug)}</td><td data-v-3f599813${_scopeId}>`);
											if (row.node.category.icon) _push(ssrRenderComponent(VIcon, {
												size: "18",
												class: "text-slate-600"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(row.node.category.icon)}`);
													else return [createTextVNode(toDisplayString(row.node.category.icon), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(`<span class="text-caption text-slate-600" data-v-3f599813${_scopeId}>—</span>`);
											_push(`</td><td class="text-body-2" data-v-3f599813${_scopeId}>${ssrInterpolate(row.node.category.sort_order)}</td><td data-v-3f599813${_scopeId}>`);
											_push(ssrRenderComponent(_component_BaseBadge, {
												label: row.node.category.is_active ? "نشط" : "معطّل",
												color: row.node.category.is_active ? "success" : "info",
												"text-color": "on-primary",
												size: "small"
											}, null, _parent, _scopeId));
											_push(`</td><td class="text-left" data-v-3f599813${_scopeId}><div class="d-flex align-center justify-end gx-1 text-nowrap" data-v-3f599813${_scopeId}>`);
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
												loading: acting(row.node.category.id),
												onClick: ($event) => remove(row.node.category)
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
										createVNode("th", { class: "text-right" }, "الأب"),
										createVNode("th", { class: "text-right" }, "الرابط (slug)"),
										createVNode("th", { class: "text-right" }, "الأيقونة"),
										createVNode("th", { class: "text-right" }, "الترتيب"),
										createVNode("th", { class: "text-right" }, "الحالة"),
										createVNode("th", {
											class: "text-left text-nowrap",
											style: { "width": "1%" }
										}, "إجراءات")
									])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (row) => {
										return openBlock(), createBlock("tr", { key: row.node.category.id }, [
											createVNode("td", null, [createVNode("div", {
												class: "d-flex align-center gap-2",
												style: { paddingInlineStart: `${row.depth * 24}px` }
											}, [
												row.depth > 0 ? (openBlock(), createBlock(VIcon, {
													key: 0,
													size: "16",
													class: "text-slate-600 flex-shrink-0"
												}, {
													default: withCtx(() => [createTextVNode(" mdi-subdirectory-arrow-right ")]),
													_: 1
												})) : createCommentVNode("", true),
												createVNode("span", { class: "font-weight-bold text-ink" }, toDisplayString(row.node.category.name), 1),
												row.node.children.length ? (openBlock(), createBlock(_component_BaseBadge, {
													key: 1,
													label: `${row.node.children.length} فرعي`,
													color: "primary",
													"text-color": "on-primary",
													size: "small"
												}, null, 8, ["label"])) : createCommentVNode("", true)
											], 4)]),
											createVNode("td", { class: "text-body-2" }, toDisplayString(parentLabel(row)), 1),
											createVNode("td", {
												class: "text-caption text-slate-600",
												dir: "ltr"
											}, toDisplayString(row.node.category.slug), 1),
											createVNode("td", null, [row.node.category.icon ? (openBlock(), createBlock(VIcon, {
												key: 0,
												size: "18",
												class: "text-slate-600"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(row.node.category.icon), 1)]),
												_: 2
											}, 1024)) : (openBlock(), createBlock("span", {
												key: 1,
												class: "text-caption text-slate-600"
											}, "—"))]),
											createVNode("td", { class: "text-body-2" }, toDisplayString(row.node.category.sort_order), 1),
											createVNode("td", null, [createVNode(_component_BaseBadge, {
												label: row.node.category.is_active ? "نشط" : "معطّل",
												color: row.node.category.is_active ? "success" : "info",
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
												loading: acting(row.node.category.id),
												onClick: ($event) => remove(row.node.category)
											}, {
												default: withCtx(() => [createTextVNode(" حذف ")]),
												_: 1
											}, 8, ["loading", "onClick"])) : createCommentVNode("", true)])])
										]);
									}), 128))])];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(VTable, { class: "shk-categories-table" }, {
								default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
									createVNode("th", { class: "text-right" }, "الاسم"),
									createVNode("th", { class: "text-right" }, "الأب"),
									createVNode("th", { class: "text-right" }, "الرابط (slug)"),
									createVNode("th", { class: "text-right" }, "الأيقونة"),
									createVNode("th", { class: "text-right" }, "الترتيب"),
									createVNode("th", { class: "text-right" }, "الحالة"),
									createVNode("th", {
										class: "text-left text-nowrap",
										style: { "width": "1%" }
									}, "إجراءات")
								])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (row) => {
									return openBlock(), createBlock("tr", { key: row.node.category.id }, [
										createVNode("td", null, [createVNode("div", {
											class: "d-flex align-center gap-2",
											style: { paddingInlineStart: `${row.depth * 24}px` }
										}, [
											row.depth > 0 ? (openBlock(), createBlock(VIcon, {
												key: 0,
												size: "16",
												class: "text-slate-600 flex-shrink-0"
											}, {
												default: withCtx(() => [createTextVNode(" mdi-subdirectory-arrow-right ")]),
												_: 1
											})) : createCommentVNode("", true),
											createVNode("span", { class: "font-weight-bold text-ink" }, toDisplayString(row.node.category.name), 1),
											row.node.children.length ? (openBlock(), createBlock(_component_BaseBadge, {
												key: 1,
												label: `${row.node.children.length} فرعي`,
												color: "primary",
												"text-color": "on-primary",
												size: "small"
											}, null, 8, ["label"])) : createCommentVNode("", true)
										], 4)]),
										createVNode("td", { class: "text-body-2" }, toDisplayString(parentLabel(row)), 1),
										createVNode("td", {
											class: "text-caption text-slate-600",
											dir: "ltr"
										}, toDisplayString(row.node.category.slug), 1),
										createVNode("td", null, [row.node.category.icon ? (openBlock(), createBlock(VIcon, {
											key: 0,
											size: "18",
											class: "text-slate-600"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(row.node.category.icon), 1)]),
											_: 2
										}, 1024)) : (openBlock(), createBlock("span", {
											key: 1,
											class: "text-caption text-slate-600"
										}, "—"))]),
										createVNode("td", { class: "text-body-2" }, toDisplayString(row.node.category.sort_order), 1),
										createVNode("td", null, [createVNode(_component_BaseBadge, {
											label: row.node.category.is_active ? "نشط" : "معطّل",
											color: row.node.category.is_active ? "success" : "info",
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
											loading: acting(row.node.category.id),
											onClick: ($event) => remove(row.node.category)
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
					_push(`</div>`);
				}
				_push(ssrRenderComponent(_component_BaseDialog, {
					modelValue: unref(dialog),
					"onUpdate:modelValue": ($event) => isRef(dialog) ? dialog.value = $event : null,
					"max-width": 520,
					title: unref(editing) ? "تحرير التصنيف" : "إضافة تصنيف جديد"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="pa-2" data-v-3f599813${_scopeId}>`);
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
								placeholder: "electronics",
								dir: "ltr",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("slug")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(_component_BaseSelect, {
								modelValue: unref(form).parent_id,
								"onUpdate:modelValue": ($event) => unref(form).parent_id = $event,
								label: "التصنيف الأب",
								items: unref(parentOptions),
								"item-title": "label",
								"item-value": "id",
								class: "mb-4",
								"error-messages": fieldErrors("parent_id")
							}, null, _parent, _scopeId));
							_push(`<div class="d-flex gap-4" data-v-3f599813${_scopeId}>`);
							_push(ssrRenderComponent(_component_BaseTextField, {
								modelValue: unref(form).icon,
								"onUpdate:modelValue": ($event) => unref(form).icon = $event,
								label: "الأيقونة (mdi-...)",
								placeholder: "mdi-tshirt-outline",
								dir: "ltr",
								class: "flex-grow-1 mb-4",
								"error-messages": fieldErrors("icon")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(_component_BaseTextField, {
								modelValue: unref(form).sort_order,
								"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
								label: "الترتيب",
								type: "number",
								min: "0",
								style: { "max-width": "140px" },
								class: "mb-4",
								"error-messages": fieldErrors("sort_order")
							}, null, _parent, _scopeId));
							_push(`</div>`);
							_push(ssrRenderComponent(VTextarea, {
								modelValue: unref(form).description,
								"onUpdate:modelValue": ($event) => unref(form).description = $event,
								label: "الوصف (اختياري)",
								rows: "2",
								counter: "5000",
								variant: "outlined",
								density: "comfortable",
								class: "mb-4",
								"error-messages": fieldErrors("description")
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(VSwitch, {
								modelValue: unref(form).is_active,
								"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
								color: "success",
								label: "نشط ويظهر للمستخدمين",
								"hide-details": ""
							}, null, _parent, _scopeId));
							if (unref(submitError)) _push(`<p class="text-error text-body-2 mt-3 mb-0" data-v-3f599813${_scopeId}>${ssrInterpolate(unref(submitError))}</p>`);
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
								placeholder: "electronics",
								dir: "ltr",
								required: "",
								class: "mb-4",
								"error-messages": fieldErrors("slug")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode(_component_BaseSelect, {
								modelValue: unref(form).parent_id,
								"onUpdate:modelValue": ($event) => unref(form).parent_id = $event,
								label: "التصنيف الأب",
								items: unref(parentOptions),
								"item-title": "label",
								"item-value": "id",
								class: "mb-4",
								"error-messages": fieldErrors("parent_id")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"items",
								"error-messages"
							]),
							createVNode("div", { class: "d-flex gap-4" }, [createVNode(_component_BaseTextField, {
								modelValue: unref(form).icon,
								"onUpdate:modelValue": ($event) => unref(form).icon = $event,
								label: "الأيقونة (mdi-...)",
								placeholder: "mdi-tshirt-outline",
								dir: "ltr",
								class: "flex-grow-1 mb-4",
								"error-messages": fieldErrors("icon")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]), createVNode(_component_BaseTextField, {
								modelValue: unref(form).sort_order,
								"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
								label: "الترتيب",
								type: "number",
								min: "0",
								style: { "max-width": "140px" },
								class: "mb-4",
								"error-messages": fieldErrors("sort_order")
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							])]),
							createVNode(VTextarea, {
								modelValue: unref(form).description,
								"onUpdate:modelValue": ($event) => unref(form).description = $event,
								label: "الوصف (اختياري)",
								rows: "2",
								counter: "5000",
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
								label: "نشط ويظهر للمستخدمين",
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
								label: unref(editing) ? "حفظ التعديلات" : "إضافة التصنيف",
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
							label: unref(editing) ? "حفظ التعديلات" : "إضافة التصنيف",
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
//#region app/pages/admin/categories.vue
var _sfc_setup = categories_vue_vue_type_script_setup_true_lang_default.setup;
categories_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/categories.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var categories_default = /*#__PURE__*/ _plugin_vue_export_helper_default(categories_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3f599813"]]);

export { categories_default as default };
//# sourceMappingURL=categories-occUxxpU.mjs.map
