import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api } from './http-CY3k4che.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { f as formatOrderDate } from './orders-CdgmGvr8.mjs';
import { defineComponent, ref, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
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
import './VCard-DcnrgeKe.mjs';
import './intersect-CAzPcS77.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './dimensions-BH5nq_OX.mjs';
import './density-DwNrJ-q5.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './BaseButton-D2kebudy.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';

//#region app/pages/account/loyalty.vue?vue&type=script&setup=true&lang.ts
var loyalty_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "loyalty",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "نقاط الولاء — شبكني" });
		const balance = ref(0);
		const minorPerPoint = ref(10);
		const minRedeem = ref(100);
		const transactions = ref([]);
		const loading = ref(false);
		const error = ref("");
		async function load() {
			loading.value = true;
			error.value = "";
			try {
				const res = await api("/api/v1/account/loyalty");
				balance.value = res.data.balance;
				minorPerPoint.value = res.data.minor_per_point;
				minRedeem.value = res.data.min_redeem_points;
				transactions.value = res.data.transactions;
			} catch (e) {
				error.value = e.message;
			} finally {
				loading.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseCard = BaseCard_default;
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down"><div><h1 class="text-h5 font-weight-bold text-ink mb-1">نقاط الولاء</h1><p class="text-body-2 text-slate-600 mb-0">رصيدك وسجل حركاتك.</p></div></div>`);
			if (unref(loading)) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(error)) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر التحميل",
				description: unref(error),
				onRetry: ($event) => load()
			}, null, _parent));
			else {
				_push(`<div>`);
				_push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 mb-4" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="d-flex align-center justify-space-between"${_scopeId}><div class="font-weight-bold text-ink"${_scopeId}>الرصيد</div><div class="text-h4 font-weight-bold text-primary"${_scopeId}>${ssrInterpolate(unref(balance))}</div></div><div class="text-caption text-slate-500 mt-2"${_scopeId}>${ssrInterpolate(unref(minorPerPoint))} minor = 1 نقطة عند الاسترداد. الحد الأدنى: ${ssrInterpolate(unref(minRedeem))} نقطة. </div>`);
						else return [createVNode("div", { class: "d-flex align-center justify-space-between" }, [createVNode("div", { class: "font-weight-bold text-ink" }, "الرصيد"), createVNode("div", { class: "text-h4 font-weight-bold text-primary" }, toDisplayString(unref(balance)), 1)]), createVNode("div", { class: "text-caption text-slate-500 mt-2" }, toDisplayString(unref(minorPerPoint)) + " minor = 1 نقطة عند الاسترداد. الحد الأدنى: " + toDisplayString(unref(minRedeem)) + " نقطة. ", 1)];
					}),
					_: 1
				}, _parent));
				_push(`<h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">الحركات</h2><!--[-->`);
				ssrRenderList(unref(transactions), (t) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: t.id,
						class: "pa-4 mb-2"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<div class="d-flex align-center justify-space-between"${_scopeId}><div${_scopeId}><div class="font-weight-bold text-ink"${_scopeId}>${ssrInterpolate(t.reason || t.type)}</div><div class="text-caption text-slate-500"${_scopeId}>${ssrInterpolate(unref(formatOrderDate)(t.created_at))}</div></div><div class="${ssrRenderClass([t.points >= 0 ? "text-success" : "text-error", "font-weight-bold"])}"${_scopeId}>${ssrInterpolate(t.points >= 0 ? "+" : "")}${ssrInterpolate(t.points)}</div></div>`);
							else return [createVNode("div", { class: "d-flex align-center justify-space-between" }, [createVNode("div", null, [createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(t.reason || t.type), 1), createVNode("div", { class: "text-caption text-slate-500" }, toDisplayString(unref(formatOrderDate)(t.created_at)), 1)]), createVNode("div", { class: ["font-weight-bold", t.points >= 0 ? "text-success" : "text-error"] }, toDisplayString(t.points >= 0 ? "+" : "") + toDisplayString(t.points), 3)])];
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
//#region app/pages/account/loyalty.vue
var _sfc_setup = loyalty_vue_vue_type_script_setup_true_lang_default.setup;
loyalty_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/loyalty.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var loyalty_default = loyalty_vue_vue_type_script_setup_true_lang_default;

export { loyalty_default as default };
//# sourceMappingURL=loyalty-BV-Orcsf.mjs.map
