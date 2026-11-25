import { b as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { m as mapFetchError } from './http-CY3k4che.mjs';
import { a as useCartStore, u as useAuthStore, b as unavailableReason } from './auth-xTqoD1xO.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VBreadcrumbs, a as VBreadcrumbsItem } from './VBreadcrumbs-CNHpV8Q-.mjs';
import { v as variantAttributeLabel } from './variants-C6iBKaiN.mjs';
import { C as CouponField_default } from './CouponField-CcCGMhpx.mjs';
import { defineComponent, ref, mergeProps, withCtx, createTextVNode, createVNode, unref, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
import './density-DwNrJ-q5.mjs';
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './seo-BCZKG3QB.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VCard-DcnrgeKe.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseTextField-BKcQlV4m.mjs';
import './VTextField-XB_xfb4H.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './transitions-B-gL5Oud.mjs';

//#region app/pages/cart.vue?vue&type=script&setup=true&lang.ts
var cart_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "cart",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		const cartStore = useCartStore();
		const authStore = useAuthStore();
		const assetUrl = useAssetUrl();
		const clearing = ref(false);
		function variantLabel(attributes) {
			if (attributes && Object.keys(attributes).length > 0) return Object.entries(attributes).map(([key, value]) => `${variantAttributeLabel(key)}: ${value}`).join(" — ");
			return "";
		}
		async function changeQty(itemId, quantity) {
			try {
				await cartStore.updateQuantity(itemId, quantity);
			} catch (e) {
				if (mapFetchError(e).code === "insufficient_stock") await cartStore.refresh();
			}
		}
		async function removeLine(itemId) {
			try {
				await cartStore.remove(itemId);
			} catch {}
		}
		async function clearCart() {
			clearing.value = true;
			try {
				await cartStore.clear();
			} finally {
				clearing.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseButton = BaseButton_default;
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
									_push(ssrRenderComponent(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`السلة`);
											else return [createTextVNode("السلة")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VBreadcrumbsItem, { to: "/" }, {
									default: withCtx(() => [createTextVNode("الرئيسية")]),
									_: 1
								}), createVNode(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
									default: withCtx(() => [createTextVNode("السلة")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<h1 class="text-h4 font-weight-bold text-ink mb-2" data-v-2056b54a${_scopeId}>سلة التسوق</h1>`);
						if (!unref(cartStore).isEmpty) _push(`<p class="text-body-2 text-slate-600 mb-5" data-v-2056b54a${_scopeId}>${ssrInterpolate(unref(cartStore).itemsCount)} عنصرًا عبر ${ssrInterpolate(unref(cartStore).stores.length)} متجر </p>`);
						else _push(`<!---->`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										lg: "8",
										"data-aos": "fade-up"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (unref(cartStore).loading && unref(cartStore).cart === null) {
													_push(`<div data-v-2056b54a${_scopeId}>`);
													_push(ssrRenderComponent(_component_BaseSkeleton, {
														type: "card",
														lines: 4,
														class: "mb-4"
													}, null, _parent, _scopeId));
													_push(ssrRenderComponent(_component_BaseSkeleton, {
														type: "card",
														lines: 4
													}, null, _parent, _scopeId));
													_push(`</div>`);
												} else if (unref(cartStore).isEmpty && !unref(cartStore).unavailable.length) _push(ssrRenderComponent(_component_BaseEmptyState, {
													icon: "mdi-cart-off",
													title: "سلتك فارغة",
													text: "لا توجد عناصر بعد — تصفّح المتاجر والمنتجات لتبدأ التسوق.",
													"action-text": "تصفّح المتاجر",
													class: "my-8",
													onAction: ($event) => unref(router).push("/stores")
												}, null, _parent, _scopeId));
												else {
													_push(`<!--[--><!--[-->`);
													ssrRenderList(unref(cartStore).unavailable, (line) => {
														_push(ssrRenderComponent(_component_BaseCard, {
															key: `${line.product_id}:${line.variant_id}`,
															class: "pa-5 mb-4"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(`<span data-v-2056b54a${_scopeId}>المنتج ${ssrInterpolate(line.product_id)}: ${ssrInterpolate(unref(unavailableReason)(line.reason))}</span>`);
																	_push(ssrRenderComponent(VBtn, {
																		variant: "text",
																		color: "error",
																		onClick: ($event) => unref(cartStore).removeUnavailable(line)
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`إزالة`);
																			else return [createTextVNode("إزالة")];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																} else return [createVNode("span", null, "المنتج " + toDisplayString(line.product_id) + ": " + toDisplayString(unref(unavailableReason)(line.reason)), 1), createVNode(VBtn, {
																	variant: "text",
																	color: "error",
																	onClick: ($event) => unref(cartStore).removeUnavailable(line)
																}, {
																	default: withCtx(() => [createTextVNode("إزالة")]),
																	_: 1
																}, 8, ["onClick"])];
															}),
															_: 2
														}, _parent, _scopeId));
													});
													_push(`<!--]-->`);
													if (unref(cartStore).error) {
														_push(`<div class="mb-4" data-v-2056b54a${_scopeId}>`);
														_push(ssrRenderComponent(_component_BaseAlert, {
															"model-value": true,
															type: "error",
															text: unref(cartStore).error,
															dismissible: "",
															"onUpdate:modelValue": ($event) => unref(cartStore).error = ""
														}, null, _parent, _scopeId));
														_push(`</div>`);
													} else _push(`<!---->`);
													_push(`<div class="cart-store-cards" data-v-2056b54a${_scopeId}><!--[-->`);
													ssrRenderList(unref(cartStore).stores, (group, index) => {
														_push(ssrRenderComponent(_component_BaseCard, {
															key: group.id,
															class: "pa-5 mb-4",
															"data-aos": "fade-up",
															"data-aos-delay": index % 6 * 100
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(`<div class="d-flex align-center justify-space-between mb-3" data-v-2056b54a${_scopeId}>`);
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
																				_push(`<span class="text-subtitle-1 font-weight-bold text-ink" data-v-2056b54a${_scopeId}>${ssrInterpolate(group.name)}</span>`);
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
																	_push(`<span class="text-body-2 font-weight-semibold text-slate-500" data-v-2056b54a${_scopeId}>${ssrInterpolate(unref(displayPrice)(group.total, unref(cartStore).currency))}</span></div>`);
																	_push(ssrRenderComponent(VDivider, { class: "mb-2" }, null, _parent, _scopeId));
																	_push(`<!--[-->`);
																	ssrRenderList(group.items, (line) => {
																		_push(`<div class="cart-full-line" data-v-2056b54a${_scopeId}>`);
																		_push(ssrRenderComponent(_component_NuxtLink, {
																			to: `/products/${line.product.public_id}`,
																			class: "cart-full-media text-decoration-none"
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) {
																					if (line.product.main_image || line.variant?.image) _push(ssrRenderComponent(VImg, {
																						src: unref(assetUrl)(line.variant?.image ?? line.product.main_image),
																						alt: line.product.name,
																						cover: "",
																						width: "72",
																						height: "72"
																					}, null, _parent, _scopeId));
																					else {
																						_push(`<div class="cart-full-media--placeholder" data-v-2056b54a${_scopeId}>`);
																						_push(ssrRenderComponent(VIcon, { size: "28" }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`mdi-image-outline`);
																								else return [createTextVNode("mdi-image-outline")];
																							}),
																							_: 2
																						}, _parent, _scopeId));
																						_push(`</div>`);
																					}
																				} else return [line.product.main_image || line.variant?.image ? (openBlock(), createBlock(VImg, {
																					key: 0,
																					src: unref(assetUrl)(line.variant?.image ?? line.product.main_image),
																					alt: line.product.name,
																					cover: "",
																					width: "72",
																					height: "72"
																				}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
																					key: 1,
																					class: "cart-full-media--placeholder"
																				}, [createVNode(VIcon, { size: "28" }, {
																					default: withCtx(() => [createTextVNode("mdi-image-outline")]),
																					_: 1
																				})]))];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(`<div class="cart-full-body" data-v-2056b54a${_scopeId}>`);
																		_push(ssrRenderComponent(_component_NuxtLink, {
																			to: `/products/${line.product.public_id}`,
																			class: "cart-full-name text-decoration-none"
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(`${ssrInterpolate(line.product.name)}`);
																				else return [createTextVNode(toDisplayString(line.product.name), 1)];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		if (line.variant) _push(`<div class="cart-full-variant" data-v-2056b54a${_scopeId}>${ssrInterpolate(variantLabel(line.variant.attributes))}</div>`);
																		else _push(`<!---->`);
																		_push(`<div class="d-flex align-center flex-wrap gap-3 mt-2" data-v-2056b54a${_scopeId}><div class="qty-stepper" data-v-2056b54a${_scopeId}><button type="button" class="qty-btn"${ssrIncludeBooleanAttr(line.quantity <= 1 || unref(cartStore).isMutating(line.id)) ? " disabled" : ""} data-v-2056b54a${_scopeId}>`);
																		_push(ssrRenderComponent(VIcon, { size: "18" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(`mdi-minus`);
																				else return [createTextVNode("mdi-minus")];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(`</button><span class="qty-value text-body-2 font-weight-bold" data-v-2056b54a${_scopeId}>${ssrInterpolate(line.quantity)}</span><button type="button" class="qty-btn"${ssrIncludeBooleanAttr(unref(cartStore).isMutating(line.id)) ? " disabled" : ""} data-v-2056b54a${_scopeId}>`);
																		_push(ssrRenderComponent(VIcon, { size: "18" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(`mdi-plus`);
																				else return [createTextVNode("mdi-plus")];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(`</button></div><div class="cart-full-remove" data-v-2056b54a${_scopeId}>`);
																		_push(ssrRenderComponent(VBtn, {
																			variant: "text",
																			color: "error",
																			size: "small",
																			loading: unref(cartStore).isMutating(line.id),
																			"prepend-icon": "mdi-trash-can-outline",
																			onClick: ($event) => removeLine(line.id)
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(` إزالة `);
																				else return [createTextVNode(" إزالة ")];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(`</div><div class="ms-auto text-end" data-v-2056b54a${_scopeId}><div class="text-body-2 text-slate-500" data-v-2056b54a${_scopeId}>${ssrInterpolate(unref(displayPrice)(line.unit_price, unref(cartStore).currency))} × ${ssrInterpolate(line.quantity)}</div><div class="text-subtitle-1 font-weight-bold text-primary" data-v-2056b54a${_scopeId}>${ssrInterpolate(unref(displayPrice)(line.line_total, unref(cartStore).currency))}</div></div></div></div></div>`);
																	});
																	_push(`<!--]-->`);
																} else return [
																	createVNode("div", { class: "d-flex align-center justify-space-between mb-3" }, [createVNode(_component_NuxtLink, {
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
																	}, 1032, ["to"]), createVNode("span", { class: "text-body-2 font-weight-semibold text-slate-500" }, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]),
																	createVNode(VDivider, { class: "mb-2" }),
																	(openBlock(true), createBlock(Fragment, null, renderList(group.items, (line) => {
																		return openBlock(), createBlock("div", {
																			key: line.id,
																			class: "cart-full-line"
																		}, [createVNode(_component_NuxtLink, {
																			to: `/products/${line.product.public_id}`,
																			class: "cart-full-media text-decoration-none"
																		}, {
																			default: withCtx(() => [line.product.main_image || line.variant?.image ? (openBlock(), createBlock(VImg, {
																				key: 0,
																				src: unref(assetUrl)(line.variant?.image ?? line.product.main_image),
																				alt: line.product.name,
																				cover: "",
																				width: "72",
																				height: "72"
																			}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
																				key: 1,
																				class: "cart-full-media--placeholder"
																			}, [createVNode(VIcon, { size: "28" }, {
																				default: withCtx(() => [createTextVNode("mdi-image-outline")]),
																				_: 1
																			})]))]),
																			_: 2
																		}, 1032, ["to"]), createVNode("div", { class: "cart-full-body" }, [
																			createVNode(_component_NuxtLink, {
																				to: `/products/${line.product.public_id}`,
																				class: "cart-full-name text-decoration-none"
																			}, {
																				default: withCtx(() => [createTextVNode(toDisplayString(line.product.name), 1)]),
																				_: 2
																			}, 1032, ["to"]),
																			line.variant ? (openBlock(), createBlock("div", {
																				key: 0,
																				class: "cart-full-variant"
																			}, toDisplayString(variantLabel(line.variant.attributes)), 1)) : createCommentVNode("", true),
																			createVNode("div", { class: "d-flex align-center flex-wrap gap-3 mt-2" }, [
																				createVNode("div", { class: "qty-stepper" }, [
																					createVNode("button", {
																						type: "button",
																						class: "qty-btn",
																						disabled: line.quantity <= 1 || unref(cartStore).isMutating(line.id),
																						onClick: ($event) => changeQty(line.id, line.quantity - 1)
																					}, [createVNode(VIcon, { size: "18" }, {
																						default: withCtx(() => [createTextVNode("mdi-minus")]),
																						_: 1
																					})], 8, ["disabled", "onClick"]),
																					createVNode("span", { class: "qty-value text-body-2 font-weight-bold" }, toDisplayString(line.quantity), 1),
																					createVNode("button", {
																						type: "button",
																						class: "qty-btn",
																						disabled: unref(cartStore).isMutating(line.id),
																						onClick: ($event) => changeQty(line.id, line.quantity + 1)
																					}, [createVNode(VIcon, { size: "18" }, {
																						default: withCtx(() => [createTextVNode("mdi-plus")]),
																						_: 1
																					})], 8, ["disabled", "onClick"])
																				]),
																				createVNode("div", { class: "cart-full-remove" }, [createVNode(VBtn, {
																					variant: "text",
																					color: "error",
																					size: "small",
																					loading: unref(cartStore).isMutating(line.id),
																					"prepend-icon": "mdi-trash-can-outline",
																					onClick: ($event) => removeLine(line.id)
																				}, {
																					default: withCtx(() => [createTextVNode(" إزالة ")]),
																					_: 1
																				}, 8, ["loading", "onClick"])]),
																				createVNode("div", { class: "ms-auto text-end" }, [createVNode("div", { class: "text-body-2 text-slate-500" }, toDisplayString(unref(displayPrice)(line.unit_price, unref(cartStore).currency)) + " × " + toDisplayString(line.quantity), 1), createVNode("div", { class: "text-subtitle-1 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(line.line_total, unref(cartStore).currency)), 1)])
																			])
																		])]);
																	}), 128))
																];
															}),
															_: 2
														}, _parent, _scopeId));
													});
													_push(`<!--]--></div><div class="d-flex justify-center my-4" data-v-2056b54a${_scopeId}>`);
													_push(ssrRenderComponent(_component_BaseButton, {
														variant: "outline",
														color: "error",
														label: "تفريغ السلة",
														loading: unref(clearing),
														onClick: clearCart
													}, null, _parent, _scopeId));
													_push(`</div><!--]-->`);
												}
											} else return [unref(cartStore).loading && unref(cartStore).cart === null ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(_component_BaseSkeleton, {
												type: "card",
												lines: 4,
												class: "mb-4"
											}), createVNode(_component_BaseSkeleton, {
												type: "card",
												lines: 4
											})])) : unref(cartStore).isEmpty && !unref(cartStore).unavailable.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
												key: 1,
												icon: "mdi-cart-off",
												title: "سلتك فارغة",
												text: "لا توجد عناصر بعد — تصفّح المتاجر والمنتجات لتبدأ التسوق.",
												"action-text": "تصفّح المتاجر",
												class: "my-8",
												onAction: ($event) => unref(router).push("/stores")
											}, null, 8, ["onAction"])) : (openBlock(), createBlock(Fragment, { key: 2 }, [
												(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).unavailable, (line) => {
													return openBlock(), createBlock(_component_BaseCard, {
														key: `${line.product_id}:${line.variant_id}`,
														class: "pa-5 mb-4"
													}, {
														default: withCtx(() => [createVNode("span", null, "المنتج " + toDisplayString(line.product_id) + ": " + toDisplayString(unref(unavailableReason)(line.reason)), 1), createVNode(VBtn, {
															variant: "text",
															color: "error",
															onClick: ($event) => unref(cartStore).removeUnavailable(line)
														}, {
															default: withCtx(() => [createTextVNode("إزالة")]),
															_: 1
														}, 8, ["onClick"])]),
														_: 2
													}, 1024);
												}), 128)),
												unref(cartStore).error ? (openBlock(), createBlock("div", {
													key: 0,
													class: "mb-4"
												}, [createVNode(_component_BaseAlert, {
													"model-value": true,
													type: "error",
													text: unref(cartStore).error,
													dismissible: "",
													"onUpdate:modelValue": ($event) => unref(cartStore).error = ""
												}, null, 8, ["text", "onUpdate:modelValue"])])) : createCommentVNode("", true),
												createVNode("div", { class: "cart-store-cards" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group, index) => {
													return openBlock(), createBlock(_component_BaseCard, {
														key: group.id,
														class: "pa-5 mb-4",
														"data-aos": "fade-up",
														"data-aos-delay": index % 6 * 100
													}, {
														default: withCtx(() => [
															createVNode("div", { class: "d-flex align-center justify-space-between mb-3" }, [createVNode(_component_NuxtLink, {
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
															}, 1032, ["to"]), createVNode("span", { class: "text-body-2 font-weight-semibold text-slate-500" }, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]),
															createVNode(VDivider, { class: "mb-2" }),
															(openBlock(true), createBlock(Fragment, null, renderList(group.items, (line) => {
																return openBlock(), createBlock("div", {
																	key: line.id,
																	class: "cart-full-line"
																}, [createVNode(_component_NuxtLink, {
																	to: `/products/${line.product.public_id}`,
																	class: "cart-full-media text-decoration-none"
																}, {
																	default: withCtx(() => [line.product.main_image || line.variant?.image ? (openBlock(), createBlock(VImg, {
																		key: 0,
																		src: unref(assetUrl)(line.variant?.image ?? line.product.main_image),
																		alt: line.product.name,
																		cover: "",
																		width: "72",
																		height: "72"
																	}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
																		key: 1,
																		class: "cart-full-media--placeholder"
																	}, [createVNode(VIcon, { size: "28" }, {
																		default: withCtx(() => [createTextVNode("mdi-image-outline")]),
																		_: 1
																	})]))]),
																	_: 2
																}, 1032, ["to"]), createVNode("div", { class: "cart-full-body" }, [
																	createVNode(_component_NuxtLink, {
																		to: `/products/${line.product.public_id}`,
																		class: "cart-full-name text-decoration-none"
																	}, {
																		default: withCtx(() => [createTextVNode(toDisplayString(line.product.name), 1)]),
																		_: 2
																	}, 1032, ["to"]),
																	line.variant ? (openBlock(), createBlock("div", {
																		key: 0,
																		class: "cart-full-variant"
																	}, toDisplayString(variantLabel(line.variant.attributes)), 1)) : createCommentVNode("", true),
																	createVNode("div", { class: "d-flex align-center flex-wrap gap-3 mt-2" }, [
																		createVNode("div", { class: "qty-stepper" }, [
																			createVNode("button", {
																				type: "button",
																				class: "qty-btn",
																				disabled: line.quantity <= 1 || unref(cartStore).isMutating(line.id),
																				onClick: ($event) => changeQty(line.id, line.quantity - 1)
																			}, [createVNode(VIcon, { size: "18" }, {
																				default: withCtx(() => [createTextVNode("mdi-minus")]),
																				_: 1
																			})], 8, ["disabled", "onClick"]),
																			createVNode("span", { class: "qty-value text-body-2 font-weight-bold" }, toDisplayString(line.quantity), 1),
																			createVNode("button", {
																				type: "button",
																				class: "qty-btn",
																				disabled: unref(cartStore).isMutating(line.id),
																				onClick: ($event) => changeQty(line.id, line.quantity + 1)
																			}, [createVNode(VIcon, { size: "18" }, {
																				default: withCtx(() => [createTextVNode("mdi-plus")]),
																				_: 1
																			})], 8, ["disabled", "onClick"])
																		]),
																		createVNode("div", { class: "cart-full-remove" }, [createVNode(VBtn, {
																			variant: "text",
																			color: "error",
																			size: "small",
																			loading: unref(cartStore).isMutating(line.id),
																			"prepend-icon": "mdi-trash-can-outline",
																			onClick: ($event) => removeLine(line.id)
																		}, {
																			default: withCtx(() => [createTextVNode(" إزالة ")]),
																			_: 1
																		}, 8, ["loading", "onClick"])]),
																		createVNode("div", { class: "ms-auto text-end" }, [createVNode("div", { class: "text-body-2 text-slate-500" }, toDisplayString(unref(displayPrice)(line.unit_price, unref(cartStore).currency)) + " × " + toDisplayString(line.quantity), 1), createVNode("div", { class: "text-subtitle-1 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(line.line_total, unref(cartStore).currency)), 1)])
																	])
																])]);
															}), 128))
														]),
														_: 2
													}, 1032, ["data-aos-delay"]);
												}), 128))]),
												createVNode("div", { class: "d-flex justify-center my-4" }, [createVNode(_component_BaseButton, {
													variant: "outline",
													color: "error",
													label: "تفريغ السلة",
													loading: unref(clearing),
													onClick: clearCart
												}, null, 8, ["loading"])])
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
															_push(`<h2 class="text-h6 font-weight-bold text-ink mb-4" data-v-2056b54a${_scopeId}>ملخص الطلب</h2><div class="summary-row" data-v-2056b54a${_scopeId}><span data-v-2056b54a${_scopeId}>عدد العناصر</span><span data-v-2056b54a${_scopeId}>${ssrInterpolate(unref(cartStore).itemsCount)}</span></div><!--[-->`);
															ssrRenderList(unref(cartStore).stores, (group) => {
																_push(`<div class="summary-row" data-v-2056b54a${_scopeId}><span class="text-slate-600" data-v-2056b54a${_scopeId}>${ssrInterpolate(group.name)}</span><span data-v-2056b54a${_scopeId}>${ssrInterpolate(unref(displayPrice)(group.total, unref(cartStore).currency))}</span></div>`);
															});
															_push(`<!--]--><div class="my-3" data-v-2056b54a${_scopeId}>`);
															_push(ssrRenderComponent(_component_CouponField, null, null, _parent, _scopeId));
															_push(`</div>`);
															_push(ssrRenderComponent(VDivider, { class: "my-3" }, null, _parent, _scopeId));
															if (unref(cartStore).cart?.coupon?.discount_minor) _push(`<div class="summary-row" data-v-2056b54a${_scopeId}><span class="text-slate-600" data-v-2056b54a${_scopeId}>الخصم (${ssrInterpolate(unref(cartStore).cart.coupon.code)})</span><span class="font-weight-semibold text-success" data-v-2056b54a${_scopeId}> −${ssrInterpolate(unref(displayPrice)(unref(cartStore).cart.coupon.discount ?? "0", unref(cartStore).currency))}</span></div>`);
															else _push(`<!---->`);
															_push(`<div class="summary-row summary-total" data-v-2056b54a${_scopeId}><span class="font-weight-bold" data-v-2056b54a${_scopeId}>الإجمالي</span><span class="text-h6 font-weight-bold text-primary" data-v-2056b54a${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency))}</span></div><p class="text-caption text-slate-400 mt-1 mb-0 d-flex align-center gap-1" data-v-2056b54a${_scopeId}>`);
															_push(ssrRenderComponent(VIcon, { size: "12" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`mdi-information-outline`);
																	else return [createTextVNode("mdi-information-outline")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(` الإجمالي هنا قبل الخصم والشحن — يُحسب الدقيق عند التأكيد. </p>`);
															_push(ssrRenderComponent(_component_BaseButton, {
																label: unref(authStore).isAuthenticated ? "إتمام الشراء" : "أكمل الشراء",
																color: "accent",
																block: "",
																class: "mt-4",
																to: unref(authStore).isAuthenticated ? "/checkout" : "/login?redirect=/checkout"
															}, null, _parent, _scopeId));
															_push(`<p class="text-caption text-slate-500 text-center mt-2 mb-0" data-v-2056b54a${_scopeId}> سيُوزَّع طلبك على المتاجر المعنية ويُحسب الشحن عند التأكيد. </p>`);
														} else return [
															createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-4" }, "ملخص الطلب"),
															createVNode("div", { class: "summary-row" }, [createVNode("span", null, "عدد العناصر"), createVNode("span", null, toDisplayString(unref(cartStore).itemsCount), 1)]),
															(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
																return openBlock(), createBlock("div", {
																	class: "summary-row",
																	key: group.id
																}, [createVNode("span", { class: "text-slate-600" }, toDisplayString(group.name), 1), createVNode("span", null, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]);
															}), 128)),
															createVNode("div", { class: "my-3" }, [createVNode(_component_CouponField)]),
															createVNode(VDivider, { class: "my-3" }),
															unref(cartStore).cart?.coupon?.discount_minor ? (openBlock(), createBlock("div", {
																key: 0,
																class: "summary-row"
															}, [createVNode("span", { class: "text-slate-600" }, "الخصم (" + toDisplayString(unref(cartStore).cart.coupon.code) + ")", 1), createVNode("span", { class: "font-weight-semibold text-success" }, " −" + toDisplayString(unref(displayPrice)(unref(cartStore).cart.coupon.discount ?? "0", unref(cartStore).currency)), 1)])) : createCommentVNode("", true),
															createVNode("div", { class: "summary-row summary-total" }, [createVNode("span", { class: "font-weight-bold" }, "الإجمالي"), createVNode("span", { class: "text-h6 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency)), 1)]),
															createVNode("p", { class: "text-caption text-slate-400 mt-1 mb-0 d-flex align-center gap-1" }, [createVNode(VIcon, { size: "12" }, {
																default: withCtx(() => [createTextVNode("mdi-information-outline")]),
																_: 1
															}), createTextVNode(" الإجمالي هنا قبل الخصم والشحن — يُحسب الدقيق عند التأكيد. ")]),
															createVNode(_component_BaseButton, {
																label: unref(authStore).isAuthenticated ? "إتمام الشراء" : "أكمل الشراء",
																color: "accent",
																block: "",
																class: "mt-4",
																to: unref(authStore).isAuthenticated ? "/checkout" : "/login?redirect=/checkout"
															}, null, 8, ["label", "to"]),
															createVNode("p", { class: "text-caption text-slate-500 text-center mt-2 mb-0" }, " سيُوزَّع طلبك على المتاجر المعنية ويُحسب الشحن عند التأكيد. ")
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
													createVNode("div", { class: "summary-row" }, [createVNode("span", null, "عدد العناصر"), createVNode("span", null, toDisplayString(unref(cartStore).itemsCount), 1)]),
													(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
														return openBlock(), createBlock("div", {
															class: "summary-row",
															key: group.id
														}, [createVNode("span", { class: "text-slate-600" }, toDisplayString(group.name), 1), createVNode("span", null, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]);
													}), 128)),
													createVNode("div", { class: "my-3" }, [createVNode(_component_CouponField)]),
													createVNode(VDivider, { class: "my-3" }),
													unref(cartStore).cart?.coupon?.discount_minor ? (openBlock(), createBlock("div", {
														key: 0,
														class: "summary-row"
													}, [createVNode("span", { class: "text-slate-600" }, "الخصم (" + toDisplayString(unref(cartStore).cart.coupon.code) + ")", 1), createVNode("span", { class: "font-weight-semibold text-success" }, " −" + toDisplayString(unref(displayPrice)(unref(cartStore).cart.coupon.discount ?? "0", unref(cartStore).currency)), 1)])) : createCommentVNode("", true),
													createVNode("div", { class: "summary-row summary-total" }, [createVNode("span", { class: "font-weight-bold" }, "الإجمالي"), createVNode("span", { class: "text-h6 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency)), 1)]),
													createVNode("p", { class: "text-caption text-slate-400 mt-1 mb-0 d-flex align-center gap-1" }, [createVNode(VIcon, { size: "12" }, {
														default: withCtx(() => [createTextVNode("mdi-information-outline")]),
														_: 1
													}), createTextVNode(" الإجمالي هنا قبل الخصم والشحن — يُحسب الدقيق عند التأكيد. ")]),
													createVNode(_component_BaseButton, {
														label: unref(authStore).isAuthenticated ? "إتمام الشراء" : "أكمل الشراء",
														color: "accent",
														block: "",
														class: "mt-4",
														to: unref(authStore).isAuthenticated ? "/checkout" : "/login?redirect=/checkout"
													}, null, 8, ["label", "to"]),
													createVNode("p", { class: "text-caption text-slate-500 text-center mt-2 mb-0" }, " سيُوزَّع طلبك على المتاجر المعنية ويُحسب الشحن عند التأكيد. ")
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
									default: withCtx(() => [unref(cartStore).loading && unref(cartStore).cart === null ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(_component_BaseSkeleton, {
										type: "card",
										lines: 4,
										class: "mb-4"
									}), createVNode(_component_BaseSkeleton, {
										type: "card",
										lines: 4
									})])) : unref(cartStore).isEmpty && !unref(cartStore).unavailable.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
										key: 1,
										icon: "mdi-cart-off",
										title: "سلتك فارغة",
										text: "لا توجد عناصر بعد — تصفّح المتاجر والمنتجات لتبدأ التسوق.",
										"action-text": "تصفّح المتاجر",
										class: "my-8",
										onAction: ($event) => unref(router).push("/stores")
									}, null, 8, ["onAction"])) : (openBlock(), createBlock(Fragment, { key: 2 }, [
										(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).unavailable, (line) => {
											return openBlock(), createBlock(_component_BaseCard, {
												key: `${line.product_id}:${line.variant_id}`,
												class: "pa-5 mb-4"
											}, {
												default: withCtx(() => [createVNode("span", null, "المنتج " + toDisplayString(line.product_id) + ": " + toDisplayString(unref(unavailableReason)(line.reason)), 1), createVNode(VBtn, {
													variant: "text",
													color: "error",
													onClick: ($event) => unref(cartStore).removeUnavailable(line)
												}, {
													default: withCtx(() => [createTextVNode("إزالة")]),
													_: 1
												}, 8, ["onClick"])]),
												_: 2
											}, 1024);
										}), 128)),
										unref(cartStore).error ? (openBlock(), createBlock("div", {
											key: 0,
											class: "mb-4"
										}, [createVNode(_component_BaseAlert, {
											"model-value": true,
											type: "error",
											text: unref(cartStore).error,
											dismissible: "",
											"onUpdate:modelValue": ($event) => unref(cartStore).error = ""
										}, null, 8, ["text", "onUpdate:modelValue"])])) : createCommentVNode("", true),
										createVNode("div", { class: "cart-store-cards" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group, index) => {
											return openBlock(), createBlock(_component_BaseCard, {
												key: group.id,
												class: "pa-5 mb-4",
												"data-aos": "fade-up",
												"data-aos-delay": index % 6 * 100
											}, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center justify-space-between mb-3" }, [createVNode(_component_NuxtLink, {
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
													}, 1032, ["to"]), createVNode("span", { class: "text-body-2 font-weight-semibold text-slate-500" }, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]),
													createVNode(VDivider, { class: "mb-2" }),
													(openBlock(true), createBlock(Fragment, null, renderList(group.items, (line) => {
														return openBlock(), createBlock("div", {
															key: line.id,
															class: "cart-full-line"
														}, [createVNode(_component_NuxtLink, {
															to: `/products/${line.product.public_id}`,
															class: "cart-full-media text-decoration-none"
														}, {
															default: withCtx(() => [line.product.main_image || line.variant?.image ? (openBlock(), createBlock(VImg, {
																key: 0,
																src: unref(assetUrl)(line.variant?.image ?? line.product.main_image),
																alt: line.product.name,
																cover: "",
																width: "72",
																height: "72"
															}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
																key: 1,
																class: "cart-full-media--placeholder"
															}, [createVNode(VIcon, { size: "28" }, {
																default: withCtx(() => [createTextVNode("mdi-image-outline")]),
																_: 1
															})]))]),
															_: 2
														}, 1032, ["to"]), createVNode("div", { class: "cart-full-body" }, [
															createVNode(_component_NuxtLink, {
																to: `/products/${line.product.public_id}`,
																class: "cart-full-name text-decoration-none"
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(line.product.name), 1)]),
																_: 2
															}, 1032, ["to"]),
															line.variant ? (openBlock(), createBlock("div", {
																key: 0,
																class: "cart-full-variant"
															}, toDisplayString(variantLabel(line.variant.attributes)), 1)) : createCommentVNode("", true),
															createVNode("div", { class: "d-flex align-center flex-wrap gap-3 mt-2" }, [
																createVNode("div", { class: "qty-stepper" }, [
																	createVNode("button", {
																		type: "button",
																		class: "qty-btn",
																		disabled: line.quantity <= 1 || unref(cartStore).isMutating(line.id),
																		onClick: ($event) => changeQty(line.id, line.quantity - 1)
																	}, [createVNode(VIcon, { size: "18" }, {
																		default: withCtx(() => [createTextVNode("mdi-minus")]),
																		_: 1
																	})], 8, ["disabled", "onClick"]),
																	createVNode("span", { class: "qty-value text-body-2 font-weight-bold" }, toDisplayString(line.quantity), 1),
																	createVNode("button", {
																		type: "button",
																		class: "qty-btn",
																		disabled: unref(cartStore).isMutating(line.id),
																		onClick: ($event) => changeQty(line.id, line.quantity + 1)
																	}, [createVNode(VIcon, { size: "18" }, {
																		default: withCtx(() => [createTextVNode("mdi-plus")]),
																		_: 1
																	})], 8, ["disabled", "onClick"])
																]),
																createVNode("div", { class: "cart-full-remove" }, [createVNode(VBtn, {
																	variant: "text",
																	color: "error",
																	size: "small",
																	loading: unref(cartStore).isMutating(line.id),
																	"prepend-icon": "mdi-trash-can-outline",
																	onClick: ($event) => removeLine(line.id)
																}, {
																	default: withCtx(() => [createTextVNode(" إزالة ")]),
																	_: 1
																}, 8, ["loading", "onClick"])]),
																createVNode("div", { class: "ms-auto text-end" }, [createVNode("div", { class: "text-body-2 text-slate-500" }, toDisplayString(unref(displayPrice)(line.unit_price, unref(cartStore).currency)) + " × " + toDisplayString(line.quantity), 1), createVNode("div", { class: "text-subtitle-1 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(line.line_total, unref(cartStore).currency)), 1)])
															])
														])]);
													}), 128))
												]),
												_: 2
											}, 1032, ["data-aos-delay"]);
										}), 128))]),
										createVNode("div", { class: "d-flex justify-center my-4" }, [createVNode(_component_BaseButton, {
											variant: "outline",
											color: "error",
											label: "تفريغ السلة",
											loading: unref(clearing),
											onClick: clearCart
										}, null, 8, ["loading"])])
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
											createVNode("div", { class: "summary-row" }, [createVNode("span", null, "عدد العناصر"), createVNode("span", null, toDisplayString(unref(cartStore).itemsCount), 1)]),
											(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
												return openBlock(), createBlock("div", {
													class: "summary-row",
													key: group.id
												}, [createVNode("span", { class: "text-slate-600" }, toDisplayString(group.name), 1), createVNode("span", null, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]);
											}), 128)),
											createVNode("div", { class: "my-3" }, [createVNode(_component_CouponField)]),
											createVNode(VDivider, { class: "my-3" }),
											unref(cartStore).cart?.coupon?.discount_minor ? (openBlock(), createBlock("div", {
												key: 0,
												class: "summary-row"
											}, [createVNode("span", { class: "text-slate-600" }, "الخصم (" + toDisplayString(unref(cartStore).cart.coupon.code) + ")", 1), createVNode("span", { class: "font-weight-semibold text-success" }, " −" + toDisplayString(unref(displayPrice)(unref(cartStore).cart.coupon.discount ?? "0", unref(cartStore).currency)), 1)])) : createCommentVNode("", true),
											createVNode("div", { class: "summary-row summary-total" }, [createVNode("span", { class: "font-weight-bold" }, "الإجمالي"), createVNode("span", { class: "text-h6 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency)), 1)]),
											createVNode("p", { class: "text-caption text-slate-400 mt-1 mb-0 d-flex align-center gap-1" }, [createVNode(VIcon, { size: "12" }, {
												default: withCtx(() => [createTextVNode("mdi-information-outline")]),
												_: 1
											}), createTextVNode(" الإجمالي هنا قبل الخصم والشحن — يُحسب الدقيق عند التأكيد. ")]),
											createVNode(_component_BaseButton, {
												label: unref(authStore).isAuthenticated ? "إتمام الشراء" : "أكمل الشراء",
												color: "accent",
												block: "",
												class: "mt-4",
												to: unref(authStore).isAuthenticated ? "/checkout" : "/login?redirect=/checkout"
											}, null, 8, ["label", "to"]),
											createVNode("p", { class: "text-caption text-slate-500 text-center mt-2 mb-0" }, " سيُوزَّع طلبك على المتاجر المعنية ويُحسب الشحن عند التأكيد. ")
										]),
										_: 1
									})) : createCommentVNode("", true)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(VBreadcrumbs, {
							class: "px-0 pt-4 pb-3",
							"data-aos": "fade-down"
						}, {
							default: withCtx(() => [createVNode(VBreadcrumbsItem, { to: "/" }, {
								default: withCtx(() => [createTextVNode("الرئيسية")]),
								_: 1
							}), createVNode(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
								default: withCtx(() => [createTextVNode("السلة")]),
								_: 1
							})]),
							_: 1
						}),
						createVNode("h1", { class: "text-h4 font-weight-bold text-ink mb-2" }, "سلة التسوق"),
						!unref(cartStore).isEmpty ? (openBlock(), createBlock("p", {
							key: 0,
							class: "text-body-2 text-slate-600 mb-5"
						}, toDisplayString(unref(cartStore).itemsCount) + " عنصرًا عبر " + toDisplayString(unref(cartStore).stores.length) + " متجر ", 1)) : createCommentVNode("", true),
						createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								lg: "8",
								"data-aos": "fade-up"
							}, {
								default: withCtx(() => [unref(cartStore).loading && unref(cartStore).cart === null ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(_component_BaseSkeleton, {
									type: "card",
									lines: 4,
									class: "mb-4"
								}), createVNode(_component_BaseSkeleton, {
									type: "card",
									lines: 4
								})])) : unref(cartStore).isEmpty && !unref(cartStore).unavailable.length ? (openBlock(), createBlock(_component_BaseEmptyState, {
									key: 1,
									icon: "mdi-cart-off",
									title: "سلتك فارغة",
									text: "لا توجد عناصر بعد — تصفّح المتاجر والمنتجات لتبدأ التسوق.",
									"action-text": "تصفّح المتاجر",
									class: "my-8",
									onAction: ($event) => unref(router).push("/stores")
								}, null, 8, ["onAction"])) : (openBlock(), createBlock(Fragment, { key: 2 }, [
									(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).unavailable, (line) => {
										return openBlock(), createBlock(_component_BaseCard, {
											key: `${line.product_id}:${line.variant_id}`,
											class: "pa-5 mb-4"
										}, {
											default: withCtx(() => [createVNode("span", null, "المنتج " + toDisplayString(line.product_id) + ": " + toDisplayString(unref(unavailableReason)(line.reason)), 1), createVNode(VBtn, {
												variant: "text",
												color: "error",
												onClick: ($event) => unref(cartStore).removeUnavailable(line)
											}, {
												default: withCtx(() => [createTextVNode("إزالة")]),
												_: 1
											}, 8, ["onClick"])]),
											_: 2
										}, 1024);
									}), 128)),
									unref(cartStore).error ? (openBlock(), createBlock("div", {
										key: 0,
										class: "mb-4"
									}, [createVNode(_component_BaseAlert, {
										"model-value": true,
										type: "error",
										text: unref(cartStore).error,
										dismissible: "",
										"onUpdate:modelValue": ($event) => unref(cartStore).error = ""
									}, null, 8, ["text", "onUpdate:modelValue"])])) : createCommentVNode("", true),
									createVNode("div", { class: "cart-store-cards" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group, index) => {
										return openBlock(), createBlock(_component_BaseCard, {
											key: group.id,
											class: "pa-5 mb-4",
											"data-aos": "fade-up",
											"data-aos-delay": index % 6 * 100
										}, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center justify-space-between mb-3" }, [createVNode(_component_NuxtLink, {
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
												}, 1032, ["to"]), createVNode("span", { class: "text-body-2 font-weight-semibold text-slate-500" }, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]),
												createVNode(VDivider, { class: "mb-2" }),
												(openBlock(true), createBlock(Fragment, null, renderList(group.items, (line) => {
													return openBlock(), createBlock("div", {
														key: line.id,
														class: "cart-full-line"
													}, [createVNode(_component_NuxtLink, {
														to: `/products/${line.product.public_id}`,
														class: "cart-full-media text-decoration-none"
													}, {
														default: withCtx(() => [line.product.main_image || line.variant?.image ? (openBlock(), createBlock(VImg, {
															key: 0,
															src: unref(assetUrl)(line.variant?.image ?? line.product.main_image),
															alt: line.product.name,
															cover: "",
															width: "72",
															height: "72"
														}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
															key: 1,
															class: "cart-full-media--placeholder"
														}, [createVNode(VIcon, { size: "28" }, {
															default: withCtx(() => [createTextVNode("mdi-image-outline")]),
															_: 1
														})]))]),
														_: 2
													}, 1032, ["to"]), createVNode("div", { class: "cart-full-body" }, [
														createVNode(_component_NuxtLink, {
															to: `/products/${line.product.public_id}`,
															class: "cart-full-name text-decoration-none"
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(line.product.name), 1)]),
															_: 2
														}, 1032, ["to"]),
														line.variant ? (openBlock(), createBlock("div", {
															key: 0,
															class: "cart-full-variant"
														}, toDisplayString(variantLabel(line.variant.attributes)), 1)) : createCommentVNode("", true),
														createVNode("div", { class: "d-flex align-center flex-wrap gap-3 mt-2" }, [
															createVNode("div", { class: "qty-stepper" }, [
																createVNode("button", {
																	type: "button",
																	class: "qty-btn",
																	disabled: line.quantity <= 1 || unref(cartStore).isMutating(line.id),
																	onClick: ($event) => changeQty(line.id, line.quantity - 1)
																}, [createVNode(VIcon, { size: "18" }, {
																	default: withCtx(() => [createTextVNode("mdi-minus")]),
																	_: 1
																})], 8, ["disabled", "onClick"]),
																createVNode("span", { class: "qty-value text-body-2 font-weight-bold" }, toDisplayString(line.quantity), 1),
																createVNode("button", {
																	type: "button",
																	class: "qty-btn",
																	disabled: unref(cartStore).isMutating(line.id),
																	onClick: ($event) => changeQty(line.id, line.quantity + 1)
																}, [createVNode(VIcon, { size: "18" }, {
																	default: withCtx(() => [createTextVNode("mdi-plus")]),
																	_: 1
																})], 8, ["disabled", "onClick"])
															]),
															createVNode("div", { class: "cart-full-remove" }, [createVNode(VBtn, {
																variant: "text",
																color: "error",
																size: "small",
																loading: unref(cartStore).isMutating(line.id),
																"prepend-icon": "mdi-trash-can-outline",
																onClick: ($event) => removeLine(line.id)
															}, {
																default: withCtx(() => [createTextVNode(" إزالة ")]),
																_: 1
															}, 8, ["loading", "onClick"])]),
															createVNode("div", { class: "ms-auto text-end" }, [createVNode("div", { class: "text-body-2 text-slate-500" }, toDisplayString(unref(displayPrice)(line.unit_price, unref(cartStore).currency)) + " × " + toDisplayString(line.quantity), 1), createVNode("div", { class: "text-subtitle-1 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(line.line_total, unref(cartStore).currency)), 1)])
														])
													])]);
												}), 128))
											]),
											_: 2
										}, 1032, ["data-aos-delay"]);
									}), 128))]),
									createVNode("div", { class: "d-flex justify-center my-4" }, [createVNode(_component_BaseButton, {
										variant: "outline",
										color: "error",
										label: "تفريغ السلة",
										loading: unref(clearing),
										onClick: clearCart
									}, null, 8, ["loading"])])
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
										createVNode("div", { class: "summary-row" }, [createVNode("span", null, "عدد العناصر"), createVNode("span", null, toDisplayString(unref(cartStore).itemsCount), 1)]),
										(openBlock(true), createBlock(Fragment, null, renderList(unref(cartStore).stores, (group) => {
											return openBlock(), createBlock("div", {
												class: "summary-row",
												key: group.id
											}, [createVNode("span", { class: "text-slate-600" }, toDisplayString(group.name), 1), createVNode("span", null, toDisplayString(unref(displayPrice)(group.total, unref(cartStore).currency)), 1)]);
										}), 128)),
										createVNode("div", { class: "my-3" }, [createVNode(_component_CouponField)]),
										createVNode(VDivider, { class: "my-3" }),
										unref(cartStore).cart?.coupon?.discount_minor ? (openBlock(), createBlock("div", {
											key: 0,
											class: "summary-row"
										}, [createVNode("span", { class: "text-slate-600" }, "الخصم (" + toDisplayString(unref(cartStore).cart.coupon.code) + ")", 1), createVNode("span", { class: "font-weight-semibold text-success" }, " −" + toDisplayString(unref(displayPrice)(unref(cartStore).cart.coupon.discount ?? "0", unref(cartStore).currency)), 1)])) : createCommentVNode("", true),
										createVNode("div", { class: "summary-row summary-total" }, [createVNode("span", { class: "font-weight-bold" }, "الإجمالي"), createVNode("span", { class: "text-h6 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(cartStore).total, unref(cartStore).currency)), 1)]),
										createVNode("p", { class: "text-caption text-slate-400 mt-1 mb-0 d-flex align-center gap-1" }, [createVNode(VIcon, { size: "12" }, {
											default: withCtx(() => [createTextVNode("mdi-information-outline")]),
											_: 1
										}), createTextVNode(" الإجمالي هنا قبل الخصم والشحن — يُحسب الدقيق عند التأكيد. ")]),
										createVNode(_component_BaseButton, {
											label: unref(authStore).isAuthenticated ? "إتمام الشراء" : "أكمل الشراء",
											color: "accent",
											block: "",
											class: "mt-4",
											to: unref(authStore).isAuthenticated ? "/checkout" : "/login?redirect=/checkout"
										}, null, 8, ["label", "to"]),
										createVNode("p", { class: "text-caption text-slate-500 text-center mt-2 mb-0" }, " سيُوزَّع طلبك على المتاجر المعنية ويُحسب الشحن عند التأكيد. ")
									]),
									_: 1
								})) : createCommentVNode("", true)]),
								_: 1
							})]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/pages/cart.vue
var _sfc_setup = cart_vue_vue_type_script_setup_true_lang_default.setup;
cart_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cart.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var cart_default = /*#__PURE__*/ _plugin_vue_export_helper_default(cart_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2056b54a"]]);

export { cart_default as default };
//# sourceMappingURL=cart-CcRtLKjH.mjs.map
