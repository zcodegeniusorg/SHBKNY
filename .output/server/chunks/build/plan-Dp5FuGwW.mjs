import { V as VSelect } from './VSelect-u-UCs2f0.mjs';
import { V as VList, a as VListItem, c as VListItemTitle, b as VListSubheader } from './VList-Cl9exoxr.mjs';
import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VSpacer } from './VSpacer-BH1aQJW2.mjs';
import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VProgressCircular } from './VProgressCircular-BpY4aHkr.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { V as VMenu } from './VMenu-nzdOoZcP.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { a as VCardText, b as VCardTitle } from './VCard-DcnrgeKe.mjs';
import { B as BaseDialog_default } from './BaseDialog-DC7b0kaz.mjs';
import { V as VAlert } from './VAlert-DfwXkw-b.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { V as VSkeletonLoader } from './VSkeletonLoader-Ck-glZch.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VCheckbox } from './VCheckbox-BTrl3qNH.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { V as VTextarea } from './VTextarea--gOFALk3.mjs';
import { defineComponent, reactive, ref, computed, mergeProps, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, withKeys, createTextVNode, createCommentVNode, withModifiers, isRef, watch, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttrs } from 'vue/server-renderer';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VChip-8qkSIbgE.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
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
import './VBadge-D78xtx_J.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VDialog-DKTNQXq5.mjs';

