import { u as useHead$1, N as NuxtLink } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { o as orderStatusColor, b as orderStatusLabel, f as formatOrderDate } from './orders-CdgmGvr8.mjs';
import { u as useOrdersStore } from './orders-4MDloEBB.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { defineComponent, computed, withCtx, createTextVNode, unref, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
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
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VBadge-D78xtx_J.mjs';
import './BaseButton-D2kebudy.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';
import './http-CY3k4che.mjs';

//#region app/pages/account/store/orders/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "طلبات متاجري — شبكني" });
		const orders = useOrdersStore();
		const meta = computed(() => orders.merchantMeta);
		function firstItems(items) {
			if (!items || items.length === 0) return "—";
			const names = items.slice(0, 2).map((item) => item.product_name);
			const extra = items.length > 2 ? ` +${items.length - 2}` : "";
			return `${names.join("، ")}${extra}`;
		}
		function isAwaitingDispatch(status) {
			return status === "pending_payment" || status === "paid";
		}
		async function load(page = 1) {
			try {
				await orders.fetchMerchantOrders(page);
			} catch {}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseBadge = BaseBadge_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-f5a4b0d9><div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800" data-v-f5a4b0d9><div class="d-flex align-center ga-3" data-v-f5a4b0d9><div class="shk-section-icon" data-v-f5a4b0d9>`);
			_push(ssrRenderComponent(VIcon, { size: "22" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`mdi-clipboard-text-outline`);
					else return [createTextVNode("mdi-clipboard-text-outline")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div data-v-f5a4b0d9><div class="text-h6 font-weight-bold" data-v-f5a4b0d9>طلباتي (المتاجر)</div><p class="text-body-2 text-slate-600 mb-0" data-v-f5a4b0d9>الطلبات الواردة إلى متاجرك وحالاتها.</p></div></div></div>`);
			if (unref(orders).merchantLoading && !unref(orders).merchantOrders.length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(orders).merchantError && !unref(orders).merchantOrders.length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل الطلبات",
				description: unref(orders).merchantError,
				onRetry: ($event) => load()
			}, null, _parent));
			else if (!unref(orders).merchantOrders.length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-clipboard-text-outline",
				title: "لا توجد طلبات بعد",
				text: "عندما يطلب العملاء من متجرك ستظهر الطلبات هنا."
			}, null, _parent));
			else {
				_push(`<div data-v-f5a4b0d9>`);
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "mb-6 overflow-hidden",
					"data-aos": "fade-up"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VTable, { class: "shk-orders-table" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<thead data-v-f5a4b0d9${_scopeId}><tr data-v-f5a4b0d9${_scopeId}><th class="text-right" data-v-f5a4b0d9${_scopeId}>المتجر</th><th class="text-right" data-v-f5a4b0d9${_scopeId}>رقم الطلب</th><th class="text-right" data-v-f5a4b0d9${_scopeId}>المنتجات</th><th class="text-right" data-v-f5a4b0d9${_scopeId}>الإجمالي</th><th class="text-right" data-v-f5a4b0d9${_scopeId}>الحالة</th><th class="text-right text-nowrap" data-v-f5a4b0d9${_scopeId}>التاريخ</th><th class="text-left text-nowrap" style="${ssrRenderStyle({ "width": "1%" })}" data-v-f5a4b0d9${_scopeId}>إجراءات</th></tr></thead><tbody data-v-f5a4b0d9${_scopeId}><!--[-->`);
									ssrRenderList(unref(orders).merchantOrders, (sub) => {
										_push(`<tr data-v-f5a4b0d9${_scopeId}><td data-v-f5a4b0d9${_scopeId}>`);
										_push(ssrRenderComponent(_component_NuxtLink, {
											to: sub.store ? `/stores/${sub.store.slug}` : "#",
											class: "store-name font-weight-bold text-decoration-none"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(sub.store?.name ?? "متجر")}`);
												else return [createTextVNode(toDisplayString(sub.store?.name ?? "متجر"), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</td><td data-v-f5a4b0d9${_scopeId}>`);
										_push(ssrRenderComponent(_component_NuxtLink, {
											to: `/account/store/orders/${sub.id}`,
											class: "order-number text-decoration-none",
											dir: "ltr"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` #${ssrInterpolate(sub.public_id)}`);
												else return [createTextVNode(" #" + toDisplayString(sub.public_id), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</td><td class="text-body-2 text-slate-600" data-v-f5a4b0d9${_scopeId}>`);
										if ((sub.items?.length ?? 0) > 0) _push(`<span data-v-f5a4b0d9${_scopeId}>${ssrInterpolate(firstItems(sub.items))}</span>`);
										else _push(`<span data-v-f5a4b0d9${_scopeId}>—</span>`);
										_push(`</td><td class="text-body-1 font-weight-bold text-primary text-nowrap" data-v-f5a4b0d9${_scopeId}>${ssrInterpolate(unref(displayPrice)(sub.total, sub.currency))}</td><td data-v-f5a4b0d9${_scopeId}><div class="d-flex align-center ga-2" data-v-f5a4b0d9${_scopeId}>`);
										_push(ssrRenderComponent(_component_BaseBadge, {
											label: unref(orderStatusLabel)(sub.status),
											color: unref(orderStatusColor)(sub.status),
											size: "small"
										}, null, _parent, _scopeId));
										if (isAwaitingDispatch(sub.status)) _push(`<span class="text-caption text-warning" data-v-f5a4b0d9${_scopeId}>بانتظار التجهيز</span>`);
										else _push(`<!---->`);
										_push(`</div></td><td class="text-caption text-slate-600 text-nowrap" data-v-f5a4b0d9${_scopeId}>${ssrInterpolate(unref(formatOrderDate)(sub.created_at))}</td><td class="text-left" data-v-f5a4b0d9${_scopeId}>`);
										_push(ssrRenderComponent(VBtn, {
											to: `/account/store/orders/${sub.id}`,
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-eye-outline"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` تفاصيل `);
												else return [createTextVNode(" تفاصيل ")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</td></tr>`);
									});
									_push(`<!--]--></tbody>`);
								} else return [createVNode("thead", null, [createVNode("tr", null, [
									createVNode("th", { class: "text-right" }, "المتجر"),
									createVNode("th", { class: "text-right" }, "رقم الطلب"),
									createVNode("th", { class: "text-right" }, "المنتجات"),
									createVNode("th", { class: "text-right" }, "الإجمالي"),
									createVNode("th", { class: "text-right" }, "الحالة"),
									createVNode("th", { class: "text-right text-nowrap" }, "التاريخ"),
									createVNode("th", {
										class: "text-left text-nowrap",
										style: { "width": "1%" }
									}, "إجراءات")
								])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(orders).merchantOrders, (sub) => {
									return openBlock(), createBlock("tr", { key: sub.id }, [
										createVNode("td", null, [createVNode(_component_NuxtLink, {
											to: sub.store ? `/stores/${sub.store.slug}` : "#",
											class: "store-name font-weight-bold text-decoration-none"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(sub.store?.name ?? "متجر"), 1)]),
											_: 2
										}, 1032, ["to"])]),
										createVNode("td", null, [createVNode(_component_NuxtLink, {
											to: `/account/store/orders/${sub.id}`,
											class: "order-number text-decoration-none",
											dir: "ltr"
										}, {
											default: withCtx(() => [createTextVNode(" #" + toDisplayString(sub.public_id), 1)]),
											_: 2
										}, 1032, ["to"])]),
										createVNode("td", { class: "text-body-2 text-slate-600" }, [(sub.items?.length ?? 0) > 0 ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(firstItems(sub.items)), 1)) : (openBlock(), createBlock("span", { key: 1 }, "—"))]),
										createVNode("td", { class: "text-body-1 font-weight-bold text-primary text-nowrap" }, toDisplayString(unref(displayPrice)(sub.total, sub.currency)), 1),
										createVNode("td", null, [createVNode("div", { class: "d-flex align-center ga-2" }, [createVNode(_component_BaseBadge, {
											label: unref(orderStatusLabel)(sub.status),
											color: unref(orderStatusColor)(sub.status),
											size: "small"
										}, null, 8, ["label", "color"]), isAwaitingDispatch(sub.status) ? (openBlock(), createBlock("span", {
											key: 0,
											class: "text-caption text-warning"
										}, "بانتظار التجهيز")) : createCommentVNode("", true)])]),
										createVNode("td", { class: "text-caption text-slate-600 text-nowrap" }, toDisplayString(unref(formatOrderDate)(sub.created_at)), 1),
										createVNode("td", { class: "text-left" }, [createVNode(VBtn, {
											to: `/account/store/orders/${sub.id}`,
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-eye-outline"
										}, {
											default: withCtx(() => [createTextVNode(" تفاصيل ")]),
											_: 1
										}, 8, ["to"])])
									]);
								}), 128))])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VTable, { class: "shk-orders-table" }, {
							default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
								createVNode("th", { class: "text-right" }, "المتجر"),
								createVNode("th", { class: "text-right" }, "رقم الطلب"),
								createVNode("th", { class: "text-right" }, "المنتجات"),
								createVNode("th", { class: "text-right" }, "الإجمالي"),
								createVNode("th", { class: "text-right" }, "الحالة"),
								createVNode("th", { class: "text-right text-nowrap" }, "التاريخ"),
								createVNode("th", {
									class: "text-left text-nowrap",
									style: { "width": "1%" }
								}, "إجراءات")
							])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(orders).merchantOrders, (sub) => {
								return openBlock(), createBlock("tr", { key: sub.id }, [
									createVNode("td", null, [createVNode(_component_NuxtLink, {
										to: sub.store ? `/stores/${sub.store.slug}` : "#",
										class: "store-name font-weight-bold text-decoration-none"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(sub.store?.name ?? "متجر"), 1)]),
										_: 2
									}, 1032, ["to"])]),
									createVNode("td", null, [createVNode(_component_NuxtLink, {
										to: `/account/store/orders/${sub.id}`,
										class: "order-number text-decoration-none",
										dir: "ltr"
									}, {
										default: withCtx(() => [createTextVNode(" #" + toDisplayString(sub.public_id), 1)]),
										_: 2
									}, 1032, ["to"])]),
									createVNode("td", { class: "text-body-2 text-slate-600" }, [(sub.items?.length ?? 0) > 0 ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(firstItems(sub.items)), 1)) : (openBlock(), createBlock("span", { key: 1 }, "—"))]),
									createVNode("td", { class: "text-body-1 font-weight-bold text-primary text-nowrap" }, toDisplayString(unref(displayPrice)(sub.total, sub.currency)), 1),
									createVNode("td", null, [createVNode("div", { class: "d-flex align-center ga-2" }, [createVNode(_component_BaseBadge, {
										label: unref(orderStatusLabel)(sub.status),
										color: unref(orderStatusColor)(sub.status),
										size: "small"
									}, null, 8, ["label", "color"]), isAwaitingDispatch(sub.status) ? (openBlock(), createBlock("span", {
										key: 0,
										class: "text-caption text-warning"
									}, "بانتظار التجهيز")) : createCommentVNode("", true)])]),
									createVNode("td", { class: "text-caption text-slate-600 text-nowrap" }, toDisplayString(unref(formatOrderDate)(sub.created_at)), 1),
									createVNode("td", { class: "text-left" }, [createVNode(VBtn, {
										to: `/account/store/orders/${sub.id}`,
										variant: "tonal",
										size: "small",
										"prepend-icon": "mdi-eye-outline"
									}, {
										default: withCtx(() => [createTextVNode(" تفاصيل ")]),
										_: 1
									}, 8, ["to"])])
								]);
							}), 128))])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				if (unref(meta) && unref(meta).last_page > 1) {
					_push(`<div class="d-flex justify-center mt-6" data-v-f5a4b0d9>`);
					_push(ssrRenderComponent(VPagination, {
						"model-value": unref(meta).current_page,
						length: unref(meta).last_page,
						rounded: "",
						"onUpdate:modelValue": ($event) => load(Number($event))
					}, null, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/store/orders/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/orders/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var orders_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f5a4b0d9"]]);

export { orders_default as default };
//# sourceMappingURL=orders-DH7Zwpdw.mjs.map
