import { u as useHead$1, b as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { V as VSelect } from './VSelect-u-UCs2f0.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { a as useCartStore } from './auth-xTqoD1xO.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { V as VCard, b as VCardTitle, a as VCardText, c as VCardActions } from './VCard-DcnrgeKe.mjs';
import { V as VDialog } from './VDialog-DKTNQXq5.mjs';
import { V as VAlert } from './VAlert-DfwXkw-b.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VBreadcrumbs, a as VBreadcrumbsItem } from './VBreadcrumbs-CNHpV8Q-.mjs';
import { V as VCheckbox } from './VCheckbox-BTrl3qNH.mjs';
import { u as useAccountStore } from './account-1sZ5XmU8.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { V as VTextarea } from './VTextarea--gOFALk3.mjs';
import { v as variantAttributeLabel } from './variants-C6iBKaiN.mjs';
import { V as VRadioGroup, a as VRadio } from './VRadioGroup-C_RVZ2r9.mjs';
import { C as CouponField_default } from './CouponField-CcCGMhpx.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, createTextVNode, createVNode, unref, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, isRef, withModifiers, useSSRContext } from 'vue';
import { storeToRefs, defineStore } from 'pinia';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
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
import 'fnv1a-64';
import 'object-identity';
import 'unhead/utils';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './VList-Cl9exoxr.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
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
import './VProgressCircular-BpY4aHkr.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseTextField-BKcQlV4m.mjs';

//#region app/stores/checkout.ts
/** مفتاح Idempotency جديد [2.5.1] — يحافظ على نفس المفتاح عند إعادة المحاولة حتى النجاح. */
function idempotencyKey() {
	return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `checkout-${Date.now()}-${Math.random().toString(36).slice(2, 14)}`;
}
var useCheckoutStore = defineStore("checkout", () => {
	const placing = ref(false);
	const placedOrder = ref(null);
	const error = ref("");
	let key = "";
	function beginCheckout() {
		key = idempotencyKey();
		placedOrder.value = null;
		error.value = "";
	}
	/** إنشاء الطلب [3.2] — يخزن تفاصيل المجموعات الفرعية لكل متجر. */
	async function place(payload) {
		placing.value = true;
		error.value = "";
		try {
			const res = await api("/api/v1/account/orders", {
				method: "POST",
				body: payload,
				headers: { "Idempotency-Key": key }
			});
			placedOrder.value = res.data;
			return res.data;
		} catch (e) {
			const err = mapFetchError(e);
			if (err.code === "insufficient_stock") error.value = "تغيّر المخزون أثناء المعالجة — راجع سلة التسوق وأعد المحاولة.";
			else if (err.code === "payment_failed") error.value = "تعذّر إتمام الدفع — تحقّق من رصيد المحفظة أو وسيلة الدفع وأعد المحاولة.";
			else error.value = err.message;
			throw e;
		} finally {
			placing.value = false;
		}
	}
	function reset() {
		key = "";
		placedOrder.value = null;
		error.value = "";
	}
	return {
		placing,
		placedOrder,
		error,
		beginCheckout,
		place,
		reset
	};
});
//#endregion
//#region app/pages/checkout.vue?vue&type=script&setup=true&lang.ts
var checkout_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "checkout",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "إتمام الطلب — شبكني" });
		const router = useRouter();
		const account = useAccountStore();
		const cartStore = useCartStore();
		const checkout = useCheckoutStore();
		const { addresses } = storeToRefs(account);
		const cartLoading = ref(true);
		const addressId = ref(null);
		const paymentMethod = ref("cod");
		const notes = ref("");
		const pointsToRedeem = ref(0);
		const loyaltyBalance = ref(0);
		const showAddressDialog = ref(false);
		const addrSaving = ref(false);
		const addrSaveError = ref("");
		const addressForm = ref(null);
		const newAddr = ref({
			name: "",
			phone: "",
			address_line1: "",
			city: "",
			label: "home",
			is_default: false
		});
		const canSubmit = computed(() => !!addressId.value && !checkout.placing);
		function variantLabel(attributes) {
			if (attributes && Object.keys(attributes).length > 0) return Object.entries(attributes).map(([key, value]) => `${variantAttributeLabel(key)}: ${value}`).join(" — ");
			return "";
		}
		function addressLabel(addr) {
			return [addr.address_line1, addr.city].filter(Boolean).join("، ");
		}
		async function saveAddress() {
			if (addressForm.value) {
				const { valid } = await addressForm.value.validate();
				if (!valid) return;
			}
			addrSaving.value = true;
			addrSaveError.value = "";
			try {
				const created = await account.createAddress({
					label: newAddr.value.label,
					name: newAddr.value.name,
					phone: newAddr.value.phone,
					address_line1: newAddr.value.address_line1,
					city: newAddr.value.city,
					is_default: newAddr.value.is_default
				});
				addressId.value = created.id;
				showAddressDialog.value = false;
				newAddr.value = {
					name: "",
					phone: "",
					address_line1: "",
					city: "",
					label: "home",
					is_default: false
				};
			} catch (e) {
				addrSaveError.value = e.message || "حدث خطأ أثناء الحفظ";
			} finally {
				addrSaving.value = false;
			}
		}
		async function submit() {
			if (!addressId.value || checkout.placing) return;
			try {
				await checkout.place({
					address_id: addressId.value,
					payment_method: paymentMethod.value,
					notes: notes.value.trim() || null,
					points_to_redeem: pointsToRedeem.value || void 0
				});
				await cartStore.refresh();
			} catch {}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_CouponField = CouponField_default;
			_push(ssrRenderComponent(VContainer, mergeProps({
				"max-width": "var(--shk-container-max-width)",
				class: "py-6"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VBreadcrumbs, {
							class: "px-0 pt-4 pb-3",
							"data-aos": "fade-down"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VBreadcrumbsItem, { to: "/" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`الرئيسية`);
											else return [createTextVNode("الرئيسية")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VBreadcrumbsItem, { to: "/cart" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`السلة`);
											else return [createTextVNode("السلة")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`إتمام الطلب`);
											else return [createTextVNode("إتمام الطلب")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VBreadcrumbsItem, { to: "/" }, {
										default: withCtx(() => [createTextVNode("الرئيسية")]),
										_: 1
									}),
									createVNode(VBreadcrumbsItem, { to: "/cart" }, {
										default: withCtx(() => [createTextVNode("السلة")]),
										_: 1
									}),
									createVNode(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
										default: withCtx(() => [createTextVNode("إتمام الطلب")]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						if (unref(checkout).placedOrder) _push(ssrRenderComponent(_component_BaseCard, {
							class: "pa-6 success-card my-6",
							"max-width": "640",
							"data-aos": "zoom-in",
							"data-aos-duration": "600"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="success-icon mb-4" data-v-c7f4fed2${_scopeId}>`);
									_push(ssrRenderComponent(VIcon, {
										icon: "mdi-check-circle-outline",
										size: "40"
									}, null, _parent, _scopeId));
									_push(`</div><h1 class="text-h5 font-weight-bold text-ink mb-2" data-v-c7f4fed2${_scopeId}>تم استلام طلبك بنجاح ✓</h1><p class="text-body-2 text-slate-600 mb-1" data-v-c7f4fed2${_scopeId}> رقم الطلب: `);
									_push(ssrRenderComponent(_component_NuxtLink, {
										to: `/account/orders/${unref(checkout).placedOrder.id}`,
										class: "order-number font-weight-bold text-decoration-none",
										dir: "ltr"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(unref(checkout).placedOrder.order_number)}`);
											else return [createTextVNode(toDisplayString(unref(checkout).placedOrder.order_number), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</p><p class="text-body-2 text-slate-600 mb-4" data-v-c7f4fed2${_scopeId}> سيتم تجهيز طلبك على يد كل متجر على حدة — تابع الحالة من «طلباتي». </p><!--[-->`);
									ssrRenderList(unref(checkout).placedOrder.sub_orders ?? [], (sub) => {
										_push(`<div class="sub-order-row" data-v-c7f4fed2${_scopeId}><span class="font-weight-semibold text-ink" data-v-c7f4fed2${_scopeId}>${ssrInterpolate(sub.store?.name ?? "متجر")}</span><span class="${ssrRenderClass([sub.status === "cancelled" ? "text-error" : "text-slate-600", "text-body-2"])}" data-v-c7f4fed2${_scopeId}>${ssrInterpolate(unref(displayPrice)(sub.total, sub.currency))} `);
										if (sub.status === "cancelled") _push(`<!--[-->— أُلغي (فشل الدفع)<!--]-->`);
										else _push(`<!---->`);
										_push(`</span></div>`);
									});
									_push(`<!--]--><p class="${ssrRenderClass([unref(checkout).placedOrder.payment_status === "paid" ? "text-success" : "text-slate-600", "text-body-2 mt-3 mb-0"])}" data-v-c7f4fed2${_scopeId}>`);
									if (unref(checkout).placedOrder.payment_status === "paid") {
										_push(`<!--[-->`);
										_push(ssrRenderComponent(VIcon, {
											icon: "mdi-shield-check",
											size: "16",
											class: "me-1"
										}, null, _parent, _scopeId));
										_push(`تم تأكيد الدفع بنجاح. <!--]-->`);
									} else _push(`<!--[--> الدفع عند الاستلام — ستدفع عند وصول الطلب. <!--]-->`);
									_push(`</p>`);
									_push(ssrRenderComponent(VDivider, { class: "my-4" }, null, _parent, _scopeId));
									_push(`<div class="d-flex flex-wrap gap-3" data-v-c7f4fed2${_scopeId}>`);
									_push(ssrRenderComponent(_component_BaseButton, {
										label: "متابعة طلباتي",
										color: "primary",
										to: "/account/orders"
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(_component_BaseButton, {
										label: "تصفّح المتاجر",
										variant: "outline",
										to: "/stores"
									}, null, _parent, _scopeId));
									_push(`</div>`);
								} else return [
									createVNode("div", { class: "success-icon mb-4" }, [createVNode(VIcon, {
										icon: "mdi-check-circle-outline",
										size: "40"
									})]),
									createVNode("h1", { class: "text-h5 font-weight-bold text-ink mb-2" }, "تم استلام طلبك بنجاح ✓"),
									createVNode("p", { class: "text-body-2 text-slate-600 mb-1" }, [createTextVNode(" رقم الطلب: "), createVNode(_component_NuxtLink, {
										to: `/account/orders/${unref(checkout).placedOrder.id}`,
										class: "order-number font-weight-bold text-decoration-none",
										dir: "ltr"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(checkout).placedOrder.order_number), 1)]),
										_: 1
									}, 8, ["to"])]),
									createVNode("p", { class: "text-body-2 text-slate-600 mb-4" }, " سيتم تجهيز طلبك على يد كل متجر على حدة — تابع الحالة من «طلباتي». "),
									(openBlock(true), createBlock(Fragment, null, renderList(unref(checkout).placedOrder.sub_orders ?? [], (sub) => {
										return openBlock(), createBlock("div", {
											key: sub.id,
											class: "sub-order-row"
										}, [createVNode("span", { class: "font-weight-semibold text-ink" }, toDisplayString(sub.store?.name ?? "متجر"), 1), createVNode("span", { class: ["text-body-2", sub.status === "cancelled" ? "text-error" : "text-slate-600"] }, [createTextVNode(toDisplayString(unref(displayPrice)(sub.total, sub.currency)) + " ", 1), sub.status === "cancelled" ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode("— أُلغي (فشل الدفع)")], 64)) : createCommentVNode("", true)], 2)]);
									}), 128)),
									createVNode("p", { class: ["text-body-2 mt-3 mb-0", unref(checkout).placedOrder.payment_status === "paid" ? "text-success" : "text-slate-600"] }, [unref(checkout).placedOrder.payment_status === "paid" ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode(VIcon, {
										icon: "mdi-shield-check",
										size: "16",
										class: "me-1"
									}), createTextVNode("تم تأكيد الدفع بنجاح. ")], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createTextVNode(" الدفع عند الاستلام — ستدفع عند وصول الطلب. ")], 64))], 2),
									createVNode(VDivider, { class: "my-4" }),
									createVNode("div", { class: "d-flex flex-wrap gap-3" }, [createVNode(_component_BaseButton, {
										label: "متابعة طلباتي",
										color: "primary",
										to: "/account/orders"
									}), createVNode(_component_BaseButton, {
										label: "تصفّح المتاجر",
										variant: "outline",
										to: "/stores"
									})])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										lg: "8",
										"data-aos": "fade-up"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (unref(cartLoading) && !unref(cartStore).cart) {
													_push(`<div data-v-c7f4fed2${_scopeId}>`);
													_push(ssrRenderComponent(_component_BaseSkeleton, {
														type: "card",
														lines: 4,
														class: "mb-4"
													}, null, _parent, _scopeId));
													_push(`</div>`);
												} else if (unref(cartStore).isEmpty) _push(ssrRenderComponent(_component_BaseEmptyState, {
													icon: "mdi-cart-off",
													title: "سلتك فارغة",
													text: "لا يوجد ما تُكمل طلبه — أضف منتجات من المتاجر أولًا.",
													"action-text": "تصفّح المتاجر",
													class: "my-8",
													onAction: ($event) => unref(router).push("/stores")
												}, null, _parent, _scopeId));
												else {
													_push(`<!--[-->`);
													if (unref(checkout).error) {
														_push(`<div class="mb-4" data-v-c7f4fed2${_scopeId}>`);
														_push(ssrRenderComponent(_component_BaseAlert, {
															"model-value": true,
															type: "error",
															title: "تعذّر إتمام الطلب",
															text: unref(checkout).error,
															dismissible: "",
															"onUpdate:modelValue": ($event) => unref(checkout).error = ""
														}, null, _parent, _scopeId));
														_push(`</div>`);
													} else _push(`<!---->`);
													_push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 mb-4" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<h2 class="text-h6 font-weight-bold text-ink mb-3" data-v-c7f4fed2${_scopeId}>مراجعة طلبك</h2><!--[-->`);
																ssrRenderList(unref(cartStore).stores, (group) => {
																	_push(`<div class="review-group mb-4" data-v-c7f4fed2${_scopeId}><div class="d-flex align-center justify-space-between mb-2" data-v-c7f4fed2${_scopeId}>`);
																	_push(ssrRenderComponent(_component_NuxtLink, {
																		to: `/stores/${group.slug}`,
																		class: "store-heading text-decoration-none"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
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
																				_push(`<span class="text-subtitle-1 font-weight-bold text-ink" data-v-c7f4fed2${_scopeId}>${ssrInterpolate(group.name)}</span>`);
																			} else return [createVNode(VIcon, {
																				size: "18",
																				color: "accent"
																			}, {
																				default: withCtx(() => [createTextVNode("mdi-storefront-outline")]),
																				_: 1
																			}), createVNode("span", { class: "text-subtitle-1 font-weight-bold text-ink" }, toDisplayString(group.name), 1)];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	_push(`<span class="text-body-2 font-weight-semibold text-slate-600" data-v-c7f4fed2${_scopeId}>${ssrInterpolate(unref(displayPrice)(group.total, unref(cartStore).currency))}</span></div><!--[-->`);
																	ssrRenderList(group.items, (line) => {
																		_push(`<div class="review-line" data-v-c7f4fed2${_scopeId}>`);
																		_push(ssrRenderComponent(_component_NuxtLink, {
																			to: `/products/${line.product.public_id}`,
																			class: "review-line-name text-decoration-none"
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(`${ssrInterpolate(line.product.name)}`);
																				else return [createTextVNode(toDisplayString(line.product.name), 1)];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		if (line.variant) _push(`<span class="review-line-variant" data-v-c7f4fed2${_scopeId}>${ssrInterpolate(variantLabel(line.variant.attributes))}</span>`);
																		else _push(`<!---->`);
																		_push(`<span class="ms-auto review-line-price" data-v-c7f4fed2${_scopeId}>${ssrInterpolate(unref(displayPrice)(line.line_total, unref(cartStore).currency))} <span class="text-caption text-slate-500" data-v-c7f4fed2${_scopeId}>× ${ssrInterpolate(line.quantity)}</span></span></div>`);
																	});
																	_push(`<!--]--></div>`);
																});
																_push(`<!--]-->`);
															} else return [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "مراجعة طلبك"), (openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
																return openBlock(), createBlock("div", {
																	key: group.id,
																	class: "review-group mb-4"
																}, [createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode(_component_NuxtLink, {
																	to: `/stores/${group.slug}`,
																	class: "store-heading text-decoration-none"
																}, {
																	default: withCtx(() => [createVNode(VIcon, {
																		size: "18",
																		color: "accent"
																	}, {
																		default: withCtx(() => [createTextVNode("mdi-storefront-outline")]),
																		_: 1
																	}), createVNode("span", { class: "text-subtitle-1 font-weight-bold text-ink" }, toDisplayString(group.name), 1)]),
																	_: 2
																}, 1032, ["to"]), createVNode("span", { class: "text-body-2 font-weight-semibold text-slate-600" }, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]), (openBlock(true), createBlock(Fragment, null, renderList(group.items, (line) => {
																	return openBlock(), createBlock("div", {
																		key: line.id,
																		class: "review-line"
																	}, [
																		createVNode(_component_NuxtLink, {
																			to: `/products/${line.product.public_id}`,
																			class: "review-line-name text-decoration-none"
																		}, {
																			default: withCtx(() => [createTextVNode(toDisplayString(line.product.name), 1)]),
																			_: 2
																		}, 1032, ["to"]),
																		line.variant ? (openBlock(), createBlock("span", {
																			key: 0,
																			class: "review-line-variant"
																		}, toDisplayString(variantLabel(line.variant.attributes)), 1)) : createCommentVNode("", true),
																		createVNode("span", { class: "ms-auto review-line-price" }, [createTextVNode(toDisplayString(unref(displayPrice)(line.line_total, unref(cartStore).currency)) + " ", 1), createVNode("span", { class: "text-caption text-slate-500" }, "× " + toDisplayString(line.quantity), 1)])
																	]);
																}), 128))]);
															}), 128))];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 mb-4" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<div class="d-flex align-center justify-space-between mb-2" data-v-c7f4fed2${_scopeId}><h2 class="text-h6 font-weight-bold text-ink mb-0" data-v-c7f4fed2${_scopeId}>عنوان التوصيل</h2>`);
																_push(ssrRenderComponent(_component_BaseButton, {
																	label: "إدارة العناوين",
																	variant: "ghost",
																	size: "small",
																	to: "/account/addresses"
																}, null, _parent, _scopeId));
																_push(`</div>`);
																if (unref(account).addressesLoading && !unref(account).addresses.length) _push(`<p class="text-body-2 text-slate-500 mb-0" data-v-c7f4fed2${_scopeId}> جارٍ تحميل العناوين... </p>`);
																else if (!unref(account).addresses.length) _push(ssrRenderComponent(_component_BaseEmptyState, {
																	icon: "mdi-map-marker-plus-outline",
																	title: "لا توجد عناوين",
																	text: "أضف عنوانًا للتوصيل قبل إتمام الطلب.",
																	"action-text": "أضف عنوان",
																	class: "my-2",
																	onAction: ($event) => showAddressDialog.value = true
																}, null, _parent, _scopeId));
																else {
																	_push(`<!--[-->`);
																	_push(ssrRenderComponent(VRadioGroup, {
																		modelValue: unref(addressId),
																		"onUpdate:modelValue": ($event) => isRef(addressId) ? addressId.value = $event : null,
																		color: "accent",
																		class: "mt-1"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				_push(`<!--[-->`);
																				ssrRenderList(unref(account).addresses, (addr) => {
																					_push(ssrRenderComponent(VRadio, {
																						key: addr.id,
																						value: addr.id,
																						label: addressLabel(addr),
																						class: "address-radio"
																					}, null, _parent, _scopeId));
																				});
																				_push(`<!--]-->`);
																			} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(account).addresses, (addr) => {
																				return openBlock(), createBlock(VRadio, {
																					key: addr.id,
																					value: addr.id,
																					label: addressLabel(addr),
																					class: "address-radio"
																				}, null, 8, ["value", "label"]);
																			}), 128))];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(`<div class="mt-2" data-v-c7f4fed2${_scopeId}>`);
																	_push(ssrRenderComponent(_component_BaseButton, {
																		label: "+ أضف عنوان جديد",
																		variant: "ghost",
																		size: "small",
																		color: "primary",
																		onClick: ($event) => showAddressDialog.value = true
																	}, null, _parent, _scopeId));
																	_push(`</div><!--]-->`);
																}
															} else return [createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-0" }, "عنوان التوصيل"), createVNode(_component_BaseButton, {
																label: "إدارة العناوين",
																variant: "ghost",
																size: "small",
																to: "/account/addresses"
															})]), unref(account).addressesLoading && !unref(account).addresses.length ? (openBlock(), createBlock("p", {
																key: 0,
																class: "text-body-2 text-slate-500 mb-0"
															}, " جارٍ تحميل العناوين... ")) : !unref(account).addresses.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
																key: 1,
																icon: "mdi-map-marker-plus-outline",
																title: "لا توجد عناوين",
																text: "أضف عنوانًا للتوصيل قبل إتمام الطلب.",
																"action-text": "أضف عنوان",
																class: "my-2",
																onAction: ($event) => showAddressDialog.value = true
															}, null, 8, ["onAction"])) : (openBlock(), createBlock(Fragment, { key: 2 }, [createVNode(VRadioGroup, {
																modelValue: unref(addressId),
																"onUpdate:modelValue": ($event) => isRef(addressId) ? addressId.value = $event : null,
																color: "accent",
																class: "mt-1"
															}, {
																default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(account).addresses, (addr) => {
																	return openBlock(), createBlock(VRadio, {
																		key: addr.id,
																		value: addr.id,
																		label: addressLabel(addr),
																		class: "address-radio"
																	}, null, 8, ["value", "label"]);
																}), 128))]),
																_: 1
															}, 8, ["modelValue", "onUpdate:modelValue"]), createVNode("div", { class: "mt-2" }, [createVNode(_component_BaseButton, {
																label: "+ أضف عنوان جديد",
																variant: "ghost",
																size: "small",
																color: "primary",
																onClick: ($event) => showAddressDialog.value = true
															}, null, 8, ["onClick"])])], 64))];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(VDialog, {
														modelValue: unref(showAddressDialog),
														"onUpdate:modelValue": ($event) => isRef(showAddressDialog) ? showAddressDialog.value = $event : null,
														"max-width": "560",
														scrollable: ""
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VCard, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(ssrRenderComponent(VCardTitle, { class: "d-flex align-center justify-space-between pa-4" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) {
																					_push(`<span class="text-h6 font-weight-bold" data-v-c7f4fed2${_scopeId}>إضافة عنوان جديد</span>`);
																					_push(ssrRenderComponent(VBtn, {
																						icon: "",
																						variant: "text",
																						size: "small",
																						onClick: ($event) => showAddressDialog.value = false
																					}, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(VIcon, null, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`mdi-close`);
																									else return [createTextVNode("mdi-close")];
																								}),
																								_: 1
																							}, _parent, _scopeId));
																							else return [createVNode(VIcon, null, {
																								default: withCtx(() => [createTextVNode("mdi-close")]),
																								_: 1
																							})];
																						}),
																						_: 1
																					}, _parent, _scopeId));
																				} else return [createVNode("span", { class: "text-h6 font-weight-bold" }, "إضافة عنوان جديد"), createVNode(VBtn, {
																					icon: "",
																					variant: "text",
																					size: "small",
																					onClick: ($event) => showAddressDialog.value = false
																				}, {
																					default: withCtx(() => [createVNode(VIcon, null, {
																						default: withCtx(() => [createTextVNode("mdi-close")]),
																						_: 1
																					})]),
																					_: 1
																				}, 8, ["onClick"])];
																			}),
																			_: 1
																		}, _parent, _scopeId));
																		_push(ssrRenderComponent(VDivider, null, null, _parent, _scopeId));
																		_push(ssrRenderComponent(VCardText, { class: "pa-4" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(VForm, {
																					ref_key: "addressForm",
																					ref: addressForm,
																					onSubmit: saveAddress
																				}, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) {
																							_push(ssrRenderComponent(VRow, { dense: "" }, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) {
																										_push(ssrRenderComponent(VCol, {
																											cols: "12",
																											sm: "6"
																										}, {
																											default: withCtx((_, _push, _parent, _scopeId) => {
																												if (_push) _push(ssrRenderComponent(VTextField, {
																													modelValue: unref(newAddr).name,
																													"onUpdate:modelValue": ($event) => unref(newAddr).name = $event,
																													label: "الاسم الكامل",
																													variant: "outlined",
																													density: "comfortable",
																													rules: [(v) => !!v || "مطلوب"],
																													required: ""
																												}, null, _parent, _scopeId));
																												else return [createVNode(VTextField, {
																													modelValue: unref(newAddr).name,
																													"onUpdate:modelValue": ($event) => unref(newAddr).name = $event,
																													label: "الاسم الكامل",
																													variant: "outlined",
																													density: "comfortable",
																													rules: [(v) => !!v || "مطلوب"],
																													required: ""
																												}, null, 8, [
																													"modelValue",
																													"onUpdate:modelValue",
																													"rules"
																												])];
																											}),
																											_: 1
																										}, _parent, _scopeId));
																										_push(ssrRenderComponent(VCol, {
																											cols: "12",
																											sm: "6"
																										}, {
																											default: withCtx((_, _push, _parent, _scopeId) => {
																												if (_push) _push(ssrRenderComponent(VTextField, {
																													modelValue: unref(newAddr).phone,
																													"onUpdate:modelValue": ($event) => unref(newAddr).phone = $event,
																													label: "رقم الهاتف",
																													variant: "outlined",
																													density: "comfortable",
																													rules: [(v) => !!v || "مطلوب"],
																													required: ""
																												}, null, _parent, _scopeId));
																												else return [createVNode(VTextField, {
																													modelValue: unref(newAddr).phone,
																													"onUpdate:modelValue": ($event) => unref(newAddr).phone = $event,
																													label: "رقم الهاتف",
																													variant: "outlined",
																													density: "comfortable",
																													rules: [(v) => !!v || "مطلوب"],
																													required: ""
																												}, null, 8, [
																													"modelValue",
																													"onUpdate:modelValue",
																													"rules"
																												])];
																											}),
																											_: 1
																										}, _parent, _scopeId));
																										_push(ssrRenderComponent(VCol, { cols: "12" }, {
																											default: withCtx((_, _push, _parent, _scopeId) => {
																												if (_push) _push(ssrRenderComponent(VTextField, {
																													modelValue: unref(newAddr).address_line1,
																													"onUpdate:modelValue": ($event) => unref(newAddr).address_line1 = $event,
																													label: "العنوان التفصيلي",
																													variant: "outlined",
																													density: "comfortable",
																													rules: [(v) => !!v || "مطلوب"],
																													required: ""
																												}, null, _parent, _scopeId));
																												else return [createVNode(VTextField, {
																													modelValue: unref(newAddr).address_line1,
																													"onUpdate:modelValue": ($event) => unref(newAddr).address_line1 = $event,
																													label: "العنوان التفصيلي",
																													variant: "outlined",
																													density: "comfortable",
																													rules: [(v) => !!v || "مطلوب"],
																													required: ""
																												}, null, 8, [
																													"modelValue",
																													"onUpdate:modelValue",
																													"rules"
																												])];
																											}),
																											_: 1
																										}, _parent, _scopeId));
																										_push(ssrRenderComponent(VCol, {
																											cols: "12",
																											sm: "6"
																										}, {
																											default: withCtx((_, _push, _parent, _scopeId) => {
																												if (_push) _push(ssrRenderComponent(VTextField, {
																													modelValue: unref(newAddr).city,
																													"onUpdate:modelValue": ($event) => unref(newAddr).city = $event,
																													label: "المدينة / المنطقة",
																													variant: "outlined",
																													density: "comfortable",
																													rules: [(v) => !!v || "مطلوب"],
																													required: ""
																												}, null, _parent, _scopeId));
																												else return [createVNode(VTextField, {
																													modelValue: unref(newAddr).city,
																													"onUpdate:modelValue": ($event) => unref(newAddr).city = $event,
																													label: "المدينة / المنطقة",
																													variant: "outlined",
																													density: "comfortable",
																													rules: [(v) => !!v || "مطلوب"],
																													required: ""
																												}, null, 8, [
																													"modelValue",
																													"onUpdate:modelValue",
																													"rules"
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
																													modelValue: unref(newAddr).label,
																													"onUpdate:modelValue": ($event) => unref(newAddr).label = $event,
																													items: [
																														{
																															title: "منزل",
																															value: "home"
																														},
																														{
																															title: "مكتب",
																															value: "office"
																														},
																														{
																															title: "أخرى",
																															value: "other"
																														}
																													],
																													label: "نوع العنوان",
																													variant: "outlined",
																													density: "comfortable"
																												}, null, _parent, _scopeId));
																												else return [createVNode(VSelect, {
																													modelValue: unref(newAddr).label,
																													"onUpdate:modelValue": ($event) => unref(newAddr).label = $event,
																													items: [
																														{
																															title: "منزل",
																															value: "home"
																														},
																														{
																															title: "مكتب",
																															value: "office"
																														},
																														{
																															title: "أخرى",
																															value: "other"
																														}
																													],
																													label: "نوع العنوان",
																													variant: "outlined",
																													density: "comfortable"
																												}, null, 8, ["modelValue", "onUpdate:modelValue"])];
																											}),
																											_: 1
																										}, _parent, _scopeId));
																										_push(ssrRenderComponent(VCol, { cols: "12" }, {
																											default: withCtx((_, _push, _parent, _scopeId) => {
																												if (_push) _push(ssrRenderComponent(VCheckbox, {
																													modelValue: unref(newAddr).is_default,
																													"onUpdate:modelValue": ($event) => unref(newAddr).is_default = $event,
																													label: "تعيين كعنوان افتراضي",
																													color: "accent",
																													density: "comfortable",
																													"hide-details": ""
																												}, null, _parent, _scopeId));
																												else return [createVNode(VCheckbox, {
																													modelValue: unref(newAddr).is_default,
																													"onUpdate:modelValue": ($event) => unref(newAddr).is_default = $event,
																													label: "تعيين كعنوان افتراضي",
																													color: "accent",
																													density: "comfortable",
																													"hide-details": ""
																												}, null, 8, ["modelValue", "onUpdate:modelValue"])];
																											}),
																											_: 1
																										}, _parent, _scopeId));
																									} else return [
																										createVNode(VCol, {
																											cols: "12",
																											sm: "6"
																										}, {
																											default: withCtx(() => [createVNode(VTextField, {
																												modelValue: unref(newAddr).name,
																												"onUpdate:modelValue": ($event) => unref(newAddr).name = $event,
																												label: "الاسم الكامل",
																												variant: "outlined",
																												density: "comfortable",
																												rules: [(v) => !!v || "مطلوب"],
																												required: ""
																											}, null, 8, [
																												"modelValue",
																												"onUpdate:modelValue",
																												"rules"
																											])]),
																											_: 1
																										}),
																										createVNode(VCol, {
																											cols: "12",
																											sm: "6"
																										}, {
																											default: withCtx(() => [createVNode(VTextField, {
																												modelValue: unref(newAddr).phone,
																												"onUpdate:modelValue": ($event) => unref(newAddr).phone = $event,
																												label: "رقم الهاتف",
																												variant: "outlined",
																												density: "comfortable",
																												rules: [(v) => !!v || "مطلوب"],
																												required: ""
																											}, null, 8, [
																												"modelValue",
																												"onUpdate:modelValue",
																												"rules"
																											])]),
																											_: 1
																										}),
																										createVNode(VCol, { cols: "12" }, {
																											default: withCtx(() => [createVNode(VTextField, {
																												modelValue: unref(newAddr).address_line1,
																												"onUpdate:modelValue": ($event) => unref(newAddr).address_line1 = $event,
																												label: "العنوان التفصيلي",
																												variant: "outlined",
																												density: "comfortable",
																												rules: [(v) => !!v || "مطلوب"],
																												required: ""
																											}, null, 8, [
																												"modelValue",
																												"onUpdate:modelValue",
																												"rules"
																											])]),
																											_: 1
																										}),
																										createVNode(VCol, {
																											cols: "12",
																											sm: "6"
																										}, {
																											default: withCtx(() => [createVNode(VTextField, {
																												modelValue: unref(newAddr).city,
																												"onUpdate:modelValue": ($event) => unref(newAddr).city = $event,
																												label: "المدينة / المنطقة",
																												variant: "outlined",
																												density: "comfortable",
																												rules: [(v) => !!v || "مطلوب"],
																												required: ""
																											}, null, 8, [
																												"modelValue",
																												"onUpdate:modelValue",
																												"rules"
																											])]),
																											_: 1
																										}),
																										createVNode(VCol, {
																											cols: "12",
																											sm: "6"
																										}, {
																											default: withCtx(() => [createVNode(VSelect, {
																												modelValue: unref(newAddr).label,
																												"onUpdate:modelValue": ($event) => unref(newAddr).label = $event,
																												items: [
																													{
																														title: "منزل",
																														value: "home"
																													},
																													{
																														title: "مكتب",
																														value: "office"
																													},
																													{
																														title: "أخرى",
																														value: "other"
																													}
																												],
																												label: "نوع العنوان",
																												variant: "outlined",
																												density: "comfortable"
																											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																											_: 1
																										}),
																										createVNode(VCol, { cols: "12" }, {
																											default: withCtx(() => [createVNode(VCheckbox, {
																												modelValue: unref(newAddr).is_default,
																												"onUpdate:modelValue": ($event) => unref(newAddr).is_default = $event,
																												label: "تعيين كعنوان افتراضي",
																												color: "accent",
																												density: "comfortable",
																												"hide-details": ""
																											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																											_: 1
																										})
																									];
																								}),
																								_: 1
																							}, _parent, _scopeId));
																							if (unref(addrSaveError)) {
																								_push(`<div class="mt-2" data-v-c7f4fed2${_scopeId}>`);
																								_push(ssrRenderComponent(VAlert, {
																									type: "error",
																									density: "compact",
																									text: unref(addrSaveError)
																								}, null, _parent, _scopeId));
																								_push(`</div>`);
																							} else _push(`<!---->`);
																						} else return [createVNode(VRow, { dense: "" }, {
																							default: withCtx(() => [
																								createVNode(VCol, {
																									cols: "12",
																									sm: "6"
																								}, {
																									default: withCtx(() => [createVNode(VTextField, {
																										modelValue: unref(newAddr).name,
																										"onUpdate:modelValue": ($event) => unref(newAddr).name = $event,
																										label: "الاسم الكامل",
																										variant: "outlined",
																										density: "comfortable",
																										rules: [(v) => !!v || "مطلوب"],
																										required: ""
																									}, null, 8, [
																										"modelValue",
																										"onUpdate:modelValue",
																										"rules"
																									])]),
																									_: 1
																								}),
																								createVNode(VCol, {
																									cols: "12",
																									sm: "6"
																								}, {
																									default: withCtx(() => [createVNode(VTextField, {
																										modelValue: unref(newAddr).phone,
																										"onUpdate:modelValue": ($event) => unref(newAddr).phone = $event,
																										label: "رقم الهاتف",
																										variant: "outlined",
																										density: "comfortable",
																										rules: [(v) => !!v || "مطلوب"],
																										required: ""
																									}, null, 8, [
																										"modelValue",
																										"onUpdate:modelValue",
																										"rules"
																									])]),
																									_: 1
																								}),
																								createVNode(VCol, { cols: "12" }, {
																									default: withCtx(() => [createVNode(VTextField, {
																										modelValue: unref(newAddr).address_line1,
																										"onUpdate:modelValue": ($event) => unref(newAddr).address_line1 = $event,
																										label: "العنوان التفصيلي",
																										variant: "outlined",
																										density: "comfortable",
																										rules: [(v) => !!v || "مطلوب"],
																										required: ""
																									}, null, 8, [
																										"modelValue",
																										"onUpdate:modelValue",
																										"rules"
																									])]),
																									_: 1
																								}),
																								createVNode(VCol, {
																									cols: "12",
																									sm: "6"
																								}, {
																									default: withCtx(() => [createVNode(VTextField, {
																										modelValue: unref(newAddr).city,
																										"onUpdate:modelValue": ($event) => unref(newAddr).city = $event,
																										label: "المدينة / المنطقة",
																										variant: "outlined",
																										density: "comfortable",
																										rules: [(v) => !!v || "مطلوب"],
																										required: ""
																									}, null, 8, [
																										"modelValue",
																										"onUpdate:modelValue",
																										"rules"
																									])]),
																									_: 1
																								}),
																								createVNode(VCol, {
																									cols: "12",
																									sm: "6"
																								}, {
																									default: withCtx(() => [createVNode(VSelect, {
																										modelValue: unref(newAddr).label,
																										"onUpdate:modelValue": ($event) => unref(newAddr).label = $event,
																										items: [
																											{
																												title: "منزل",
																												value: "home"
																											},
																											{
																												title: "مكتب",
																												value: "office"
																											},
																											{
																												title: "أخرى",
																												value: "other"
																											}
																										],
																										label: "نوع العنوان",
																										variant: "outlined",
																										density: "comfortable"
																									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																									_: 1
																								}),
																								createVNode(VCol, { cols: "12" }, {
																									default: withCtx(() => [createVNode(VCheckbox, {
																										modelValue: unref(newAddr).is_default,
																										"onUpdate:modelValue": ($event) => unref(newAddr).is_default = $event,
																										label: "تعيين كعنوان افتراضي",
																										color: "accent",
																										density: "comfortable",
																										"hide-details": ""
																									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																									_: 1
																								})
																							]),
																							_: 1
																						}), unref(addrSaveError) ? (openBlock(), createBlock("div", {
																							key: 0,
																							class: "mt-2"
																						}, [createVNode(VAlert, {
																							type: "error",
																							density: "compact",
																							text: unref(addrSaveError)
																						}, null, 8, ["text"])])) : createCommentVNode("", true)];
																					}),
																					_: 1
																				}, _parent, _scopeId));
																				else return [createVNode(VForm, {
																					ref_key: "addressForm",
																					ref: addressForm,
																					onSubmit: withModifiers(saveAddress, ["prevent"])
																				}, {
																					default: withCtx(() => [createVNode(VRow, { dense: "" }, {
																						default: withCtx(() => [
																							createVNode(VCol, {
																								cols: "12",
																								sm: "6"
																							}, {
																								default: withCtx(() => [createVNode(VTextField, {
																									modelValue: unref(newAddr).name,
																									"onUpdate:modelValue": ($event) => unref(newAddr).name = $event,
																									label: "الاسم الكامل",
																									variant: "outlined",
																									density: "comfortable",
																									rules: [(v) => !!v || "مطلوب"],
																									required: ""
																								}, null, 8, [
																									"modelValue",
																									"onUpdate:modelValue",
																									"rules"
																								])]),
																								_: 1
																							}),
																							createVNode(VCol, {
																								cols: "12",
																								sm: "6"
																							}, {
																								default: withCtx(() => [createVNode(VTextField, {
																									modelValue: unref(newAddr).phone,
																									"onUpdate:modelValue": ($event) => unref(newAddr).phone = $event,
																									label: "رقم الهاتف",
																									variant: "outlined",
																									density: "comfortable",
																									rules: [(v) => !!v || "مطلوب"],
																									required: ""
																								}, null, 8, [
																									"modelValue",
																									"onUpdate:modelValue",
																									"rules"
																								])]),
																								_: 1
																							}),
																							createVNode(VCol, { cols: "12" }, {
																								default: withCtx(() => [createVNode(VTextField, {
																									modelValue: unref(newAddr).address_line1,
																									"onUpdate:modelValue": ($event) => unref(newAddr).address_line1 = $event,
																									label: "العنوان التفصيلي",
																									variant: "outlined",
																									density: "comfortable",
																									rules: [(v) => !!v || "مطلوب"],
																									required: ""
																								}, null, 8, [
																									"modelValue",
																									"onUpdate:modelValue",
																									"rules"
																								])]),
																								_: 1
																							}),
																							createVNode(VCol, {
																								cols: "12",
																								sm: "6"
																							}, {
																								default: withCtx(() => [createVNode(VTextField, {
																									modelValue: unref(newAddr).city,
																									"onUpdate:modelValue": ($event) => unref(newAddr).city = $event,
																									label: "المدينة / المنطقة",
																									variant: "outlined",
																									density: "comfortable",
																									rules: [(v) => !!v || "مطلوب"],
																									required: ""
																								}, null, 8, [
																									"modelValue",
																									"onUpdate:modelValue",
																									"rules"
																								])]),
																								_: 1
																							}),
																							createVNode(VCol, {
																								cols: "12",
																								sm: "6"
																							}, {
																								default: withCtx(() => [createVNode(VSelect, {
																									modelValue: unref(newAddr).label,
																									"onUpdate:modelValue": ($event) => unref(newAddr).label = $event,
																									items: [
																										{
																											title: "منزل",
																											value: "home"
																										},
																										{
																											title: "مكتب",
																											value: "office"
																										},
																										{
																											title: "أخرى",
																											value: "other"
																										}
																									],
																									label: "نوع العنوان",
																									variant: "outlined",
																									density: "comfortable"
																								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																								_: 1
																							}),
																							createVNode(VCol, { cols: "12" }, {
																								default: withCtx(() => [createVNode(VCheckbox, {
																									modelValue: unref(newAddr).is_default,
																									"onUpdate:modelValue": ($event) => unref(newAddr).is_default = $event,
																									label: "تعيين كعنوان افتراضي",
																									color: "accent",
																									density: "comfortable",
																									"hide-details": ""
																								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																								_: 1
																							})
																						]),
																						_: 1
																					}), unref(addrSaveError) ? (openBlock(), createBlock("div", {
																						key: 0,
																						class: "mt-2"
																					}, [createVNode(VAlert, {
																						type: "error",
																						density: "compact",
																						text: unref(addrSaveError)
																					}, null, 8, ["text"])])) : createCommentVNode("", true)]),
																					_: 1
																				}, 512)];
																			}),
																			_: 1
																		}, _parent, _scopeId));
																		_push(ssrRenderComponent(VDivider, null, null, _parent, _scopeId));
																		_push(ssrRenderComponent(VCardActions, { class: "pa-4 d-flex gap-2" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) {
																					_push(ssrRenderComponent(VBtn, {
																						variant: "outlined",
																						onClick: ($event) => showAddressDialog.value = false
																					}, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`إلغاء`);
																							else return [createTextVNode("إلغاء")];
																						}),
																						_: 1
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(VBtn, {
																						color: "accent",
																						loading: unref(addrSaving),
																						onClick: saveAddress
																					}, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(` حفظ العنوان `);
																							else return [createTextVNode(" حفظ العنوان ")];
																						}),
																						_: 1
																					}, _parent, _scopeId));
																				} else return [createVNode(VBtn, {
																					variant: "outlined",
																					onClick: ($event) => showAddressDialog.value = false
																				}, {
																					default: withCtx(() => [createTextVNode("إلغاء")]),
																					_: 1
																				}, 8, ["onClick"]), createVNode(VBtn, {
																					color: "accent",
																					loading: unref(addrSaving),
																					onClick: saveAddress
																				}, {
																					default: withCtx(() => [createTextVNode(" حفظ العنوان ")]),
																					_: 1
																				}, 8, ["loading"])];
																			}),
																			_: 1
																		}, _parent, _scopeId));
																	} else return [
																		createVNode(VCardTitle, { class: "d-flex align-center justify-space-between pa-4" }, {
																			default: withCtx(() => [createVNode("span", { class: "text-h6 font-weight-bold" }, "إضافة عنوان جديد"), createVNode(VBtn, {
																				icon: "",
																				variant: "text",
																				size: "small",
																				onClick: ($event) => showAddressDialog.value = false
																			}, {
																				default: withCtx(() => [createVNode(VIcon, null, {
																					default: withCtx(() => [createTextVNode("mdi-close")]),
																					_: 1
																				})]),
																				_: 1
																			}, 8, ["onClick"])]),
																			_: 1
																		}),
																		createVNode(VDivider),
																		createVNode(VCardText, { class: "pa-4" }, {
																			default: withCtx(() => [createVNode(VForm, {
																				ref_key: "addressForm",
																				ref: addressForm,
																				onSubmit: withModifiers(saveAddress, ["prevent"])
																			}, {
																				default: withCtx(() => [createVNode(VRow, { dense: "" }, {
																					default: withCtx(() => [
																						createVNode(VCol, {
																							cols: "12",
																							sm: "6"
																						}, {
																							default: withCtx(() => [createVNode(VTextField, {
																								modelValue: unref(newAddr).name,
																								"onUpdate:modelValue": ($event) => unref(newAddr).name = $event,
																								label: "الاسم الكامل",
																								variant: "outlined",
																								density: "comfortable",
																								rules: [(v) => !!v || "مطلوب"],
																								required: ""
																							}, null, 8, [
																								"modelValue",
																								"onUpdate:modelValue",
																								"rules"
																							])]),
																							_: 1
																						}),
																						createVNode(VCol, {
																							cols: "12",
																							sm: "6"
																						}, {
																							default: withCtx(() => [createVNode(VTextField, {
																								modelValue: unref(newAddr).phone,
																								"onUpdate:modelValue": ($event) => unref(newAddr).phone = $event,
																								label: "رقم الهاتف",
																								variant: "outlined",
																								density: "comfortable",
																								rules: [(v) => !!v || "مطلوب"],
																								required: ""
																							}, null, 8, [
																								"modelValue",
																								"onUpdate:modelValue",
																								"rules"
																							])]),
																							_: 1
																						}),
																						createVNode(VCol, { cols: "12" }, {
																							default: withCtx(() => [createVNode(VTextField, {
																								modelValue: unref(newAddr).address_line1,
																								"onUpdate:modelValue": ($event) => unref(newAddr).address_line1 = $event,
																								label: "العنوان التفصيلي",
																								variant: "outlined",
																								density: "comfortable",
																								rules: [(v) => !!v || "مطلوب"],
																								required: ""
																							}, null, 8, [
																								"modelValue",
																								"onUpdate:modelValue",
																								"rules"
																							])]),
																							_: 1
																						}),
																						createVNode(VCol, {
																							cols: "12",
																							sm: "6"
																						}, {
																							default: withCtx(() => [createVNode(VTextField, {
																								modelValue: unref(newAddr).city,
																								"onUpdate:modelValue": ($event) => unref(newAddr).city = $event,
																								label: "المدينة / المنطقة",
																								variant: "outlined",
																								density: "comfortable",
																								rules: [(v) => !!v || "مطلوب"],
																								required: ""
																							}, null, 8, [
																								"modelValue",
																								"onUpdate:modelValue",
																								"rules"
																							])]),
																							_: 1
																						}),
																						createVNode(VCol, {
																							cols: "12",
																							sm: "6"
																						}, {
																							default: withCtx(() => [createVNode(VSelect, {
																								modelValue: unref(newAddr).label,
																								"onUpdate:modelValue": ($event) => unref(newAddr).label = $event,
																								items: [
																									{
																										title: "منزل",
																										value: "home"
																									},
																									{
																										title: "مكتب",
																										value: "office"
																									},
																									{
																										title: "أخرى",
																										value: "other"
																									}
																								],
																								label: "نوع العنوان",
																								variant: "outlined",
																								density: "comfortable"
																							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																							_: 1
																						}),
																						createVNode(VCol, { cols: "12" }, {
																							default: withCtx(() => [createVNode(VCheckbox, {
																								modelValue: unref(newAddr).is_default,
																								"onUpdate:modelValue": ($event) => unref(newAddr).is_default = $event,
																								label: "تعيين كعنوان افتراضي",
																								color: "accent",
																								density: "comfortable",
																								"hide-details": ""
																							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																							_: 1
																						})
																					]),
																					_: 1
																				}), unref(addrSaveError) ? (openBlock(), createBlock("div", {
																					key: 0,
																					class: "mt-2"
																				}, [createVNode(VAlert, {
																					type: "error",
																					density: "compact",
																					text: unref(addrSaveError)
																				}, null, 8, ["text"])])) : createCommentVNode("", true)]),
																				_: 1
																			}, 512)]),
																			_: 1
																		}),
																		createVNode(VDivider),
																		createVNode(VCardActions, { class: "pa-4 d-flex gap-2" }, {
																			default: withCtx(() => [createVNode(VBtn, {
																				variant: "outlined",
																				onClick: ($event) => showAddressDialog.value = false
																			}, {
																				default: withCtx(() => [createTextVNode("إلغاء")]),
																				_: 1
																			}, 8, ["onClick"]), createVNode(VBtn, {
																				color: "accent",
																				loading: unref(addrSaving),
																				onClick: saveAddress
																			}, {
																				default: withCtx(() => [createTextVNode(" حفظ العنوان ")]),
																				_: 1
																			}, 8, ["loading"])]),
																			_: 1
																		})
																	];
																}),
																_: 1
															}, _parent, _scopeId));
															else return [createVNode(VCard, null, {
																default: withCtx(() => [
																	createVNode(VCardTitle, { class: "d-flex align-center justify-space-between pa-4" }, {
																		default: withCtx(() => [createVNode("span", { class: "text-h6 font-weight-bold" }, "إضافة عنوان جديد"), createVNode(VBtn, {
																			icon: "",
																			variant: "text",
																			size: "small",
																			onClick: ($event) => showAddressDialog.value = false
																		}, {
																			default: withCtx(() => [createVNode(VIcon, null, {
																				default: withCtx(() => [createTextVNode("mdi-close")]),
																				_: 1
																			})]),
																			_: 1
																		}, 8, ["onClick"])]),
																		_: 1
																	}),
																	createVNode(VDivider),
																	createVNode(VCardText, { class: "pa-4" }, {
																		default: withCtx(() => [createVNode(VForm, {
																			ref_key: "addressForm",
																			ref: addressForm,
																			onSubmit: withModifiers(saveAddress, ["prevent"])
																		}, {
																			default: withCtx(() => [createVNode(VRow, { dense: "" }, {
																				default: withCtx(() => [
																					createVNode(VCol, {
																						cols: "12",
																						sm: "6"
																					}, {
																						default: withCtx(() => [createVNode(VTextField, {
																							modelValue: unref(newAddr).name,
																							"onUpdate:modelValue": ($event) => unref(newAddr).name = $event,
																							label: "الاسم الكامل",
																							variant: "outlined",
																							density: "comfortable",
																							rules: [(v) => !!v || "مطلوب"],
																							required: ""
																						}, null, 8, [
																							"modelValue",
																							"onUpdate:modelValue",
																							"rules"
																						])]),
																						_: 1
																					}),
																					createVNode(VCol, {
																						cols: "12",
																						sm: "6"
																					}, {
																						default: withCtx(() => [createVNode(VTextField, {
																							modelValue: unref(newAddr).phone,
																							"onUpdate:modelValue": ($event) => unref(newAddr).phone = $event,
																							label: "رقم الهاتف",
																							variant: "outlined",
																							density: "comfortable",
																							rules: [(v) => !!v || "مطلوب"],
																							required: ""
																						}, null, 8, [
																							"modelValue",
																							"onUpdate:modelValue",
																							"rules"
																						])]),
																						_: 1
																					}),
																					createVNode(VCol, { cols: "12" }, {
																						default: withCtx(() => [createVNode(VTextField, {
																							modelValue: unref(newAddr).address_line1,
																							"onUpdate:modelValue": ($event) => unref(newAddr).address_line1 = $event,
																							label: "العنوان التفصيلي",
																							variant: "outlined",
																							density: "comfortable",
																							rules: [(v) => !!v || "مطلوب"],
																							required: ""
																						}, null, 8, [
																							"modelValue",
																							"onUpdate:modelValue",
																							"rules"
																						])]),
																						_: 1
																					}),
																					createVNode(VCol, {
																						cols: "12",
																						sm: "6"
																					}, {
																						default: withCtx(() => [createVNode(VTextField, {
																							modelValue: unref(newAddr).city,
																							"onUpdate:modelValue": ($event) => unref(newAddr).city = $event,
																							label: "المدينة / المنطقة",
																							variant: "outlined",
																							density: "comfortable",
																							rules: [(v) => !!v || "مطلوب"],
																							required: ""
																						}, null, 8, [
																							"modelValue",
																							"onUpdate:modelValue",
																							"rules"
																						])]),
																						_: 1
																					}),
																					createVNode(VCol, {
																						cols: "12",
																						sm: "6"
																					}, {
																						default: withCtx(() => [createVNode(VSelect, {
																							modelValue: unref(newAddr).label,
																							"onUpdate:modelValue": ($event) => unref(newAddr).label = $event,
																							items: [
																								{
																									title: "منزل",
																									value: "home"
																								},
																								{
																									title: "مكتب",
																									value: "office"
																								},
																								{
																									title: "أخرى",
																									value: "other"
																								}
																							],
																							label: "نوع العنوان",
																							variant: "outlined",
																							density: "comfortable"
																						}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																						_: 1
																					}),
																					createVNode(VCol, { cols: "12" }, {
																						default: withCtx(() => [createVNode(VCheckbox, {
																							modelValue: unref(newAddr).is_default,
																							"onUpdate:modelValue": ($event) => unref(newAddr).is_default = $event,
																							label: "تعيين كعنوان افتراضي",
																							color: "accent",
																							density: "comfortable",
																							"hide-details": ""
																						}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																						_: 1
																					})
																				]),
																				_: 1
																			}), unref(addrSaveError) ? (openBlock(), createBlock("div", {
																				key: 0,
																				class: "mt-2"
																			}, [createVNode(VAlert, {
																				type: "error",
																				density: "compact",
																				text: unref(addrSaveError)
																			}, null, 8, ["text"])])) : createCommentVNode("", true)]),
																			_: 1
																		}, 512)]),
																		_: 1
																	}),
																	createVNode(VDivider),
																	createVNode(VCardActions, { class: "pa-4 d-flex gap-2" }, {
																		default: withCtx(() => [createVNode(VBtn, {
																			variant: "outlined",
																			onClick: ($event) => showAddressDialog.value = false
																		}, {
																			default: withCtx(() => [createTextVNode("إلغاء")]),
																			_: 1
																		}, 8, ["onClick"]), createVNode(VBtn, {
																			color: "accent",
																			loading: unref(addrSaving),
																			onClick: saveAddress
																		}, {
																			default: withCtx(() => [createTextVNode(" حفظ العنوان ")]),
																			_: 1
																		}, 8, ["loading"])]),
																		_: 1
																	})
																]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 mb-4" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<h2 class="text-h6 font-weight-bold text-ink mb-2" data-v-c7f4fed2${_scopeId}>طريقة الدفع</h2><p class="text-caption text-slate-500 mb-3 mb-0" data-v-c7f4fed2${_scopeId}> البطاقة ومحفظة شبكني تتاحان الآن — ستُدفع فور تأكيد الطلب. </p>`);
																_push(ssrRenderComponent(VRadioGroup, {
																	modelValue: unref(paymentMethod),
																	"onUpdate:modelValue": ($event) => isRef(paymentMethod) ? paymentMethod.value = $event : null,
																	color: "accent",
																	class: "mt-2"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) {
																			_push(ssrRenderComponent(VRadio, {
																				value: "cod",
																				label: "الدفع عند الاستلام (نقدي)"
																			}, null, _parent, _scopeId));
																			_push(ssrRenderComponent(VRadio, {
																				value: "card",
																				label: "بطاقة بنكية"
																			}, null, _parent, _scopeId));
																			_push(ssrRenderComponent(VRadio, {
																				value: "wallet",
																				label: "محفظة شبكني"
																			}, null, _parent, _scopeId));
																		} else return [
																			createVNode(VRadio, {
																				value: "cod",
																				label: "الدفع عند الاستلام (نقدي)"
																			}),
																			createVNode(VRadio, {
																				value: "card",
																				label: "بطاقة بنكية"
																			}),
																			createVNode(VRadio, {
																				value: "wallet",
																				label: "محفظة شبكني"
																			})
																		];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [
																createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "طريقة الدفع"),
																createVNode("p", { class: "text-caption text-slate-500 mb-3 mb-0" }, " البطاقة ومحفظة شبكني تتاحان الآن — ستُدفع فور تأكيد الطلب. "),
																createVNode(VRadioGroup, {
																	modelValue: unref(paymentMethod),
																	"onUpdate:modelValue": ($event) => isRef(paymentMethod) ? paymentMethod.value = $event : null,
																	color: "accent",
																	class: "mt-2"
																}, {
																	default: withCtx(() => [
																		createVNode(VRadio, {
																			value: "cod",
																			label: "الدفع عند الاستلام (نقدي)"
																		}),
																		createVNode(VRadio, {
																			value: "card",
																			label: "بطاقة بنكية"
																		}),
																		createVNode(VRadio, {
																			value: "wallet",
																			label: "محفظة شبكني"
																		})
																	]),
																	_: 1
																}, 8, ["modelValue", "onUpdate:modelValue"])
															];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 mb-4" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<h2 class="text-h6 font-weight-bold text-ink mb-2" data-v-c7f4fed2${_scopeId}>كود الخصم</h2>`);
																_push(ssrRenderComponent(_component_CouponField, null, null, _parent, _scopeId));
															} else return [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "كود الخصم"), createVNode(_component_CouponField)];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 mb-4" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<h2 class="text-h6 font-weight-bold text-ink mb-2" data-v-c7f4fed2${_scopeId}>نقاط الولاء</h2><p class="text-caption text-slate-500 mb-2" data-v-c7f4fed2${_scopeId}> رصيدك: ${ssrInterpolate(unref(loyaltyBalance))} نقطة. 100 نقطة = 1.000 ${ssrInterpolate(unref(cartStore).currency)}</p>`);
																_push(ssrRenderComponent(VTextField, {
																	modelValue: unref(pointsToRedeem),
																	"onUpdate:modelValue": ($event) => isRef(pointsToRedeem) ? pointsToRedeem.value = $event : null,
																	modelModifiers: { number: true },
																	type: "number",
																	variant: "outlined",
																	density: "comfortable",
																	label: "نقاط للاسترداد (اختياري)",
																	"hide-details": ""
																}, null, _parent, _scopeId));
															} else return [
																createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "نقاط الولاء"),
																createVNode("p", { class: "text-caption text-slate-500 mb-2" }, " رصيدك: " + toDisplayString(unref(loyaltyBalance)) + " نقطة. 100 نقطة = 1.000 " + toDisplayString(unref(cartStore).currency), 1),
																createVNode(VTextField, {
																	modelValue: unref(pointsToRedeem),
																	"onUpdate:modelValue": ($event) => isRef(pointsToRedeem) ? pointsToRedeem.value = $event : null,
																	modelModifiers: { number: true },
																	type: "number",
																	variant: "outlined",
																	density: "comfortable",
																	label: "نقاط للاسترداد (اختياري)",
																	"hide-details": ""
																}, null, 8, ["modelValue", "onUpdate:modelValue"])
															];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 mb-4" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<h2 class="text-h6 font-weight-bold text-ink mb-3" data-v-c7f4fed2${_scopeId}>ملاحظات الطلب</h2>`);
																_push(ssrRenderComponent(VTextarea, {
																	modelValue: unref(notes),
																	"onUpdate:modelValue": ($event) => isRef(notes) ? notes.value = $event : null,
																	rows: "3",
																	variant: "outlined",
																	density: "comfortable",
																	placeholder: "أي تعليمات إضافية للمتاجر (اختياري)...",
																	"hide-details": ""
																}, null, _parent, _scopeId));
															} else return [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "ملاحظات الطلب"), createVNode(VTextarea, {
																modelValue: unref(notes),
																"onUpdate:modelValue": ($event) => isRef(notes) ? notes.value = $event : null,
																rows: "3",
																variant: "outlined",
																density: "comfortable",
																placeholder: "أي تعليمات إضافية للمتاجر (اختياري)...",
																"hide-details": ""
															}, null, 8, ["modelValue", "onUpdate:modelValue"])];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`<!--]-->`);
												}
											} else return [unref(cartLoading) && !unref(cartStore).cart ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(_component_BaseSkeleton, {
												type: "card",
												lines: 4,
												class: "mb-4"
											})])) : unref(cartStore).isEmpty ? (openBlock(), createBlock(_component_BaseEmptyState, {
												key: 1,
												icon: "mdi-cart-off",
												title: "سلتك فارغة",
												text: "لا يوجد ما تُكمل طلبه — أضف منتجات من المتاجر أولًا.",
												"action-text": "تصفّح المتاجر",
												class: "my-8",
												onAction: ($event) => unref(router).push("/stores")
											}, null, 8, ["onAction"])) : (openBlock(), createBlock(Fragment, { key: 2 }, [
												unref(checkout).error ? (openBlock(), createBlock("div", {
													key: 0,
													class: "mb-4"
												}, [createVNode(_component_BaseAlert, {
													"model-value": true,
													type: "error",
													title: "تعذّر إتمام الطلب",
													text: unref(checkout).error,
													dismissible: "",
													"onUpdate:modelValue": ($event) => unref(checkout).error = ""
												}, null, 8, ["text", "onUpdate:modelValue"])])) : createCommentVNode("", true),
												createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
													default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "مراجعة طلبك"), (openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
														return openBlock(), createBlock("div", {
															key: group.id,
															class: "review-group mb-4"
														}, [createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode(_component_NuxtLink, {
															to: `/stores/${group.slug}`,
															class: "store-heading text-decoration-none"
														}, {
															default: withCtx(() => [createVNode(VIcon, {
																size: "18",
																color: "accent"
															}, {
																default: withCtx(() => [createTextVNode("mdi-storefront-outline")]),
																_: 1
															}), createVNode("span", { class: "text-subtitle-1 font-weight-bold text-ink" }, toDisplayString(group.name), 1)]),
															_: 2
														}, 1032, ["to"]), createVNode("span", { class: "text-body-2 font-weight-semibold text-slate-600" }, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]), (openBlock(true), createBlock(Fragment, null, renderList(group.items, (line) => {
															return openBlock(), createBlock("div", {
																key: line.id,
																class: "review-line"
															}, [
																createVNode(_component_NuxtLink, {
																	to: `/products/${line.product.public_id}`,
																	class: "review-line-name text-decoration-none"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(line.product.name), 1)]),
																	_: 2
																}, 1032, ["to"]),
																line.variant ? (openBlock(), createBlock("span", {
																	key: 0,
																	class: "review-line-variant"
																}, toDisplayString(variantLabel(line.variant.attributes)), 1)) : createCommentVNode("", true),
																createVNode("span", { class: "ms-auto review-line-price" }, [createTextVNode(toDisplayString(unref(displayPrice)(line.line_total, unref(cartStore).currency)) + " ", 1), createVNode("span", { class: "text-caption text-slate-500" }, "× " + toDisplayString(line.quantity), 1)])
															]);
														}), 128))]);
													}), 128))]),
													_: 1
												}),
												createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
													default: withCtx(() => [createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-0" }, "عنوان التوصيل"), createVNode(_component_BaseButton, {
														label: "إدارة العناوين",
														variant: "ghost",
														size: "small",
														to: "/account/addresses"
													})]), unref(account).addressesLoading && !unref(account).addresses.length ? (openBlock(), createBlock("p", {
														key: 0,
														class: "text-body-2 text-slate-500 mb-0"
													}, " جارٍ تحميل العناوين... ")) : !unref(account).addresses.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
														key: 1,
														icon: "mdi-map-marker-plus-outline",
														title: "لا توجد عناوين",
														text: "أضف عنوانًا للتوصيل قبل إتمام الطلب.",
														"action-text": "أضف عنوان",
														class: "my-2",
														onAction: ($event) => showAddressDialog.value = true
													}, null, 8, ["onAction"])) : (openBlock(), createBlock(Fragment, { key: 2 }, [createVNode(VRadioGroup, {
														modelValue: unref(addressId),
														"onUpdate:modelValue": ($event) => isRef(addressId) ? addressId.value = $event : null,
														color: "accent",
														class: "mt-1"
													}, {
														default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(account).addresses, (addr) => {
															return openBlock(), createBlock(VRadio, {
																key: addr.id,
																value: addr.id,
																label: addressLabel(addr),
																class: "address-radio"
															}, null, 8, ["value", "label"]);
														}), 128))]),
														_: 1
													}, 8, ["modelValue", "onUpdate:modelValue"]), createVNode("div", { class: "mt-2" }, [createVNode(_component_BaseButton, {
														label: "+ أضف عنوان جديد",
														variant: "ghost",
														size: "small",
														color: "primary",
														onClick: ($event) => showAddressDialog.value = true
													}, null, 8, ["onClick"])])], 64))]),
													_: 1
												}),
												createVNode(VDialog, {
													modelValue: unref(showAddressDialog),
													"onUpdate:modelValue": ($event) => isRef(showAddressDialog) ? showAddressDialog.value = $event : null,
													"max-width": "560",
													scrollable: ""
												}, {
													default: withCtx(() => [createVNode(VCard, null, {
														default: withCtx(() => [
															createVNode(VCardTitle, { class: "d-flex align-center justify-space-between pa-4" }, {
																default: withCtx(() => [createVNode("span", { class: "text-h6 font-weight-bold" }, "إضافة عنوان جديد"), createVNode(VBtn, {
																	icon: "",
																	variant: "text",
																	size: "small",
																	onClick: ($event) => showAddressDialog.value = false
																}, {
																	default: withCtx(() => [createVNode(VIcon, null, {
																		default: withCtx(() => [createTextVNode("mdi-close")]),
																		_: 1
																	})]),
																	_: 1
																}, 8, ["onClick"])]),
																_: 1
															}),
															createVNode(VDivider),
															createVNode(VCardText, { class: "pa-4" }, {
																default: withCtx(() => [createVNode(VForm, {
																	ref_key: "addressForm",
																	ref: addressForm,
																	onSubmit: withModifiers(saveAddress, ["prevent"])
																}, {
																	default: withCtx(() => [createVNode(VRow, { dense: "" }, {
																		default: withCtx(() => [
																			createVNode(VCol, {
																				cols: "12",
																				sm: "6"
																			}, {
																				default: withCtx(() => [createVNode(VTextField, {
																					modelValue: unref(newAddr).name,
																					"onUpdate:modelValue": ($event) => unref(newAddr).name = $event,
																					label: "الاسم الكامل",
																					variant: "outlined",
																					density: "comfortable",
																					rules: [(v) => !!v || "مطلوب"],
																					required: ""
																				}, null, 8, [
																					"modelValue",
																					"onUpdate:modelValue",
																					"rules"
																				])]),
																				_: 1
																			}),
																			createVNode(VCol, {
																				cols: "12",
																				sm: "6"
																			}, {
																				default: withCtx(() => [createVNode(VTextField, {
																					modelValue: unref(newAddr).phone,
																					"onUpdate:modelValue": ($event) => unref(newAddr).phone = $event,
																					label: "رقم الهاتف",
																					variant: "outlined",
																					density: "comfortable",
																					rules: [(v) => !!v || "مطلوب"],
																					required: ""
																				}, null, 8, [
																					"modelValue",
																					"onUpdate:modelValue",
																					"rules"
																				])]),
																				_: 1
																			}),
																			createVNode(VCol, { cols: "12" }, {
																				default: withCtx(() => [createVNode(VTextField, {
																					modelValue: unref(newAddr).address_line1,
																					"onUpdate:modelValue": ($event) => unref(newAddr).address_line1 = $event,
																					label: "العنوان التفصيلي",
																					variant: "outlined",
																					density: "comfortable",
																					rules: [(v) => !!v || "مطلوب"],
																					required: ""
																				}, null, 8, [
																					"modelValue",
																					"onUpdate:modelValue",
																					"rules"
																				])]),
																				_: 1
																			}),
																			createVNode(VCol, {
																				cols: "12",
																				sm: "6"
																			}, {
																				default: withCtx(() => [createVNode(VTextField, {
																					modelValue: unref(newAddr).city,
																					"onUpdate:modelValue": ($event) => unref(newAddr).city = $event,
																					label: "المدينة / المنطقة",
																					variant: "outlined",
																					density: "comfortable",
																					rules: [(v) => !!v || "مطلوب"],
																					required: ""
																				}, null, 8, [
																					"modelValue",
																					"onUpdate:modelValue",
																					"rules"
																				])]),
																				_: 1
																			}),
																			createVNode(VCol, {
																				cols: "12",
																				sm: "6"
																			}, {
																				default: withCtx(() => [createVNode(VSelect, {
																					modelValue: unref(newAddr).label,
																					"onUpdate:modelValue": ($event) => unref(newAddr).label = $event,
																					items: [
																						{
																							title: "منزل",
																							value: "home"
																						},
																						{
																							title: "مكتب",
																							value: "office"
																						},
																						{
																							title: "أخرى",
																							value: "other"
																						}
																					],
																					label: "نوع العنوان",
																					variant: "outlined",
																					density: "comfortable"
																				}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																				_: 1
																			}),
																			createVNode(VCol, { cols: "12" }, {
																				default: withCtx(() => [createVNode(VCheckbox, {
																					modelValue: unref(newAddr).is_default,
																					"onUpdate:modelValue": ($event) => unref(newAddr).is_default = $event,
																					label: "تعيين كعنوان افتراضي",
																					color: "accent",
																					density: "comfortable",
																					"hide-details": ""
																				}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																				_: 1
																			})
																		]),
																		_: 1
																	}), unref(addrSaveError) ? (openBlock(), createBlock("div", {
																		key: 0,
																		class: "mt-2"
																	}, [createVNode(VAlert, {
																		type: "error",
																		density: "compact",
																		text: unref(addrSaveError)
																	}, null, 8, ["text"])])) : createCommentVNode("", true)]),
																	_: 1
																}, 512)]),
																_: 1
															}),
															createVNode(VDivider),
															createVNode(VCardActions, { class: "pa-4 d-flex gap-2" }, {
																default: withCtx(() => [createVNode(VBtn, {
																	variant: "outlined",
																	onClick: ($event) => showAddressDialog.value = false
																}, {
																	default: withCtx(() => [createTextVNode("إلغاء")]),
																	_: 1
																}, 8, ["onClick"]), createVNode(VBtn, {
																	color: "accent",
																	loading: unref(addrSaving),
																	onClick: saveAddress
																}, {
																	default: withCtx(() => [createTextVNode(" حفظ العنوان ")]),
																	_: 1
																}, 8, ["loading"])]),
																_: 1
															})
														]),
														_: 1
													})]),
													_: 1
												}, 8, ["modelValue", "onUpdate:modelValue"]),
												createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
													default: withCtx(() => [
														createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "طريقة الدفع"),
														createVNode("p", { class: "text-caption text-slate-500 mb-3 mb-0" }, " البطاقة ومحفظة شبكني تتاحان الآن — ستُدفع فور تأكيد الطلب. "),
														createVNode(VRadioGroup, {
															modelValue: unref(paymentMethod),
															"onUpdate:modelValue": ($event) => isRef(paymentMethod) ? paymentMethod.value = $event : null,
															color: "accent",
															class: "mt-2"
														}, {
															default: withCtx(() => [
																createVNode(VRadio, {
																	value: "cod",
																	label: "الدفع عند الاستلام (نقدي)"
																}),
																createVNode(VRadio, {
																	value: "card",
																	label: "بطاقة بنكية"
																}),
																createVNode(VRadio, {
																	value: "wallet",
																	label: "محفظة شبكني"
																})
															]),
															_: 1
														}, 8, ["modelValue", "onUpdate:modelValue"])
													]),
													_: 1
												}),
												createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
													default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "كود الخصم"), createVNode(_component_CouponField)]),
													_: 1
												}),
												createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
													default: withCtx(() => [
														createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "نقاط الولاء"),
														createVNode("p", { class: "text-caption text-slate-500 mb-2" }, " رصيدك: " + toDisplayString(unref(loyaltyBalance)) + " نقطة. 100 نقطة = 1.000 " + toDisplayString(unref(cartStore).currency), 1),
														createVNode(VTextField, {
															modelValue: unref(pointsToRedeem),
															"onUpdate:modelValue": ($event) => isRef(pointsToRedeem) ? pointsToRedeem.value = $event : null,
															modelModifiers: { number: true },
															type: "number",
															variant: "outlined",
															density: "comfortable",
															label: "نقاط للاسترداد (اختياري)",
															"hide-details": ""
														}, null, 8, ["modelValue", "onUpdate:modelValue"])
													]),
													_: 1
												}),
												createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
													default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "ملاحظات الطلب"), createVNode(VTextarea, {
														modelValue: unref(notes),
														"onUpdate:modelValue": ($event) => isRef(notes) ? notes.value = $event : null,
														rows: "3",
														variant: "outlined",
														density: "comfortable",
														placeholder: "أي تعليمات إضافية للمتاجر (اختياري)...",
														"hide-details": ""
													}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
													_: 1
												})
											], 64))];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										lg: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (!unref(cartStore).isEmpty) _push(ssrRenderComponent(_component_BaseCard, {
													class: "pa-5 sticky-summary",
													"data-aos": "fade-up",
													"data-aos-delay": "100"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<h2 class="text-h6 font-weight-bold text-ink mb-4" data-v-c7f4fed2${_scopeId}>ملخص الطلب</h2><!--[-->`);
															ssrRenderList(unref(cartStore).stores, (group) => {
																_push(`<div class="summary-row" data-v-c7f4fed2${_scopeId}><span class="text-slate-600" data-v-c7f4fed2${_scopeId}>${ssrInterpolate(group.name)}</span><span data-v-c7f4fed2${_scopeId}>${ssrInterpolate(unref(displayPrice)(group.total, unref(cartStore).currency))}</span></div>`);
															});
															_push(`<!--]--><div class="summary-row" data-v-c7f4fed2${_scopeId}><span class="text-slate-600" data-v-c7f4fed2${_scopeId}>الشحن</span><span data-v-c7f4fed2${_scopeId}>تُحتسب عند كل متجر</span></div>`);
															if (unref(cartStore).cart?.coupon && !unref(cartStore).cart.coupon.invalid) _push(`<div class="summary-row" data-v-c7f4fed2${_scopeId}><span class="text-slate-600" data-v-c7f4fed2${_scopeId}>الخصم (${ssrInterpolate(unref(cartStore).cart.coupon.code)})</span><span class="font-weight-semibold text-success" data-v-c7f4fed2${_scopeId}> −${ssrInterpolate(unref(displayPrice)(unref(cartStore).cart.coupon.discount ?? "0", unref(cartStore).currency))}</span></div>`);
															else _push(`<!---->`);
															_push(ssrRenderComponent(VDivider, { class: "my-3" }, null, _parent, _scopeId));
															_push(`<div class="summary-row summary-total" data-v-c7f4fed2${_scopeId}><span class="font-weight-bold" data-v-c7f4fed2${_scopeId}>الإجمالي</span><span class="text-h6 font-weight-bold text-primary" data-v-c7f4fed2${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency))}</span></div>`);
															_push(ssrRenderComponent(_component_BaseButton, {
																label: "تأكيد الطلب",
																color: "accent",
																block: "",
																class: "mt-4",
																size: "large",
																loading: unref(checkout).placing,
																disabled: !unref(canSubmit),
																onClick: submit
															}, null, _parent, _scopeId));
															if (!unref(canSubmit)) _push(`<p class="text-caption text-slate-500 text-center mt-2 mb-0" data-v-c7f4fed2${_scopeId}> أضف عنوان توصيل لتفعيل الزر. </p>`);
															else _push(`<!---->`);
														} else return [
															createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-4" }, "ملخص الطلب"),
															(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
																return openBlock(), createBlock("div", {
																	class: "summary-row",
																	key: group.id
																}, [createVNode("span", { class: "text-slate-600" }, toDisplayString(group.name), 1), createVNode("span", null, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]);
															}), 128)),
															createVNode("div", { class: "summary-row" }, [createVNode("span", { class: "text-slate-600" }, "الشحن"), createVNode("span", null, "تُحتسب عند كل متجر")]),
															unref(cartStore).cart?.coupon && !unref(cartStore).cart.coupon.invalid ? (openBlock(), createBlock("div", {
																key: 0,
																class: "summary-row"
															}, [createVNode("span", { class: "text-slate-600" }, "الخصم (" + toDisplayString(unref(cartStore).cart.coupon.code) + ")", 1), createVNode("span", { class: "font-weight-semibold text-success" }, " −" + toDisplayString(unref(displayPrice)(unref(cartStore).cart.coupon.discount ?? "0", unref(cartStore).currency)), 1)])) : createCommentVNode("", true),
															createVNode(VDivider, { class: "my-3" }),
															createVNode("div", { class: "summary-row summary-total" }, [createVNode("span", { class: "font-weight-bold" }, "الإجمالي"), createVNode("span", { class: "text-h6 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency)), 1)]),
															createVNode(_component_BaseButton, {
																label: "تأكيد الطلب",
																color: "accent",
																block: "",
																class: "mt-4",
																size: "large",
																loading: unref(checkout).placing,
																disabled: !unref(canSubmit),
																onClick: submit
															}, null, 8, ["loading", "disabled"]),
															!unref(canSubmit) ? (openBlock(), createBlock("p", {
																key: 1,
																class: "text-caption text-slate-500 text-center mt-2 mb-0"
															}, " أضف عنوان توصيل لتفعيل الزر. ")) : createCommentVNode("", true)
														];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
											} else return [!unref(cartStore).isEmpty ? (openBlock(), createBlock(_component_BaseCard, {
												key: 0,
												class: "pa-5 sticky-summary",
												"data-aos": "fade-up",
												"data-aos-delay": "100"
											}, {
												default: withCtx(() => [
													createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-4" }, "ملخص الطلب"),
													(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
														return openBlock(), createBlock("div", {
															class: "summary-row",
															key: group.id
														}, [createVNode("span", { class: "text-slate-600" }, toDisplayString(group.name), 1), createVNode("span", null, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]);
													}), 128)),
													createVNode("div", { class: "summary-row" }, [createVNode("span", { class: "text-slate-600" }, "الشحن"), createVNode("span", null, "تُحتسب عند كل متجر")]),
													unref(cartStore).cart?.coupon && !unref(cartStore).cart.coupon.invalid ? (openBlock(), createBlock("div", {
														key: 0,
														class: "summary-row"
													}, [createVNode("span", { class: "text-slate-600" }, "الخصم (" + toDisplayString(unref(cartStore).cart.coupon.code) + ")", 1), createVNode("span", { class: "font-weight-semibold text-success" }, " −" + toDisplayString(unref(displayPrice)(unref(cartStore).cart.coupon.discount ?? "0", unref(cartStore).currency)), 1)])) : createCommentVNode("", true),
													createVNode(VDivider, { class: "my-3" }),
													createVNode("div", { class: "summary-row summary-total" }, [createVNode("span", { class: "font-weight-bold" }, "الإجمالي"), createVNode("span", { class: "text-h6 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency)), 1)]),
													createVNode(_component_BaseButton, {
														label: "تأكيد الطلب",
														color: "accent",
														block: "",
														class: "mt-4",
														size: "large",
														loading: unref(checkout).placing,
														disabled: !unref(canSubmit),
														onClick: submit
													}, null, 8, ["loading", "disabled"]),
													!unref(canSubmit) ? (openBlock(), createBlock("p", {
														key: 1,
														class: "text-caption text-slate-500 text-center mt-2 mb-0"
													}, " أضف عنوان توصيل لتفعيل الزر. ")) : createCommentVNode("", true)
												]),
												_: 1
											})) : createCommentVNode("", true)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									lg: "8",
									"data-aos": "fade-up"
								}, {
									default: withCtx(() => [unref(cartLoading) && !unref(cartStore).cart ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(_component_BaseSkeleton, {
										type: "card",
										lines: 4,
										class: "mb-4"
									})])) : unref(cartStore).isEmpty ? (openBlock(), createBlock(_component_BaseEmptyState, {
										key: 1,
										icon: "mdi-cart-off",
										title: "سلتك فارغة",
										text: "لا يوجد ما تُكمل طلبه — أضف منتجات من المتاجر أولًا.",
										"action-text": "تصفّح المتاجر",
										class: "my-8",
										onAction: ($event) => unref(router).push("/stores")
									}, null, 8, ["onAction"])) : (openBlock(), createBlock(Fragment, { key: 2 }, [
										unref(checkout).error ? (openBlock(), createBlock("div", {
											key: 0,
											class: "mb-4"
										}, [createVNode(_component_BaseAlert, {
											"model-value": true,
											type: "error",
											title: "تعذّر إتمام الطلب",
											text: unref(checkout).error,
											dismissible: "",
											"onUpdate:modelValue": ($event) => unref(checkout).error = ""
										}, null, 8, ["text", "onUpdate:modelValue"])])) : createCommentVNode("", true),
										createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
											default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "مراجعة طلبك"), (openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
												return openBlock(), createBlock("div", {
													key: group.id,
													class: "review-group mb-4"
												}, [createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode(_component_NuxtLink, {
													to: `/stores/${group.slug}`,
													class: "store-heading text-decoration-none"
												}, {
													default: withCtx(() => [createVNode(VIcon, {
														size: "18",
														color: "accent"
													}, {
														default: withCtx(() => [createTextVNode("mdi-storefront-outline")]),
														_: 1
													}), createVNode("span", { class: "text-subtitle-1 font-weight-bold text-ink" }, toDisplayString(group.name), 1)]),
													_: 2
												}, 1032, ["to"]), createVNode("span", { class: "text-body-2 font-weight-semibold text-slate-600" }, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]), (openBlock(true), createBlock(Fragment, null, renderList(group.items, (line) => {
													return openBlock(), createBlock("div", {
														key: line.id,
														class: "review-line"
													}, [
														createVNode(_component_NuxtLink, {
															to: `/products/${line.product.public_id}`,
															class: "review-line-name text-decoration-none"
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(line.product.name), 1)]),
															_: 2
														}, 1032, ["to"]),
														line.variant ? (openBlock(), createBlock("span", {
															key: 0,
															class: "review-line-variant"
														}, toDisplayString(variantLabel(line.variant.attributes)), 1)) : createCommentVNode("", true),
														createVNode("span", { class: "ms-auto review-line-price" }, [createTextVNode(toDisplayString(unref(displayPrice)(line.line_total, unref(cartStore).currency)) + " ", 1), createVNode("span", { class: "text-caption text-slate-500" }, "× " + toDisplayString(line.quantity), 1)])
													]);
												}), 128))]);
											}), 128))]),
											_: 1
										}),
										createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
											default: withCtx(() => [createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-0" }, "عنوان التوصيل"), createVNode(_component_BaseButton, {
												label: "إدارة العناوين",
												variant: "ghost",
												size: "small",
												to: "/account/addresses"
											})]), unref(account).addressesLoading && !unref(account).addresses.length ? (openBlock(), createBlock("p", {
												key: 0,
												class: "text-body-2 text-slate-500 mb-0"
											}, " جارٍ تحميل العناوين... ")) : !unref(account).addresses.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
												key: 1,
												icon: "mdi-map-marker-plus-outline",
												title: "لا توجد عناوين",
												text: "أضف عنوانًا للتوصيل قبل إتمام الطلب.",
												"action-text": "أضف عنوان",
												class: "my-2",
												onAction: ($event) => showAddressDialog.value = true
											}, null, 8, ["onAction"])) : (openBlock(), createBlock(Fragment, { key: 2 }, [createVNode(VRadioGroup, {
												modelValue: unref(addressId),
												"onUpdate:modelValue": ($event) => isRef(addressId) ? addressId.value = $event : null,
												color: "accent",
												class: "mt-1"
											}, {
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(account).addresses, (addr) => {
													return openBlock(), createBlock(VRadio, {
														key: addr.id,
														value: addr.id,
														label: addressLabel(addr),
														class: "address-radio"
													}, null, 8, ["value", "label"]);
												}), 128))]),
												_: 1
											}, 8, ["modelValue", "onUpdate:modelValue"]), createVNode("div", { class: "mt-2" }, [createVNode(_component_BaseButton, {
												label: "+ أضف عنوان جديد",
												variant: "ghost",
												size: "small",
												color: "primary",
												onClick: ($event) => showAddressDialog.value = true
											}, null, 8, ["onClick"])])], 64))]),
											_: 1
										}),
										createVNode(VDialog, {
											modelValue: unref(showAddressDialog),
											"onUpdate:modelValue": ($event) => isRef(showAddressDialog) ? showAddressDialog.value = $event : null,
											"max-width": "560",
											scrollable: ""
										}, {
											default: withCtx(() => [createVNode(VCard, null, {
												default: withCtx(() => [
													createVNode(VCardTitle, { class: "d-flex align-center justify-space-between pa-4" }, {
														default: withCtx(() => [createVNode("span", { class: "text-h6 font-weight-bold" }, "إضافة عنوان جديد"), createVNode(VBtn, {
															icon: "",
															variant: "text",
															size: "small",
															onClick: ($event) => showAddressDialog.value = false
														}, {
															default: withCtx(() => [createVNode(VIcon, null, {
																default: withCtx(() => [createTextVNode("mdi-close")]),
																_: 1
															})]),
															_: 1
														}, 8, ["onClick"])]),
														_: 1
													}),
													createVNode(VDivider),
													createVNode(VCardText, { class: "pa-4" }, {
														default: withCtx(() => [createVNode(VForm, {
															ref_key: "addressForm",
															ref: addressForm,
															onSubmit: withModifiers(saveAddress, ["prevent"])
														}, {
															default: withCtx(() => [createVNode(VRow, { dense: "" }, {
																default: withCtx(() => [
																	createVNode(VCol, {
																		cols: "12",
																		sm: "6"
																	}, {
																		default: withCtx(() => [createVNode(VTextField, {
																			modelValue: unref(newAddr).name,
																			"onUpdate:modelValue": ($event) => unref(newAddr).name = $event,
																			label: "الاسم الكامل",
																			variant: "outlined",
																			density: "comfortable",
																			rules: [(v) => !!v || "مطلوب"],
																			required: ""
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"rules"
																		])]),
																		_: 1
																	}),
																	createVNode(VCol, {
																		cols: "12",
																		sm: "6"
																	}, {
																		default: withCtx(() => [createVNode(VTextField, {
																			modelValue: unref(newAddr).phone,
																			"onUpdate:modelValue": ($event) => unref(newAddr).phone = $event,
																			label: "رقم الهاتف",
																			variant: "outlined",
																			density: "comfortable",
																			rules: [(v) => !!v || "مطلوب"],
																			required: ""
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"rules"
																		])]),
																		_: 1
																	}),
																	createVNode(VCol, { cols: "12" }, {
																		default: withCtx(() => [createVNode(VTextField, {
																			modelValue: unref(newAddr).address_line1,
																			"onUpdate:modelValue": ($event) => unref(newAddr).address_line1 = $event,
																			label: "العنوان التفصيلي",
																			variant: "outlined",
																			density: "comfortable",
																			rules: [(v) => !!v || "مطلوب"],
																			required: ""
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"rules"
																		])]),
																		_: 1
																	}),
																	createVNode(VCol, {
																		cols: "12",
																		sm: "6"
																	}, {
																		default: withCtx(() => [createVNode(VTextField, {
																			modelValue: unref(newAddr).city,
																			"onUpdate:modelValue": ($event) => unref(newAddr).city = $event,
																			label: "المدينة / المنطقة",
																			variant: "outlined",
																			density: "comfortable",
																			rules: [(v) => !!v || "مطلوب"],
																			required: ""
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"rules"
																		])]),
																		_: 1
																	}),
																	createVNode(VCol, {
																		cols: "12",
																		sm: "6"
																	}, {
																		default: withCtx(() => [createVNode(VSelect, {
																			modelValue: unref(newAddr).label,
																			"onUpdate:modelValue": ($event) => unref(newAddr).label = $event,
																			items: [
																				{
																					title: "منزل",
																					value: "home"
																				},
																				{
																					title: "مكتب",
																					value: "office"
																				},
																				{
																					title: "أخرى",
																					value: "other"
																				}
																			],
																			label: "نوع العنوان",
																			variant: "outlined",
																			density: "comfortable"
																		}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																		_: 1
																	}),
																	createVNode(VCol, { cols: "12" }, {
																		default: withCtx(() => [createVNode(VCheckbox, {
																			modelValue: unref(newAddr).is_default,
																			"onUpdate:modelValue": ($event) => unref(newAddr).is_default = $event,
																			label: "تعيين كعنوان افتراضي",
																			color: "accent",
																			density: "comfortable",
																			"hide-details": ""
																		}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																		_: 1
																	})
																]),
																_: 1
															}), unref(addrSaveError) ? (openBlock(), createBlock("div", {
																key: 0,
																class: "mt-2"
															}, [createVNode(VAlert, {
																type: "error",
																density: "compact",
																text: unref(addrSaveError)
															}, null, 8, ["text"])])) : createCommentVNode("", true)]),
															_: 1
														}, 512)]),
														_: 1
													}),
													createVNode(VDivider),
													createVNode(VCardActions, { class: "pa-4 d-flex gap-2" }, {
														default: withCtx(() => [createVNode(VBtn, {
															variant: "outlined",
															onClick: ($event) => showAddressDialog.value = false
														}, {
															default: withCtx(() => [createTextVNode("إلغاء")]),
															_: 1
														}, 8, ["onClick"]), createVNode(VBtn, {
															color: "accent",
															loading: unref(addrSaving),
															onClick: saveAddress
														}, {
															default: withCtx(() => [createTextVNode(" حفظ العنوان ")]),
															_: 1
														}, 8, ["loading"])]),
														_: 1
													})
												]),
												_: 1
											})]),
											_: 1
										}, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
											default: withCtx(() => [
												createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "طريقة الدفع"),
												createVNode("p", { class: "text-caption text-slate-500 mb-3 mb-0" }, " البطاقة ومحفظة شبكني تتاحان الآن — ستُدفع فور تأكيد الطلب. "),
												createVNode(VRadioGroup, {
													modelValue: unref(paymentMethod),
													"onUpdate:modelValue": ($event) => isRef(paymentMethod) ? paymentMethod.value = $event : null,
													color: "accent",
													class: "mt-2"
												}, {
													default: withCtx(() => [
														createVNode(VRadio, {
															value: "cod",
															label: "الدفع عند الاستلام (نقدي)"
														}),
														createVNode(VRadio, {
															value: "card",
															label: "بطاقة بنكية"
														}),
														createVNode(VRadio, {
															value: "wallet",
															label: "محفظة شبكني"
														})
													]),
													_: 1
												}, 8, ["modelValue", "onUpdate:modelValue"])
											]),
											_: 1
										}),
										createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
											default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "كود الخصم"), createVNode(_component_CouponField)]),
											_: 1
										}),
										createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
											default: withCtx(() => [
												createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "نقاط الولاء"),
												createVNode("p", { class: "text-caption text-slate-500 mb-2" }, " رصيدك: " + toDisplayString(unref(loyaltyBalance)) + " نقطة. 100 نقطة = 1.000 " + toDisplayString(unref(cartStore).currency), 1),
												createVNode(VTextField, {
													modelValue: unref(pointsToRedeem),
													"onUpdate:modelValue": ($event) => isRef(pointsToRedeem) ? pointsToRedeem.value = $event : null,
													modelModifiers: { number: true },
													type: "number",
													variant: "outlined",
													density: "comfortable",
													label: "نقاط للاسترداد (اختياري)",
													"hide-details": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])
											]),
											_: 1
										}),
										createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
											default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "ملاحظات الطلب"), createVNode(VTextarea, {
												modelValue: unref(notes),
												"onUpdate:modelValue": ($event) => isRef(notes) ? notes.value = $event : null,
												rows: "3",
												variant: "outlined",
												density: "comfortable",
												placeholder: "أي تعليمات إضافية للمتاجر (اختياري)...",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 1
										})
									], 64))]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									lg: "4"
								}, {
									default: withCtx(() => [!unref(cartStore).isEmpty ? (openBlock(), createBlock(_component_BaseCard, {
										key: 0,
										class: "pa-5 sticky-summary",
										"data-aos": "fade-up",
										"data-aos-delay": "100"
									}, {
										default: withCtx(() => [
											createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-4" }, "ملخص الطلب"),
											(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
												return openBlock(), createBlock("div", {
													class: "summary-row",
													key: group.id
												}, [createVNode("span", { class: "text-slate-600" }, toDisplayString(group.name), 1), createVNode("span", null, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]);
											}), 128)),
											createVNode("div", { class: "summary-row" }, [createVNode("span", { class: "text-slate-600" }, "الشحن"), createVNode("span", null, "تُحتسب عند كل متجر")]),
											unref(cartStore).cart?.coupon && !unref(cartStore).cart.coupon.invalid ? (openBlock(), createBlock("div", {
												key: 0,
												class: "summary-row"
											}, [createVNode("span", { class: "text-slate-600" }, "الخصم (" + toDisplayString(unref(cartStore).cart.coupon.code) + ")", 1), createVNode("span", { class: "font-weight-semibold text-success" }, " −" + toDisplayString(unref(displayPrice)(unref(cartStore).cart.coupon.discount ?? "0", unref(cartStore).currency)), 1)])) : createCommentVNode("", true),
											createVNode(VDivider, { class: "my-3" }),
											createVNode("div", { class: "summary-row summary-total" }, [createVNode("span", { class: "font-weight-bold" }, "الإجمالي"), createVNode("span", { class: "text-h6 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency)), 1)]),
											createVNode(_component_BaseButton, {
												label: "تأكيد الطلب",
												color: "accent",
												block: "",
												class: "mt-4",
												size: "large",
												loading: unref(checkout).placing,
												disabled: !unref(canSubmit),
												onClick: submit
											}, null, 8, ["loading", "disabled"]),
											!unref(canSubmit) ? (openBlock(), createBlock("p", {
												key: 1,
												class: "text-caption text-slate-500 text-center mt-2 mb-0"
											}, " أضف عنوان توصيل لتفعيل الزر. ")) : createCommentVNode("", true)
										]),
										_: 1
									})) : createCommentVNode("", true)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(VBreadcrumbs, {
						class: "px-0 pt-4 pb-3",
						"data-aos": "fade-down"
					}, {
						default: withCtx(() => [
							createVNode(VBreadcrumbsItem, { to: "/" }, {
								default: withCtx(() => [createTextVNode("الرئيسية")]),
								_: 1
							}),
							createVNode(VBreadcrumbsItem, { to: "/cart" }, {
								default: withCtx(() => [createTextVNode("السلة")]),
								_: 1
							}),
							createVNode(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
								default: withCtx(() => [createTextVNode("إتمام الطلب")]),
								_: 1
							})
						]),
						_: 1
					}), unref(checkout).placedOrder ? (openBlock(), createBlock(_component_BaseCard, {
						key: 0,
						class: "pa-6 success-card my-6",
						"max-width": "640",
						"data-aos": "zoom-in",
						"data-aos-duration": "600"
					}, {
						default: withCtx(() => [
							createVNode("div", { class: "success-icon mb-4" }, [createVNode(VIcon, {
								icon: "mdi-check-circle-outline",
								size: "40"
							})]),
							createVNode("h1", { class: "text-h5 font-weight-bold text-ink mb-2" }, "تم استلام طلبك بنجاح ✓"),
							createVNode("p", { class: "text-body-2 text-slate-600 mb-1" }, [createTextVNode(" رقم الطلب: "), createVNode(_component_NuxtLink, {
								to: `/account/orders/${unref(checkout).placedOrder.id}`,
								class: "order-number font-weight-bold text-decoration-none",
								dir: "ltr"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(checkout).placedOrder.order_number), 1)]),
								_: 1
							}, 8, ["to"])]),
							createVNode("p", { class: "text-body-2 text-slate-600 mb-4" }, " سيتم تجهيز طلبك على يد كل متجر على حدة — تابع الحالة من «طلباتي». "),
							(openBlock(true), createBlock(Fragment, null, renderList(unref(checkout).placedOrder.sub_orders ?? [], (sub) => {
								return openBlock(), createBlock("div", {
									key: sub.id,
									class: "sub-order-row"
								}, [createVNode("span", { class: "font-weight-semibold text-ink" }, toDisplayString(sub.store?.name ?? "متجر"), 1), createVNode("span", { class: ["text-body-2", sub.status === "cancelled" ? "text-error" : "text-slate-600"] }, [createTextVNode(toDisplayString(unref(displayPrice)(sub.total, sub.currency)) + " ", 1), sub.status === "cancelled" ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode("— أُلغي (فشل الدفع)")], 64)) : createCommentVNode("", true)], 2)]);
							}), 128)),
							createVNode("p", { class: ["text-body-2 mt-3 mb-0", unref(checkout).placedOrder.payment_status === "paid" ? "text-success" : "text-slate-600"] }, [unref(checkout).placedOrder.payment_status === "paid" ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode(VIcon, {
								icon: "mdi-shield-check",
								size: "16",
								class: "me-1"
							}), createTextVNode("تم تأكيد الدفع بنجاح. ")], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createTextVNode(" الدفع عند الاستلام — ستدفع عند وصول الطلب. ")], 64))], 2),
							createVNode(VDivider, { class: "my-4" }),
							createVNode("div", { class: "d-flex flex-wrap gap-3" }, [createVNode(_component_BaseButton, {
								label: "متابعة طلباتي",
								color: "primary",
								to: "/account/orders"
							}), createVNode(_component_BaseButton, {
								label: "تصفّح المتاجر",
								variant: "outline",
								to: "/stores"
							})])
						]),
						_: 1
					})) : (openBlock(), createBlock(VRow, { key: 1 }, {
						default: withCtx(() => [createVNode(VCol, {
							cols: "12",
							lg: "8",
							"data-aos": "fade-up"
						}, {
							default: withCtx(() => [unref(cartLoading) && !unref(cartStore).cart ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(_component_BaseSkeleton, {
								type: "card",
								lines: 4,
								class: "mb-4"
							})])) : unref(cartStore).isEmpty ? (openBlock(), createBlock(_component_BaseEmptyState, {
								key: 1,
								icon: "mdi-cart-off",
								title: "سلتك فارغة",
								text: "لا يوجد ما تُكمل طلبه — أضف منتجات من المتاجر أولًا.",
								"action-text": "تصفّح المتاجر",
								class: "my-8",
								onAction: ($event) => unref(router).push("/stores")
							}, null, 8, ["onAction"])) : (openBlock(), createBlock(Fragment, { key: 2 }, [
								unref(checkout).error ? (openBlock(), createBlock("div", {
									key: 0,
									class: "mb-4"
								}, [createVNode(_component_BaseAlert, {
									"model-value": true,
									type: "error",
									title: "تعذّر إتمام الطلب",
									text: unref(checkout).error,
									dismissible: "",
									"onUpdate:modelValue": ($event) => unref(checkout).error = ""
								}, null, 8, ["text", "onUpdate:modelValue"])])) : createCommentVNode("", true),
								createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
									default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "مراجعة طلبك"), (openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
										return openBlock(), createBlock("div", {
											key: group.id,
											class: "review-group mb-4"
										}, [createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode(_component_NuxtLink, {
											to: `/stores/${group.slug}`,
											class: "store-heading text-decoration-none"
										}, {
											default: withCtx(() => [createVNode(VIcon, {
												size: "18",
												color: "accent"
											}, {
												default: withCtx(() => [createTextVNode("mdi-storefront-outline")]),
												_: 1
											}), createVNode("span", { class: "text-subtitle-1 font-weight-bold text-ink" }, toDisplayString(group.name), 1)]),
											_: 2
										}, 1032, ["to"]), createVNode("span", { class: "text-body-2 font-weight-semibold text-slate-600" }, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]), (openBlock(true), createBlock(Fragment, null, renderList(group.items, (line) => {
											return openBlock(), createBlock("div", {
												key: line.id,
												class: "review-line"
											}, [
												createVNode(_component_NuxtLink, {
													to: `/products/${line.product.public_id}`,
													class: "review-line-name text-decoration-none"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(line.product.name), 1)]),
													_: 2
												}, 1032, ["to"]),
												line.variant ? (openBlock(), createBlock("span", {
													key: 0,
													class: "review-line-variant"
												}, toDisplayString(variantLabel(line.variant.attributes)), 1)) : createCommentVNode("", true),
												createVNode("span", { class: "ms-auto review-line-price" }, [createTextVNode(toDisplayString(unref(displayPrice)(line.line_total, unref(cartStore).currency)) + " ", 1), createVNode("span", { class: "text-caption text-slate-500" }, "× " + toDisplayString(line.quantity), 1)])
											]);
										}), 128))]);
									}), 128))]),
									_: 1
								}),
								createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
									default: withCtx(() => [createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-0" }, "عنوان التوصيل"), createVNode(_component_BaseButton, {
										label: "إدارة العناوين",
										variant: "ghost",
										size: "small",
										to: "/account/addresses"
									})]), unref(account).addressesLoading && !unref(account).addresses.length ? (openBlock(), createBlock("p", {
										key: 0,
										class: "text-body-2 text-slate-500 mb-0"
									}, " جارٍ تحميل العناوين... ")) : !unref(account).addresses.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
										key: 1,
										icon: "mdi-map-marker-plus-outline",
										title: "لا توجد عناوين",
										text: "أضف عنوانًا للتوصيل قبل إتمام الطلب.",
										"action-text": "أضف عنوان",
										class: "my-2",
										onAction: ($event) => showAddressDialog.value = true
									}, null, 8, ["onAction"])) : (openBlock(), createBlock(Fragment, { key: 2 }, [createVNode(VRadioGroup, {
										modelValue: unref(addressId),
										"onUpdate:modelValue": ($event) => isRef(addressId) ? addressId.value = $event : null,
										color: "accent",
										class: "mt-1"
									}, {
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(account).addresses, (addr) => {
											return openBlock(), createBlock(VRadio, {
												key: addr.id,
												value: addr.id,
												label: addressLabel(addr),
												class: "address-radio"
											}, null, 8, ["value", "label"]);
										}), 128))]),
										_: 1
									}, 8, ["modelValue", "onUpdate:modelValue"]), createVNode("div", { class: "mt-2" }, [createVNode(_component_BaseButton, {
										label: "+ أضف عنوان جديد",
										variant: "ghost",
										size: "small",
										color: "primary",
										onClick: ($event) => showAddressDialog.value = true
									}, null, 8, ["onClick"])])], 64))]),
									_: 1
								}),
								createVNode(VDialog, {
									modelValue: unref(showAddressDialog),
									"onUpdate:modelValue": ($event) => isRef(showAddressDialog) ? showAddressDialog.value = $event : null,
									"max-width": "560",
									scrollable: ""
								}, {
									default: withCtx(() => [createVNode(VCard, null, {
										default: withCtx(() => [
											createVNode(VCardTitle, { class: "d-flex align-center justify-space-between pa-4" }, {
												default: withCtx(() => [createVNode("span", { class: "text-h6 font-weight-bold" }, "إضافة عنوان جديد"), createVNode(VBtn, {
													icon: "",
													variant: "text",
													size: "small",
													onClick: ($event) => showAddressDialog.value = false
												}, {
													default: withCtx(() => [createVNode(VIcon, null, {
														default: withCtx(() => [createTextVNode("mdi-close")]),
														_: 1
													})]),
													_: 1
												}, 8, ["onClick"])]),
												_: 1
											}),
											createVNode(VDivider),
											createVNode(VCardText, { class: "pa-4" }, {
												default: withCtx(() => [createVNode(VForm, {
													ref_key: "addressForm",
													ref: addressForm,
													onSubmit: withModifiers(saveAddress, ["prevent"])
												}, {
													default: withCtx(() => [createVNode(VRow, { dense: "" }, {
														default: withCtx(() => [
															createVNode(VCol, {
																cols: "12",
																sm: "6"
															}, {
																default: withCtx(() => [createVNode(VTextField, {
																	modelValue: unref(newAddr).name,
																	"onUpdate:modelValue": ($event) => unref(newAddr).name = $event,
																	label: "الاسم الكامل",
																	variant: "outlined",
																	density: "comfortable",
																	rules: [(v) => !!v || "مطلوب"],
																	required: ""
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"rules"
																])]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "12",
																sm: "6"
															}, {
																default: withCtx(() => [createVNode(VTextField, {
																	modelValue: unref(newAddr).phone,
																	"onUpdate:modelValue": ($event) => unref(newAddr).phone = $event,
																	label: "رقم الهاتف",
																	variant: "outlined",
																	density: "comfortable",
																	rules: [(v) => !!v || "مطلوب"],
																	required: ""
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"rules"
																])]),
																_: 1
															}),
															createVNode(VCol, { cols: "12" }, {
																default: withCtx(() => [createVNode(VTextField, {
																	modelValue: unref(newAddr).address_line1,
																	"onUpdate:modelValue": ($event) => unref(newAddr).address_line1 = $event,
																	label: "العنوان التفصيلي",
																	variant: "outlined",
																	density: "comfortable",
																	rules: [(v) => !!v || "مطلوب"],
																	required: ""
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"rules"
																])]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "12",
																sm: "6"
															}, {
																default: withCtx(() => [createVNode(VTextField, {
																	modelValue: unref(newAddr).city,
																	"onUpdate:modelValue": ($event) => unref(newAddr).city = $event,
																	label: "المدينة / المنطقة",
																	variant: "outlined",
																	density: "comfortable",
																	rules: [(v) => !!v || "مطلوب"],
																	required: ""
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"rules"
																])]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "12",
																sm: "6"
															}, {
																default: withCtx(() => [createVNode(VSelect, {
																	modelValue: unref(newAddr).label,
																	"onUpdate:modelValue": ($event) => unref(newAddr).label = $event,
																	items: [
																		{
																			title: "منزل",
																			value: "home"
																		},
																		{
																			title: "مكتب",
																			value: "office"
																		},
																		{
																			title: "أخرى",
																			value: "other"
																		}
																	],
																	label: "نوع العنوان",
																	variant: "outlined",
																	density: "comfortable"
																}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																_: 1
															}),
															createVNode(VCol, { cols: "12" }, {
																default: withCtx(() => [createVNode(VCheckbox, {
																	modelValue: unref(newAddr).is_default,
																	"onUpdate:modelValue": ($event) => unref(newAddr).is_default = $event,
																	label: "تعيين كعنوان افتراضي",
																	color: "accent",
																	density: "comfortable",
																	"hide-details": ""
																}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																_: 1
															})
														]),
														_: 1
													}), unref(addrSaveError) ? (openBlock(), createBlock("div", {
														key: 0,
														class: "mt-2"
													}, [createVNode(VAlert, {
														type: "error",
														density: "compact",
														text: unref(addrSaveError)
													}, null, 8, ["text"])])) : createCommentVNode("", true)]),
													_: 1
												}, 512)]),
												_: 1
											}),
											createVNode(VDivider),
											createVNode(VCardActions, { class: "pa-4 d-flex gap-2" }, {
												default: withCtx(() => [createVNode(VBtn, {
													variant: "outlined",
													onClick: ($event) => showAddressDialog.value = false
												}, {
													default: withCtx(() => [createTextVNode("إلغاء")]),
													_: 1
												}, 8, ["onClick"]), createVNode(VBtn, {
													color: "accent",
													loading: unref(addrSaving),
													onClick: saveAddress
												}, {
													default: withCtx(() => [createTextVNode(" حفظ العنوان ")]),
													_: 1
												}, 8, ["loading"])]),
												_: 1
											})
										]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"]),
								createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
									default: withCtx(() => [
										createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "طريقة الدفع"),
										createVNode("p", { class: "text-caption text-slate-500 mb-3 mb-0" }, " البطاقة ومحفظة شبكني تتاحان الآن — ستُدفع فور تأكيد الطلب. "),
										createVNode(VRadioGroup, {
											modelValue: unref(paymentMethod),
											"onUpdate:modelValue": ($event) => isRef(paymentMethod) ? paymentMethod.value = $event : null,
											color: "accent",
											class: "mt-2"
										}, {
											default: withCtx(() => [
												createVNode(VRadio, {
													value: "cod",
													label: "الدفع عند الاستلام (نقدي)"
												}),
												createVNode(VRadio, {
													value: "card",
													label: "بطاقة بنكية"
												}),
												createVNode(VRadio, {
													value: "wallet",
													label: "محفظة شبكني"
												})
											]),
											_: 1
										}, 8, ["modelValue", "onUpdate:modelValue"])
									]),
									_: 1
								}),
								createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
									default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "كود الخصم"), createVNode(_component_CouponField)]),
									_: 1
								}),
								createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
									default: withCtx(() => [
										createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-2" }, "نقاط الولاء"),
										createVNode("p", { class: "text-caption text-slate-500 mb-2" }, " رصيدك: " + toDisplayString(unref(loyaltyBalance)) + " نقطة. 100 نقطة = 1.000 " + toDisplayString(unref(cartStore).currency), 1),
										createVNode(VTextField, {
											modelValue: unref(pointsToRedeem),
											"onUpdate:modelValue": ($event) => isRef(pointsToRedeem) ? pointsToRedeem.value = $event : null,
											modelModifiers: { number: true },
											type: "number",
											variant: "outlined",
											density: "comfortable",
											label: "نقاط للاسترداد (اختياري)",
											"hide-details": ""
										}, null, 8, ["modelValue", "onUpdate:modelValue"])
									]),
									_: 1
								}),
								createVNode(_component_BaseCard, { class: "pa-5 mb-4" }, {
									default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "ملاحظات الطلب"), createVNode(VTextarea, {
										modelValue: unref(notes),
										"onUpdate:modelValue": ($event) => isRef(notes) ? notes.value = $event : null,
										rows: "3",
										variant: "outlined",
										density: "comfortable",
										placeholder: "أي تعليمات إضافية للمتاجر (اختياري)...",
										"hide-details": ""
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									_: 1
								})
							], 64))]),
							_: 1
						}), createVNode(VCol, {
							cols: "12",
							lg: "4"
						}, {
							default: withCtx(() => [!unref(cartStore).isEmpty ? (openBlock(), createBlock(_component_BaseCard, {
								key: 0,
								class: "pa-5 sticky-summary",
								"data-aos": "fade-up",
								"data-aos-delay": "100"
							}, {
								default: withCtx(() => [
									createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-4" }, "ملخص الطلب"),
									(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
										return openBlock(), createBlock("div", {
											class: "summary-row",
											key: group.id
										}, [createVNode("span", { class: "text-slate-600" }, toDisplayString(group.name), 1), createVNode("span", null, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]);
									}), 128)),
									createVNode("div", { class: "summary-row" }, [createVNode("span", { class: "text-slate-600" }, "الشحن"), createVNode("span", null, "تُحتسب عند كل متجر")]),
									unref(cartStore).cart?.coupon && !unref(cartStore).cart.coupon.invalid ? (openBlock(), createBlock("div", {
										key: 0,
										class: "summary-row"
									}, [createVNode("span", { class: "text-slate-600" }, "الخصم (" + toDisplayString(unref(cartStore).cart.coupon.code) + ")", 1), createVNode("span", { class: "font-weight-semibold text-success" }, " −" + toDisplayString(unref(displayPrice)(unref(cartStore).cart.coupon.discount ?? "0", unref(cartStore).currency)), 1)])) : createCommentVNode("", true),
									createVNode(VDivider, { class: "my-3" }),
									createVNode("div", { class: "summary-row summary-total" }, [createVNode("span", { class: "font-weight-bold" }, "الإجمالي"), createVNode("span", { class: "text-h6 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency)), 1)]),
									createVNode(_component_BaseButton, {
										label: "تأكيد الطلب",
										color: "accent",
										block: "",
										class: "mt-4",
										size: "large",
										loading: unref(checkout).placing,
										disabled: !unref(canSubmit),
										onClick: submit
									}, null, 8, ["loading", "disabled"]),
									!unref(canSubmit) ? (openBlock(), createBlock("p", {
										key: 1,
										class: "text-caption text-slate-500 text-center mt-2 mb-0"
									}, " أضف عنوان توصيل لتفعيل الزر. ")) : createCommentVNode("", true)
								]),
								_: 1
							})) : createCommentVNode("", true)]),
							_: 1
						})]),
						_: 1
					}))];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/pages/checkout.vue
var _sfc_setup = checkout_vue_vue_type_script_setup_true_lang_default.setup;
checkout_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/checkout.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var checkout_default = /*#__PURE__*/ _plugin_vue_export_helper_default(checkout_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c7f4fed2"]]);

export { checkout_default as default };
//# sourceMappingURL=checkout-CyyBFS5N.mjs.map