//#region app/types/dev-plan.ts
var DEV_PLAN_STATUSES = [
	"todo",
	"in_progress",
	"done",
	"deferred"
];
var DEV_PLAN_STATUS_LABELS = {
	todo: "لم يبدأ",
	in_progress: "جارٍ التنفيذ",
	done: "منجز",
	deferred: "مؤجّل"
};
var DEV_PLAN_STATUS_COLORS = {
	todo: "info",
	in_progress: "warning",
	done: "success",
	deferred: "error"
};
var DEV_PLAN_STATUS_ICONS = {
	todo: "mdi-circle-outline",
	in_progress: "mdi-progress-clock",
	done: "mdi-check-circle-outline",
	deferred: "mdi-pause-circle-outline"
};
var DEV_PLAN_ISSUE_TYPE_LABELS = {
	scope: "نطاق",
	bug: "خلل",
	enhancement: "تحسين",
	documentation: "توثيق"
};
//#endregion
//#region app/components/dev/DevPlanScopeList.vue?vue&type=script&setup=true&lang.ts
/**
* قائمة جانبية لنطاقات الخطة: مجمّعة بالمرحلة (مشتقّة من بادئة الكود)
* مع عدّاد بنود منجزة لكل نطاق. الاختيار يُعرض فقط — الفلترة على الخادم.
*/
var DevPlanScopeList_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DevPlanScopeList",
	__ssrInlineRender: true,
	props: {
		scopes: {},
		modelValue: {},
		loading: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const phases = computed(() => {
			const groups = /* @__PURE__ */ new Map();
			for (const scope of props.scopes) {
				const list = groups.get(scope.phase) ?? [];
				list.push(scope);
				groups.set(scope.phase, list);
			}
			return [...groups.entries()].sort((a, b) => a[0] - b[0]);
		});
		/** «12 / 44» = بنود منجزة من إجمالي بنود النطاق. */
		function progress(scope) {
			return `${scope.items.filter((item) => item.status === "done").length} / ${scope.items.length}`;
		}
		/**
		* عدد أخطاء/ملاحظات النطاق (نطاقه + بنوده). بدونه لا يجد المطور زر الإنهاء:
		* الـissues مرتبطة بنطاقات متفرقة، والقائمة الجانبية كانت صامتة عنها.
		*/
		function issueCount(scope) {
			const inItems = scope.items.reduce((total, item) => total + (item.issues?.length ?? 0), 0);
			return (scope.issues?.length ?? 0) + inItems;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(VList, mergeProps({
				density: "compact",
				nav: "",
				class: ["dev-plan-sidebar", { "is-loading": __props.loading }],
				"aria-label": "نطاقات خطة التطوير"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<!--[-->`);
						ssrRenderList(unref(phases), ([phase, list]) => {
							_push(`<!--[-->`);
							_push(ssrRenderComponent(VListSubheader, {
								class: "text-uppercase dev-plan-phase",
								dir: "ltr"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(` Phase ${ssrInterpolate(phase)}`);
									else return [createTextVNode(" Phase " + toDisplayString(phase), 1)];
								}),
								_: 2
							}, _parent, _scopeId));
							_push(`<!--[-->`);
							ssrRenderList(list, (scope) => {
								_push(ssrRenderComponent(VListItem, {
									key: scope.id,
									active: scope.code === __props.modelValue,
									value: scope.code,
									color: "accent",
									onClick: ($event) => emit("update:modelValue", scope.code)
								}, {
									prepend: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VIcon, {
											icon: unref(DEV_PLAN_STATUS_ICONS)[scope.status],
											color: unref(DEV_PLAN_STATUS_COLORS)[scope.status],
											size: "16"
										}, null, _parent, _scopeId));
										else return [createVNode(VIcon, {
											icon: unref(DEV_PLAN_STATUS_ICONS)[scope.status],
											color: unref(DEV_PLAN_STATUS_COLORS)[scope.status],
											size: "16"
										}, null, 8, ["icon", "color"])];
									}),
									append: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<div class="d-flex align-center ga-2 flex-shrink-0" data-v-41ab4c8c${_scopeId}>`);
											if (issueCount(scope)) _push(ssrRenderComponent(VIcon, {
												icon: "mdi-alert-circle-outline",
												size: "14",
												color: "error",
												"aria-label": `${issueCount(scope)} خطأ أو ملاحظة`
											}, null, _parent, _scopeId));
											else _push(`<!---->`);
											_push(`<span class="text-caption text-medium-emphasis" dir="ltr" data-v-41ab4c8c${_scopeId}>${ssrInterpolate(progress(scope))}</span></div>`);
										} else return [createVNode("div", { class: "d-flex align-center ga-2 flex-shrink-0" }, [issueCount(scope) ? (openBlock(), createBlock(VIcon, {
											key: 0,
											icon: "mdi-alert-circle-outline",
											size: "14",
											color: "error",
											"aria-label": `${issueCount(scope)} خطأ أو ملاحظة`
										}, null, 8, ["aria-label"])) : createCommentVNode("", true), createVNode("span", {
											class: "text-caption text-medium-emphasis",
											dir: "ltr"
										}, toDisplayString(progress(scope)), 1)])];
									}),
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VListItemTitle, { class: "dev-plan-sidebar-title" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(scope.title)}`);
												else return [createTextVNode(toDisplayString(scope.title), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										else return [createVNode(VListItemTitle, { class: "dev-plan-sidebar-title" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(scope.title), 1)]),
											_: 2
										}, 1024)];
									}),
									_: 2
								}, _parent, _scopeId));
							});
							_push(`<!--]--><!--]-->`);
						});
						_push(`<!--]-->`);
						if (!unref(phases).length) _push(`<div class="pa-4 text-center text-caption text-medium-emphasis" data-v-41ab4c8c${_scopeId}>لا توجد نطاقات مطابقة للفلاتر.</div>`);
						else _push(`<!---->`);
					} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(phases), ([phase, list]) => {
						return openBlock(), createBlock(Fragment, { key: phase }, [createVNode(VListSubheader, {
							class: "text-uppercase dev-plan-phase",
							dir: "ltr"
						}, {
							default: withCtx(() => [createTextVNode(" Phase " + toDisplayString(phase), 1)]),
							_: 2
						}, 1024), (openBlock(true), createBlock(Fragment, null, renderList(list, (scope) => {
							return openBlock(), createBlock(VListItem, {
								key: scope.id,
								active: scope.code === __props.modelValue,
								value: scope.code,
								color: "accent",
								onClick: ($event) => emit("update:modelValue", scope.code)
							}, {
								prepend: withCtx(() => [createVNode(VIcon, {
									icon: unref(DEV_PLAN_STATUS_ICONS)[scope.status],
									color: unref(DEV_PLAN_STATUS_COLORS)[scope.status],
									size: "16"
								}, null, 8, ["icon", "color"])]),
								append: withCtx(() => [createVNode("div", { class: "d-flex align-center ga-2 flex-shrink-0" }, [issueCount(scope) ? (openBlock(), createBlock(VIcon, {
									key: 0,
									icon: "mdi-alert-circle-outline",
									size: "14",
									color: "error",
									"aria-label": `${issueCount(scope)} خطأ أو ملاحظة`
								}, null, 8, ["aria-label"])) : createCommentVNode("", true), createVNode("span", {
									class: "text-caption text-medium-emphasis",
									dir: "ltr"
								}, toDisplayString(progress(scope)), 1)])]),
								default: withCtx(() => [createVNode(VListItemTitle, { class: "dev-plan-sidebar-title" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(scope.title), 1)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1032, [
								"active",
								"value",
								"onClick"
							]);
						}), 128))], 64);
					}), 128)), !unref(phases).length ? (openBlock(), createBlock("div", {
						key: 0,
						class: "pa-4 text-center text-caption text-medium-emphasis"
					}, "لا توجد نطاقات مطابقة للفلاتر.")) : createCommentVNode("", true)];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/dev/DevPlanScopeList.vue
var _sfc_setup$4 = DevPlanScopeList_vue_vue_type_script_setup_true_lang_default.setup;
DevPlanScopeList_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/dev/DevPlanScopeList.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var DevPlanScopeList_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(DevPlanScopeList_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-41ab4c8c"]]), { __name: "DevPlanScopeList" });
//#endregion
//#region app/components/dev/DevPlanIssueRow.vue?vue&type=script&setup=true&lang.ts
/**
* سطر واحد للـissue داخل الخطة، مستخدم في ثلاث أماكن: على البند، على النطاق،
* وفي قائمة الـissues المستقلة.
*
* زر الإنهاء **نصّي وواضح** («إنهاء الـissue») لا أيقونة غامضة: هو الإجراء
* الأكثر استخدامًا في الصفحة، وشكله يتبدّل بين «إنهاء» و«إعادة الفتح»
* حسب `local_status` — مع قائمة جانبية للحالات الثلاث الأخرى.
*/
var DevPlanIssueRow_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DevPlanIssueRow",
	__ssrInlineRender: true,
	props: {
		issue: {},
		saving: {
			type: Boolean,
			default: false
		},
		readonly: {
			type: Boolean,
			default: false
		}
	},
	emits: ["status"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const isDone = computed(() => props.issue.local_status === "done");
		const finishLabel = computed(() => isDone.value ? "إعادة الفتح" : "إنهاء الـissue");
		const otherStatuses = computed(() => DEV_PLAN_STATUSES.filter((status) => status !== props.issue.local_status));
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseBadge = BaseBadge_default;
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: ["dev-plan-issue", { "is-done": unref(isDone) }] }, _attrs))} data-v-39683da5><div class="d-flex align-center ga-2 flex-wrap" data-v-39683da5>`);
			_push(ssrRenderComponent(VIcon, {
				icon: unref(isDone) ? "mdi-check-circle" : unref(DEV_PLAN_STATUS_ICONS)[__props.issue.local_status],
				color: unref(DEV_PLAN_STATUS_COLORS)[__props.issue.local_status],
				size: "16"
			}, null, _parent));
			_push(`<span class="text-body-2 dev-plan-issue-title" data-v-39683da5>${ssrInterpolate(__props.issue.title)}</span>`);
			if (__props.issue.issue_type) _push(ssrRenderComponent(_component_BaseBadge, {
				label: unref(DEV_PLAN_ISSUE_TYPE_LABELS)[__props.issue.issue_type],
				size: "x-small"
			}, null, _parent));
			else _push(`<!---->`);
			if (__props.issue.source === "github") _push(`<span class="text-caption text-medium-emphasis" dir="ltr" data-v-39683da5> #${ssrInterpolate(__props.issue.source_number)}</span>`);
			else _push(ssrRenderComponent(_component_BaseBadge, {
				label: "أُضيف من الصفحة",
				color: "secondary",
				size: "x-small"
			}, null, _parent));
			if (!__props.readonly) {
				_push(`<div class="dev-plan-issue-actions d-flex align-center ga-1" data-v-39683da5>`);
				_push(ssrRenderComponent(_component_BaseButton, {
					label: unref(finishLabel),
					icon: unref(isDone) ? "mdi-undo-variant" : "mdi-check-bold",
					color: unref(isDone) ? "primary" : "success",
					variant: unref(isDone) ? "ghost" : "soft",
					size: "small",
					"min-height": "40",
					loading: __props.saving,
					onClick: ($event) => emit("status", unref(isDone) ? "todo" : "done")
				}, null, _parent));
				_push(ssrRenderComponent(VMenu, null, {
					activator: withCtx(({ props: menuProps }, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VBtn, mergeProps(menuProps, {
							icon: "mdi-dots-vertical",
							variant: "text",
							size: "small",
							"aria-label": `حالات أخرى للـissue ${__props.issue.title}`
						}), null, _parent, _scopeId));
						else return [createVNode(VBtn, mergeProps(menuProps, {
							icon: "mdi-dots-vertical",
							variant: "text",
							size: "small",
							"aria-label": `حالات أخرى للـissue ${__props.issue.title}`
						}), null, 16, ["aria-label"])];
					}),
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VList, {
							density: "compact",
							"min-width": "200"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VListSubheader, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`حالة الـissue`);
											else return [createTextVNode("حالة الـissue")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`<!--[-->`);
									ssrRenderList(unref(otherStatuses), (status) => {
										_push(ssrRenderComponent(VListItem, {
											key: status,
											active: false,
											onClick: ($event) => emit("status", status)
										}, {
											prepend: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(VAvatar, {
													size: "8",
													color: unref(DEV_PLAN_STATUS_COLORS)[status],
													class: "ms-1"
												}, null, _parent, _scopeId));
												else return [createVNode(VAvatar, {
													size: "8",
													color: unref(DEV_PLAN_STATUS_COLORS)[status],
													class: "ms-1"
												}, null, 8, ["color"])];
											}),
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(VListItemTitle, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`${ssrInterpolate(unref(DEV_PLAN_STATUS_LABELS)[status])}`);
														else return [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)];
													}),
													_: 2
												}, _parent, _scopeId));
												else return [createVNode(VListItemTitle, null, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
													_: 2
												}, 1024)];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]-->`);
								} else return [createVNode(VListSubheader, null, {
									default: withCtx(() => [createTextVNode("حالة الـissue")]),
									_: 1
								}), (openBlock(true), createBlock(Fragment, null, renderList(unref(otherStatuses), (status) => {
									return openBlock(), createBlock(VListItem, {
										key: status,
										active: false,
										onClick: ($event) => emit("status", status)
									}, {
										prepend: withCtx(() => [createVNode(VAvatar, {
											size: "8",
											color: unref(DEV_PLAN_STATUS_COLORS)[status],
											class: "ms-1"
										}, null, 8, ["color"])]),
										default: withCtx(() => [createVNode(VListItemTitle, null, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
											_: 2
										}, 1024)]),
										_: 2
									}, 1032, ["onClick"]);
								}), 128))];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VList, {
							density: "compact",
							"min-width": "200"
						}, {
							default: withCtx(() => [createVNode(VListSubheader, null, {
								default: withCtx(() => [createTextVNode("حالة الـissue")]),
								_: 1
							}), (openBlock(true), createBlock(Fragment, null, renderList(unref(otherStatuses), (status) => {
								return openBlock(), createBlock(VListItem, {
									key: status,
									active: false,
									onClick: ($event) => emit("status", status)
								}, {
									prepend: withCtx(() => [createVNode(VAvatar, {
										size: "8",
										color: unref(DEV_PLAN_STATUS_COLORS)[status],
										class: "ms-1"
									}, null, 8, ["color"])]),
									default: withCtx(() => [createVNode(VListItemTitle, null, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1032, ["onClick"]);
							}), 128))]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div></div>`);
		};
	}
});
//#endregion
//#region app/components/dev/DevPlanIssueRow.vue
var _sfc_setup$3 = DevPlanIssueRow_vue_vue_type_script_setup_true_lang_default.setup;
DevPlanIssueRow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/dev/DevPlanIssueRow.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var DevPlanIssueRow_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(DevPlanIssueRow_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-39683da5"]]), { __name: "DevPlanIssueRow" });
//#endregion
//#region app/components/dev/DevPlanItemRow.vue?vue&type=script&setup=true&lang.ts
/**
* بند واحد في خطة التطوير: checkbox سريع (done ⇄ todo) + قائمة للحالات الأربعة.
*
* العنوان نص حرفي من `PLAN.md` يصل حتى 782 حرفًا، فيُقصّ عند COLLAPSED_LENGTH
* مع زر «اقرأ المزيد» — القصّ في العرض فقط ولا يمس النص الأصلي.
*/
var COLLAPSED_LENGTH = 140;
var DevPlanItemRow_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DevPlanItemRow",
	__ssrInlineRender: true,
	props: {
		item: {},
		readonly: {
			type: Boolean,
			default: false
		},
		saving: {
			type: Boolean,
			default: false
		}
	},
	emits: ["status", "issueStatus"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const expanded = ref(false);
		const hasLongText = computed(() => props.item.title.length > COLLAPSED_LENGTH);
		const issues = computed(() => props.item.issues ?? []);
		const isDone = computed(() => props.item.status === "done");
		const displayedTitle = computed(() => {
			if (!hasLongText.value || expanded.value) return props.item.title;
			return `${props.item.title.slice(0, COLLAPSED_LENGTH)}…`;
		});
		function toggleQuick() {
			if (props.readonly || props.saving) return;
			emit("status", isDone.value ? "todo" : "done");
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseBadge = BaseBadge_default;
			const _component_DevPlanIssueRow = DevPlanIssueRow_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: ["dev-plan-item", {
				"is-done": unref(isDone),
				"is-readonly": __props.readonly
			}] }, _attrs))} data-v-b526c784><div class="d-flex align-start ga-3" data-v-b526c784>`);
			_push(ssrRenderComponent(VCheckbox, {
				"model-value": unref(isDone),
				disabled: __props.readonly || __props.saving,
				color: "success",
				density: "compact",
				"hide-details": "",
				class: "flex-shrink-0 mt-1",
				"aria-label": unref(isDone) ? "إلغاء الإنجاز" : "تعليم كمنجز",
				"onUpdate:modelValue": toggleQuick
			}, null, _parent));
			_push(`<div class="flex-grow-1 min-width-0" data-v-b526c784>`);
			if (__props.item.code) _push(`<div class="dev-plan-item-code" dir="ltr" data-v-b526c784>${ssrInterpolate(__props.item.code)}</div>`);
			else _push(`<!---->`);
			_push(`<p class="dev-plan-item-title" data-v-b526c784>${ssrInterpolate(unref(displayedTitle))}</p><div class="d-flex align-center flex-wrap ga-2 mt-2" data-v-b526c784>`);
			_push(ssrRenderComponent(_component_BaseBadge, {
				label: unref(DEV_PLAN_STATUS_LABELS)[__props.item.status],
				color: unref(DEV_PLAN_STATUS_COLORS)[__props.item.status],
				"text-color": "on-primary",
				size: "small"
			}, null, _parent));
			if (unref(hasLongText)) _push(ssrRenderComponent(VBtn, {
				variant: "text",
				size: "x-small",
				class: "px-1",
				onClick: ($event) => expanded.value = !unref(expanded)
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(expanded) ? "أقل" : "اقرأ المزيد")}`);
					else return [createTextVNode(toDisplayString(unref(expanded) ? "أقل" : "اقرأ المزيد"), 1)];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`<span class="text-caption text-medium-emphasis" data-v-b526c784>${ssrInterpolate(unref(issues).length ? `${unref(issues).length} issue` : "")}</span></div>`);
			if (unref(issues).length) _push(ssrRenderComponent(VDivider, { class: "my-2" }, null, _parent));
			else _push(`<!---->`);
			if (unref(issues).length) {
				_push(`<ul class="dev-plan-item-issues" data-v-b526c784><!--[-->`);
				ssrRenderList(unref(issues), (issue) => {
					_push(`<li data-v-b526c784>`);
					_push(ssrRenderComponent(_component_DevPlanIssueRow, {
						issue,
						saving: __props.saving,
						readonly: __props.readonly,
						onStatus: ($event) => emit("issueStatus", issue.id, $event)
					}, null, _parent));
					_push(`</li>`);
				});
				_push(`<!--]--></ul>`);
			} else _push(`<!---->`);
			_push(`</div>`);
			if (!__props.readonly) _push(ssrRenderComponent(VMenu, null, {
				activator: withCtx(({ props: menuProps }, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VBtn, mergeProps(menuProps, {
						icon: "mdi-dots-vertical",
						variant: "text",
						size: "small",
						loading: __props.saving,
						"aria-label": `تغيير حالة البند ${__props.item.code ?? ""}`
					}), null, _parent, _scopeId));
					else return [createVNode(VBtn, mergeProps(menuProps, {
						icon: "mdi-dots-vertical",
						variant: "text",
						size: "small",
						loading: __props.saving,
						"aria-label": `تغيير حالة البند ${__props.item.code ?? ""}`
					}), null, 16, ["loading", "aria-label"])];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VList, {
						density: "compact",
						"min-width": "180"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(VListSubheader, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`حالة البند`);
										else return [createTextVNode("حالة البند")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<!--[-->`);
								ssrRenderList(unref(DEV_PLAN_STATUSES), (status) => {
									_push(ssrRenderComponent(VListItem, {
										key: status,
										active: status === __props.item.status,
										onClick: ($event) => emit("status", status)
									}, {
										prepend: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VAvatar, {
												size: "8",
												color: unref(DEV_PLAN_STATUS_COLORS)[status],
												class: "ms-1"
											}, null, _parent, _scopeId));
											else return [createVNode(VAvatar, {
												size: "8",
												color: unref(DEV_PLAN_STATUS_COLORS)[status],
												class: "ms-1"
											}, null, 8, ["color"])];
										}),
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VListItemTitle, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(unref(DEV_PLAN_STATUS_LABELS)[status])}`);
													else return [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
											else return [createVNode(VListItemTitle, null, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
												_: 2
											}, 1024)];
										}),
										_: 2
									}, _parent, _scopeId));
								});
								_push(`<!--]-->`);
							} else return [createVNode(VListSubheader, null, {
								default: withCtx(() => [createTextVNode("حالة البند")]),
								_: 1
							}), (openBlock(true), createBlock(Fragment, null, renderList(unref(DEV_PLAN_STATUSES), (status) => {
								return openBlock(), createBlock(VListItem, {
									key: status,
									active: status === __props.item.status,
									onClick: ($event) => emit("status", status)
								}, {
									prepend: withCtx(() => [createVNode(VAvatar, {
										size: "8",
										color: unref(DEV_PLAN_STATUS_COLORS)[status],
										class: "ms-1"
									}, null, 8, ["color"])]),
									default: withCtx(() => [createVNode(VListItemTitle, null, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1032, ["active", "onClick"]);
							}), 128))];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VList, {
						density: "compact",
						"min-width": "180"
					}, {
						default: withCtx(() => [createVNode(VListSubheader, null, {
							default: withCtx(() => [createTextVNode("حالة البند")]),
							_: 1
						}), (openBlock(true), createBlock(Fragment, null, renderList(unref(DEV_PLAN_STATUSES), (status) => {
							return openBlock(), createBlock(VListItem, {
								key: status,
								active: status === __props.item.status,
								onClick: ($event) => emit("status", status)
							}, {
								prepend: withCtx(() => [createVNode(VAvatar, {
									size: "8",
									color: unref(DEV_PLAN_STATUS_COLORS)[status],
									class: "ms-1"
								}, null, 8, ["color"])]),
								default: withCtx(() => [createVNode(VListItemTitle, null, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1032, ["active", "onClick"]);
						}), 128))]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div></div>`);
		};
	}
});
//#endregion
//#region app/components/dev/DevPlanItemRow.vue
var _sfc_setup$2 = DevPlanItemRow_vue_vue_type_script_setup_true_lang_default.setup;
DevPlanItemRow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/dev/DevPlanItemRow.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var DevPlanItemRow_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(DevPlanItemRow_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b526c784"]]), { __name: "DevPlanItemRow" });
//#endregion
//#region app/components/dev/DevPlanIssueDialog.vue?vue&type=script&setup=true&lang.ts
/**
* إنشاء issue محلي داخل الخطة. لا يتصل بـGitHub إطلاقًا: `POST` واحد إلى
* `/api/v1/admin/dev-plans/issues` يخزّنه في `dev_plan_issues` بـ`source=local`.
*
* الربط بالنطاق اختياري؛ عند اختيار بند يرث الـ`dev_plan_scope_id` من البند
* والخادم يتحقق من أن البند داخل النطاق المختار.
*/
var DevPlanIssueDialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DevPlanIssueDialog",
	__ssrInlineRender: true,
	props: {
		modelValue: { type: Boolean },
		scopeId: {},
		items: {},
		saving: { type: Boolean }
	},
	emits: ["update:modelValue", "submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const title = ref("");
		const body = ref("");
		const localStatus = ref("todo");
		const issueType = ref(null);
		const itemId = ref(null);
		const visible = computed({
			get: () => props.modelValue,
			set: (value) => emit("update:modelValue", value)
		});
		const canSubmit = computed(() => title.value.trim().length >= 3 && !props.saving);
		const itemOptions = computed(() => props.items.map((item) => ({
			title: `${item.code ?? "—"} · ${item.title}`,
			value: item.id
		})));
		function reset() {
			title.value = "";
			body.value = "";
			localStatus.value = "todo";
			issueType.value = null;
			itemId.value = null;
		}
		function submit() {
			if (!canSubmit.value) return;
			emit("submit", {
				title: title.value.trim(),
				body: body.value.trim() || null,
				local_status: localStatus.value,
				issue_type: issueType.value,
				dev_plan_scope_id: props.scopeId,
				dev_plan_item_id: itemId.value
			});
			visible.value = false;
		}
		watch(visible, (isOpen) => {
			if (isOpen) reset();
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseDialog = BaseDialog_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseButton = BaseButton_default;
			_push(ssrRenderComponent(_component_BaseDialog, mergeProps({
				modelValue: unref(visible),
				"onUpdate:modelValue": ($event) => isRef(visible) ? visible.value = $event : null,
				title: "إضافة خطأ أو ملاحظة",
				"max-width": "640"
			}, _attrs), {
				actions: withCtx(({ close }, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BaseButton, {
							variant: "ghost",
							disabled: __props.saving,
							onClick: ($event) => close()
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`إلغاء`);
								else return [createTextVNode("إلغاء")];
							}),
							_: 2
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseButton, {
							disabled: !unref(canSubmit),
							loading: __props.saving,
							color: "accent",
							onClick: submit
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` حفظ `);
								else return [createTextVNode(" حفظ ")];
							}),
							_: 2
						}, _parent, _scopeId));
					} else return [createVNode(_component_BaseButton, {
						variant: "ghost",
						disabled: __props.saving,
						onClick: ($event) => close()
					}, {
						default: withCtx(() => [createTextVNode("إلغاء")]),
						_: 1
					}, 8, ["disabled", "onClick"]), createVNode(_component_BaseButton, {
						disabled: !unref(canSubmit),
						loading: __props.saving,
						color: "accent",
						onClick: submit
					}, {
						default: withCtx(() => [createTextVNode(" حفظ ")]),
						_: 1
					}, 8, ["disabled", "loading"])];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (__props.scopeId === null) _push(ssrRenderComponent(VAlert, {
							type: "info",
							variant: "tonal",
							density: "compact",
							class: "mb-4"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` سيُسجَّل الخطأ أو الملاحظة بلا نطاق. اختر نطاقًا من القائمة الجانبية لربطه مباشرة. `);
								else return [createTextVNode(" سيُسجَّل الخطأ أو الملاحظة بلا نطاق. اختر نطاقًا من القائمة الجانبية لربطه مباشرة. ")];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(`<!---->`);
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(title),
							"onUpdate:modelValue": ($event) => isRef(title) ? title.value = $event : null,
							label: "العنوان",
							density: "comfortable",
							disabled: __props.saving,
							maxlength: "180",
							"persistent-hint": "",
							hint: "3 أحرف على الأقل"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(VTextarea, {
							modelValue: unref(body),
							"onUpdate:modelValue": ($event) => isRef(body) ? body.value = $event : null,
							label: "الوصف",
							rows: "4",
							"auto-grow": "",
							density: "comfortable",
							variant: "outlined",
							class: "mt-3",
							disabled: __props.saving
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(VRow, {
							dense: "",
							class: "mt-2"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										sm: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VSelect, {
												modelValue: unref(localStatus),
												"onUpdate:modelValue": ($event) => isRef(localStatus) ? localStatus.value = $event : null,
												items: unref(DEV_PLAN_STATUSES).map((status) => ({
													title: unref(DEV_PLAN_STATUS_LABELS)[status],
													value: status
												})),
												label: "الحالة المحلية",
												variant: "outlined",
												density: "comfortable",
												"hide-details": "",
												disabled: __props.saving
											}, null, _parent, _scopeId));
											else return [createVNode(VSelect, {
												modelValue: unref(localStatus),
												"onUpdate:modelValue": ($event) => isRef(localStatus) ? localStatus.value = $event : null,
												items: unref(DEV_PLAN_STATUSES).map((status) => ({
													title: unref(DEV_PLAN_STATUS_LABELS)[status],
													value: status
												})),
												label: "الحالة المحلية",
												variant: "outlined",
												density: "comfortable",
												"hide-details": "",
												disabled: __props.saving
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"items",
												"disabled"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										sm: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VSelect, {
												modelValue: unref(issueType),
												"onUpdate:modelValue": ($event) => isRef(issueType) ? issueType.value = $event : null,
												items: Object.entries(unref(DEV_PLAN_ISSUE_TYPE_LABELS)).map(([value, t]) => ({
													title: t,
													value
												})),
												label: "النوع (اختياري)",
												variant: "outlined",
												density: "comfortable",
												clearable: "",
												"hide-details": "",
												disabled: __props.saving
											}, null, _parent, _scopeId));
											else return [createVNode(VSelect, {
												modelValue: unref(issueType),
												"onUpdate:modelValue": ($event) => isRef(issueType) ? issueType.value = $event : null,
												items: Object.entries(unref(DEV_PLAN_ISSUE_TYPE_LABELS)).map(([value, t]) => ({
													title: t,
													value
												})),
												label: "النوع (اختياري)",
												variant: "outlined",
												density: "comfortable",
												clearable: "",
												"hide-details": "",
												disabled: __props.saving
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"items",
												"disabled"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									sm: "6"
								}, {
									default: withCtx(() => [createVNode(VSelect, {
										modelValue: unref(localStatus),
										"onUpdate:modelValue": ($event) => isRef(localStatus) ? localStatus.value = $event : null,
										items: unref(DEV_PLAN_STATUSES).map((status) => ({
											title: unref(DEV_PLAN_STATUS_LABELS)[status],
											value: status
										})),
										label: "الحالة المحلية",
										variant: "outlined",
										density: "comfortable",
										"hide-details": "",
										disabled: __props.saving
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"items",
										"disabled"
									])]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									sm: "6"
								}, {
									default: withCtx(() => [createVNode(VSelect, {
										modelValue: unref(issueType),
										"onUpdate:modelValue": ($event) => isRef(issueType) ? issueType.value = $event : null,
										items: Object.entries(unref(DEV_PLAN_ISSUE_TYPE_LABELS)).map(([value, t]) => ({
											title: t,
											value
										})),
										label: "النوع (اختياري)",
										variant: "outlined",
										density: "comfortable",
										clearable: "",
										"hide-details": "",
										disabled: __props.saving
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"items",
										"disabled"
									])]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VSelect, {
							modelValue: unref(itemId),
							"onUpdate:modelValue": ($event) => isRef(itemId) ? itemId.value = $event : null,
							items: unref(itemOptions),
							label: "ربط ببند (اختياري)",
							variant: "outlined",
							density: "comfortable",
							clearable: "",
							"hide-details": "",
							class: "mt-3",
							disabled: __props.saving || !__props.items.length
						}, null, _parent, _scopeId));
					} else return [
						__props.scopeId === null ? (openBlock(), createBlock(VAlert, {
							key: 0,
							type: "info",
							variant: "tonal",
							density: "compact",
							class: "mb-4"
						}, {
							default: withCtx(() => [createTextVNode(" سيُسجَّل الخطأ أو الملاحظة بلا نطاق. اختر نطاقًا من القائمة الجانبية لربطه مباشرة. ")]),
							_: 1
						})) : createCommentVNode("", true),
						createVNode(_component_BaseTextField, {
							modelValue: unref(title),
							"onUpdate:modelValue": ($event) => isRef(title) ? title.value = $event : null,
							label: "العنوان",
							density: "comfortable",
							disabled: __props.saving,
							maxlength: "180",
							"persistent-hint": "",
							hint: "3 أحرف على الأقل"
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"disabled"
						]),
						createVNode(VTextarea, {
							modelValue: unref(body),
							"onUpdate:modelValue": ($event) => isRef(body) ? body.value = $event : null,
							label: "الوصف",
							rows: "4",
							"auto-grow": "",
							density: "comfortable",
							variant: "outlined",
							class: "mt-3",
							disabled: __props.saving
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"disabled"
						]),
						createVNode(VRow, {
							dense: "",
							class: "mt-2"
						}, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								sm: "6"
							}, {
								default: withCtx(() => [createVNode(VSelect, {
									modelValue: unref(localStatus),
									"onUpdate:modelValue": ($event) => isRef(localStatus) ? localStatus.value = $event : null,
									items: unref(DEV_PLAN_STATUSES).map((status) => ({
										title: unref(DEV_PLAN_STATUS_LABELS)[status],
										value: status
									})),
									label: "الحالة المحلية",
									variant: "outlined",
									density: "comfortable",
									"hide-details": "",
									disabled: __props.saving
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"items",
									"disabled"
								])]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								sm: "6"
							}, {
								default: withCtx(() => [createVNode(VSelect, {
									modelValue: unref(issueType),
									"onUpdate:modelValue": ($event) => isRef(issueType) ? issueType.value = $event : null,
									items: Object.entries(unref(DEV_PLAN_ISSUE_TYPE_LABELS)).map(([value, t]) => ({
										title: t,
										value
									})),
									label: "النوع (اختياري)",
									variant: "outlined",
									density: "comfortable",
									clearable: "",
									"hide-details": "",
									disabled: __props.saving
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"items",
									"disabled"
								])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(VSelect, {
							modelValue: unref(itemId),
							"onUpdate:modelValue": ($event) => isRef(itemId) ? itemId.value = $event : null,
							items: unref(itemOptions),
							label: "ربط ببند (اختياري)",
							variant: "outlined",
							density: "comfortable",
							clearable: "",
							"hide-details": "",
							class: "mt-3",
							disabled: __props.saving || !__props.items.length
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"items",
							"disabled"
						])
					];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/dev/DevPlanIssueDialog.vue
var _sfc_setup$1 = DevPlanIssueDialog_vue_vue_type_script_setup_true_lang_default.setup;
DevPlanIssueDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/dev/DevPlanIssueDialog.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var DevPlanIssueDialog_default = Object.assign(DevPlanIssueDialog_vue_vue_type_script_setup_true_lang_default, { __name: "DevPlanIssueDialog" });
//#endregion
//#region app/utils/dev-plan-status.ts
/**
* اشتقاق حالة النطاق من بنوده — نسخة العميل من قاعدة
* `UpdateDevPlanStatusAction` في الخادم.
*
* لزمت لأن `PATCH .../items/{id}` يعيد البند فقط، فيبقى شريط حالة النطاق
* قديمًا في الواجهة ما لم نُشتقّه هنا. القاعدتان اللتان تُطبَّقان (مطابقة
* لاختبار `scope becomes in_progress when one item is done`):
*   - كل البنود `done`      ⇒ `done`
*   - يوجد `in_progress`     ⇒ `in_progress`
*   - يوجد `done` مع غيرها  ⇒ `in_progress` (تحت التنفيذ)
*   - كلها `deferred`        ⇒ `deferred`
*   - غير ذلك               ⇒ `todo`
*
* نطاق بلا بنود يبقى `todo` ولا يُعتبر `done` أبدًا.
*/
function deriveDevPlanScopeStatus(scope) {
	const statuses = scope.items.map((item) => item.status);
	if (statuses.length === 0) return "todo";
	if (statuses.every((status) => status === "done")) return "done";
	if (statuses.includes("in_progress")) return "in_progress";
	if (statuses.includes("done")) return "in_progress";
	if (statuses.every((status) => status === "deferred")) return "deferred";
	return "todo";
}
//#endregion
//#region app/composables/useDevPlan.ts
/**
* خطة التطوير — شجرة النطاقات والبنود والـissues.
*
* الشجرة كلها في طلب واحد: 44 نطاقًا و388 بندًا، والفلاتر تُمرَّر للخادم عبر
* query params (`status`/`phase`/`issue_type`/`q`). لا يوجد أي اتصال بـGitHub.
*/
function useDevPlan() {
	const scopes = ref([]);
	const standaloneIssues = ref([]);
	const counts = ref({
		scopes: 0,
		items: 0,
		issues: 0,
		done: 0,
		in_progress: 0,
		todo: 0,
		deferred: 0
	});
	const loading = ref(false);
	const saving = ref(false);
	const error = ref("");
	const loaded = ref(false);
	/** النطاق المفتوح في القائمة الجانبية. */
	const activeScopeCode = ref("");
	const activeScope = computed(() => scopes.value.find((scope) => scope.code === activeScopeCode.value) ?? null);
	async function load(filters = {}) {
		loading.value = true;
		error.value = "";
		try {
			const params = new URLSearchParams();
			for (const [key, value] of Object.entries(filters)) if (value.trim()) params.set(key, value.trim());
			const query = params.toString();
			const res = await api(`/api/v1/admin/dev-plans${query ? `?${query}` : ""}`);
			scopes.value = res.data;
			counts.value = res.meta.counts;
			standaloneIssues.value = res.meta.standalone_issues ?? [];
			if (!activeScopeCode.value || !res.data.some((s) => s.code === activeScopeCode.value)) activeScopeCode.value = res.data[0]?.code ?? "";
			loaded.value = true;
		} catch (err) {
			error.value = mapFetchError(err).message;
		} finally {
			loading.value = false;
		}
	}
	async function updateScope(id, status) {
		return patch(`/api/v1/admin/dev-plans/scopes/${id}`, { status }, "scopes");
	}
	async function updateItem(id, status) {
		return patch(`/api/v1/admin/dev-plans/items/${id}`, { status }, "items");
	}
	/**
	* تحديث الحالة في مكانه في الشجرة دون إعادة تحميل الطلب كله:
	* البند يحدّث حالته و`is_done`، والنطاق يعيد الاشتقاق من بنوده.
	*/
	async function patch(path, body, target) {
		saving.value = true;
		error.value = "";
		try {
			const res = await api(path, {
				method: "PATCH",
				body
			});
			if (target === "scopes") {
				const scope = res.data;
				const index = scopes.value.findIndex((s) => s.id === scope.id);
				if (index !== -1) scopes.value[index] = {
					...scopes.value[index],
					status: scope.status,
					items: scopes.value[index].items,
					issues: scopes.value[index].issues
				};
				recountItems();
				return scope;
			}
			const item = res.data;
			const scope = scopes.value.find((s) => s.items.some((i) => i.id === item.id));
			if (scope) {
				const index = scope.items.findIndex((i) => i.id === item.id);
				if (index !== -1) scope.items[index] = {
					...scope.items[index],
					status: item.status,
					is_done: item.is_done
				};
				scope.status = deriveDevPlanScopeStatus(scope);
			}
			recountItems();
			return item;
		} catch (err) {
			error.value = mapFetchError(err).message;
			return null;
		} finally {
			saving.value = false;
		}
	}
	/** إعادة حساب العدادات من الشجرة الحالية بعد أي تغيير محلي. */
	function recountItems() {
		const items = scopes.value.flatMap((scope) => scope.items);
		counts.value = {
			...counts.value,
			items: items.length,
			done: items.filter((i) => i.status === "done").length,
			in_progress: items.filter((i) => i.status === "in_progress").length,
			todo: items.filter((i) => i.status === "todo").length,
			deferred: items.filter((i) => i.status === "deferred").length
		};
	}
	async function createIssue(payload) {
		saving.value = true;
		error.value = "";
		try {
			const res = await api("/api/v1/admin/dev-plans/issues", {
				method: "POST",
				body: payload
			});
			const scope = scopes.value.find((s) => s.id === res.data.dev_plan_scope_id);
			if (scope) {
				scope.issues.push(res.data);
				counts.value = {
					...counts.value,
					issues: counts.value.issues + 1
				};
			} else standaloneIssues.value.unshift(res.data);
			return res.data;
		} catch (err) {
			error.value = mapFetchError(err).message;
			return null;
		} finally {
			saving.value = false;
		}
	}
	/**
	* إنهاء issue أو إعادة فتحه.
	*
	* يعدّل `local_status` فقط في الخادم؛ حالة GitHub التاريخية تبقى كما
	* استُوردت. التحديث في مكانه (بند / نطاق / مستقل) بلا إعادة تحميل،
	* والبحث عن الـissue في الشجرة كلها لتحديث كل نسخة مرتبطة.
	*/
	async function updateIssue(id, status) {
		saving.value = true;
		error.value = "";
		try {
			const res = await api(`/api/v1/admin/dev-plans/issues/${id}`, {
				method: "PATCH",
				body: { local_status: status }
			});
			for (const scope of scopes.value) {
				const inScope = scope.issues.findIndex((issue) => issue.id === id);
				if (inScope !== -1) scope.issues[inScope] = res.data;
				for (const item of scope.items) {
					const inItem = item.issues.findIndex((issue) => issue.id === id);
					if (inItem !== -1) item.issues[inItem] = res.data;
				}
			}
			const standalone = standaloneIssues.value.findIndex((issue) => issue.id === id);
			if (standalone !== -1) standaloneIssues.value[standalone] = res.data;
			return res.data;
		} catch (err) {
			error.value = mapFetchError(err).message;
			return null;
		} finally {
			saving.value = false;
		}
	}
	return {
		scopes,
		standaloneIssues,
		counts,
		loading,
		saving,
		error,
		loaded,
		activeScopeCode,
		activeScope,
		load,
		updateScope,
		updateItem,
		updateIssue,
		createIssue
	};
}
//#endregion
//#region app/pages/dev/plan.vue?vue&type=script&setup=true&lang.ts
/**
* خطة التطوير — `/dev/plan`.
*
* صفحة المطور: شجرة `PLAN.md` (44 نطاقًا / 388 بندًا) + 49 issue مستوردًا من
* لقطة محلية. لا يوجد أي اتصال بـGitHub وقت التشغيل؛ القراءة كلها من
* `GET /api/v1/admin/dev-plans` والتعديلات على نفس الشجرة.
*
* الفلاتر تُرسل للخادم، والفلترة على العميل ليست نسخة منطقية أخرى: المصدر
* الوحيد للترشيح هو نفس الاستعلام حتى لا تختلف النتيجة عن الـAPI.
*/
var plan_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "plan",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "خطة التطوير" });
		const { scopes, standaloneIssues, counts, loading, saving, error, activeScopeCode, activeScope, load, updateScope, updateItem, updateIssue, createIssue } = useDevPlan();
		const filters = reactive({
			status: "",
			phase: "",
			issue_type: "",
			q: ""
		});
		const issueDialogOpen = ref(false);
		const toast = ref("");
		const toastType = ref("success");
		/** إحصاءات البنود — الشريط أعلى الصفحة. العدادات للبنود لا للنطاقات. */
		const statCards = computed(() => [
			{
				label: "البنود",
				value: counts.value.items,
				color: "primary",
				icon: "mdi-checkbox-marked-outline"
			},
			{
				label: "منجز",
				value: counts.value.done,
				color: "success",
				icon: "mdi-check-circle-outline"
			},
			{
				label: "جارٍ التنفيذ",
				value: counts.value.in_progress,
				color: "warning",
				icon: "mdi-progress-clock"
			},
			{
				label: "لم يبدأ",
				value: counts.value.todo,
				color: "info",
				icon: "mdi-circle-outline"
			},
			{
				label: "مؤجّل",
				value: counts.value.deferred,
				color: "error",
				icon: "mdi-pause-circle-outline"
			},
			{
				label: "Issues",
				value: counts.value.issues,
				color: "secondary",
				icon: "mdi-bug-outline"
			}
		]);
		const progressPercent = computed(() => {
			if (!counts.value.items) return 0;
			return Math.round(counts.value.done / counts.value.items * 100);
		});
		const phaseOptions = computed(() => {
			return [...new Set(scopes.value.map((scope) => scope.phase))].sort((a, b) => a - b).map((phase) => ({
				title: `المرحلة ${phase}`,
				value: String(phase)
			}));
		});
		const statusOptions = DEV_PLAN_STATUSES.map((status) => ({
			title: DEV_PLAN_STATUS_LABELS[status],
			value: status
		}));
		const typeOptions = Object.entries(DEV_PLAN_ISSUE_TYPE_LABELS).map(([value, title]) => ({
			title,
			value
		}));
		const hasFilters = computed(() => Object.values(filters).some((value) => value.trim() !== ""));
		async function applyFilters() {
			await load({ ...filters });
		}
		async function clearFilters() {
			filters.status = "";
			filters.phase = "";
			filters.issue_type = "";
			filters.q = "";
			await load();
		}
		async function onScopeStatus(status) {
			if (!activeScope.value) return;
			if (await updateScope(activeScope.value.id, status)) notify(`تم تحديث حالة النطاق إلى «${DEV_PLAN_STATUS_LABELS[status]}».`);
		}
		async function onItemStatus(itemId, status) {
			if (await updateItem(itemId, status)) notify(`تم تحديث حالة البند إلى «${DEV_PLAN_STATUS_LABELS[status]}».`);
		}
		async function onIssueStatus(issueId, status) {
			if (!await updateIssue(issueId, status)) {
				notify("تعذّر تحديث حالة الـissue.", "error");
				return;
			}
			notify(status === "done" ? "تم إنهاء الـissue محليًا." : `تم تحديث حالة الـissue إلى «${DEV_PLAN_STATUS_LABELS[status]}».`);
		}
		async function onCreateIssue(payload) {
			const issue = await createIssue(payload);
			notify(issue ? "تمت إضافة الـissue محليًا." : "تعذّرت إضافة الـissue.", issue ? "success" : "error");
		}
		function notify(message, type = "success") {
			toast.value = message;
			toastType.value = type;
		}
		function openIssueDialog() {
			issueDialogOpen.value = true;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseButton = BaseButton_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_DevPlanScopeList = DevPlanScopeList_default;
			const _component_DevPlanIssueRow = DevPlanIssueRow_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_DevPlanItemRow = DevPlanItemRow_default;
			const _component_DevPlanIssueDialog = DevPlanIssueDialog_default;
			_push(ssrRenderComponent(VContainer, mergeProps({
				fluid: "",
				class: "py-6"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="d-flex align-center flex-wrap ga-3 mb-4 dev-plan-header" data-v-30dd60b4${_scopeId}><div class="flex-grow-1" data-v-30dd60b4${_scopeId}><h1 class="text-h5 font-weight-bold" data-v-30dd60b4${_scopeId}>خطة التطوير</h1><p class="text-body-2 text-medium-emphasis mb-0" data-v-30dd60b4${_scopeId}>${ssrInterpolate(unref(counts).scopes)} نطاق · ${ssrInterpolate(unref(counts).items)} بند · لقطة محلية بلا اتصال بـGitHub </p></div>`);
						_push(ssrRenderComponent(VProgressCircular, {
							"model-value": unref(progressPercent),
							size: 44,
							width: 5,
							color: "success"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<span class="text-caption font-weight-bold" data-v-30dd60b4${_scopeId}>${ssrInterpolate(unref(progressPercent))}%</span>`);
								else return [createVNode("span", { class: "text-caption font-weight-bold" }, toDisplayString(unref(progressPercent)) + "%", 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseButton, {
							variant: "soft",
							color: "accent",
							icon: "mdi-alert-plus-outline",
							label: "إضافة خطأ أو ملاحظة",
							"min-height": "44",
							class: "flex-shrink-0",
							onClick: openIssueDialog
						}, null, _parent, _scopeId));
						_push(`</div>`);
						if (unref(toast)) _push(ssrRenderComponent(_component_BaseAlert, {
							"model-value": !!unref(toast),
							type: unref(toastType),
							title: unref(toastType) === "success" ? "تم" : "خطأ",
							text: unref(toast),
							class: "mb-4",
							dismissible: "",
							"onUpdate:modelValue": ($event) => toast.value = ""
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(ssrRenderComponent(VRow, {
							dense: "",
							class: "mb-4"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<!--[-->`);
									ssrRenderList(unref(statCards), (card) => {
										_push(ssrRenderComponent(VCol, {
											key: card.label,
											cols: "6",
											sm: "4",
											md: "2"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseCard, {
													border: "",
													class: "h-100"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(VCardText, { class: "d-flex align-center ga-3 py-3" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(VIcon, {
																		icon: card.icon,
																		color: card.color,
																		size: "22"
																	}, null, _parent, _scopeId));
																	_push(`<div data-v-30dd60b4${_scopeId}><div class="text-h6 font-weight-bold lh-1" data-v-30dd60b4${_scopeId}>${ssrInterpolate(card.value)}</div><div class="text-caption text-medium-emphasis" data-v-30dd60b4${_scopeId}>${ssrInterpolate(card.label)}</div></div>`);
																} else return [createVNode(VIcon, {
																	icon: card.icon,
																	color: card.color,
																	size: "22"
																}, null, 8, ["icon", "color"]), createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold lh-1" }, toDisplayString(card.value), 1), createVNode("div", { class: "text-caption text-medium-emphasis" }, toDisplayString(card.label), 1)])];
															}),
															_: 2
														}, _parent, _scopeId));
														else return [createVNode(VCardText, { class: "d-flex align-center ga-3 py-3" }, {
															default: withCtx(() => [createVNode(VIcon, {
																icon: card.icon,
																color: card.color,
																size: "22"
															}, null, 8, ["icon", "color"]), createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold lh-1" }, toDisplayString(card.value), 1), createVNode("div", { class: "text-caption text-medium-emphasis" }, toDisplayString(card.label), 1)])]),
															_: 2
														}, 1024)];
													}),
													_: 2
												}, _parent, _scopeId));
												else return [createVNode(_component_BaseCard, {
													border: "",
													class: "h-100"
												}, {
													default: withCtx(() => [createVNode(VCardText, { class: "d-flex align-center ga-3 py-3" }, {
														default: withCtx(() => [createVNode(VIcon, {
															icon: card.icon,
															color: card.color,
															size: "22"
														}, null, 8, ["icon", "color"]), createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold lh-1" }, toDisplayString(card.value), 1), createVNode("div", { class: "text-caption text-medium-emphasis" }, toDisplayString(card.label), 1)])]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024)];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]-->`);
								} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(statCards), (card) => {
									return openBlock(), createBlock(VCol, {
										key: card.label,
										cols: "6",
										sm: "4",
										md: "2"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, {
											border: "",
											class: "h-100"
										}, {
											default: withCtx(() => [createVNode(VCardText, { class: "d-flex align-center ga-3 py-3" }, {
												default: withCtx(() => [createVNode(VIcon, {
													icon: card.icon,
													color: card.color,
													size: "22"
												}, null, 8, ["icon", "color"]), createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold lh-1" }, toDisplayString(card.value), 1), createVNode("div", { class: "text-caption text-medium-emphasis" }, toDisplayString(card.label), 1)])]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1024)]),
										_: 2
									}, 1024);
								}), 128))];
							}),
							_: 1
						}, _parent, _scopeId));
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
													_push(ssrRenderComponent(VRow, { dense: "" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(VCol, {
																	cols: "12",
																	sm: "6",
																	md: "3"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(VSelect, {
																			modelValue: unref(filters).status,
																			"onUpdate:modelValue": ($event) => unref(filters).status = $event,
																			items: unref(statusOptions),
																			label: "الحالة",
																			density: "compact",
																			clearable: "",
																			"hide-details": ""
																		}, null, _parent, _scopeId));
																		else return [createVNode(VSelect, {
																			modelValue: unref(filters).status,
																			"onUpdate:modelValue": ($event) => unref(filters).status = $event,
																			items: unref(statusOptions),
																			label: "الحالة",
																			density: "compact",
																			clearable: "",
																			"hide-details": ""
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"items"
																		])];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(VCol, {
																	cols: "12",
																	sm: "6",
																	md: "3"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(VSelect, {
																			modelValue: unref(filters).phase,
																			"onUpdate:modelValue": ($event) => unref(filters).phase = $event,
																			items: unref(phaseOptions),
																			label: "المرحلة",
																			density: "compact",
																			clearable: "",
																			"hide-details": ""
																		}, null, _parent, _scopeId));
																		else return [createVNode(VSelect, {
																			modelValue: unref(filters).phase,
																			"onUpdate:modelValue": ($event) => unref(filters).phase = $event,
																			items: unref(phaseOptions),
																			label: "المرحلة",
																			density: "compact",
																			clearable: "",
																			"hide-details": ""
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"items"
																		])];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(VCol, {
																	cols: "12",
																	sm: "6",
																	md: "3"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(VSelect, {
																			modelValue: unref(filters).issue_type,
																			"onUpdate:modelValue": ($event) => unref(filters).issue_type = $event,
																			items: unref(typeOptions),
																			label: "نوع الـissue",
																			density: "compact",
																			clearable: "",
																			"hide-details": ""
																		}, null, _parent, _scopeId));
																		else return [createVNode(VSelect, {
																			modelValue: unref(filters).issue_type,
																			"onUpdate:modelValue": ($event) => unref(filters).issue_type = $event,
																			items: unref(typeOptions),
																			label: "نوع الـissue",
																			density: "compact",
																			clearable: "",
																			"hide-details": ""
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"items"
																		])];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(VCol, {
																	cols: "12",
																	sm: "6",
																	md: "3"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(VTextField, {
																			modelValue: unref(filters).q,
																			"onUpdate:modelValue": ($event) => unref(filters).q = $event,
																			label: "بحث في العناوين",
																			density: "compact",
																			"hide-details": "",
																			clearable: "",
																			onKeyup: applyFilters
																		}, null, _parent, _scopeId));
																		else return [createVNode(VTextField, {
																			modelValue: unref(filters).q,
																			"onUpdate:modelValue": ($event) => unref(filters).q = $event,
																			label: "بحث في العناوين",
																			density: "compact",
																			"hide-details": "",
																			clearable: "",
																			onKeyup: withKeys(applyFilters, ["enter"])
																		}, null, 8, ["modelValue", "onUpdate:modelValue"])];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [
																createVNode(VCol, {
																	cols: "12",
																	sm: "6",
																	md: "3"
																}, {
																	default: withCtx(() => [createVNode(VSelect, {
																		modelValue: unref(filters).status,
																		"onUpdate:modelValue": ($event) => unref(filters).status = $event,
																		items: unref(statusOptions),
																		label: "الحالة",
																		density: "compact",
																		clearable: "",
																		"hide-details": ""
																	}, null, 8, [
																		"modelValue",
																		"onUpdate:modelValue",
																		"items"
																	])]),
																	_: 1
																}),
																createVNode(VCol, {
																	cols: "12",
																	sm: "6",
																	md: "3"
																}, {
																	default: withCtx(() => [createVNode(VSelect, {
																		modelValue: unref(filters).phase,
																		"onUpdate:modelValue": ($event) => unref(filters).phase = $event,
																		items: unref(phaseOptions),
																		label: "المرحلة",
																		density: "compact",
																		clearable: "",
																		"hide-details": ""
																	}, null, 8, [
																		"modelValue",
																		"onUpdate:modelValue",
																		"items"
																	])]),
																	_: 1
																}),
																createVNode(VCol, {
																	cols: "12",
																	sm: "6",
																	md: "3"
																}, {
																	default: withCtx(() => [createVNode(VSelect, {
																		modelValue: unref(filters).issue_type,
																		"onUpdate:modelValue": ($event) => unref(filters).issue_type = $event,
																		items: unref(typeOptions),
																		label: "نوع الـissue",
																		density: "compact",
																		clearable: "",
																		"hide-details": ""
																	}, null, 8, [
																		"modelValue",
																		"onUpdate:modelValue",
																		"items"
																	])]),
																	_: 1
																}),
																createVNode(VCol, {
																	cols: "12",
																	sm: "6",
																	md: "3"
																}, {
																	default: withCtx(() => [createVNode(VTextField, {
																		modelValue: unref(filters).q,
																		"onUpdate:modelValue": ($event) => unref(filters).q = $event,
																		label: "بحث في العناوين",
																		density: "compact",
																		"hide-details": "",
																		clearable: "",
																		onKeyup: withKeys(applyFilters, ["enter"])
																	}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																	_: 1
																})
															];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`<div class="d-flex align-center ga-2 mt-3" data-v-30dd60b4${_scopeId}>`);
													_push(ssrRenderComponent(_component_BaseButton, {
														type: "submit",
														size: "sm",
														variant: "soft",
														icon: "mdi-filter-variant"
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(` تطبيق `);
															else return [createTextVNode(" تطبيق ")];
														}),
														_: 1
													}, _parent, _scopeId));
													if (unref(hasFilters)) _push(ssrRenderComponent(_component_BaseButton, {
														size: "sm",
														variant: "ghost",
														icon: "mdi-filter-remove-outline",
														onClick: clearFilters
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(` مسح الفلاتر `);
															else return [createTextVNode(" مسح الفلاتر ")];
														}),
														_: 1
													}, _parent, _scopeId));
													else _push(`<!---->`);
													_push(`</div>`);
												} else return [createVNode(VRow, { dense: "" }, {
													default: withCtx(() => [
														createVNode(VCol, {
															cols: "12",
															sm: "6",
															md: "3"
														}, {
															default: withCtx(() => [createVNode(VSelect, {
																modelValue: unref(filters).status,
																"onUpdate:modelValue": ($event) => unref(filters).status = $event,
																items: unref(statusOptions),
																label: "الحالة",
																density: "compact",
																clearable: "",
																"hide-details": ""
															}, null, 8, [
																"modelValue",
																"onUpdate:modelValue",
																"items"
															])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															sm: "6",
															md: "3"
														}, {
															default: withCtx(() => [createVNode(VSelect, {
																modelValue: unref(filters).phase,
																"onUpdate:modelValue": ($event) => unref(filters).phase = $event,
																items: unref(phaseOptions),
																label: "المرحلة",
																density: "compact",
																clearable: "",
																"hide-details": ""
															}, null, 8, [
																"modelValue",
																"onUpdate:modelValue",
																"items"
															])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															sm: "6",
															md: "3"
														}, {
															default: withCtx(() => [createVNode(VSelect, {
																modelValue: unref(filters).issue_type,
																"onUpdate:modelValue": ($event) => unref(filters).issue_type = $event,
																items: unref(typeOptions),
																label: "نوع الـissue",
																density: "compact",
																clearable: "",
																"hide-details": ""
															}, null, 8, [
																"modelValue",
																"onUpdate:modelValue",
																"items"
															])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															sm: "6",
															md: "3"
														}, {
															default: withCtx(() => [createVNode(VTextField, {
																modelValue: unref(filters).q,
																"onUpdate:modelValue": ($event) => unref(filters).q = $event,
																label: "بحث في العناوين",
																density: "compact",
																"hide-details": "",
																clearable: "",
																onKeyup: withKeys(applyFilters, ["enter"])
															}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
															_: 1
														})
													]),
													_: 1
												}), createVNode("div", { class: "d-flex align-center ga-2 mt-3" }, [createVNode(_component_BaseButton, {
													type: "submit",
													size: "sm",
													variant: "soft",
													icon: "mdi-filter-variant"
												}, {
													default: withCtx(() => [createTextVNode(" تطبيق ")]),
													_: 1
												}), unref(hasFilters) ? (openBlock(), createBlock(_component_BaseButton, {
													key: 0,
													size: "sm",
													variant: "ghost",
													icon: "mdi-filter-remove-outline",
													onClick: clearFilters
												}, {
													default: withCtx(() => [createTextVNode(" مسح الفلاتر ")]),
													_: 1
												})) : createCommentVNode("", true)])];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(VForm, { onSubmit: withModifiers(applyFilters, ["prevent"]) }, {
											default: withCtx(() => [createVNode(VRow, { dense: "" }, {
												default: withCtx(() => [
													createVNode(VCol, {
														cols: "12",
														sm: "6",
														md: "3"
													}, {
														default: withCtx(() => [createVNode(VSelect, {
															modelValue: unref(filters).status,
															"onUpdate:modelValue": ($event) => unref(filters).status = $event,
															items: unref(statusOptions),
															label: "الحالة",
															density: "compact",
															clearable: "",
															"hide-details": ""
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"items"
														])]),
														_: 1
													}),
													createVNode(VCol, {
														cols: "12",
														sm: "6",
														md: "3"
													}, {
														default: withCtx(() => [createVNode(VSelect, {
															modelValue: unref(filters).phase,
															"onUpdate:modelValue": ($event) => unref(filters).phase = $event,
															items: unref(phaseOptions),
															label: "المرحلة",
															density: "compact",
															clearable: "",
															"hide-details": ""
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"items"
														])]),
														_: 1
													}),
													createVNode(VCol, {
														cols: "12",
														sm: "6",
														md: "3"
													}, {
														default: withCtx(() => [createVNode(VSelect, {
															modelValue: unref(filters).issue_type,
															"onUpdate:modelValue": ($event) => unref(filters).issue_type = $event,
															items: unref(typeOptions),
															label: "نوع الـissue",
															density: "compact",
															clearable: "",
															"hide-details": ""
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"items"
														])]),
														_: 1
													}),
													createVNode(VCol, {
														cols: "12",
														sm: "6",
														md: "3"
													}, {
														default: withCtx(() => [createVNode(VTextField, {
															modelValue: unref(filters).q,
															"onUpdate:modelValue": ($event) => unref(filters).q = $event,
															label: "بحث في العناوين",
															density: "compact",
															"hide-details": "",
															clearable: "",
															onKeyup: withKeys(applyFilters, ["enter"])
														}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
														_: 1
													})
												]),
												_: 1
											}), createVNode("div", { class: "d-flex align-center ga-2 mt-3" }, [createVNode(_component_BaseButton, {
												type: "submit",
												size: "sm",
												variant: "soft",
												icon: "mdi-filter-variant"
											}, {
												default: withCtx(() => [createTextVNode(" تطبيق ")]),
												_: 1
											}), unref(hasFilters) ? (openBlock(), createBlock(_component_BaseButton, {
												key: 0,
												size: "sm",
												variant: "ghost",
												icon: "mdi-filter-remove-outline",
												onClick: clearFilters
											}, {
												default: withCtx(() => [createTextVNode(" مسح الفلاتر ")]),
												_: 1
											})) : createCommentVNode("", true)])]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(VCardText, null, {
									default: withCtx(() => [createVNode(VForm, { onSubmit: withModifiers(applyFilters, ["prevent"]) }, {
										default: withCtx(() => [createVNode(VRow, { dense: "" }, {
											default: withCtx(() => [
												createVNode(VCol, {
													cols: "12",
													sm: "6",
													md: "3"
												}, {
													default: withCtx(() => [createVNode(VSelect, {
														modelValue: unref(filters).status,
														"onUpdate:modelValue": ($event) => unref(filters).status = $event,
														items: unref(statusOptions),
														label: "الحالة",
														density: "compact",
														clearable: "",
														"hide-details": ""
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"items"
													])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													sm: "6",
													md: "3"
												}, {
													default: withCtx(() => [createVNode(VSelect, {
														modelValue: unref(filters).phase,
														"onUpdate:modelValue": ($event) => unref(filters).phase = $event,
														items: unref(phaseOptions),
														label: "المرحلة",
														density: "compact",
														clearable: "",
														"hide-details": ""
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"items"
													])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													sm: "6",
													md: "3"
												}, {
													default: withCtx(() => [createVNode(VSelect, {
														modelValue: unref(filters).issue_type,
														"onUpdate:modelValue": ($event) => unref(filters).issue_type = $event,
														items: unref(typeOptions),
														label: "نوع الـissue",
														density: "compact",
														clearable: "",
														"hide-details": ""
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"items"
													])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													sm: "6",
													md: "3"
												}, {
													default: withCtx(() => [createVNode(VTextField, {
														modelValue: unref(filters).q,
														"onUpdate:modelValue": ($event) => unref(filters).q = $event,
														label: "بحث في العناوين",
														density: "compact",
														"hide-details": "",
														clearable: "",
														onKeyup: withKeys(applyFilters, ["enter"])
													}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
													_: 1
												})
											]),
											_: 1
										}), createVNode("div", { class: "d-flex align-center ga-2 mt-3" }, [createVNode(_component_BaseButton, {
											type: "submit",
											size: "sm",
											variant: "soft",
											icon: "mdi-filter-variant"
										}, {
											default: withCtx(() => [createTextVNode(" تطبيق ")]),
											_: 1
										}), unref(hasFilters) ? (openBlock(), createBlock(_component_BaseButton, {
											key: 0,
											size: "sm",
											variant: "ghost",
											icon: "mdi-filter-remove-outline",
											onClick: clearFilters
										}, {
											default: withCtx(() => [createTextVNode(" مسح الفلاتر ")]),
											_: 1
										})) : createCommentVNode("", true)])]),
										_: 1
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						if (unref(error) && !unref(loading)) _push(ssrRenderComponent(_component_BaseErrorState, {
							message: unref(error),
							class: "mb-4",
							onRetry: applyFilters
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						if (unref(loading) && !unref(scopes).length) _push(ssrRenderComponent(VSkeletonLoader, { type: "list-item-three-line@5" }, null, _parent, _scopeId));
						else _push(ssrRenderComponent(VRow, { dense: "" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "4",
										lg: "3"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { border: "" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`النطاقات`);
																else return [createTextVNode("النطاقات")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(VCardText, { class: "pa-2" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(_component_DevPlanScopeList, {
																	modelValue: unref(activeScopeCode),
																	"onUpdate:modelValue": ($event) => isRef(activeScopeCode) ? activeScopeCode.value = $event : null,
																	scopes: unref(scopes),
																	loading: unref(loading)
																}, null, _parent, _scopeId));
																else return [createVNode(_component_DevPlanScopeList, {
																	modelValue: unref(activeScopeCode),
																	"onUpdate:modelValue": ($event) => isRef(activeScopeCode) ? activeScopeCode.value = $event : null,
																	scopes: unref(scopes),
																	loading: unref(loading)
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"scopes",
																	"loading"
																])];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
														default: withCtx(() => [createTextVNode("النطاقات")]),
														_: 1
													}), createVNode(VCardText, { class: "pa-2" }, {
														default: withCtx(() => [createVNode(_component_DevPlanScopeList, {
															modelValue: unref(activeScopeCode),
															"onUpdate:modelValue": ($event) => isRef(activeScopeCode) ? activeScopeCode.value = $event : null,
															scopes: unref(scopes),
															loading: unref(loading)
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"scopes",
															"loading"
														])]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { border: "" }, {
												default: withCtx(() => [createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
													default: withCtx(() => [createTextVNode("النطاقات")]),
													_: 1
												}), createVNode(VCardText, { class: "pa-2" }, {
													default: withCtx(() => [createVNode(_component_DevPlanScopeList, {
														modelValue: unref(activeScopeCode),
														"onUpdate:modelValue": ($event) => isRef(activeScopeCode) ? activeScopeCode.value = $event : null,
														scopes: unref(scopes),
														loading: unref(loading)
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"scopes",
														"loading"
													])]),
													_: 1
												})]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "8",
										lg: "9"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (unref(activeScope)) _push(ssrRenderComponent(_component_BaseCard, { border: "" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(VCardTitle, { class: "d-flex align-center flex-wrap ga-2" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(ssrRenderComponent(VAvatar, {
																			size: "8",
																			color: unref(DEV_PLAN_STATUS_COLORS)[unref(activeScope).status]
																		}, null, _parent, _scopeId));
																		_push(`<span class="text-h6 font-weight-bold" data-v-30dd60b4${_scopeId}>${ssrInterpolate(unref(activeScope).title)}</span><span class="text-caption text-medium-emphasis" dir="ltr" data-v-30dd60b4${_scopeId}>${ssrInterpolate(unref(activeScope).code)}</span>`);
																		_push(ssrRenderComponent(VSpacer, null, null, _parent, _scopeId));
																		_push(ssrRenderComponent(VMenu, null, {
																			activator: withCtx(({ props: menuProps }, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(VBtn, mergeProps(menuProps, {
																					size: "small",
																					variant: "tonal",
																					loading: unref(saving)
																				}), {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) {
																							_push(`${ssrInterpolate(unref(DEV_PLAN_STATUS_LABELS)[unref(activeScope).status])} `);
																							_push(ssrRenderComponent(VIcon, {
																								icon: "mdi-chevron-down",
																								size: "16",
																								class: "ms-1"
																							}, null, _parent, _scopeId));
																						} else return [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[unref(activeScope).status]) + " ", 1), createVNode(VIcon, {
																							icon: "mdi-chevron-down",
																							size: "16",
																							class: "ms-1"
																						})];
																					}),
																					_: 2
																				}, _parent, _scopeId));
																				else return [createVNode(VBtn, mergeProps(menuProps, {
																					size: "small",
																					variant: "tonal",
																					loading: unref(saving)
																				}), {
																					default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[unref(activeScope).status]) + " ", 1), createVNode(VIcon, {
																						icon: "mdi-chevron-down",
																						size: "16",
																						class: "ms-1"
																					})]),
																					_: 1
																				}, 16, ["loading"])];
																			}),
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(VList, {
																					density: "compact",
																					"min-width": "180"
																				}, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) {
																							_push(`<!--[-->`);
																							ssrRenderList(unref(DEV_PLAN_STATUSES), (status) => {
																								_push(ssrRenderComponent(VListItem, {
																									key: status,
																									active: status === unref(activeScope).status,
																									onClick: ($event) => onScopeStatus(status)
																								}, {
																									prepend: withCtx((_, _push, _parent, _scopeId) => {
																										if (_push) _push(ssrRenderComponent(VAvatar, {
																											size: "8",
																											color: unref(DEV_PLAN_STATUS_COLORS)[status],
																											class: "ms-1"
																										}, null, _parent, _scopeId));
																										else return [createVNode(VAvatar, {
																											size: "8",
																											color: unref(DEV_PLAN_STATUS_COLORS)[status],
																											class: "ms-1"
																										}, null, 8, ["color"])];
																									}),
																									default: withCtx((_, _push, _parent, _scopeId) => {
																										if (_push) _push(ssrRenderComponent(VListItemTitle, null, {
																											default: withCtx((_, _push, _parent, _scopeId) => {
																												if (_push) _push(`${ssrInterpolate(unref(DEV_PLAN_STATUS_LABELS)[status])}`);
																												else return [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)];
																											}),
																											_: 2
																										}, _parent, _scopeId));
																										else return [createVNode(VListItemTitle, null, {
																											default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
																											_: 2
																										}, 1024)];
																									}),
																									_: 2
																								}, _parent, _scopeId));
																							});
																							_push(`<!--]-->`);
																						} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(DEV_PLAN_STATUSES), (status) => {
																							return openBlock(), createBlock(VListItem, {
																								key: status,
																								active: status === unref(activeScope).status,
																								onClick: ($event) => onScopeStatus(status)
																							}, {
																								prepend: withCtx(() => [createVNode(VAvatar, {
																									size: "8",
																									color: unref(DEV_PLAN_STATUS_COLORS)[status],
																									class: "ms-1"
																								}, null, 8, ["color"])]),
																								default: withCtx(() => [createVNode(VListItemTitle, null, {
																									default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
																									_: 2
																								}, 1024)]),
																								_: 2
																							}, 1032, ["active", "onClick"]);
																						}), 128))];
																					}),
																					_: 1
																				}, _parent, _scopeId));
																				else return [createVNode(VList, {
																					density: "compact",
																					"min-width": "180"
																				}, {
																					default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(DEV_PLAN_STATUSES), (status) => {
																						return openBlock(), createBlock(VListItem, {
																							key: status,
																							active: status === unref(activeScope).status,
																							onClick: ($event) => onScopeStatus(status)
																						}, {
																							prepend: withCtx(() => [createVNode(VAvatar, {
																								size: "8",
																								color: unref(DEV_PLAN_STATUS_COLORS)[status],
																								class: "ms-1"
																							}, null, 8, ["color"])]),
																							default: withCtx(() => [createVNode(VListItemTitle, null, {
																								default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
																								_: 2
																							}, 1024)]),
																							_: 2
																						}, 1032, ["active", "onClick"]);
																					}), 128))]),
																					_: 1
																				})];
																			}),
																			_: 1
																		}, _parent, _scopeId));
																	} else return [
																		createVNode(VAvatar, {
																			size: "8",
																			color: unref(DEV_PLAN_STATUS_COLORS)[unref(activeScope).status]
																		}, null, 8, ["color"]),
																		createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(unref(activeScope).title), 1),
																		createVNode("span", {
																			class: "text-caption text-medium-emphasis",
																			dir: "ltr"
																		}, toDisplayString(unref(activeScope).code), 1),
																		createVNode(VSpacer),
																		createVNode(VMenu, null, {
																			activator: withCtx(({ props: menuProps }) => [createVNode(VBtn, mergeProps(menuProps, {
																				size: "small",
																				variant: "tonal",
																				loading: unref(saving)
																			}), {
																				default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[unref(activeScope).status]) + " ", 1), createVNode(VIcon, {
																					icon: "mdi-chevron-down",
																					size: "16",
																					class: "ms-1"
																				})]),
																				_: 1
																			}, 16, ["loading"])]),
																			default: withCtx(() => [createVNode(VList, {
																				density: "compact",
																				"min-width": "180"
																			}, {
																				default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(DEV_PLAN_STATUSES), (status) => {
																					return openBlock(), createBlock(VListItem, {
																						key: status,
																						active: status === unref(activeScope).status,
																						onClick: ($event) => onScopeStatus(status)
																					}, {
																						prepend: withCtx(() => [createVNode(VAvatar, {
																							size: "8",
																							color: unref(DEV_PLAN_STATUS_COLORS)[status],
																							class: "ms-1"
																						}, null, 8, ["color"])]),
																						default: withCtx(() => [createVNode(VListItemTitle, null, {
																							default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
																							_: 2
																						}, 1024)]),
																						_: 2
																					}, 1032, ["active", "onClick"]);
																				}), 128))]),
																				_: 1
																			})]),
																			_: 1
																		})
																	];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(VDivider, null, null, _parent, _scopeId));
															_push(ssrRenderComponent(VCardText, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		if (unref(activeScope).issues.length) _push(ssrRenderComponent(VAlert, {
																			type: "info",
																			variant: "tonal",
																			density: "compact",
																			class: "mb-4"
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(`${ssrInterpolate(unref(activeScope).issues.length)} issue على مستوى النطاق `);
																				else return [createTextVNode(toDisplayString(unref(activeScope).issues.length) + " issue على مستوى النطاق ", 1)];
																			}),
																			_: 1
																		}, _parent, _scopeId));
																		else _push(`<!---->`);
																		if (unref(activeScope).issues.length) {
																			_push(`<div class="mb-4" data-v-30dd60b4${_scopeId}><!--[-->`);
																			ssrRenderList(unref(activeScope).issues, (issue) => {
																				_push(ssrRenderComponent(_component_DevPlanIssueRow, {
																					key: issue.id,
																					issue,
																					saving: unref(saving),
																					onStatus: ($event) => onIssueStatus(issue.id, $event)
																				}, null, _parent, _scopeId));
																			});
																			_push(`<!--]--></div>`);
																		} else _push(`<!---->`);
																		if (!unref(activeScope).items.length) _push(ssrRenderComponent(_component_BaseEmptyState, {
																			title: "لا توجد بنود",
																			text: "لا يطابق هذا النطاق الفلاتر الحالية."
																		}, null, _parent, _scopeId));
																		else _push(`<!---->`);
																		_push(`<!--[-->`);
																		ssrRenderList(unref(activeScope).items, (item) => {
																			_push(ssrRenderComponent(_component_DevPlanItemRow, {
																				key: item.id,
																				item,
																				saving: unref(saving),
																				onStatus: ($event) => onItemStatus(item.id, $event),
																				onIssueStatus: (issueId, status) => onIssueStatus(issueId, status)
																			}, null, _parent, _scopeId));
																		});
																		_push(`<!--]-->`);
																	} else return [
																		unref(activeScope).issues.length ? (openBlock(), createBlock(VAlert, {
																			key: 0,
																			type: "info",
																			variant: "tonal",
																			density: "compact",
																			class: "mb-4"
																		}, {
																			default: withCtx(() => [createTextVNode(toDisplayString(unref(activeScope).issues.length) + " issue على مستوى النطاق ", 1)]),
																			_: 1
																		})) : createCommentVNode("", true),
																		unref(activeScope).issues.length ? (openBlock(), createBlock("div", {
																			key: 1,
																			class: "mb-4"
																		}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(activeScope).issues, (issue) => {
																			return openBlock(), createBlock(_component_DevPlanIssueRow, {
																				key: issue.id,
																				issue,
																				saving: unref(saving),
																				onStatus: ($event) => onIssueStatus(issue.id, $event)
																			}, null, 8, [
																				"issue",
																				"saving",
																				"onStatus"
																			]);
																		}), 128))])) : createCommentVNode("", true),
																		!unref(activeScope).items.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
																			key: 2,
																			title: "لا توجد بنود",
																			text: "لا يطابق هذا النطاق الفلاتر الحالية."
																		})) : createCommentVNode("", true),
																		(openBlock(true), createBlock(Fragment, null, renderList(unref(activeScope).items, (item) => {
																			return openBlock(), createBlock(_component_DevPlanItemRow, {
																				key: item.id,
																				item,
																				saving: unref(saving),
																				onStatus: ($event) => onItemStatus(item.id, $event),
																				onIssueStatus: (issueId, status) => onIssueStatus(issueId, status)
																			}, null, 8, [
																				"item",
																				"saving",
																				"onStatus",
																				"onIssueStatus"
																			]);
																		}), 128))
																	];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [
															createVNode(VCardTitle, { class: "d-flex align-center flex-wrap ga-2" }, {
																default: withCtx(() => [
																	createVNode(VAvatar, {
																		size: "8",
																		color: unref(DEV_PLAN_STATUS_COLORS)[unref(activeScope).status]
																	}, null, 8, ["color"]),
																	createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(unref(activeScope).title), 1),
																	createVNode("span", {
																		class: "text-caption text-medium-emphasis",
																		dir: "ltr"
																	}, toDisplayString(unref(activeScope).code), 1),
																	createVNode(VSpacer),
																	createVNode(VMenu, null, {
																		activator: withCtx(({ props: menuProps }) => [createVNode(VBtn, mergeProps(menuProps, {
																			size: "small",
																			variant: "tonal",
																			loading: unref(saving)
																		}), {
																			default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[unref(activeScope).status]) + " ", 1), createVNode(VIcon, {
																				icon: "mdi-chevron-down",
																				size: "16",
																				class: "ms-1"
																			})]),
																			_: 1
																		}, 16, ["loading"])]),
																		default: withCtx(() => [createVNode(VList, {
																			density: "compact",
																			"min-width": "180"
																		}, {
																			default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(DEV_PLAN_STATUSES), (status) => {
																				return openBlock(), createBlock(VListItem, {
																					key: status,
																					active: status === unref(activeScope).status,
																					onClick: ($event) => onScopeStatus(status)
																				}, {
																					prepend: withCtx(() => [createVNode(VAvatar, {
																						size: "8",
																						color: unref(DEV_PLAN_STATUS_COLORS)[status],
																						class: "ms-1"
																					}, null, 8, ["color"])]),
																					default: withCtx(() => [createVNode(VListItemTitle, null, {
																						default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
																						_: 2
																					}, 1024)]),
																					_: 2
																				}, 1032, ["active", "onClick"]);
																			}), 128))]),
																			_: 1
																		})]),
																		_: 1
																	})
																]),
																_: 1
															}),
															createVNode(VDivider),
															createVNode(VCardText, null, {
																default: withCtx(() => [
																	unref(activeScope).issues.length ? (openBlock(), createBlock(VAlert, {
																		key: 0,
																		type: "info",
																		variant: "tonal",
																		density: "compact",
																		class: "mb-4"
																	}, {
																		default: withCtx(() => [createTextVNode(toDisplayString(unref(activeScope).issues.length) + " issue على مستوى النطاق ", 1)]),
																		_: 1
																	})) : createCommentVNode("", true),
																	unref(activeScope).issues.length ? (openBlock(), createBlock("div", {
																		key: 1,
																		class: "mb-4"
																	}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(activeScope).issues, (issue) => {
																		return openBlock(), createBlock(_component_DevPlanIssueRow, {
																			key: issue.id,
																			issue,
																			saving: unref(saving),
																			onStatus: ($event) => onIssueStatus(issue.id, $event)
																		}, null, 8, [
																			"issue",
																			"saving",
																			"onStatus"
																		]);
																	}), 128))])) : createCommentVNode("", true),
																	!unref(activeScope).items.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
																		key: 2,
																		title: "لا توجد بنود",
																		text: "لا يطابق هذا النطاق الفلاتر الحالية."
																	})) : createCommentVNode("", true),
																	(openBlock(true), createBlock(Fragment, null, renderList(unref(activeScope).items, (item) => {
																		return openBlock(), createBlock(_component_DevPlanItemRow, {
																			key: item.id,
																			item,
																			saving: unref(saving),
																			onStatus: ($event) => onItemStatus(item.id, $event),
																			onIssueStatus: (issueId, status) => onIssueStatus(issueId, status)
																		}, null, 8, [
																			"item",
																			"saving",
																			"onStatus",
																			"onIssueStatus"
																		]);
																	}), 128))
																]),
																_: 1
															})
														];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
												if (unref(standaloneIssues).length) _push(ssrRenderComponent(_component_BaseCard, {
													border: "",
													class: "mt-4"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(` Issues غير مرتبطة بنطاق `);
																	else return [createTextVNode(" Issues غير مرتبطة بنطاق ")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(VCardText, { class: "pa-2" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(`<!--[-->`);
																		ssrRenderList(unref(standaloneIssues), (issue) => {
																			_push(ssrRenderComponent(_component_DevPlanIssueRow, {
																				key: issue.id,
																				issue,
																				saving: unref(saving),
																				onStatus: ($event) => onIssueStatus(issue.id, $event)
																			}, null, _parent, _scopeId));
																		});
																		_push(`<!--]-->`);
																	} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(standaloneIssues), (issue) => {
																		return openBlock(), createBlock(_component_DevPlanIssueRow, {
																			key: issue.id,
																			issue,
																			saving: unref(saving),
																			onStatus: ($event) => onIssueStatus(issue.id, $event)
																		}, null, 8, [
																			"issue",
																			"saving",
																			"onStatus"
																		]);
																	}), 128))];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
															default: withCtx(() => [createTextVNode(" Issues غير مرتبطة بنطاق ")]),
															_: 1
														}), createVNode(VCardText, { class: "pa-2" }, {
															default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(standaloneIssues), (issue) => {
																return openBlock(), createBlock(_component_DevPlanIssueRow, {
																	key: issue.id,
																	issue,
																	saving: unref(saving),
																	onStatus: ($event) => onIssueStatus(issue.id, $event)
																}, null, 8, [
																	"issue",
																	"saving",
																	"onStatus"
																]);
															}), 128))]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
											} else return [unref(activeScope) ? (openBlock(), createBlock(_component_BaseCard, {
												key: 0,
												border: ""
											}, {
												default: withCtx(() => [
													createVNode(VCardTitle, { class: "d-flex align-center flex-wrap ga-2" }, {
														default: withCtx(() => [
															createVNode(VAvatar, {
																size: "8",
																color: unref(DEV_PLAN_STATUS_COLORS)[unref(activeScope).status]
															}, null, 8, ["color"]),
															createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(unref(activeScope).title), 1),
															createVNode("span", {
																class: "text-caption text-medium-emphasis",
																dir: "ltr"
															}, toDisplayString(unref(activeScope).code), 1),
															createVNode(VSpacer),
															createVNode(VMenu, null, {
																activator: withCtx(({ props: menuProps }) => [createVNode(VBtn, mergeProps(menuProps, {
																	size: "small",
																	variant: "tonal",
																	loading: unref(saving)
																}), {
																	default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[unref(activeScope).status]) + " ", 1), createVNode(VIcon, {
																		icon: "mdi-chevron-down",
																		size: "16",
																		class: "ms-1"
																	})]),
																	_: 1
																}, 16, ["loading"])]),
																default: withCtx(() => [createVNode(VList, {
																	density: "compact",
																	"min-width": "180"
																}, {
																	default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(DEV_PLAN_STATUSES), (status) => {
																		return openBlock(), createBlock(VListItem, {
																			key: status,
																			active: status === unref(activeScope).status,
																			onClick: ($event) => onScopeStatus(status)
																		}, {
																			prepend: withCtx(() => [createVNode(VAvatar, {
																				size: "8",
																				color: unref(DEV_PLAN_STATUS_COLORS)[status],
																				class: "ms-1"
																			}, null, 8, ["color"])]),
																			default: withCtx(() => [createVNode(VListItemTitle, null, {
																				default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
																				_: 2
																			}, 1024)]),
																			_: 2
																		}, 1032, ["active", "onClick"]);
																	}), 128))]),
																	_: 1
																})]),
																_: 1
															})
														]),
														_: 1
													}),
													createVNode(VDivider),
													createVNode(VCardText, null, {
														default: withCtx(() => [
															unref(activeScope).issues.length ? (openBlock(), createBlock(VAlert, {
																key: 0,
																type: "info",
																variant: "tonal",
																density: "compact",
																class: "mb-4"
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(unref(activeScope).issues.length) + " issue على مستوى النطاق ", 1)]),
																_: 1
															})) : createCommentVNode("", true),
															unref(activeScope).issues.length ? (openBlock(), createBlock("div", {
																key: 1,
																class: "mb-4"
															}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(activeScope).issues, (issue) => {
																return openBlock(), createBlock(_component_DevPlanIssueRow, {
																	key: issue.id,
																	issue,
																	saving: unref(saving),
																	onStatus: ($event) => onIssueStatus(issue.id, $event)
																}, null, 8, [
																	"issue",
																	"saving",
																	"onStatus"
																]);
															}), 128))])) : createCommentVNode("", true),
															!unref(activeScope).items.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
																key: 2,
																title: "لا توجد بنود",
																text: "لا يطابق هذا النطاق الفلاتر الحالية."
															})) : createCommentVNode("", true),
															(openBlock(true), createBlock(Fragment, null, renderList(unref(activeScope).items, (item) => {
																return openBlock(), createBlock(_component_DevPlanItemRow, {
																	key: item.id,
																	item,
																	saving: unref(saving),
																	onStatus: ($event) => onItemStatus(item.id, $event),
																	onIssueStatus: (issueId, status) => onIssueStatus(issueId, status)
																}, null, 8, [
																	"item",
																	"saving",
																	"onStatus",
																	"onIssueStatus"
																]);
															}), 128))
														]),
														_: 1
													})
												]),
												_: 1
											})) : createCommentVNode("", true), unref(standaloneIssues).length ? (openBlock(), createBlock(_component_BaseCard, {
												key: 1,
												border: "",
												class: "mt-4"
											}, {
												default: withCtx(() => [createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
													default: withCtx(() => [createTextVNode(" Issues غير مرتبطة بنطاق ")]),
													_: 1
												}), createVNode(VCardText, { class: "pa-2" }, {
													default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(standaloneIssues), (issue) => {
														return openBlock(), createBlock(_component_DevPlanIssueRow, {
															key: issue.id,
															issue,
															saving: unref(saving),
															onStatus: ($event) => onIssueStatus(issue.id, $event)
														}, null, 8, [
															"issue",
															"saving",
															"onStatus"
														]);
													}), 128))]),
													_: 1
												})]),
												_: 1
											})) : createCommentVNode("", true)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									md: "4",
									lg: "3"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { border: "" }, {
										default: withCtx(() => [createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
											default: withCtx(() => [createTextVNode("النطاقات")]),
											_: 1
										}), createVNode(VCardText, { class: "pa-2" }, {
											default: withCtx(() => [createVNode(_component_DevPlanScopeList, {
												modelValue: unref(activeScopeCode),
												"onUpdate:modelValue": ($event) => isRef(activeScopeCode) ? activeScopeCode.value = $event : null,
												scopes: unref(scopes),
												loading: unref(loading)
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"scopes",
												"loading"
											])]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "8",
									lg: "9"
								}, {
									default: withCtx(() => [unref(activeScope) ? (openBlock(), createBlock(_component_BaseCard, {
										key: 0,
										border: ""
									}, {
										default: withCtx(() => [
											createVNode(VCardTitle, { class: "d-flex align-center flex-wrap ga-2" }, {
												default: withCtx(() => [
													createVNode(VAvatar, {
														size: "8",
														color: unref(DEV_PLAN_STATUS_COLORS)[unref(activeScope).status]
													}, null, 8, ["color"]),
													createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(unref(activeScope).title), 1),
													createVNode("span", {
														class: "text-caption text-medium-emphasis",
														dir: "ltr"
													}, toDisplayString(unref(activeScope).code), 1),
													createVNode(VSpacer),
													createVNode(VMenu, null, {
														activator: withCtx(({ props: menuProps }) => [createVNode(VBtn, mergeProps(menuProps, {
															size: "small",
															variant: "tonal",
															loading: unref(saving)
														}), {
															default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[unref(activeScope).status]) + " ", 1), createVNode(VIcon, {
																icon: "mdi-chevron-down",
																size: "16",
																class: "ms-1"
															})]),
															_: 1
														}, 16, ["loading"])]),
														default: withCtx(() => [createVNode(VList, {
															density: "compact",
															"min-width": "180"
														}, {
															default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(DEV_PLAN_STATUSES), (status) => {
																return openBlock(), createBlock(VListItem, {
																	key: status,
																	active: status === unref(activeScope).status,
																	onClick: ($event) => onScopeStatus(status)
																}, {
																	prepend: withCtx(() => [createVNode(VAvatar, {
																		size: "8",
																		color: unref(DEV_PLAN_STATUS_COLORS)[status],
																		class: "ms-1"
																	}, null, 8, ["color"])]),
																	default: withCtx(() => [createVNode(VListItemTitle, null, {
																		default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
																		_: 2
																	}, 1024)]),
																	_: 2
																}, 1032, ["active", "onClick"]);
															}), 128))]),
															_: 1
														})]),
														_: 1
													})
												]),
												_: 1
											}),
											createVNode(VDivider),
											createVNode(VCardText, null, {
												default: withCtx(() => [
													unref(activeScope).issues.length ? (openBlock(), createBlock(VAlert, {
														key: 0,
														type: "info",
														variant: "tonal",
														density: "compact",
														class: "mb-4"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(activeScope).issues.length) + " issue على مستوى النطاق ", 1)]),
														_: 1
													})) : createCommentVNode("", true),
													unref(activeScope).issues.length ? (openBlock(), createBlock("div", {
														key: 1,
														class: "mb-4"
													}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(activeScope).issues, (issue) => {
														return openBlock(), createBlock(_component_DevPlanIssueRow, {
															key: issue.id,
															issue,
															saving: unref(saving),
															onStatus: ($event) => onIssueStatus(issue.id, $event)
														}, null, 8, [
															"issue",
															"saving",
															"onStatus"
														]);
													}), 128))])) : createCommentVNode("", true),
													!unref(activeScope).items.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
														key: 2,
														title: "لا توجد بنود",
														text: "لا يطابق هذا النطاق الفلاتر الحالية."
													})) : createCommentVNode("", true),
													(openBlock(true), createBlock(Fragment, null, renderList(unref(activeScope).items, (item) => {
														return openBlock(), createBlock(_component_DevPlanItemRow, {
															key: item.id,
															item,
															saving: unref(saving),
															onStatus: ($event) => onItemStatus(item.id, $event),
															onIssueStatus: (issueId, status) => onIssueStatus(issueId, status)
														}, null, 8, [
															"item",
															"saving",
															"onStatus",
															"onIssueStatus"
														]);
													}), 128))
												]),
												_: 1
											})
										]),
										_: 1
									})) : createCommentVNode("", true), unref(standaloneIssues).length ? (openBlock(), createBlock(_component_BaseCard, {
										key: 1,
										border: "",
										class: "mt-4"
									}, {
										default: withCtx(() => [createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
											default: withCtx(() => [createTextVNode(" Issues غير مرتبطة بنطاق ")]),
											_: 1
										}), createVNode(VCardText, { class: "pa-2" }, {
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(standaloneIssues), (issue) => {
												return openBlock(), createBlock(_component_DevPlanIssueRow, {
													key: issue.id,
													issue,
													saving: unref(saving),
													onStatus: ($event) => onIssueStatus(issue.id, $event)
												}, null, 8, [
													"issue",
													"saving",
													"onStatus"
												]);
											}), 128))]),
											_: 1
										})]),
										_: 1
									})) : createCommentVNode("", true)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_DevPlanIssueDialog, {
							modelValue: unref(issueDialogOpen),
							"onUpdate:modelValue": ($event) => isRef(issueDialogOpen) ? issueDialogOpen.value = $event : null,
							"scope-id": unref(activeScope)?.id ?? null,
							items: unref(activeScope)?.items ?? [],
							saving: unref(saving),
							onSubmit: onCreateIssue
						}, null, _parent, _scopeId));
					} else return [
						createVNode("div", { class: "d-flex align-center flex-wrap ga-3 mb-4 dev-plan-header" }, [
							createVNode("div", { class: "flex-grow-1" }, [createVNode("h1", { class: "text-h5 font-weight-bold" }, "خطة التطوير"), createVNode("p", { class: "text-body-2 text-medium-emphasis mb-0" }, toDisplayString(unref(counts).scopes) + " نطاق · " + toDisplayString(unref(counts).items) + " بند · لقطة محلية بلا اتصال بـGitHub ", 1)]),
							createVNode(VProgressCircular, {
								"model-value": unref(progressPercent),
								size: 44,
								width: 5,
								color: "success"
							}, {
								default: withCtx(() => [createVNode("span", { class: "text-caption font-weight-bold" }, toDisplayString(unref(progressPercent)) + "%", 1)]),
								_: 1
							}, 8, ["model-value"]),
							createVNode(_component_BaseButton, {
								variant: "soft",
								color: "accent",
								icon: "mdi-alert-plus-outline",
								label: "إضافة خطأ أو ملاحظة",
								"min-height": "44",
								class: "flex-shrink-0",
								onClick: openIssueDialog
							})
						]),
						unref(toast) ? (openBlock(), createBlock(_component_BaseAlert, {
							key: 0,
							"model-value": !!unref(toast),
							type: unref(toastType),
							title: unref(toastType) === "success" ? "تم" : "خطأ",
							text: unref(toast),
							class: "mb-4",
							dismissible: "",
							"onUpdate:modelValue": ($event) => toast.value = ""
						}, null, 8, [
							"model-value",
							"type",
							"title",
							"text",
							"onUpdate:modelValue"
						])) : createCommentVNode("", true),
						createVNode(VRow, {
							dense: "",
							class: "mb-4"
						}, {
							default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(statCards), (card) => {
								return openBlock(), createBlock(VCol, {
									key: card.label,
									cols: "6",
									sm: "4",
									md: "2"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, {
										border: "",
										class: "h-100"
									}, {
										default: withCtx(() => [createVNode(VCardText, { class: "d-flex align-center ga-3 py-3" }, {
											default: withCtx(() => [createVNode(VIcon, {
												icon: card.icon,
												color: card.color,
												size: "22"
											}, null, 8, ["icon", "color"]), createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold lh-1" }, toDisplayString(card.value), 1), createVNode("div", { class: "text-caption text-medium-emphasis" }, toDisplayString(card.label), 1)])]),
											_: 2
										}, 1024)]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1024);
							}), 128))]),
							_: 1
						}),
						createVNode(_component_BaseCard, {
							border: "",
							class: "mb-4"
						}, {
							default: withCtx(() => [createVNode(VCardText, null, {
								default: withCtx(() => [createVNode(VForm, { onSubmit: withModifiers(applyFilters, ["prevent"]) }, {
									default: withCtx(() => [createVNode(VRow, { dense: "" }, {
										default: withCtx(() => [
											createVNode(VCol, {
												cols: "12",
												sm: "6",
												md: "3"
											}, {
												default: withCtx(() => [createVNode(VSelect, {
													modelValue: unref(filters).status,
													"onUpdate:modelValue": ($event) => unref(filters).status = $event,
													items: unref(statusOptions),
													label: "الحالة",
													density: "compact",
													clearable: "",
													"hide-details": ""
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"items"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												sm: "6",
												md: "3"
											}, {
												default: withCtx(() => [createVNode(VSelect, {
													modelValue: unref(filters).phase,
													"onUpdate:modelValue": ($event) => unref(filters).phase = $event,
													items: unref(phaseOptions),
													label: "المرحلة",
													density: "compact",
													clearable: "",
													"hide-details": ""
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"items"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												sm: "6",
												md: "3"
											}, {
												default: withCtx(() => [createVNode(VSelect, {
													modelValue: unref(filters).issue_type,
													"onUpdate:modelValue": ($event) => unref(filters).issue_type = $event,
													items: unref(typeOptions),
													label: "نوع الـissue",
													density: "compact",
													clearable: "",
													"hide-details": ""
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"items"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												sm: "6",
												md: "3"
											}, {
												default: withCtx(() => [createVNode(VTextField, {
													modelValue: unref(filters).q,
													"onUpdate:modelValue": ($event) => unref(filters).q = $event,
													label: "بحث في العناوين",
													density: "compact",
													"hide-details": "",
													clearable: "",
													onKeyup: withKeys(applyFilters, ["enter"])
												}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
												_: 1
											})
										]),
										_: 1
									}), createVNode("div", { class: "d-flex align-center ga-2 mt-3" }, [createVNode(_component_BaseButton, {
										type: "submit",
										size: "sm",
										variant: "soft",
										icon: "mdi-filter-variant"
									}, {
										default: withCtx(() => [createTextVNode(" تطبيق ")]),
										_: 1
									}), unref(hasFilters) ? (openBlock(), createBlock(_component_BaseButton, {
										key: 0,
										size: "sm",
										variant: "ghost",
										icon: "mdi-filter-remove-outline",
										onClick: clearFilters
									}, {
										default: withCtx(() => [createTextVNode(" مسح الفلاتر ")]),
										_: 1
									})) : createCommentVNode("", true)])]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						}),
						unref(error) && !unref(loading) ? (openBlock(), createBlock(_component_BaseErrorState, {
							key: 1,
							message: unref(error),
							class: "mb-4",
							onRetry: applyFilters
						}, null, 8, ["message"])) : createCommentVNode("", true),
						unref(loading) && !unref(scopes).length ? (openBlock(), createBlock(VSkeletonLoader, {
							key: 2,
							type: "list-item-three-line@5"
						})) : (openBlock(), createBlock(VRow, {
							key: 3,
							dense: ""
						}, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "4",
								lg: "3"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { border: "" }, {
									default: withCtx(() => [createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
										default: withCtx(() => [createTextVNode("النطاقات")]),
										_: 1
									}), createVNode(VCardText, { class: "pa-2" }, {
										default: withCtx(() => [createVNode(_component_DevPlanScopeList, {
											modelValue: unref(activeScopeCode),
											"onUpdate:modelValue": ($event) => isRef(activeScopeCode) ? activeScopeCode.value = $event : null,
											scopes: unref(scopes),
											loading: unref(loading)
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"scopes",
											"loading"
										])]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "8",
								lg: "9"
							}, {
								default: withCtx(() => [unref(activeScope) ? (openBlock(), createBlock(_component_BaseCard, {
									key: 0,
									border: ""
								}, {
									default: withCtx(() => [
										createVNode(VCardTitle, { class: "d-flex align-center flex-wrap ga-2" }, {
											default: withCtx(() => [
												createVNode(VAvatar, {
													size: "8",
													color: unref(DEV_PLAN_STATUS_COLORS)[unref(activeScope).status]
												}, null, 8, ["color"]),
												createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(unref(activeScope).title), 1),
												createVNode("span", {
													class: "text-caption text-medium-emphasis",
													dir: "ltr"
												}, toDisplayString(unref(activeScope).code), 1),
												createVNode(VSpacer),
												createVNode(VMenu, null, {
													activator: withCtx(({ props: menuProps }) => [createVNode(VBtn, mergeProps(menuProps, {
														size: "small",
														variant: "tonal",
														loading: unref(saving)
													}), {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[unref(activeScope).status]) + " ", 1), createVNode(VIcon, {
															icon: "mdi-chevron-down",
															size: "16",
															class: "ms-1"
														})]),
														_: 1
													}, 16, ["loading"])]),
													default: withCtx(() => [createVNode(VList, {
														density: "compact",
														"min-width": "180"
													}, {
														default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(DEV_PLAN_STATUSES), (status) => {
															return openBlock(), createBlock(VListItem, {
																key: status,
																active: status === unref(activeScope).status,
																onClick: ($event) => onScopeStatus(status)
															}, {
																prepend: withCtx(() => [createVNode(VAvatar, {
																	size: "8",
																	color: unref(DEV_PLAN_STATUS_COLORS)[status],
																	class: "ms-1"
																}, null, 8, ["color"])]),
																default: withCtx(() => [createVNode(VListItemTitle, null, {
																	default: withCtx(() => [createTextVNode(toDisplayString(unref(DEV_PLAN_STATUS_LABELS)[status]), 1)]),
																	_: 2
																}, 1024)]),
																_: 2
															}, 1032, ["active", "onClick"]);
														}), 128))]),
														_: 1
													})]),
													_: 1
												})
											]),
											_: 1
										}),
										createVNode(VDivider),
										createVNode(VCardText, null, {
											default: withCtx(() => [
												unref(activeScope).issues.length ? (openBlock(), createBlock(VAlert, {
													key: 0,
													type: "info",
													variant: "tonal",
													density: "compact",
													class: "mb-4"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(activeScope).issues.length) + " issue على مستوى النطاق ", 1)]),
													_: 1
												})) : createCommentVNode("", true),
												unref(activeScope).issues.length ? (openBlock(), createBlock("div", {
													key: 1,
													class: "mb-4"
												}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(activeScope).issues, (issue) => {
													return openBlock(), createBlock(_component_DevPlanIssueRow, {
														key: issue.id,
														issue,
														saving: unref(saving),
														onStatus: ($event) => onIssueStatus(issue.id, $event)
													}, null, 8, [
														"issue",
														"saving",
														"onStatus"
													]);
												}), 128))])) : createCommentVNode("", true),
												!unref(activeScope).items.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
													key: 2,
													title: "لا توجد بنود",
													text: "لا يطابق هذا النطاق الفلاتر الحالية."
												})) : createCommentVNode("", true),
												(openBlock(true), createBlock(Fragment, null, renderList(unref(activeScope).items, (item) => {
													return openBlock(), createBlock(_component_DevPlanItemRow, {
														key: item.id,
														item,
														saving: unref(saving),
														onStatus: ($event) => onItemStatus(item.id, $event),
														onIssueStatus: (issueId, status) => onIssueStatus(issueId, status)
													}, null, 8, [
														"item",
														"saving",
														"onStatus",
														"onIssueStatus"
													]);
												}), 128))
											]),
											_: 1
										})
									]),
									_: 1
								})) : createCommentVNode("", true), unref(standaloneIssues).length ? (openBlock(), createBlock(_component_BaseCard, {
									key: 1,
									border: "",
									class: "mt-4"
								}, {
									default: withCtx(() => [createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
										default: withCtx(() => [createTextVNode(" Issues غير مرتبطة بنطاق ")]),
										_: 1
									}), createVNode(VCardText, { class: "pa-2" }, {
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(standaloneIssues), (issue) => {
											return openBlock(), createBlock(_component_DevPlanIssueRow, {
												key: issue.id,
												issue,
												saving: unref(saving),
												onStatus: ($event) => onIssueStatus(issue.id, $event)
											}, null, 8, [
												"issue",
												"saving",
												"onStatus"
											]);
										}), 128))]),
										_: 1
									})]),
									_: 1
								})) : createCommentVNode("", true)]),
								_: 1
							})]),
							_: 1
						})),
						createVNode(_component_DevPlanIssueDialog, {
							modelValue: unref(issueDialogOpen),
							"onUpdate:modelValue": ($event) => isRef(issueDialogOpen) ? issueDialogOpen.value = $event : null,
							"scope-id": unref(activeScope)?.id ?? null,
							items: unref(activeScope)?.items ?? [],
							saving: unref(saving),
							onSubmit: onCreateIssue
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"scope-id",
							"items",
							"saving"
						])
					];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/pages/dev/plan.vue
var _sfc_setup = plan_vue_vue_type_script_setup_true_lang_default.setup;
plan_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/dev/plan.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var plan_default = /*#__PURE__*/ _plugin_vue_export_helper_default(plan_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-30dd60b4"]]);

export { plan_default as default };
//# sourceMappingURL=plan-Dp5FuGwW.mjs.map
