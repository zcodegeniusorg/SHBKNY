import { u as useHead$1 } from '../virtual/entry.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { u as useFinanceStore } from './finance-btEsWw47.mjs';
import { f as formatOrderDate } from './orders-CdgmGvr8.mjs';
import { defineComponent, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, createCommentVNode, useSSRContext } from 'vue';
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
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './dimensions-BH5nq_OX.mjs';
import './density-DwNrJ-q5.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VBadge-D78xtx_J.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';
import './http-CY3k4che.mjs';

//#region app/pages/admin/withdrawals.vue?vue&type=script&setup=true&lang.ts
var withdrawals_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "withdrawals",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "طلبات السحب — إدارة" });
		const finance = useFinanceStore();
		function withdrawalColor(s) {
			return {
				requested: "warning",
				approved: "info",
				rejected: "error",
				paid: "success"
			}[s] ?? "info";
		}
		async function load() {
			await finance.fetchAdminWithdrawals();
		}
		async function approve(w) {
			await finance.approveWithdrawal(w.id);
		}
		async function reject(w) {
			const reason = prompt("سبب الرفض:") || "مرفوض";
			await finance.rejectWithdrawal(w.id, reason);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseBadge = BaseBadge_default;
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down"><div><h1 class="text-h5 font-weight-bold text-ink mb-1">طلبات السحب (إشراف)</h1><p class="text-body-2 text-slate-600 mb-0">اعتماد أو رفض طلبات السحب.</p></div></div>`);
			if (unref(finance).loading && !unref(finance).adminWithdrawals.length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(finance).error && !unref(finance).adminWithdrawals.length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر التحميل",
				description: unref(finance).error,
				onRetry: ($event) => load()
			}, null, _parent));
			else if (!unref(finance).adminWithdrawals.length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-cash-remove",
				title: "لا توجد طلبات"
			}, null, _parent));
			else {
				_push(`<div><!--[-->`);
				ssrRenderList(unref(finance).adminWithdrawals, (w) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: w.id,
						class: "pa-4 mb-3"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between flex-wrap gap-3"${_scopeId}><div${_scopeId}><div class="font-weight-bold text-ink" dir="ltr"${_scopeId}>${ssrInterpolate(w.public_id.slice(0, 8))}</div><div class="text-caption text-slate-500 mt-1"${_scopeId}>${ssrInterpolate(unref(formatOrderDate)(w.created_at))} • ${ssrInterpolate(w.requested_by ?? "—")} • ${ssrInterpolate(w.account)}</div><div class="text-caption mt-1"${_scopeId}>`);
								_push(ssrRenderComponent(_component_BaseBadge, {
									label: w.status,
									color: withdrawalColor(w.status),
									size: "small"
								}, null, _parent, _scopeId));
								_push(`</div></div><div class="d-flex align-center gap-3"${_scopeId}><div class="font-weight-bold text-primary"${_scopeId}>${ssrInterpolate(unref(displayPrice)(w.amount, w.currency))}</div>`);
								if (w.status === "requested") {
									_push(`<!--[-->`);
									_push(ssrRenderComponent(_component_BaseButton, {
										label: "اعتماد",
										color: "success",
										size: "small",
										onClick: ($event) => approve(w)
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(_component_BaseButton, {
										label: "رفض",
										color: "error",
										variant: "ghost",
										size: "small",
										onClick: ($event) => reject(w)
									}, null, _parent, _scopeId));
									_push(`<!--]-->`);
								} else _push(`<!---->`);
								_push(`</div></div>`);
								if (w.rejection_reason) _push(`<div class="text-caption text-error mt-1"${_scopeId}>سبب الرفض: ${ssrInterpolate(w.rejection_reason)}</div>`);
								else _push(`<!---->`);
							} else return [createVNode("div", { class: "d-flex align-center justify-space-between flex-wrap gap-3" }, [createVNode("div", null, [
								createVNode("div", {
									class: "font-weight-bold text-ink",
									dir: "ltr"
								}, toDisplayString(w.public_id.slice(0, 8)), 1),
								createVNode("div", { class: "text-caption text-slate-500 mt-1" }, toDisplayString(unref(formatOrderDate)(w.created_at)) + " • " + toDisplayString(w.requested_by ?? "—") + " • " + toDisplayString(w.account), 1),
								createVNode("div", { class: "text-caption mt-1" }, [createVNode(_component_BaseBadge, {
									label: w.status,
									color: withdrawalColor(w.status),
									size: "small"
								}, null, 8, ["label", "color"])])
							]), createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode("div", { class: "font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(w.amount, w.currency)), 1), w.status === "requested" ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode(_component_BaseButton, {
								label: "اعتماد",
								color: "success",
								size: "small",
								onClick: ($event) => approve(w)
							}, null, 8, ["onClick"]), createVNode(_component_BaseButton, {
								label: "رفض",
								color: "error",
								variant: "ghost",
								size: "small",
								onClick: ($event) => reject(w)
							}, null, 8, ["onClick"])], 64)) : createCommentVNode("", true)])]), w.rejection_reason ? (openBlock(), createBlock("div", {
								key: 0,
								class: "text-caption text-error mt-1"
							}, "سبب الرفض: " + toDisplayString(w.rejection_reason), 1)) : createCommentVNode("", true)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/withdrawals.vue
var _sfc_setup = withdrawals_vue_vue_type_script_setup_true_lang_default.setup;
withdrawals_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/withdrawals.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var withdrawals_default = withdrawals_vue_vue_type_script_setup_true_lang_default;

export { withdrawals_default as default };
//# sourceMappingURL=withdrawals-12f9UGyT.mjs.map
