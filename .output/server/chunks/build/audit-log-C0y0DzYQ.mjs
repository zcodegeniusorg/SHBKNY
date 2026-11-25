import { u as useHead$1 } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { a as VCardText } from './VCard-DcnrgeKe.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, ref, reactive, unref, withCtx, createVNode, withModifiers, mergeProps, openBlock, createBlock, Fragment, renderList, toDisplayString, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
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
import './createSimpleFunctional-0YMUCo57.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VAlert-DfwXkw-b.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';

//#region app/components/admin/AuditLogTable.vue?vue&type=script&setup=true&lang.ts
var AuditLogTable_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AuditLogTable",
	__ssrInlineRender: true,
	props: {
		logs: {},
		loading: {
			type: Boolean,
			default: false
		},
		meta: { default: null },
		page: { default: 1 }
	},
	emits: ["update:page", "refresh"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const expandedIds = ref(/* @__PURE__ */ new Set());
		function toggleExpand(id) {
			const next = new Set(expandedIds.value);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			expandedIds.value = next;
		}
		function isExpanded(id) {
			return expandedIds.value.has(id);
		}
		function shortClass(value) {
			if (!value) return "—";
			const parts = value.split("\\");
			return parts[parts.length - 1] ?? value;
		}
		function shortAgent(agent) {
			if (!agent) return "—";
			return agent.length > 48 ? `${agent.slice(0, 48)}…` : agent;
		}
		function hasValues(values) {
			return values != null && Object.keys(values).length > 0;
		}
		function pretty(values) {
			try {
				return JSON.stringify(values, null, 2);
			} catch {
				return String(values);
			}
		}
		const dateFormatter = new Intl.DateTimeFormat("ar-EG", {
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		});
		function formatDate(iso) {
			const date = new Date(iso);
			return Number.isNaN(date.getTime()) ? iso : dateFormatter.format(date);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseBadge = BaseBadge_default;
			_push(ssrRenderComponent(_component_BaseCard, mergeProps({ border: "" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VCardText, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex flex-wrap align-center ga-2 mb-4" data-v-dc9e63c3${_scopeId}><div class="flex-grow-1" data-v-dc9e63c3${_scopeId}><div class="text-h6 font-weight-bold" data-v-dc9e63c3${_scopeId}>سجل التدقيق</div><p class="text-body-2 text-slate-600 mb-0" data-v-dc9e63c3${_scopeId}> كل تغيير في المنصة يُسجَّل هنا بقيمه القديمة والجديدة. </p></div>`);
								_push(ssrRenderComponent(_component_BaseButton, {
									label: "تحديث",
									variant: "soft",
									loading: __props.loading,
									disabled: __props.loading,
									onClick: ($event) => emit("refresh")
								}, null, _parent, _scopeId));
								_push(`</div>`);
								if (__props.loading && __props.logs.length === 0) _push(ssrRenderComponent(_component_BaseSkeleton, {
									type: "list",
									lines: 6
								}, null, _parent, _scopeId));
								else if (!__props.loading && __props.logs.length === 0) _push(ssrRenderComponent(_component_BaseEmptyState, {
									icon: "mdi-history",
									title: "لا توجد أحداث",
									text: "لم يُسجَّل أي حدث بعد في سجل التدقيق."
								}, null, _parent, _scopeId));
								else {
									_push(`<!--[-->`);
									_push(ssrRenderComponent(VTable, { class: "audit-table" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<thead data-v-dc9e63c3${_scopeId}><tr data-v-dc9e63c3${_scopeId}><th class="text-body-2 font-weight-bold" data-v-dc9e63c3${_scopeId}>الحدث</th><th class="text-body-2 font-weight-bold" data-v-dc9e63c3${_scopeId}>الكيان</th><th class="text-body-2 font-weight-bold d-none d-sm-table-cell" data-v-dc9e63c3${_scopeId}>المرجع</th><th class="text-body-2 font-weight-bold d-none d-md-table-cell" data-v-dc9e63c3${_scopeId}>المستخدم</th><th class="text-body-2 font-weight-bold" data-v-dc9e63c3${_scopeId}>الوقت</th><th class="text-body-2 font-weight-bold text-center" data-v-dc9e63c3${_scopeId}>التفاصيل</th></tr></thead><tbody data-v-dc9e63c3${_scopeId}><!--[-->`);
												ssrRenderList(__props.logs, (log) => {
													_push(`<!--[--><tr class="cursor-pointer" data-v-dc9e63c3${_scopeId}><td data-v-dc9e63c3${_scopeId}>`);
													_push(ssrRenderComponent(_component_BaseBadge, {
														label: log.action,
														color: "secondary-soft",
														"text-color": "primary",
														variant: "tonal"
													}, null, _parent, _scopeId));
													_push(`</td><td data-v-dc9e63c3${_scopeId}><span class="font-weight-medium" data-v-dc9e63c3${_scopeId}>${ssrInterpolate(shortClass(log.entity_type))}</span><span class="text-slate-600 ms-1" data-v-dc9e63c3${_scopeId}>#${ssrInterpolate(log.entity_id)}</span></td><td class="d-none d-sm-table-cell" data-v-dc9e63c3${_scopeId}>`);
													if (log.ref) _push(ssrRenderComponent(_component_BaseBadge, {
														label: log.ref,
														color: "info",
														variant: "tonal"
													}, null, _parent, _scopeId));
													else _push(`<span class="text-slate-600" data-v-dc9e63c3${_scopeId}>—</span>`);
													_push(`</td><td class="d-none d-md-table-cell" data-v-dc9e63c3${_scopeId}><span data-v-dc9e63c3${_scopeId}>${ssrInterpolate(shortClass(log.actor_type))}</span>`);
													if (log.actor_id) _push(`<span class="text-slate-600 ms-1" data-v-dc9e63c3${_scopeId}>#${ssrInterpolate(log.actor_id)}</span>`);
													else _push(`<!---->`);
													_push(`</td><td class="text-slate-600" style="${ssrRenderStyle({ "white-space": "nowrap" })}" data-v-dc9e63c3${_scopeId}>${ssrInterpolate(formatDate(log.created_at))}</td><td class="text-center" data-v-dc9e63c3${_scopeId}>`);
													_push(ssrRenderComponent(VBtn, {
														icon: "",
														variant: "text",
														size: "small",
														"aria-label": "التفاصيل",
														onClick: ($event) => toggleExpand(log.id)
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VIcon, { icon: isExpanded(log.id) ? "mdi-chevron-up" : "mdi-chevron-down" }, null, _parent, _scopeId));
															else return [createVNode(VIcon, { icon: isExpanded(log.id) ? "mdi-chevron-up" : "mdi-chevron-down" }, null, 8, ["icon"])];
														}),
														_: 2
													}, _parent, _scopeId));
													_push(`</td></tr>`);
													if (isExpanded(log.id)) {
														_push(`<tr class="audit-details" data-v-dc9e63c3${_scopeId}><td colspan="6" class="py-0" data-v-dc9e63c3${_scopeId}><div class="pa-3" data-v-dc9e63c3${_scopeId}>`);
														if (hasValues(log.old_values)) _push(`<div class="text-body-2 mb-1" data-v-dc9e63c3${_scopeId}><span class="font-weight-bold" data-v-dc9e63c3${_scopeId}>القيم القديمة: </span><code class="text-pre" data-v-dc9e63c3${_scopeId}>${ssrInterpolate(pretty(log.old_values))}</code></div>`);
														else _push(`<!---->`);
														if (hasValues(log.new_values)) _push(`<div class="text-body-2 mb-1" data-v-dc9e63c3${_scopeId}><span class="font-weight-bold" data-v-dc9e63c3${_scopeId}>القيم الجديدة: </span><code class="text-pre" data-v-dc9e63c3${_scopeId}>${ssrInterpolate(pretty(log.new_values))}</code></div>`);
														else _push(`<!---->`);
														_push(`<div class="text-caption text-slate-600" data-v-dc9e63c3${_scopeId}> IP: ${ssrInterpolate(log.ip ?? "—")} • المتصفح: ${ssrInterpolate(shortAgent(log.user_agent))}</div></div></td></tr>`);
													} else _push(`<!---->`);
													_push(`<!--]-->`);
												});
												_push(`<!--]--></tbody>`);
											} else return [createVNode("thead", null, [createVNode("tr", null, [
												createVNode("th", { class: "text-body-2 font-weight-bold" }, "الحدث"),
												createVNode("th", { class: "text-body-2 font-weight-bold" }, "الكيان"),
												createVNode("th", { class: "text-body-2 font-weight-bold d-none d-sm-table-cell" }, "المرجع"),
												createVNode("th", { class: "text-body-2 font-weight-bold d-none d-md-table-cell" }, "المستخدم"),
												createVNode("th", { class: "text-body-2 font-weight-bold" }, "الوقت"),
												createVNode("th", { class: "text-body-2 font-weight-bold text-center" }, "التفاصيل")
											])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(__props.logs, (log) => {
												return openBlock(), createBlock(Fragment, { key: log.id }, [createVNode("tr", {
													class: "cursor-pointer",
													onClick: ($event) => toggleExpand(log.id)
												}, [
													createVNode("td", null, [createVNode(_component_BaseBadge, {
														label: log.action,
														color: "secondary-soft",
														"text-color": "primary",
														variant: "tonal"
													}, null, 8, ["label"])]),
													createVNode("td", null, [createVNode("span", { class: "font-weight-medium" }, toDisplayString(shortClass(log.entity_type)), 1), createVNode("span", { class: "text-slate-600 ms-1" }, "#" + toDisplayString(log.entity_id), 1)]),
													createVNode("td", { class: "d-none d-sm-table-cell" }, [log.ref ? (openBlock(), createBlock(_component_BaseBadge, {
														key: 0,
														label: log.ref,
														color: "info",
														variant: "tonal"
													}, null, 8, ["label"])) : (openBlock(), createBlock("span", {
														key: 1,
														class: "text-slate-600"
													}, "—"))]),
													createVNode("td", { class: "d-none d-md-table-cell" }, [createVNode("span", null, toDisplayString(shortClass(log.actor_type)), 1), log.actor_id ? (openBlock(), createBlock("span", {
														key: 0,
														class: "text-slate-600 ms-1"
													}, "#" + toDisplayString(log.actor_id), 1)) : createCommentVNode("", true)]),
													createVNode("td", {
														class: "text-slate-600",
														style: { "white-space": "nowrap" }
													}, toDisplayString(formatDate(log.created_at)), 1),
													createVNode("td", { class: "text-center" }, [createVNode(VBtn, {
														icon: "",
														variant: "text",
														size: "small",
														"aria-label": "التفاصيل",
														onClick: withModifiers(($event) => toggleExpand(log.id), ["stop"])
													}, {
														default: withCtx(() => [createVNode(VIcon, { icon: isExpanded(log.id) ? "mdi-chevron-up" : "mdi-chevron-down" }, null, 8, ["icon"])]),
														_: 2
													}, 1032, ["onClick"])])
												], 8, ["onClick"]), isExpanded(log.id) ? (openBlock(), createBlock("tr", {
													key: 0,
													class: "audit-details"
												}, [createVNode("td", {
													colspan: "6",
													class: "py-0"
												}, [createVNode("div", { class: "pa-3" }, [
													hasValues(log.old_values) ? (openBlock(), createBlock("div", {
														key: 0,
														class: "text-body-2 mb-1"
													}, [createVNode("span", { class: "font-weight-bold" }, "القيم القديمة: "), createVNode("code", { class: "text-pre" }, toDisplayString(pretty(log.old_values)), 1)])) : createCommentVNode("", true),
													hasValues(log.new_values) ? (openBlock(), createBlock("div", {
														key: 1,
														class: "text-body-2 mb-1"
													}, [createVNode("span", { class: "font-weight-bold" }, "القيم الجديدة: "), createVNode("code", { class: "text-pre" }, toDisplayString(pretty(log.new_values)), 1)])) : createCommentVNode("", true),
													createVNode("div", { class: "text-caption text-slate-600" }, " IP: " + toDisplayString(log.ip ?? "—") + " • المتصفح: " + toDisplayString(shortAgent(log.user_agent)), 1)
												])])])) : createCommentVNode("", true)], 64);
											}), 128))])];
										}),
										_: 1
									}, _parent, _scopeId));
									if (__props.meta && __props.meta.total > 0) {
										_push(`<div class="d-flex flex-wrap align-center justify-space-between ga-2 mt-4" data-v-dc9e63c3${_scopeId}><span class="text-body-2 text-slate-600" data-v-dc9e63c3${_scopeId}> عرض ${ssrInterpolate(__props.meta.from ?? 0)}–${ssrInterpolate(__props.meta.to ?? 0)} من ${ssrInterpolate(__props.meta.total)} حدثًا </span><div class="d-flex align-center ga-1" data-v-dc9e63c3${_scopeId}>`);
										_push(ssrRenderComponent(_component_BaseButton, {
											label: "السابق",
											variant: "outline",
											disabled: __props.page <= 1 || __props.loading,
											onClick: ($event) => emit("update:page", __props.page - 1)
										}, null, _parent, _scopeId));
										_push(`<span class="text-body-2 font-weight-medium mx-1" data-v-dc9e63c3${_scopeId}>${ssrInterpolate(__props.page)} / ${ssrInterpolate(__props.meta.last_page)}</span>`);
										_push(ssrRenderComponent(_component_BaseButton, {
											label: "التالي",
											variant: "outline",
											disabled: __props.page >= __props.meta.last_page || __props.loading,
											onClick: ($event) => emit("update:page", __props.page + 1)
										}, null, _parent, _scopeId));
										_push(`</div></div>`);
									} else _push(`<!---->`);
									_push(`<!--]-->`);
								}
							} else return [createVNode("div", { class: "d-flex flex-wrap align-center ga-2 mb-4" }, [createVNode("div", { class: "flex-grow-1" }, [createVNode("div", { class: "text-h6 font-weight-bold" }, "سجل التدقيق"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, " كل تغيير في المنصة يُسجَّل هنا بقيمه القديمة والجديدة. ")]), createVNode(_component_BaseButton, {
								label: "تحديث",
								variant: "soft",
								loading: __props.loading,
								disabled: __props.loading,
								onClick: ($event) => emit("refresh")
							}, null, 8, [
								"loading",
								"disabled",
								"onClick"
							])]), __props.loading && __props.logs.length === 0 ? (openBlock(), createBlock(_component_BaseSkeleton, {
								key: 0,
								type: "list",
								lines: 6
							})) : !__props.loading && __props.logs.length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
								key: 1,
								icon: "mdi-history",
								title: "لا توجد أحداث",
								text: "لم يُسجَّل أي حدث بعد في سجل التدقيق."
							})) : (openBlock(), createBlock(Fragment, { key: 2 }, [createVNode(VTable, { class: "audit-table" }, {
								default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
									createVNode("th", { class: "text-body-2 font-weight-bold" }, "الحدث"),
									createVNode("th", { class: "text-body-2 font-weight-bold" }, "الكيان"),
									createVNode("th", { class: "text-body-2 font-weight-bold d-none d-sm-table-cell" }, "المرجع"),
									createVNode("th", { class: "text-body-2 font-weight-bold d-none d-md-table-cell" }, "المستخدم"),
									createVNode("th", { class: "text-body-2 font-weight-bold" }, "الوقت"),
									createVNode("th", { class: "text-body-2 font-weight-bold text-center" }, "التفاصيل")
								])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(__props.logs, (log) => {
									return openBlock(), createBlock(Fragment, { key: log.id }, [createVNode("tr", {
										class: "cursor-pointer",
										onClick: ($event) => toggleExpand(log.id)
									}, [
										createVNode("td", null, [createVNode(_component_BaseBadge, {
											label: log.action,
											color: "secondary-soft",
											"text-color": "primary",
											variant: "tonal"
										}, null, 8, ["label"])]),
										createVNode("td", null, [createVNode("span", { class: "font-weight-medium" }, toDisplayString(shortClass(log.entity_type)), 1), createVNode("span", { class: "text-slate-600 ms-1" }, "#" + toDisplayString(log.entity_id), 1)]),
										createVNode("td", { class: "d-none d-sm-table-cell" }, [log.ref ? (openBlock(), createBlock(_component_BaseBadge, {
											key: 0,
											label: log.ref,
											color: "info",
											variant: "tonal"
										}, null, 8, ["label"])) : (openBlock(), createBlock("span", {
											key: 1,
											class: "text-slate-600"
										}, "—"))]),
										createVNode("td", { class: "d-none d-md-table-cell" }, [createVNode("span", null, toDisplayString(shortClass(log.actor_type)), 1), log.actor_id ? (openBlock(), createBlock("span", {
											key: 0,
											class: "text-slate-600 ms-1"
										}, "#" + toDisplayString(log.actor_id), 1)) : createCommentVNode("", true)]),
										createVNode("td", {
											class: "text-slate-600",
											style: { "white-space": "nowrap" }
										}, toDisplayString(formatDate(log.created_at)), 1),
										createVNode("td", { class: "text-center" }, [createVNode(VBtn, {
											icon: "",
											variant: "text",
											size: "small",
											"aria-label": "التفاصيل",
											onClick: withModifiers(($event) => toggleExpand(log.id), ["stop"])
										}, {
											default: withCtx(() => [createVNode(VIcon, { icon: isExpanded(log.id) ? "mdi-chevron-up" : "mdi-chevron-down" }, null, 8, ["icon"])]),
											_: 2
										}, 1032, ["onClick"])])
									], 8, ["onClick"]), isExpanded(log.id) ? (openBlock(), createBlock("tr", {
										key: 0,
										class: "audit-details"
									}, [createVNode("td", {
										colspan: "6",
										class: "py-0"
									}, [createVNode("div", { class: "pa-3" }, [
										hasValues(log.old_values) ? (openBlock(), createBlock("div", {
											key: 0,
											class: "text-body-2 mb-1"
										}, [createVNode("span", { class: "font-weight-bold" }, "القيم القديمة: "), createVNode("code", { class: "text-pre" }, toDisplayString(pretty(log.old_values)), 1)])) : createCommentVNode("", true),
										hasValues(log.new_values) ? (openBlock(), createBlock("div", {
											key: 1,
											class: "text-body-2 mb-1"
										}, [createVNode("span", { class: "font-weight-bold" }, "القيم الجديدة: "), createVNode("code", { class: "text-pre" }, toDisplayString(pretty(log.new_values)), 1)])) : createCommentVNode("", true),
										createVNode("div", { class: "text-caption text-slate-600" }, " IP: " + toDisplayString(log.ip ?? "—") + " • المتصفح: " + toDisplayString(shortAgent(log.user_agent)), 1)
									])])])) : createCommentVNode("", true)], 64);
								}), 128))])]),
								_: 1
							}), __props.meta && __props.meta.total > 0 ? (openBlock(), createBlock("div", {
								key: 0,
								class: "d-flex flex-wrap align-center justify-space-between ga-2 mt-4"
							}, [createVNode("span", { class: "text-body-2 text-slate-600" }, " عرض " + toDisplayString(__props.meta.from ?? 0) + "–" + toDisplayString(__props.meta.to ?? 0) + " من " + toDisplayString(__props.meta.total) + " حدثًا ", 1), createVNode("div", { class: "d-flex align-center ga-1" }, [
								createVNode(_component_BaseButton, {
									label: "السابق",
									variant: "outline",
									disabled: __props.page <= 1 || __props.loading,
									onClick: ($event) => emit("update:page", __props.page - 1)
								}, null, 8, ["disabled", "onClick"]),
								createVNode("span", { class: "text-body-2 font-weight-medium mx-1" }, toDisplayString(__props.page) + " / " + toDisplayString(__props.meta.last_page), 1),
								createVNode(_component_BaseButton, {
									label: "التالي",
									variant: "outline",
									disabled: __props.page >= __props.meta.last_page || __props.loading,
									onClick: ($event) => emit("update:page", __props.page + 1)
								}, null, 8, ["disabled", "onClick"])
							])])) : createCommentVNode("", true)], 64))];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VCardText, null, {
						default: withCtx(() => [createVNode("div", { class: "d-flex flex-wrap align-center ga-2 mb-4" }, [createVNode("div", { class: "flex-grow-1" }, [createVNode("div", { class: "text-h6 font-weight-bold" }, "سجل التدقيق"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, " كل تغيير في المنصة يُسجَّل هنا بقيمه القديمة والجديدة. ")]), createVNode(_component_BaseButton, {
							label: "تحديث",
							variant: "soft",
							loading: __props.loading,
							disabled: __props.loading,
							onClick: ($event) => emit("refresh")
						}, null, 8, [
							"loading",
							"disabled",
							"onClick"
						])]), __props.loading && __props.logs.length === 0 ? (openBlock(), createBlock(_component_BaseSkeleton, {
							key: 0,
							type: "list",
							lines: 6
						})) : !__props.loading && __props.logs.length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
							key: 1,
							icon: "mdi-history",
							title: "لا توجد أحداث",
							text: "لم يُسجَّل أي حدث بعد في سجل التدقيق."
						})) : (openBlock(), createBlock(Fragment, { key: 2 }, [createVNode(VTable, { class: "audit-table" }, {
							default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
								createVNode("th", { class: "text-body-2 font-weight-bold" }, "الحدث"),
								createVNode("th", { class: "text-body-2 font-weight-bold" }, "الكيان"),
								createVNode("th", { class: "text-body-2 font-weight-bold d-none d-sm-table-cell" }, "المرجع"),
								createVNode("th", { class: "text-body-2 font-weight-bold d-none d-md-table-cell" }, "المستخدم"),
								createVNode("th", { class: "text-body-2 font-weight-bold" }, "الوقت"),
								createVNode("th", { class: "text-body-2 font-weight-bold text-center" }, "التفاصيل")
							])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(__props.logs, (log) => {
								return openBlock(), createBlock(Fragment, { key: log.id }, [createVNode("tr", {
									class: "cursor-pointer",
									onClick: ($event) => toggleExpand(log.id)
								}, [
									createVNode("td", null, [createVNode(_component_BaseBadge, {
										label: log.action,
										color: "secondary-soft",
										"text-color": "primary",
										variant: "tonal"
									}, null, 8, ["label"])]),
									createVNode("td", null, [createVNode("span", { class: "font-weight-medium" }, toDisplayString(shortClass(log.entity_type)), 1), createVNode("span", { class: "text-slate-600 ms-1" }, "#" + toDisplayString(log.entity_id), 1)]),
									createVNode("td", { class: "d-none d-sm-table-cell" }, [log.ref ? (openBlock(), createBlock(_component_BaseBadge, {
										key: 0,
										label: log.ref,
										color: "info",
										variant: "tonal"
									}, null, 8, ["label"])) : (openBlock(), createBlock("span", {
										key: 1,
										class: "text-slate-600"
									}, "—"))]),
									createVNode("td", { class: "d-none d-md-table-cell" }, [createVNode("span", null, toDisplayString(shortClass(log.actor_type)), 1), log.actor_id ? (openBlock(), createBlock("span", {
										key: 0,
										class: "text-slate-600 ms-1"
									}, "#" + toDisplayString(log.actor_id), 1)) : createCommentVNode("", true)]),
									createVNode("td", {
										class: "text-slate-600",
										style: { "white-space": "nowrap" }
									}, toDisplayString(formatDate(log.created_at)), 1),
									createVNode("td", { class: "text-center" }, [createVNode(VBtn, {
										icon: "",
										variant: "text",
										size: "small",
										"aria-label": "التفاصيل",
										onClick: withModifiers(($event) => toggleExpand(log.id), ["stop"])
									}, {
										default: withCtx(() => [createVNode(VIcon, { icon: isExpanded(log.id) ? "mdi-chevron-up" : "mdi-chevron-down" }, null, 8, ["icon"])]),
										_: 2
									}, 1032, ["onClick"])])
								], 8, ["onClick"]), isExpanded(log.id) ? (openBlock(), createBlock("tr", {
									key: 0,
									class: "audit-details"
								}, [createVNode("td", {
									colspan: "6",
									class: "py-0"
								}, [createVNode("div", { class: "pa-3" }, [
									hasValues(log.old_values) ? (openBlock(), createBlock("div", {
										key: 0,
										class: "text-body-2 mb-1"
									}, [createVNode("span", { class: "font-weight-bold" }, "القيم القديمة: "), createVNode("code", { class: "text-pre" }, toDisplayString(pretty(log.old_values)), 1)])) : createCommentVNode("", true),
									hasValues(log.new_values) ? (openBlock(), createBlock("div", {
										key: 1,
										class: "text-body-2 mb-1"
									}, [createVNode("span", { class: "font-weight-bold" }, "القيم الجديدة: "), createVNode("code", { class: "text-pre" }, toDisplayString(pretty(log.new_values)), 1)])) : createCommentVNode("", true),
									createVNode("div", { class: "text-caption text-slate-600" }, " IP: " + toDisplayString(log.ip ?? "—") + " • المتصفح: " + toDisplayString(shortAgent(log.user_agent)), 1)
								])])])) : createCommentVNode("", true)], 64);
							}), 128))])]),
							_: 1
						}), __props.meta && __props.meta.total > 0 ? (openBlock(), createBlock("div", {
							key: 0,
							class: "d-flex flex-wrap align-center justify-space-between ga-2 mt-4"
						}, [createVNode("span", { class: "text-body-2 text-slate-600" }, " عرض " + toDisplayString(__props.meta.from ?? 0) + "–" + toDisplayString(__props.meta.to ?? 0) + " من " + toDisplayString(__props.meta.total) + " حدثًا ", 1), createVNode("div", { class: "d-flex align-center ga-1" }, [
							createVNode(_component_BaseButton, {
								label: "السابق",
								variant: "outline",
								disabled: __props.page <= 1 || __props.loading,
								onClick: ($event) => emit("update:page", __props.page - 1)
							}, null, 8, ["disabled", "onClick"]),
							createVNode("span", { class: "text-body-2 font-weight-medium mx-1" }, toDisplayString(__props.page) + " / " + toDisplayString(__props.meta.last_page), 1),
							createVNode(_component_BaseButton, {
								label: "التالي",
								variant: "outline",
								disabled: __props.page >= __props.meta.last_page || __props.loading,
								onClick: ($event) => emit("update:page", __props.page + 1)
							}, null, 8, ["disabled", "onClick"])
						])])) : createCommentVNode("", true)], 64))]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/admin/AuditLogTable.vue
