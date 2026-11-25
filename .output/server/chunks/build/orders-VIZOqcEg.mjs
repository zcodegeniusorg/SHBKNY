import { u as useHead$1, b as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { f as formatOrderDate, c as paymentMethodLabel, o as orderStatusColor, b as orderStatusLabel } from './orders-CdgmGvr8.mjs';
import { u as useOrdersStore } from './orders-4MDloEBB.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { defineComponent, computed, unref, withCtx, createVNode, toDisplayString, createTextVNode, useSSRContext } from 'vue';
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
import './ripple-CvOu6p4v.mjs';
import './intersect-CAzPcS77.mjs';
import './reveal-CFjm-CMq.mjs';
import './VBadge-D78xtx_J.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './density-DwNrJ-q5.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './BaseButton-D2kebudy.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';
import './http-CY3k4che.mjs';

//#region app/pages/account/orders/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "طلباتي — شبكني" });
		const router = useRouter();
		const ordersStore = useOrdersStore();
		const meta = computed(() => ordersStore.customerMeta);
		async function load(page = 1) {
			try {
				await ordersStore.fetchCustomerOrders(page);
			} catch {}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseBadge = BaseBadge_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-48979944><div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down" data-aos-duration="800" data-v-48979944><div data-v-48979944><h1 class="text-h5 font-weight-bold text-ink mb-1" data-v-48979944>طلباتي</h1><p class="text-body-2 text-slate-600 mb-0" data-v-48979944>متابعة طلباتك وحالاتها لدى كل متجر.</p></div></div>`);
			if (unref(ordersStore).customerLoading && !unref(ordersStore).customerOrders.length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(ordersStore).customerError && !unref(ordersStore).customerOrders.length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل الطلبات",
				description: unref(ordersStore).customerError,
				onRetry: ($event) => load()
			}, null, _parent));
			else if (!unref(ordersStore).customerOrders.length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-package-variant-closed-remove",
				title: "لا توجد طلبات بعد",
				text: "عندما تُكمل أول طلب ستظهر طلباتك هنا.",
				"action-text": "تصفّح المتاجر",
				onAction: ($event) => unref(router).push("/stores")
			}, null, _parent));
			else {
				_push(`<div class="orders-list" data-v-48979944><!--[-->`);
				ssrRenderList(unref(ordersStore).customerOrders, (order, index) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: order.id,
						class: "order-row",
						"data-aos": "fade-up",
						"data-aos-delay": index % 10 * 100
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(_component_NuxtLink, {
								to: `/account/orders/${order.id}`,
								class: "order-link text-decoration-none"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="order-main" data-v-48979944${_scopeId}><div data-v-48979944${_scopeId}><div class="order-number font-weight-bold" dir="ltr" data-v-48979944${_scopeId}>${ssrInterpolate(order.order_number)}</div><div class="text-caption text-slate-500 mt-1" data-v-48979944${_scopeId}>${ssrInterpolate(unref(formatOrderDate)(order.created_at))}</div></div><div class="order-totals" data-v-48979944${_scopeId}><div class="text-subtitle-1 font-weight-bold text-primary" data-v-48979944${_scopeId}>${ssrInterpolate(unref(displayPrice)(order.total, order.currency))}</div><div class="text-caption text-slate-500" data-v-48979944${_scopeId}>${ssrInterpolate(unref(paymentMethodLabel)(order.payment_method))} • ${ssrInterpolate(order.sub_orders?.length ?? 1)} متجر </div></div></div><div class="order-footer" data-v-48979944${_scopeId}>`);
										_push(ssrRenderComponent(_component_BaseBadge, {
											label: unref(orderStatusLabel)(order.status),
											color: unref(orderStatusColor)(order.status),
											size: "small"
										}, null, _parent, _scopeId));
										_push(`<span class="text-caption text-slate-600 ms-auto d-flex align-center" data-v-48979944${_scopeId}>`);
										_push(ssrRenderComponent(VIcon, {
											icon: "mdi-chevron-left",
											size: "16"
										}, null, _parent, _scopeId));
										_push(` عرض التفاصيل </span></div>`);
									} else return [createVNode("div", { class: "order-main" }, [createVNode("div", null, [createVNode("div", {
										class: "order-number font-weight-bold",
										dir: "ltr"
									}, toDisplayString(order.order_number), 1), createVNode("div", { class: "text-caption text-slate-500 mt-1" }, toDisplayString(unref(formatOrderDate)(order.created_at)), 1)]), createVNode("div", { class: "order-totals" }, [createVNode("div", { class: "text-subtitle-1 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(order.total, order.currency)), 1), createVNode("div", { class: "text-caption text-slate-500" }, toDisplayString(unref(paymentMethodLabel)(order.payment_method)) + " • " + toDisplayString(order.sub_orders?.length ?? 1) + " متجر ", 1)])]), createVNode("div", { class: "order-footer" }, [createVNode(_component_BaseBadge, {
										label: unref(orderStatusLabel)(order.status),
										color: unref(orderStatusColor)(order.status),
										size: "small"
									}, null, 8, ["label", "color"]), createVNode("span", { class: "text-caption text-slate-600 ms-auto d-flex align-center" }, [createVNode(VIcon, {
										icon: "mdi-chevron-left",
										size: "16"
									}), createTextVNode(" عرض التفاصيل ")])])];
								}),
								_: 2
							}, _parent, _scopeId));
							else return [createVNode(_component_NuxtLink, {
								to: `/account/orders/${order.id}`,
								class: "order-link text-decoration-none"
							}, {
								default: withCtx(() => [createVNode("div", { class: "order-main" }, [createVNode("div", null, [createVNode("div", {
									class: "order-number font-weight-bold",
									dir: "ltr"
								}, toDisplayString(order.order_number), 1), createVNode("div", { class: "text-caption text-slate-500 mt-1" }, toDisplayString(unref(formatOrderDate)(order.created_at)), 1)]), createVNode("div", { class: "order-totals" }, [createVNode("div", { class: "text-subtitle-1 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(order.total, order.currency)), 1), createVNode("div", { class: "text-caption text-slate-500" }, toDisplayString(unref(paymentMethodLabel)(order.payment_method)) + " • " + toDisplayString(order.sub_orders?.length ?? 1) + " متجر ", 1)])]), createVNode("div", { class: "order-footer" }, [createVNode(_component_BaseBadge, {
									label: unref(orderStatusLabel)(order.status),
									color: unref(orderStatusColor)(order.status),
									size: "small"
								}, null, 8, ["label", "color"]), createVNode("span", { class: "text-caption text-slate-600 ms-auto d-flex align-center" }, [createVNode(VIcon, {
									icon: "mdi-chevron-left",
									size: "16"
								}), createTextVNode(" عرض التفاصيل ")])])]),
								_: 2
							}, 1032, ["to"])];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]-->`);
				if (unref(meta) && unref(meta).last_page > 1) {
					_push(`<div class="d-flex justify-center mt-6" data-v-48979944>`);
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
//#region app/pages/account/orders/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/orders/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var orders_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-48979944"]]);

export { orders_default as default };
//# sourceMappingURL=orders-VIZOqcEg.mjs.map
