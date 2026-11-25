import { u as useHead$1, b as useRouter } from '../virtual/entry.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { f as formatOrderDate } from './orders-CdgmGvr8.mjs';
import { u as useBillingStore } from './billing-CrboyeLD.mjs';
import { defineComponent, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createTextVNode, createCommentVNode, useSSRContext } from 'vue';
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

//#region app/pages/account/invoices.vue?vue&type=script&setup=true&lang.ts
var invoices_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "invoices",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "فواتيري — شبكني" });
		const billing = useBillingStore();
		useRouter();
		async function load() {
			await billing.fetchInvoices();
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down" data-aos-duration="800"><div><h1 class="text-h5 font-weight-bold text-ink mb-1">فواتيري</h1><p class="text-body-2 text-slate-600 mb-0">فواتير مشترياتك وإشعارات الدائن (الاسترداد).</p></div></div>`);
			if (unref(billing).loading && !unref(billing).invoices.length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(billing).error && !unref(billing).invoices.length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل الفواتير",
				description: unref(billing).error,
				onRetry: ($event) => load()
			}, null, _parent));
			else if (!unref(billing).invoices.length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-file-document-outline",
				title: "لا توجد فواتير بعد",
				text: "ستظهر فواتيرك هنا بعد إتمام أول طلب مدفوع."
			}, null, _parent));
			else {
				_push(`<div class="invoices-list"><!--[-->`);
				ssrRenderList(unref(billing).invoices, (inv, index) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: inv.id,
						class: "invoice-row pa-4 mb-3",
						"data-aos": "fade-up",
						"data-aos-delay": index % 10 * 100
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between flex-wrap gap-3"${_scopeId}><div${_scopeId}><div class="font-weight-bold text-ink" dir="ltr"${_scopeId}>${ssrInterpolate(inv.number)}</div><div class="text-caption text-slate-500 mt-1"${_scopeId}>${ssrInterpolate(unref(formatOrderDate)(inv.issued_at))} • ${ssrInterpolate(inv.store?.name ?? "متجر")}</div></div><div class="d-flex align-center gap-3"${_scopeId}><div class="text-subtitle-1 font-weight-bold text-primary"${_scopeId}>${ssrInterpolate(unref(displayPrice)(inv.total, inv.currency))}</div>`);
								_push(ssrRenderComponent(_component_BaseButton, {
									label: "تحميل PDF",
									variant: "outline",
									size: "small",
									onClick: ($event) => unref(billing).downloadPdf(`/api/v1/account/invoices/${inv.id}/pdf`, `${inv.number}.pdf`)
								}, null, _parent, _scopeId));
								_push(`</div></div>`);
								if (inv.credit_notes?.length) {
									_push(`<div class="mt-3"${_scopeId}><!--[-->`);
									ssrRenderList(inv.credit_notes, (cn) => {
										_push(`<div class="d-flex align-center justify-space-between text-caption text-slate-600 mb-1"${_scopeId}><span${_scopeId}>إشعار دائن <span dir="ltr"${_scopeId}>${ssrInterpolate(cn.number)}</span> — ${ssrInterpolate(unref(formatOrderDate)(cn.issued_at))}</span>`);
										_push(ssrRenderComponent(_component_BaseButton, {
											label: "تحميل",
											variant: "ghost",
											size: "small",
											onClick: ($event) => unref(billing).downloadPdf(`/api/v1/account/credit-notes/${cn.id}/pdf`, `${cn.number}.pdf`)
										}, null, _parent, _scopeId));
										_push(`</div>`);
									});
									_push(`<!--]--></div>`);
								} else _push(`<!---->`);
							} else return [createVNode("div", { class: "d-flex align-center justify-space-between flex-wrap gap-3" }, [createVNode("div", null, [createVNode("div", {
								class: "font-weight-bold text-ink",
								dir: "ltr"
							}, toDisplayString(inv.number), 1), createVNode("div", { class: "text-caption text-slate-500 mt-1" }, toDisplayString(unref(formatOrderDate)(inv.issued_at)) + " • " + toDisplayString(inv.store?.name ?? "متجر"), 1)]), createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode("div", { class: "text-subtitle-1 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(inv.total, inv.currency)), 1), createVNode(_component_BaseButton, {
								label: "تحميل PDF",
								variant: "outline",
								size: "small",
								onClick: ($event) => unref(billing).downloadPdf(`/api/v1/account/invoices/${inv.id}/pdf`, `${inv.number}.pdf`)
							}, null, 8, ["onClick"])])]), inv.credit_notes?.length ? (openBlock(), createBlock("div", {
								key: 0,
								class: "mt-3"
							}, [(openBlock(true), createBlock(Fragment, null, renderList(inv.credit_notes, (cn) => {
								return openBlock(), createBlock("div", {
									key: cn.id,
									class: "d-flex align-center justify-space-between text-caption text-slate-600 mb-1"
								}, [createVNode("span", null, [
									createTextVNode("إشعار دائن "),
									createVNode("span", { dir: "ltr" }, toDisplayString(cn.number), 1),
									createTextVNode(" — " + toDisplayString(unref(formatOrderDate)(cn.issued_at)), 1)
								]), createVNode(_component_BaseButton, {
									label: "تحميل",
									variant: "ghost",
									size: "small",
									onClick: ($event) => unref(billing).downloadPdf(`/api/v1/account/credit-notes/${cn.id}/pdf`, `${cn.number}.pdf`)
								}, null, 8, ["onClick"])]);
							}), 128))])) : createCommentVNode("", true)];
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
//#region app/pages/account/invoices.vue
var _sfc_setup = invoices_vue_vue_type_script_setup_true_lang_default.setup;
invoices_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/invoices.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var invoices_default = invoices_vue_vue_type_script_setup_true_lang_default;

export { invoices_default as default };
//# sourceMappingURL=invoices-CxhkNwCd.mjs.map