var _sfc_setup$1 = AuditLogTable_vue_vue_type_script_setup_true_lang_default.setup;
AuditLogTable_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/AuditLogTable.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AuditLogTable_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AuditLogTable_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-dc9e63c3"]]), { __name: "AuditLogTable" });
//#endregion
//#region app/pages/admin/audit-log.vue?vue&type=script&setup=true&lang.ts
var audit_log_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "audit-log",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "سجل التدقيق — لوحة الإدارة" });
		const { store, can, toError } = useAdmin();
		const canView = can("audit.view");
		const page = ref(1);
		const loading = ref(false);
		const alert = ref("");
		const alertType = ref("error");
		const filters = reactive({
			action: "",
			entity_type: "",
			ref: ""
		});
		async function load(nextPage) {
			alert.value = "";
			loading.value = true;
			try {
				await store.fetchAuditLogs(Math.max(1, nextPage));
				page.value = Math.max(1, nextPage);
			} catch (error) {
				alertType.value = "error";
				alert.value = toError(error).message;
			} finally {
				loading.value = false;
			}
		}
		function applyFilters() {
			store.setAuditFilters({
				action: filters.action.trim() || void 0,
				entity_type: filters.entity_type.trim() || void 0,
				ref: filters.ref.trim() || void 0
			});
			load(1);
		}
		function clearFilters() {
			filters.action = "";
			filters.entity_type = "";
			filters.ref = "";
			store.setAuditFilters({});
			load(1);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_AuditLogTable = AuditLogTable_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "سجل التدقيق",
				subtitle: "تتبع التغييرات على المنصة ومن قام بها.",
				icon: "mdi-history",
				color: "warning"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بعرض سجل التدقيق. تواصل مع مدير النظام.",
				class: "mb-4"
			}, null, _parent));
			else {
				_push(`<!--[-->`);
				if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
					"model-value": !!unref(alert),
					type: unref(alertType),
					title: unref(alertType) === "success" ? "تم" : "تعذّر التحميل",
					text: unref(alert),
					class: "mb-4",
					dismissible: "",
					"onUpdate:modelValue": ($event) => alert.value = ""
				}, null, _parent));
				else _push(`<!---->`);
				_push(ssrRenderComponent(_component_BaseCard, {
					border: "",
					class: "mb-4"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VCardText, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VForm, { onSubmit: applyFilters }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VRow, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(VCol, {
															cols: "12",
															sm: "4"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(VTextField, {
																	modelValue: unref(filters).action,
																	"onUpdate:modelValue": ($event) => unref(filters).action = $event,
																	label: "الحدث (action)",
																	placeholder: "مثل admin.settings.update",
																	density: "compact",
																	"hide-details": ""
																}, null, _parent, _scopeId));
																else return [createVNode(VTextField, {
																	modelValue: unref(filters).action,
																	"onUpdate:modelValue": ($event) => unref(filters).action = $event,
																	label: "الحدث (action)",
																	placeholder: "مثل admin.settings.update",
																	density: "compact",
																	"hide-details": ""
																}, null, 8, ["modelValue", "onUpdate:modelValue"])];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(VCol, {
															cols: "12",
															sm: "4"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(VTextField, {
																	modelValue: unref(filters).entity_type,
																	"onUpdate:modelValue": ($event) => unref(filters).entity_type = $event,
																	label: "نوع الكيان",
																	placeholder: "مثل App\\Models\\Setting",
																	density: "compact",
																	"hide-details": ""
																}, null, _parent, _scopeId));
																else return [createVNode(VTextField, {
																	modelValue: unref(filters).entity_type,
																	"onUpdate:modelValue": ($event) => unref(filters).entity_type = $event,
																	label: "نوع الكيان",
																	placeholder: "مثل App\\Models\\Setting",
																	density: "compact",
																	"hide-details": ""
																}, null, 8, ["modelValue", "onUpdate:modelValue"])];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(VCol, {
															cols: "12",
															sm: "4"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(VTextField, {
																	modelValue: unref(filters).ref,
																	"onUpdate:modelValue": ($event) => unref(filters).ref = $event,
																	label: "المرجع (ref)",
																	density: "compact",
																	"hide-details": ""
																}, null, _parent, _scopeId));
																else return [createVNode(VTextField, {
																	modelValue: unref(filters).ref,
																	"onUpdate:modelValue": ($event) => unref(filters).ref = $event,
																	label: "المرجع (ref)",
																	density: "compact",
																	"hide-details": ""
																}, null, 8, ["modelValue", "onUpdate:modelValue"])];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [
														createVNode(VCol, {
															cols: "12",
															sm: "4"
														}, {
															default: withCtx(() => [createVNode(VTextField, {
																modelValue: unref(filters).action,
																"onUpdate:modelValue": ($event) => unref(filters).action = $event,
																label: "الحدث (action)",
																placeholder: "مثل admin.settings.update",
																density: "compact",
																"hide-details": ""
															}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															sm: "4"
														}, {
															default: withCtx(() => [createVNode(VTextField, {
																modelValue: unref(filters).entity_type,
																"onUpdate:modelValue": ($event) => unref(filters).entity_type = $event,
																label: "نوع الكيان",
																placeholder: "مثل App\\Models\\Setting",
																density: "compact",
																"hide-details": ""
															}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															sm: "4"
														}, {
															default: withCtx(() => [createVNode(VTextField, {
																modelValue: unref(filters).ref,
																"onUpdate:modelValue": ($event) => unref(filters).ref = $event,
																label: "المرجع (ref)",
																density: "compact",
																"hide-details": ""
															}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
															_: 1
														})
													];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(`<div class="d-flex ga-2 mt-4"${_scopeId}>`);
											_push(ssrRenderComponent(_component_BaseButton, {
												label: "بحث",
												type: "submit",
												loading: unref(store).auditLoading
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_BaseButton, {
												label: "مسح الفلاتر",
												variant: "outline",
												disabled: unref(store).auditLoading,
												onClick: clearFilters
											}, null, _parent, _scopeId));
											_push(`</div>`);
										} else return [createVNode(VRow, null, {
											default: withCtx(() => [
												createVNode(VCol, {
													cols: "12",
													sm: "4"
												}, {
													default: withCtx(() => [createVNode(VTextField, {
														modelValue: unref(filters).action,
														"onUpdate:modelValue": ($event) => unref(filters).action = $event,
														label: "الحدث (action)",
														placeholder: "مثل admin.settings.update",
														density: "compact",
														"hide-details": ""
													}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													sm: "4"
												}, {
													default: withCtx(() => [createVNode(VTextField, {
														modelValue: unref(filters).entity_type,
														"onUpdate:modelValue": ($event) => unref(filters).entity_type = $event,
														label: "نوع الكيان",
														placeholder: "مثل App\\Models\\Setting",
														density: "compact",
														"hide-details": ""
													}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													sm: "4"
												}, {
													default: withCtx(() => [createVNode(VTextField, {
														modelValue: unref(filters).ref,
														"onUpdate:modelValue": ($event) => unref(filters).ref = $event,
														label: "المرجع (ref)",
														density: "compact",
														"hide-details": ""
													}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
													_: 1
												})
											]),
											_: 1
										}), createVNode("div", { class: "d-flex ga-2 mt-4" }, [createVNode(_component_BaseButton, {
											label: "بحث",
											type: "submit",
											loading: unref(store).auditLoading
										}, null, 8, ["loading"]), createVNode(_component_BaseButton, {
											label: "مسح الفلاتر",
											variant: "outline",
											disabled: unref(store).auditLoading,
											onClick: clearFilters
										}, null, 8, ["disabled"])])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(VForm, { onSubmit: withModifiers(applyFilters, ["prevent"]) }, {
									default: withCtx(() => [createVNode(VRow, null, {
										default: withCtx(() => [
											createVNode(VCol, {
												cols: "12",
												sm: "4"
											}, {
												default: withCtx(() => [createVNode(VTextField, {
													modelValue: unref(filters).action,
													"onUpdate:modelValue": ($event) => unref(filters).action = $event,
													label: "الحدث (action)",
													placeholder: "مثل admin.settings.update",
													density: "compact",
													"hide-details": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												sm: "4"
											}, {
												default: withCtx(() => [createVNode(VTextField, {
													modelValue: unref(filters).entity_type,
													"onUpdate:modelValue": ($event) => unref(filters).entity_type = $event,
													label: "نوع الكيان",
													placeholder: "مثل App\\Models\\Setting",
													density: "compact",
													"hide-details": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												sm: "4"
											}, {
												default: withCtx(() => [createVNode(VTextField, {
													modelValue: unref(filters).ref,
													"onUpdate:modelValue": ($event) => unref(filters).ref = $event,
													label: "المرجع (ref)",
													density: "compact",
													"hide-details": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
												_: 1
											})
										]),
										_: 1
									}), createVNode("div", { class: "d-flex ga-2 mt-4" }, [createVNode(_component_BaseButton, {
										label: "بحث",
										type: "submit",
										loading: unref(store).auditLoading
									}, null, 8, ["loading"]), createVNode(_component_BaseButton, {
										label: "مسح الفلاتر",
										variant: "outline",
										disabled: unref(store).auditLoading,
										onClick: clearFilters
									}, null, 8, ["disabled"])])]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VCardText, null, {
							default: withCtx(() => [createVNode(VForm, { onSubmit: withModifiers(applyFilters, ["prevent"]) }, {
								default: withCtx(() => [createVNode(VRow, null, {
									default: withCtx(() => [
										createVNode(VCol, {
											cols: "12",
											sm: "4"
										}, {
											default: withCtx(() => [createVNode(VTextField, {
												modelValue: unref(filters).action,
												"onUpdate:modelValue": ($event) => unref(filters).action = $event,
												label: "الحدث (action)",
												placeholder: "مثل admin.settings.update",
												density: "compact",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "12",
											sm: "4"
										}, {
											default: withCtx(() => [createVNode(VTextField, {
												modelValue: unref(filters).entity_type,
												"onUpdate:modelValue": ($event) => unref(filters).entity_type = $event,
												label: "نوع الكيان",
												placeholder: "مثل App\\Models\\Setting",
												density: "compact",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "12",
											sm: "4"
										}, {
											default: withCtx(() => [createVNode(VTextField, {
												modelValue: unref(filters).ref,
												"onUpdate:modelValue": ($event) => unref(filters).ref = $event,
												label: "المرجع (ref)",
												density: "compact",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 1
										})
									]),
									_: 1
								}), createVNode("div", { class: "d-flex ga-2 mt-4" }, [createVNode(_component_BaseButton, {
									label: "بحث",
									type: "submit",
									loading: unref(store).auditLoading
								}, null, 8, ["loading"]), createVNode(_component_BaseButton, {
									label: "مسح الفلاتر",
									variant: "outline",
									disabled: unref(store).auditLoading,
									onClick: clearFilters
								}, null, 8, ["disabled"])])]),
								_: 1
							})]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				if (unref(loading) && !unref(store).auditLogs.length) _push(ssrRenderComponent(_component_BaseSkeleton, {
					type: "card",
					lines: 8
				}, null, _parent));
				else if (unref(store).auditError && !unref(store).auditLogs.length) _push(ssrRenderComponent(_component_BaseErrorState, {
					title: "تعذّر تحميل سجل التدقيق",
					description: unref(store).auditError,
					onRetry: ($event) => load(1)
				}, null, _parent));
				else _push(ssrRenderComponent(_component_AuditLogTable, {
					logs: unref(store).auditLogs,
					loading: unref(store).auditLoading,
					meta: unref(store).auditMeta,
					page: unref(page),
					"onUpdate:page": load,
					onRefresh: ($event) => load(unref(page))
				}, null, _parent));
				_push(`<!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/audit-log.vue
var _sfc_setup = audit_log_vue_vue_type_script_setup_true_lang_default.setup;
audit_log_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/audit-log.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var audit_log_default = audit_log_vue_vue_type_script_setup_true_lang_default;

export { audit_log_default as default };
//# sourceMappingURL=audit-log-C0y0DzYQ.mjs.map
