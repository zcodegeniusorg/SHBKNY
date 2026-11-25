import { u as useHead$1 } from '../virtual/entry.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { f as formatOrderDate } from './orders-CdgmGvr8.mjs';
import { u as useBillingStore } from './billing-CrboyeLD.mjs';
import { defineComponent, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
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

//#region app/pages/account/returns.vue?vue&type=script&setup=true&lang.ts
var returns_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "returns",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "مرتجعاتي — شبكني" });
		const billing = useBillingStore();
		function returnStatusLabel(s) {
			return {
				requested: "قيد المراجعة",
				approved: "موافق",
				rejected: "مرفوض",
				completed: "مكتمل",
				cancelled: "ملغي"
			}[s] ?? s;
		}
		function returnStatusColor(s) {
			return {
				requested: "warning",
				approved: "info",
				rejected: "error",
				completed: "success",
				cancelled: "grey"
			}[s] ?? "info";
		}
		async function load() {
			await billing.fetchReturns();
		}
		async function cancel(id) {
			await billing.cancelReturn(id);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseBadge = BaseBadge_default;
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down"><div><h1 class="text-h5 font-weight-bold text-ink mb-1">مرتجعاتي</h1><p class="text-body-2 text-slate-600 mb-0">طلبات الإرجاع/الاستبدال وحالتها.</p></div></div>`);
			if (unref(billing).loading && !unref(billing).returns.length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(billing).error && !unref(billing).returns.length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر التحميل",
				description: unref(billing).error,
				onRetry: ($event) => load()
			}, null, _parent));
			else if (!unref(billing).returns.length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-undo-variant",
				title: "لا توجد مرتجعات",
				text: "يمكنك طلب إرجاع/استبدال من صفحة تفاصيل الطلب المُسلَّم."
			}, null, _parent));
			else {
				_push(`<div><!--[-->`);
				ssrRenderList(unref(billing).returns, (rr) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: rr.id,
						class: "pa-4 mb-3"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between flex-wrap gap-3"${_scopeId}><div${_scopeId}><div class="font-weight-bold text-ink"${_scopeId}>${ssrInterpolate(rr.type === "exchange" ? "استبدال" : "إرجاع")} • <span dir="ltr"${_scopeId}>${ssrInterpolate(rr.public_id.slice(0, 8))}</span></div><div class="text-caption text-slate-500 mt-1"${_scopeId}>${ssrInterpolate(unref(formatOrderDate)(rr.created_at))} • طلب ${ssrInterpolate(rr.order_id)} • ${ssrInterpolate(rr.items.length)} صنف </div><div class="text-caption mt-1"${_scopeId}>`);
								_push(ssrRenderComponent(_component_BaseBadge, {
									label: returnStatusLabel(rr.status),
									color: returnStatusColor(rr.status),
									size: "small"
								}, null, _parent, _scopeId));
								_push(`</div></div><div class="d-flex align-center gap-3"${_scopeId}><div class="${ssrRenderClass([rr.type === "exchange" ? "text-info" : "text-primary", "text-subtitle-1 font-weight-bold"])}"${_scopeId}>${ssrInterpolate(unref(displayPrice)(rr.refund_amount_minor / 1e3, rr.currency))}</div>`);
								if (rr.status === "requested") _push(ssrRenderComponent(_component_BaseButton, {
									label: "إلغاء",
									variant: "ghost",
									size: "small",
									onClick: ($event) => cancel(rr.id)
								}, null, _parent, _scopeId));
								else _push(`<!---->`);
								_push(`</div></div>`);
								if (rr.resolution_note) _push(`<div class="text-caption text-slate-600 mt-2"${_scopeId}>ملاحظة: ${ssrInterpolate(rr.resolution_note)}</div>`);
								else _push(`<!---->`);
							} else return [createVNode("div", { class: "d-flex align-center justify-space-between flex-wrap gap-3" }, [createVNode("div", null, [
								createVNode("div", { class: "font-weight-bold text-ink" }, [createTextVNode(toDisplayString(rr.type === "exchange" ? "استبدال" : "إرجاع") + " • ", 1), createVNode("span", { dir: "ltr" }, toDisplayString(rr.public_id.slice(0, 8)), 1)]),
								createVNode("div", { class: "text-caption text-slate-500 mt-1" }, toDisplayString(unref(formatOrderDate)(rr.created_at)) + " • طلب " + toDisplayString(rr.order_id) + " • " + toDisplayString(rr.items.length) + " صنف ", 1),
								createVNode("div", { class: "text-caption mt-1" }, [createVNode(_component_BaseBadge, {
									label: returnStatusLabel(rr.status),
									color: returnStatusColor(rr.status),
									size: "small"
								}, null, 8, ["label", "color"])])
							]), createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode("div", { class: ["text-subtitle-1 font-weight-bold", rr.type === "exchange" ? "text-info" : "text-primary"] }, toDisplayString(unref(displayPrice)(rr.refund_amount_minor / 1e3, rr.currency)), 3), rr.status === "requested" ? (openBlock(), createBlock(_component_BaseButton, {
								key: 0,
								label: "إلغاء",
								variant: "ghost",
								size: "small",
								onClick: ($event) => cancel(rr.id)
							}, null, 8, ["onClick"])) : createCommentVNode("", true)])]), rr.resolution_note ? (openBlock(), createBlock("div", {
								key: 0,
								class: "text-caption text-slate-600 mt-2"
							}, "ملاحظة: " + toDisplayString(rr.resolution_note), 1)) : createCommentVNode("", true)];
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
//#region app/pages/account/returns.vue
var _sfc_setup = returns_vue_vue_type_script_setup_true_lang_default.setup;
returns_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/returns.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var returns_default = returns_vue_vue_type_script_setup_true_lang_default;

export { returns_default as default };
//# sourceMappingURL=returns-Dr49N84w.mjs.map
