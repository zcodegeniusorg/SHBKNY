import { u as useHead$1, a as useRoute, b as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VSpacer } from './VSpacer-BH1aQJW2.mjs';
import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { V as VCard, b as VCardTitle, a as VCardText, c as VCardActions } from './VCard-DcnrgeKe.mjs';
import { V as VDialog } from './VDialog-DKTNQXq5.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { o as orderStatusColor, b as orderStatusLabel, p as paymentStatusColor, c as paymentMethodLabel, d as paymentStatusLabel, f as formatOrderDate } from './orders-CdgmGvr8.mjs';
import { V as VTextarea } from './VTextarea--gOFALk3.mjs';
import { u as useBillingStore } from './billing-CrboyeLD.mjs';
import { O as OrderStatusTimeline_default } from './OrderStatusTimeline-7wO6XaFX.mjs';
import { v as variantAttributeLabel } from './variants-C6iBKaiN.mjs';
import { u as useOrdersStore } from './orders-4MDloEBB.mjs';
import { V as VRadioGroup, a as VRadio } from './VRadioGroup-C_RVZ2r9.mjs';
import { defineComponent, computed, ref, watch, unref, withCtx, createVNode, isRef, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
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
import './createSimpleFunctional-0YMUCo57.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './VChip-8qkSIbgE.mjs';
import './http-CY3k4che.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/pages/account/orders/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "تفاصيل الطلب — شبكني" });
		const route = useRoute();
		const router = useRouter();
		const ordersStore = useOrdersStore();
		const billing = useBillingStore();
		async function downloadInvoice(id, number) {
			await billing.downloadPdf(`/api/v1/account/invoices/${id}/pdf`, `${number}.pdf`);
		}
		const order = computed(() => ordersStore.customerDetail);
		const storeNames = computed(() => {
			const names = {};
			for (const sub of order.value?.sub_orders ?? []) if (sub.store) names[sub.id] = sub.store.name;
			return names;
		});
		const actionLoading = ref(false);
		const disputeDialog = ref(false);
		const disputeNote = ref("");
		const canCancel = computed(() => {
			if (order.value?.status !== "pending_payment") return false;
			const subs = order.value.sub_orders ?? [];
			return subs.length > 0 && subs.every((s) => s.status === "pending_payment" || s.status === "cancelled");
		});
		const canConfirmReceipt = computed(() => order.value?.status === "delivered");
		const canDispute = computed(() => order.value?.status === "delivered");
		const reorderLoading = ref(false);
		async function doReorder() {
			if (!order.value) return;
			reorderLoading.value = true;
			try {
				await ordersStore.reorderOrder(order.value.id);
				await router.push("/cart");
			} finally {
				reorderLoading.value = false;
			}
		}
		const canReturn = computed(() => order.value?.status === "delivered" || order.value?.status === "completed");
		const returnDialog = ref(false);
		const returnType = ref("return");
		const returnReason = ref("");
		const returnQtys = ref({});
		const returnLoading = ref(false);
		function openReturn() {
			returnQtys.value = {};
			for (const sub of order.value?.sub_orders ?? []) for (const it of sub.items ?? []) returnQtys.value[it.id] = 0;
			returnDialog.value = true;
		}
		async function submitReturn() {
			if (!order.value) return;
			returnLoading.value = true;
			try {
				for (const sub of order.value.sub_orders ?? []) {
					const items = (sub.items ?? []).map((it) => ({
						order_item_id: it.id,
						quantity: returnQtys.value[it.id] || 0
					})).filter((x) => x.quantity > 0);
					if (!items.length) continue;
					await billing.createReturn({
						order_id: order.value.id,
						sub_order_id: sub.id,
						type: returnType.value,
						reason: returnReason.value.trim() || null,
						items
					});
				}
				returnDialog.value = false;
				await router.push("/account/returns");
			} finally {
				returnLoading.value = false;
			}
		}
		async function perform(action) {
			if (!order.value || actionLoading.value) return;
			actionLoading.value = true;
			try {
				if (action === "cancel") await ordersStore.cancelOrder(order.value.id);
				else if (action === "complete") await ordersStore.completeOrder(order.value.id);
				else await ordersStore.disputeOrder(order.value.id, disputeNote.value.trim() || null);
				disputeDialog.value = false;
				disputeNote.value = "";
				await load();
			} catch (e) {} finally {
				actionLoading.value = false;
			}
		}
		function variantLabel(attributes) {
			if (attributes && Object.keys(attributes).length > 0) return Object.entries(attributes).map(([key, value]) => `${variantAttributeLabel(key)}: ${value}`).join(" — ");
			return "";
		}
		const shippingAddressText = computed(() => {
			const address = order.value?.shipping_address;
			if (!address) return "";
			return [
				address.address_line1,
				address.city,
				address.region,
				address.country
			].filter((part) => typeof part === "string" && part.length > 0).join("، ");
		});
		async function load() {
			try {
				await ordersStore.fetchCustomerOrder(String(route.params.id));
			} catch {}
		}
		watch(() => route.params.id, () => {
			if (route.name?.toString().startsWith("account-orders-")) load();
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseBadge = BaseBadge_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseCard = BaseCard_default;
			const _component_NuxtLink = NuxtLink;
			const _component_OrderStatusTimeline = OrderStatusTimeline_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-27b7a4cc><div class="d-flex align-center gap-3 mb-5" data-aos="fade-down" data-aos-duration="800" data-v-27b7a4cc>`);
			_push(ssrRenderComponent(VBtn, {
				icon: "",
				variant: "tonal",
				size: "small",
				"aria-label": "رجوع",
				onClick: ($event) => unref(router).push("/account/orders")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VIcon, { icon: "mdi-arrow-right" }, null, _parent, _scopeId));
					else return [createVNode(VIcon, { icon: "mdi-arrow-right" })];
				}),
				_: 1
			}, _parent));
			_push(`<div data-v-27b7a4cc><h1 class="text-h5 font-weight-bold text-ink mb-0" data-v-27b7a4cc> الطلب <span dir="ltr" data-v-27b7a4cc>${ssrInterpolate(unref(order)?.order_number ?? "")}</span></h1><p class="text-body-2 text-slate-600 mb-0" data-v-27b7a4cc>تفاصيل الطلب وحالته لدى كل متجر.</p></div></div>`);
			if (unref(ordersStore).detailLoading && !unref(order)) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 6
			}, null, _parent));
			else if (unref(ordersStore).detailError && !unref(order)) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر فتح الطلب",
				description: unref(ordersStore).detailError,
				onRetry: ($event) => load()
			}, null, _parent));
			else if (unref(order)) {
				_push(`<!--[--><div class="mb-4 d-flex flex-wrap gap-2 align-center" data-v-27b7a4cc>`);
				_push(ssrRenderComponent(_component_BaseBadge, {
					label: unref(orderStatusLabel)(unref(order).status),
					color: unref(orderStatusColor)(unref(order).status)
				}, null, _parent));
				_push(ssrRenderComponent(_component_BaseBadge, {
					label: `${unref(paymentMethodLabel)(unref(order).payment_method)} • ${unref(paymentStatusLabel)(unref(order).payment_status)}`,
					color: unref(paymentStatusColor)(unref(order).payment_status)
				}, null, _parent));
				if (unref(order).paid_at) _push(ssrRenderComponent(_component_BaseBadge, {
					label: `تم الدفع: ${unref(formatOrderDate)(unref(order).paid_at)}`,
					color: "success",
					size: "small"
				}, null, _parent));
				else _push(`<!---->`);
				_push(`</div>`);
				if ((unref(canCancel) || unref(canConfirmReceipt) || unref(canDispute)) && !unref(actionLoading)) {
					_push(`<div class="d-flex flex-wrap gap-2 mb-4" data-v-27b7a4cc>`);
					if (unref(canCancel)) _push(ssrRenderComponent(_component_BaseButton, {
						label: "إلغاء الطلب",
						variant: "outline",
						color: "error",
						onClick: ($event) => perform("cancel")
					}, null, _parent));
					else _push(`<!---->`);
					if (unref(canConfirmReceipt)) _push(ssrRenderComponent(_component_BaseButton, {
						label: "تأكيد الاستلام",
						variant: "soft",
						color: "success",
						onClick: ($event) => perform("complete")
					}, null, _parent));
					else _push(`<!---->`);
					if (unref(canDispute)) _push(ssrRenderComponent(_component_BaseButton, {
						label: "الإبلاغ عن مشكلة",
						variant: "outline",
						color: "warning",
						onClick: ($event) => disputeDialog.value = true
					}, null, _parent));
					else _push(`<!---->`);
					if (unref(canReturn)) _push(ssrRenderComponent(_component_BaseButton, {
						label: "طلب إرجاع/استبدال",
						variant: "outline",
						color: "primary",
						onClick: openReturn
					}, null, _parent));
					else _push(`<!---->`);
					_push(ssrRenderComponent(_component_BaseButton, {
						label: "إعادة الطلب",
						variant: "outline",
						color: "accent",
						loading: unref(reorderLoading),
						onClick: doReorder
					}, null, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(ssrRenderComponent(VDialog, {
					modelValue: unref(disputeDialog),
					"onUpdate:modelValue": ($event) => isRef(disputeDialog) ? disputeDialog.value = $event : null,
					"max-width": "480"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VCard, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`الإبلاغ عن مشكلة في الطلب`);
											else return [createTextVNode("الإبلاغ عن مشكلة في الطلب")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCardText, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<p class="text-body-2 text-slate-600 mb-3" data-v-27b7a4cc${_scopeId}> اشرح المشكلة ليتمكن المتجر من معالجتها. بعد الإبلاغ ينتقل الطلب إلى «نزاع». </p>`);
												_push(ssrRenderComponent(VTextarea, {
													modelValue: unref(disputeNote),
													"onUpdate:modelValue": ($event) => isRef(disputeNote) ? disputeNote.value = $event : null,
													rows: "3",
													variant: "outlined",
													density: "comfortable",
													"hide-details": ""
												}, null, _parent, _scopeId));
											} else return [createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " اشرح المشكلة ليتمكن المتجر من معالجتها. بعد الإبلاغ ينتقل الطلب إلى «نزاع». "), createVNode(VTextarea, {
												modelValue: unref(disputeNote),
												"onUpdate:modelValue": ($event) => isRef(disputeNote) ? disputeNote.value = $event : null,
												rows: "3",
												variant: "outlined",
												density: "comfortable",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCardActions, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(VSpacer, null, null, _parent, _scopeId));
												_push(ssrRenderComponent(VBtn, {
													variant: "text",
													onClick: ($event) => disputeDialog.value = false
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`إلغاء`);
														else return [createTextVNode("إلغاء")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(_component_BaseButton, {
													label: "إرسال البلاغ",
													color: "warning",
													loading: unref(actionLoading),
													onClick: ($event) => perform("dispute")
												}, null, _parent, _scopeId));
											} else return [
												createVNode(VSpacer),
												createVNode(VBtn, {
													variant: "text",
													onClick: ($event) => disputeDialog.value = false
												}, {
													default: withCtx(() => [createTextVNode("إلغاء")]),
													_: 1
												}, 8, ["onClick"]),
												createVNode(_component_BaseButton, {
													label: "إرسال البلاغ",
													color: "warning",
													loading: unref(actionLoading),
													onClick: ($event) => perform("dispute")
												}, null, 8, ["loading", "onClick"])
											];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
										default: withCtx(() => [createTextVNode("الإبلاغ عن مشكلة في الطلب")]),
										_: 1
									}),
									createVNode(VCardText, null, {
										default: withCtx(() => [createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " اشرح المشكلة ليتمكن المتجر من معالجتها. بعد الإبلاغ ينتقل الطلب إلى «نزاع». "), createVNode(VTextarea, {
											modelValue: unref(disputeNote),
											"onUpdate:modelValue": ($event) => isRef(disputeNote) ? disputeNote.value = $event : null,
											rows: "3",
											variant: "outlined",
											density: "comfortable",
											"hide-details": ""
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									}),
									createVNode(VCardActions, null, {
										default: withCtx(() => [
											createVNode(VSpacer),
											createVNode(VBtn, {
												variant: "text",
												onClick: ($event) => disputeDialog.value = false
											}, {
												default: withCtx(() => [createTextVNode("إلغاء")]),
												_: 1
											}, 8, ["onClick"]),
											createVNode(_component_BaseButton, {
												label: "إرسال البلاغ",
												color: "warning",
												loading: unref(actionLoading),
												onClick: ($event) => perform("dispute")
											}, null, 8, ["loading", "onClick"])
										]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VCard, null, {
							default: withCtx(() => [
								createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
									default: withCtx(() => [createTextVNode("الإبلاغ عن مشكلة في الطلب")]),
									_: 1
								}),
								createVNode(VCardText, null, {
									default: withCtx(() => [createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " اشرح المشكلة ليتمكن المتجر من معالجتها. بعد الإبلاغ ينتقل الطلب إلى «نزاع». "), createVNode(VTextarea, {
										modelValue: unref(disputeNote),
										"onUpdate:modelValue": ($event) => isRef(disputeNote) ? disputeNote.value = $event : null,
										rows: "3",
										variant: "outlined",
										density: "comfortable",
										"hide-details": ""
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									_: 1
								}),
								createVNode(VCardActions, null, {
									default: withCtx(() => [
										createVNode(VSpacer),
										createVNode(VBtn, {
											variant: "text",
											onClick: ($event) => disputeDialog.value = false
										}, {
											default: withCtx(() => [createTextVNode("إلغاء")]),
											_: 1
										}, 8, ["onClick"]),
										createVNode(_component_BaseButton, {
											label: "إرسال البلاغ",
											color: "warning",
											loading: unref(actionLoading),
											onClick: ($event) => perform("dispute")
										}, null, 8, ["loading", "onClick"])
									]),
									_: 1
								})
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				if (unref(order).shipping_address) {
					_push(`<div class="mb-4" data-v-27b7a4cc>`);
					_push(ssrRenderComponent(_component_BaseCard, {
						class: "pa-4",
						"data-aos": "fade-up"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<h2 class="text-subtitle-1 font-weight-bold text-ink mb-2" data-v-27b7a4cc${_scopeId}>عنوان التوصيل</h2><p class="text-body-2 text-slate-600 mb-0" data-v-27b7a4cc${_scopeId}>${ssrInterpolate(unref(shippingAddressText))}</p>`);
							else return [createVNode("h2", { class: "text-subtitle-1 font-weight-bold text-ink mb-2" }, "عنوان التوصيل"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, toDisplayString(unref(shippingAddressText)), 1)];
						}),
						_: 1
					}, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`<!--[-->`);
				ssrRenderList(unref(order).sub_orders ?? [], (sub, index) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: sub.id,
						class: "pa-5 mb-4",
						"data-aos": "fade-up",
						"data-aos-delay": index % 8 * 100
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between flex-wrap gap-2 mb-3" data-v-27b7a4cc${_scopeId}><div class="d-flex align-center ga-2" data-v-27b7a4cc${_scopeId}>`);
								_push(ssrRenderComponent(VIcon, {
									size: "18",
									color: "accent"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`mdi-storefront-outline`);
										else return [createTextVNode("mdi-storefront-outline")];
									}),
									_: 2
								}, _parent, _scopeId));
								if (sub.store) _push(ssrRenderComponent(_component_NuxtLink, {
									to: `/stores/${sub.store.slug}`,
									class: "text-subtitle-1 font-weight-bold text-ink text-decoration-none"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(sub.store.name)}`);
										else return [createTextVNode(toDisplayString(sub.store.name), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								else _push(`<span class="text-subtitle-1 font-weight-bold text-ink" data-v-27b7a4cc${_scopeId}>متجر</span>`);
								_push(`</div><div class="d-flex align-center ga-2" data-v-27b7a4cc${_scopeId}>`);
								_push(ssrRenderComponent(_component_BaseBadge, {
									label: unref(orderStatusLabel)(sub.status),
									color: unref(orderStatusColor)(sub.status),
									size: "small"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_BaseBadge, {
									label: unref(paymentStatusLabel)(sub.payment_status),
									color: unref(paymentStatusColor)(sub.payment_status),
									size: "small"
								}, null, _parent, _scopeId));
								if (sub.invoice) _push(ssrRenderComponent(_component_BaseButton, {
									label: "فاتورة",
									variant: "ghost",
									size: "small",
									onClick: ($event) => downloadInvoice(sub.invoice.id, sub.invoice.number)
								}, null, _parent, _scopeId));
								else _push(`<!---->`);
								_push(`</div></div>`);
								_push(ssrRenderComponent(VDivider, { class: "mb-3" }, null, _parent, _scopeId));
								_push(`<!--[-->`);
								ssrRenderList(sub.items ?? [], (item) => {
									_push(`<div class="item-row" data-v-27b7a4cc${_scopeId}><div class="item-name" data-v-27b7a4cc${_scopeId}><span class="font-weight-medium text-ink" data-v-27b7a4cc${_scopeId}>${ssrInterpolate(item.product_name)}</span>`);
									if (item.variant_attributes) _push(`<span class="text-caption text-slate-500 d-block" data-v-27b7a4cc${_scopeId}>${ssrInterpolate(variantLabel(item.variant_attributes))}</span>`);
									else _push(`<!---->`);
									_push(`</div><div class="item-price text-nowrap" data-v-27b7a4cc${_scopeId}>${ssrInterpolate(unref(displayPrice)(item.unit_price, item.currency))} × ${ssrInterpolate(item.quantity)} <span class="ms-2 font-weight-bold text-primary" data-v-27b7a4cc${_scopeId}>${ssrInterpolate(unref(displayPrice)(item.line_total, item.currency))}</span></div></div>`);
								});
								_push(`<!--]-->`);
								_push(ssrRenderComponent(VDivider, { class: "my-3" }, null, _parent, _scopeId));
								_push(`<div class="sub-totals" data-v-27b7a4cc${_scopeId}><div class="sub-row" data-v-27b7a4cc${_scopeId}><span data-v-27b7a4cc${_scopeId}>مجموع فرعي</span><span data-v-27b7a4cc${_scopeId}>${ssrInterpolate(unref(displayPrice)(sub.subtotal, sub.currency))}</span></div>`);
								if (sub.shipping_fee_minor > 0) _push(`<div class="sub-row" data-v-27b7a4cc${_scopeId}><span data-v-27b7a4cc${_scopeId}>الشحن</span><span data-v-27b7a4cc${_scopeId}>${ssrInterpolate(unref(displayPrice)(sub.shipping_fee, sub.currency))}</span></div>`);
								else _push(`<!---->`);
								_push(`<div class="sub-row sub-total-row" data-v-27b7a4cc${_scopeId}><span class="font-weight-bold" data-v-27b7a4cc${_scopeId}>إجمالي المتجر</span><span class="font-weight-bold text-primary" data-v-27b7a4cc${_scopeId}>${ssrInterpolate(unref(displayPrice)(sub.total, sub.currency))}</span></div></div>`);
								if (sub.notes) _push(`<div class="notes-box mt-3" data-v-27b7a4cc${_scopeId}><span class="text-caption font-weight-bold" data-v-27b7a4cc${_scopeId}>ملاحظات: </span><span class="text-caption text-slate-600" data-v-27b7a4cc${_scopeId}>${ssrInterpolate(sub.notes)}</span></div>`);
								else _push(`<!---->`);
							} else return [
								createVNode("div", { class: "d-flex align-center justify-space-between flex-wrap gap-2 mb-3" }, [createVNode("div", { class: "d-flex align-center ga-2" }, [createVNode(VIcon, {
									size: "18",
									color: "accent"
								}, {
									default: withCtx(() => [createTextVNode("mdi-storefront-outline")]),
									_: 1
								}), sub.store ? (openBlock(), createBlock(_component_NuxtLink, {
									key: 0,
									to: `/stores/${sub.store.slug}`,
									class: "text-subtitle-1 font-weight-bold text-ink text-decoration-none"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(sub.store.name), 1)]),
									_: 2
								}, 1032, ["to"])) : (openBlock(), createBlock("span", {
									key: 1,
									class: "text-subtitle-1 font-weight-bold text-ink"
								}, "متجر"))]), createVNode("div", { class: "d-flex align-center ga-2" }, [
									createVNode(_component_BaseBadge, {
										label: unref(orderStatusLabel)(sub.status),
										color: unref(orderStatusColor)(sub.status),
										size: "small"
									}, null, 8, ["label", "color"]),
									createVNode(_component_BaseBadge, {
										label: unref(paymentStatusLabel)(sub.payment_status),
										color: unref(paymentStatusColor)(sub.payment_status),
										size: "small"
									}, null, 8, ["label", "color"]),
									sub.invoice ? (openBlock(), createBlock(_component_BaseButton, {
										key: 0,
										label: "فاتورة",
										variant: "ghost",
										size: "small",
										onClick: ($event) => downloadInvoice(sub.invoice.id, sub.invoice.number)
									}, null, 8, ["onClick"])) : createCommentVNode("", true)
								])]),
								createVNode(VDivider, { class: "mb-3" }),
								(openBlock(true), createBlock(Fragment, null, renderList(sub.items ?? [], (item) => {
									return openBlock(), createBlock("div", {
										key: item.id,
										class: "item-row"
									}, [createVNode("div", { class: "item-name" }, [createVNode("span", { class: "font-weight-medium text-ink" }, toDisplayString(item.product_name), 1), item.variant_attributes ? (openBlock(), createBlock("span", {
										key: 0,
										class: "text-caption text-slate-500 d-block"
									}, toDisplayString(variantLabel(item.variant_attributes)), 1)) : createCommentVNode("", true)]), createVNode("div", { class: "item-price text-nowrap" }, [createTextVNode(toDisplayString(unref(displayPrice)(item.unit_price, item.currency)) + " × " + toDisplayString(item.quantity) + " ", 1), createVNode("span", { class: "ms-2 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(item.line_total, item.currency)), 1)])]);
								}), 128)),
								createVNode(VDivider, { class: "my-3" }),
								createVNode("div", { class: "sub-totals" }, [
									createVNode("div", { class: "sub-row" }, [createVNode("span", null, "مجموع فرعي"), createVNode("span", null, toDisplayString(unref(displayPrice)(sub.subtotal, sub.currency)), 1)]),
									sub.shipping_fee_minor > 0 ? (openBlock(), createBlock("div", {
										key: 0,
										class: "sub-row"
									}, [createVNode("span", null, "الشحن"), createVNode("span", null, toDisplayString(unref(displayPrice)(sub.shipping_fee, sub.currency)), 1)])) : createCommentVNode("", true),
									createVNode("div", { class: "sub-row sub-total-row" }, [createVNode("span", { class: "font-weight-bold" }, "إجمالي المتجر"), createVNode("span", { class: "font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(sub.total, sub.currency)), 1)])
								]),
								sub.notes ? (openBlock(), createBlock("div", {
									key: 0,
									class: "notes-box mt-3"
								}, [createVNode("span", { class: "text-caption font-weight-bold" }, "ملاحظات: "), createVNode("span", { class: "text-caption text-slate-600" }, toDisplayString(sub.notes), 1)])) : createCommentVNode("", true)
							];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]-->`);
				_push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 summary-card" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<h2 class="text-subtitle-1 font-weight-bold text-ink mb-3" data-v-27b7a4cc${_scopeId}>ملخص الطلب الكلي</h2><div class="sub-row" data-v-27b7a4cc${_scopeId}><span data-v-27b7a4cc${_scopeId}>مجموع فرعي</span><span data-v-27b7a4cc${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(order).subtotal, unref(order).currency))}</span></div>`);
							if (unref(order).shipping_fee_minor > 0) _push(`<div class="sub-row" data-v-27b7a4cc${_scopeId}><span data-v-27b7a4cc${_scopeId}>الشحن</span><span data-v-27b7a4cc${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(order).shipping_fee, unref(order).currency))}</span></div>`);
							else _push(`<!---->`);
							if (unref(order).discount_minor > 0) _push(`<div class="sub-row" data-v-27b7a4cc${_scopeId}><span data-v-27b7a4cc${_scopeId}>الخصم</span><span data-v-27b7a4cc${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(order).discount, unref(order).currency))}</span></div>`);
							else _push(`<!---->`);
							_push(ssrRenderComponent(VDivider, { class: "my-3" }, null, _parent, _scopeId));
							_push(`<div class="sub-row sub-total-row" data-v-27b7a4cc${_scopeId}><span class="font-weight-bold" data-v-27b7a4cc${_scopeId}>الإجمالي النهائي</span><span class="text-h6 font-weight-bold text-primary" data-v-27b7a4cc${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(order).total, unref(order).currency))}</span></div>`);
						} else return [
							createVNode("h2", { class: "text-subtitle-1 font-weight-bold text-ink mb-3" }, "ملخص الطلب الكلي"),
							createVNode("div", { class: "sub-row" }, [createVNode("span", null, "مجموع فرعي"), createVNode("span", null, toDisplayString(unref(displayPrice)(unref(order).subtotal, unref(order).currency)), 1)]),
							unref(order).shipping_fee_minor > 0 ? (openBlock(), createBlock("div", {
								key: 0,
								class: "sub-row"
							}, [createVNode("span", null, "الشحن"), createVNode("span", null, toDisplayString(unref(displayPrice)(unref(order).shipping_fee, unref(order).currency)), 1)])) : createCommentVNode("", true),
							unref(order).discount_minor > 0 ? (openBlock(), createBlock("div", {
								key: 1,
								class: "sub-row"
							}, [createVNode("span", null, "الخصم"), createVNode("span", null, toDisplayString(unref(displayPrice)(unref(order).discount, unref(order).currency)), 1)])) : createCommentVNode("", true),
							createVNode(VDivider, { class: "my-3" }),
							createVNode("div", { class: "sub-row sub-total-row" }, [createVNode("span", { class: "font-weight-bold" }, "الإجمالي النهائي"), createVNode("span", { class: "text-h6 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(order).total, unref(order).currency)), 1)])
						];
					}),
					_: 1
				}, _parent));
				if (unref(order).status_history?.length) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 mt-4" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<h2 class="text-subtitle-1 font-weight-bold text-ink mb-3" data-v-27b7a4cc${_scopeId}>سجل حالة الطلب</h2>`);
							_push(ssrRenderComponent(_component_OrderStatusTimeline, {
								entries: unref(order).status_history,
								"store-names": unref(storeNames)
							}, null, _parent, _scopeId));
						} else return [createVNode("h2", { class: "text-subtitle-1 font-weight-bold text-ink mb-3" }, "سجل حالة الطلب"), createVNode(_component_OrderStatusTimeline, {
							entries: unref(order).status_history,
							"store-names": unref(storeNames)
						}, null, 8, ["entries", "store-names"])];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(ssrRenderComponent(VDialog, {
				modelValue: unref(returnDialog),
				"onUpdate:modelValue": ($event) => isRef(returnDialog) ? returnDialog.value = $event : null,
				"max-width": "560"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VCard, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`طلب إرجاع/استبدال`);
										else return [createTextVNode("طلب إرجاع/استبدال")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VCardText, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VRadioGroup, {
												modelValue: unref(returnType),
												"onUpdate:modelValue": ($event) => isRef(returnType) ? returnType.value = $event : null,
												inline: "",
												class: "mb-3"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(VRadio, {
															value: "return",
															label: "إرجاع (استرداد)"
														}, null, _parent, _scopeId));
														_push(ssrRenderComponent(VRadio, {
															value: "exchange",
															label: "استبدال (رصيد متجر)"
														}, null, _parent, _scopeId));
													} else return [createVNode(VRadio, {
														value: "return",
														label: "إرجاع (استرداد)"
													}), createVNode(VRadio, {
														value: "exchange",
														label: "استبدال (رصيد متجر)"
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(`<!--[-->`);
											ssrRenderList(unref(order)?.sub_orders ?? [], (sub) => {
												_push(`<div class="mb-3" data-v-27b7a4cc${_scopeId}><div class="font-weight-bold mb-1" data-v-27b7a4cc${_scopeId}>${ssrInterpolate(sub.store?.name ?? "متجر")}</div><!--[-->`);
												ssrRenderList(sub.items ?? [], (it) => {
													_push(`<div class="d-flex align-center gap-2 mb-1" data-v-27b7a4cc${_scopeId}><span class="flex-grow-1 text-body-2" data-v-27b7a4cc${_scopeId}>${ssrInterpolate(it.product_name)}</span>`);
													_push(ssrRenderComponent(VTextField, {
														modelValue: unref(returnQtys)[it.id],
														"onUpdate:modelValue": ($event) => unref(returnQtys)[it.id] = $event,
														modelModifiers: { number: true },
														type: "number",
														density: "compact",
														variant: "outlined",
														style: { "max-width": "90px" },
														min: 0,
														max: it.quantity,
														"hide-details": ""
													}, null, _parent, _scopeId));
													_push(`<span class="text-caption text-slate-500" data-v-27b7a4cc${_scopeId}>/ ${ssrInterpolate(it.quantity)}</span></div>`);
												});
												_push(`<!--]--></div>`);
											});
											_push(`<!--]-->`);
											_push(ssrRenderComponent(VTextarea, {
												modelValue: unref(returnReason),
												"onUpdate:modelValue": ($event) => isRef(returnReason) ? returnReason.value = $event : null,
												rows: "2",
												variant: "outlined",
												density: "comfortable",
												placeholder: "سبب الإرجاع (اختياري)",
												"hide-details": "",
												class: "mt-2"
											}, null, _parent, _scopeId));
										} else return [
											createVNode(VRadioGroup, {
												modelValue: unref(returnType),
												"onUpdate:modelValue": ($event) => isRef(returnType) ? returnType.value = $event : null,
												inline: "",
												class: "mb-3"
											}, {
												default: withCtx(() => [createVNode(VRadio, {
													value: "return",
													label: "إرجاع (استرداد)"
												}), createVNode(VRadio, {
													value: "exchange",
													label: "استبدال (رصيد متجر)"
												})]),
												_: 1
											}, 8, ["modelValue", "onUpdate:modelValue"]),
											(openBlock(true), createBlock(Fragment, null, renderList(unref(order)?.sub_orders ?? [], (sub) => {
												return openBlock(), createBlock("div", {
													key: sub.id,
													class: "mb-3"
												}, [createVNode("div", { class: "font-weight-bold mb-1" }, toDisplayString(sub.store?.name ?? "متجر"), 1), (openBlock(true), createBlock(Fragment, null, renderList(sub.items ?? [], (it) => {
													return openBlock(), createBlock("div", {
														key: it.id,
														class: "d-flex align-center gap-2 mb-1"
													}, [
														createVNode("span", { class: "flex-grow-1 text-body-2" }, toDisplayString(it.product_name), 1),
														createVNode(VTextField, {
															modelValue: unref(returnQtys)[it.id],
															"onUpdate:modelValue": ($event) => unref(returnQtys)[it.id] = $event,
															modelModifiers: { number: true },
															type: "number",
															density: "compact",
															variant: "outlined",
															style: { "max-width": "90px" },
															min: 0,
															max: it.quantity,
															"hide-details": ""
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"max"
														]),
														createVNode("span", { class: "text-caption text-slate-500" }, "/ " + toDisplayString(it.quantity), 1)
													]);
												}), 128))]);
											}), 128)),
											createVNode(VTextarea, {
												modelValue: unref(returnReason),
												"onUpdate:modelValue": ($event) => isRef(returnReason) ? returnReason.value = $event : null,
												rows: "2",
												variant: "outlined",
												density: "comfortable",
												placeholder: "سبب الإرجاع (اختياري)",
												"hide-details": "",
												class: "mt-2"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])
										];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VCardActions, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VSpacer, null, null, _parent, _scopeId));
											_push(ssrRenderComponent(VBtn, {
												variant: "text",
												onClick: ($event) => returnDialog.value = false
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`إلغاء`);
													else return [createTextVNode("إلغاء")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(_component_BaseButton, {
												label: "إرسال",
												color: "primary",
												loading: unref(returnLoading),
												onClick: submitReturn
											}, null, _parent, _scopeId));
										} else return [
											createVNode(VSpacer),
											createVNode(VBtn, {
												variant: "text",
												onClick: ($event) => returnDialog.value = false
											}, {
												default: withCtx(() => [createTextVNode("إلغاء")]),
												_: 1
											}, 8, ["onClick"]),
											createVNode(_component_BaseButton, {
												label: "إرسال",
												color: "primary",
												loading: unref(returnLoading),
												onClick: submitReturn
											}, null, 8, ["loading"])
										];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
									default: withCtx(() => [createTextVNode("طلب إرجاع/استبدال")]),
									_: 1
								}),
								createVNode(VCardText, null, {
									default: withCtx(() => [
										createVNode(VRadioGroup, {
											modelValue: unref(returnType),
											"onUpdate:modelValue": ($event) => isRef(returnType) ? returnType.value = $event : null,
											inline: "",
											class: "mb-3"
										}, {
											default: withCtx(() => [createVNode(VRadio, {
												value: "return",
												label: "إرجاع (استرداد)"
											}), createVNode(VRadio, {
												value: "exchange",
												label: "استبدال (رصيد متجر)"
											})]),
											_: 1
										}, 8, ["modelValue", "onUpdate:modelValue"]),
										(openBlock(true), createBlock(Fragment, null, renderList(unref(order)?.sub_orders ?? [], (sub) => {
											return openBlock(), createBlock("div", {
												key: sub.id,
												class: "mb-3"
											}, [createVNode("div", { class: "font-weight-bold mb-1" }, toDisplayString(sub.store?.name ?? "متجر"), 1), (openBlock(true), createBlock(Fragment, null, renderList(sub.items ?? [], (it) => {
												return openBlock(), createBlock("div", {
													key: it.id,
													class: "d-flex align-center gap-2 mb-1"
												}, [
													createVNode("span", { class: "flex-grow-1 text-body-2" }, toDisplayString(it.product_name), 1),
													createVNode(VTextField, {
														modelValue: unref(returnQtys)[it.id],
														"onUpdate:modelValue": ($event) => unref(returnQtys)[it.id] = $event,
														modelModifiers: { number: true },
														type: "number",
														density: "compact",
														variant: "outlined",
														style: { "max-width": "90px" },
														min: 0,
														max: it.quantity,
														"hide-details": ""
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"max"
													]),
													createVNode("span", { class: "text-caption text-slate-500" }, "/ " + toDisplayString(it.quantity), 1)
												]);
											}), 128))]);
										}), 128)),
										createVNode(VTextarea, {
											modelValue: unref(returnReason),
											"onUpdate:modelValue": ($event) => isRef(returnReason) ? returnReason.value = $event : null,
											rows: "2",
											variant: "outlined",
											density: "comfortable",
											placeholder: "سبب الإرجاع (اختياري)",
											"hide-details": "",
											class: "mt-2"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])
									]),
									_: 1
								}),
								createVNode(VCardActions, null, {
									default: withCtx(() => [
										createVNode(VSpacer),
										createVNode(VBtn, {
											variant: "text",
											onClick: ($event) => returnDialog.value = false
										}, {
											default: withCtx(() => [createTextVNode("إلغاء")]),
											_: 1
										}, 8, ["onClick"]),
										createVNode(_component_BaseButton, {
											label: "إرسال",
											color: "primary",
											loading: unref(returnLoading),
											onClick: submitReturn
										}, null, 8, ["loading"])
									]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VCard, null, {
						default: withCtx(() => [
							createVNode(VCardTitle, { class: "text-subtitle-1 font-weight-bold" }, {
								default: withCtx(() => [createTextVNode("طلب إرجاع/استبدال")]),
								_: 1
							}),
							createVNode(VCardText, null, {
								default: withCtx(() => [
									createVNode(VRadioGroup, {
										modelValue: unref(returnType),
										"onUpdate:modelValue": ($event) => isRef(returnType) ? returnType.value = $event : null,
										inline: "",
										class: "mb-3"
									}, {
										default: withCtx(() => [createVNode(VRadio, {
											value: "return",
											label: "إرجاع (استرداد)"
										}), createVNode(VRadio, {
											value: "exchange",
											label: "استبدال (رصيد متجر)"
										})]),
										_: 1
									}, 8, ["modelValue", "onUpdate:modelValue"]),
									(openBlock(true), createBlock(Fragment, null, renderList(unref(order)?.sub_orders ?? [], (sub) => {
										return openBlock(), createBlock("div", {
											key: sub.id,
											class: "mb-3"
										}, [createVNode("div", { class: "font-weight-bold mb-1" }, toDisplayString(sub.store?.name ?? "متجر"), 1), (openBlock(true), createBlock(Fragment, null, renderList(sub.items ?? [], (it) => {
											return openBlock(), createBlock("div", {
												key: it.id,
												class: "d-flex align-center gap-2 mb-1"
											}, [
												createVNode("span", { class: "flex-grow-1 text-body-2" }, toDisplayString(it.product_name), 1),
												createVNode(VTextField, {
													modelValue: unref(returnQtys)[it.id],
													"onUpdate:modelValue": ($event) => unref(returnQtys)[it.id] = $event,
													modelModifiers: { number: true },
													type: "number",
													density: "compact",
													variant: "outlined",
													style: { "max-width": "90px" },
													min: 0,
													max: it.quantity,
													"hide-details": ""
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"max"
												]),
												createVNode("span", { class: "text-caption text-slate-500" }, "/ " + toDisplayString(it.quantity), 1)
											]);
										}), 128))]);
									}), 128)),
									createVNode(VTextarea, {
										modelValue: unref(returnReason),
										"onUpdate:modelValue": ($event) => isRef(returnReason) ? returnReason.value = $event : null,
										rows: "2",
										variant: "outlined",
										density: "comfortable",
										placeholder: "سبب الإرجاع (اختياري)",
										"hide-details": "",
										class: "mt-2"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])
								]),
								_: 1
							}),
							createVNode(VCardActions, null, {
								default: withCtx(() => [
									createVNode(VSpacer),
									createVNode(VBtn, {
										variant: "text",
										onClick: ($event) => returnDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("إلغاء")]),
										_: 1
									}, 8, ["onClick"]),
									createVNode(_component_BaseButton, {
										label: "إرسال",
										color: "primary",
										loading: unref(returnLoading),
										onClick: submitReturn
									}, null, 8, ["loading"])
								]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/orders/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/orders/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = /*#__PURE__*/ _plugin_vue_export_helper_default(_id__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-27b7a4cc"]]);

export { _id__default as default };
//# sourceMappingURL=_id_-DBxCwoRd.mjs.map
