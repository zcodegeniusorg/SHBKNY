import { V as VSelect } from './VSelect-u-UCs2f0.mjs';
import { u as useHead$1 } from '../virtual/entry.mjs';
import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { u as useFinanceStore } from './finance-btEsWw47.mjs';
import { f as formatOrderDate } from './orders-CdgmGvr8.mjs';
import { V as VTextarea } from './VTextarea--gOFALk3.mjs';
import { defineComponent, ref, unref, withCtx, createVNode, toDisplayString, isRef, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './VList-Cl9exoxr.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VDivider-BADHi5Jd.mjs';
import './dimensions-BH5nq_OX.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './VAvatar-BATixjWT.mjs';
import './VBadge-D78xtx_J.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VChip-8qkSIbgE.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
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
import './VProgressCircular-BpY4aHkr.mjs';
import './VCard-DcnrgeKe.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './http-CY3k4che.mjs';

//#region app/pages/account/store/finance.vue?vue&type=script&setup=true&lang.ts
var finance_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "finance",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "مالية متجرك — شبكني" });
		const finance = useFinanceStore();
		const selectedStore = ref(null);
		const wdAmount = ref(0);
		const wdMethod = ref("bank");
		const wdNotes = ref("");
		async function load() {
			await finance.fetchStoreFinance();
			if (finance.storeList.length) selectedStore.value = finance.storeList[0]?.id ?? null;
		}
		async function submit() {
			if (!selectedStore.value) return;
			await finance.requestStoreWithdrawal(selectedStore.value, wdAmount.value, wdMethod.value, wdNotes.value);
			wdAmount.value = 0;
			wdNotes.value = "";
		}
		function withdrawalColor(s) {
			return {
				requested: "warning",
				approved: "info",
				rejected: "error",
				paid: "success"
			}[s] ?? "info";
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseBadge = BaseBadge_default;
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down"><div><h1 class="text-h5 font-weight-bold text-ink mb-1">مالية متجرك</h1><p class="text-body-2 text-slate-600 mb-0">الأرصدة وطلبات السحب.</p></div></div>`);
			if (unref(finance).loading && !unref(finance).storeList.length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(finance).error && !unref(finance).storeList.length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر التحميل",
				description: unref(finance).error,
				onRetry: ($event) => load()
			}, null, _parent));
			else {
				_push(`<div><!--[-->`);
				ssrRenderList(unref(finance).storeList, (st) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: st.id,
						class: "pa-4 mb-3"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<div class="d-flex align-center justify-space-between"${_scopeId}><div class="font-weight-bold text-ink"${_scopeId}>${ssrInterpolate(st.name)}</div><div class="text-h6 font-weight-bold text-primary"${_scopeId}>${ssrInterpolate(unref(displayPrice)(st.balance, unref(finance).storeCurrency))}</div></div>`);
							else return [createVNode("div", { class: "d-flex align-center justify-space-between" }, [createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(st.name), 1), createVNode("div", { class: "text-h6 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(st.balance, unref(finance).storeCurrency)), 1)])];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]-->`);
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "pa-5 mb-4",
					"data-aos": "fade-up"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<h2 class="text-subtitle-1 font-weight-bold text-ink mb-3"${_scopeId}>طلب سحب</h2>`);
							_push(ssrRenderComponent(VSelect, {
								modelValue: unref(selectedStore),
								"onUpdate:modelValue": ($event) => isRef(selectedStore) ? selectedStore.value = $event : null,
								items: unref(finance).storeList,
								"item-title": "name",
								"item-value": "id",
								label: "المتجر",
								variant: "outlined",
								density: "comfortable",
								class: "mb-3"
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(VTextField, {
								modelValue: unref(wdAmount),
								"onUpdate:modelValue": ($event) => isRef(wdAmount) ? wdAmount.value = $event : null,
								modelModifiers: { number: true },
								type: "number",
								label: "المبلغ",
								variant: "outlined",
								density: "comfortable",
								class: "mb-3"
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(VSelect, {
								modelValue: unref(wdMethod),
								"onUpdate:modelValue": ($event) => isRef(wdMethod) ? wdMethod.value = $event : null,
								items: [
									"bank",
									"wallet",
									"other"
								],
								label: "الطريقة",
								variant: "outlined",
								density: "comfortable",
								class: "mb-3"
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(VTextarea, {
								modelValue: unref(wdNotes),
								"onUpdate:modelValue": ($event) => isRef(wdNotes) ? wdNotes.value = $event : null,
								rows: "2",
								variant: "outlined",
								density: "comfortable",
								placeholder: "ملاحظات",
								"hide-details": "",
								class: "mb-3"
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(_component_BaseButton, {
								label: "إرسال طلب السحب",
								color: "primary",
								loading: unref(finance).loading,
								onClick: submit
							}, null, _parent, _scopeId));
						} else return [
							createVNode("h2", { class: "text-subtitle-1 font-weight-bold text-ink mb-3" }, "طلب سحب"),
							createVNode(VSelect, {
								modelValue: unref(selectedStore),
								"onUpdate:modelValue": ($event) => isRef(selectedStore) ? selectedStore.value = $event : null,
								items: unref(finance).storeList,
								"item-title": "name",
								"item-value": "id",
								label: "المتجر",
								variant: "outlined",
								density: "comfortable",
								class: "mb-3"
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"items"
							]),
							createVNode(VTextField, {
								modelValue: unref(wdAmount),
								"onUpdate:modelValue": ($event) => isRef(wdAmount) ? wdAmount.value = $event : null,
								modelModifiers: { number: true },
								type: "number",
								label: "المبلغ",
								variant: "outlined",
								density: "comfortable",
								class: "mb-3"
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode(VSelect, {
								modelValue: unref(wdMethod),
								"onUpdate:modelValue": ($event) => isRef(wdMethod) ? wdMethod.value = $event : null,
								items: [
									"bank",
									"wallet",
									"other"
								],
								label: "الطريقة",
								variant: "outlined",
								density: "comfortable",
								class: "mb-3"
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode(VTextarea, {
								modelValue: unref(wdNotes),
								"onUpdate:modelValue": ($event) => isRef(wdNotes) ? wdNotes.value = $event : null,
								rows: "2",
								variant: "outlined",
								density: "comfortable",
								placeholder: "ملاحظات",
								"hide-details": "",
								class: "mb-3"
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode(_component_BaseButton, {
								label: "إرسال طلب السحب",
								color: "primary",
								loading: unref(finance).loading,
								onClick: submit
							}, null, 8, ["loading"])
						];
					}),
					_: 1
				}, _parent));
				_push(`<h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">طلبات السحب</h2><!--[-->`);
				ssrRenderList(unref(finance).storeWithdrawals, (w) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: w.id,
						class: "pa-4 mb-2"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between flex-wrap gap-2"${_scopeId}><div${_scopeId}><div class="font-weight-bold" dir="ltr"${_scopeId}>${ssrInterpolate(w.public_id.slice(0, 8))}</div><div class="text-caption text-slate-500"${_scopeId}>${ssrInterpolate(unref(formatOrderDate)(w.created_at))} • ${ssrInterpolate(w.method ?? "—")}</div></div><div class="d-flex align-center gap-3"${_scopeId}><div class="font-weight-bold text-primary"${_scopeId}>${ssrInterpolate(unref(displayPrice)(w.amount, w.currency))}</div>`);
								_push(ssrRenderComponent(_component_BaseBadge, {
									label: w.status,
									color: withdrawalColor(w.status),
									size: "small"
								}, null, _parent, _scopeId));
								_push(`</div></div>`);
								if (w.rejection_reason) _push(`<div class="text-caption text-error mt-1"${_scopeId}>سبب الرفض: ${ssrInterpolate(w.rejection_reason)}</div>`);
								else _push(`<!---->`);
							} else return [createVNode("div", { class: "d-flex align-center justify-space-between flex-wrap gap-2" }, [createVNode("div", null, [createVNode("div", {
								class: "font-weight-bold",
								dir: "ltr"
							}, toDisplayString(w.public_id.slice(0, 8)), 1), createVNode("div", { class: "text-caption text-slate-500" }, toDisplayString(unref(formatOrderDate)(w.created_at)) + " • " + toDisplayString(w.method ?? "—"), 1)]), createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode("div", { class: "font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(w.amount, w.currency)), 1), createVNode(_component_BaseBadge, {
								label: w.status,
								color: withdrawalColor(w.status),
								size: "small"
							}, null, 8, ["label", "color"])])]), w.rejection_reason ? (openBlock(), createBlock("div", {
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
//#region app/pages/account/store/finance.vue
var _sfc_setup = finance_vue_vue_type_script_setup_true_lang_default.setup;
finance_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/finance.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var finance_default = finance_vue_vue_type_script_setup_true_lang_default;

export { finance_default as default };
//# sourceMappingURL=finance-iOjsdpKt.mjs.map
