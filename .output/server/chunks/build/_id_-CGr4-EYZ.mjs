import { u as useHead$1, a as useRoute, b as useRouter } from '../virtual/entry.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { a as allowedTransitions, o as orderStatusColor, b as orderStatusLabel, f as formatOrderDate } from './orders-CdgmGvr8.mjs';
import { V as VTextarea } from './VTextarea--gOFALk3.mjs';
import { u as useBillingStore } from './billing-CrboyeLD.mjs';
import { O as OrderStatusTimeline_default } from './OrderStatusTimeline-7wO6XaFX.mjs';
import { u as useOrdersStore } from './orders-4MDloEBB.mjs';
import { defineComponent, computed, ref, watch, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, createTextVNode, isRef, useSSRContext } from 'vue';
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
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VBadge-D78xtx_J.mjs';
import './VCard-DcnrgeKe.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './http-CY3k4che.mjs';

//#region app/pages/account/store/orders/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "تفاصيل طلب — شبكني" });
		const route = useRoute();
		const router = useRouter();
		const orders = useOrdersStore();
		const billing = useBillingStore();
		const sub = computed(() => orders.merchantDetail);
		const note = ref("");
		const alert = ref("");
		const alertType = ref("success");
		const pendingAction = ref(null);
		const nextActions = computed(() => sub.value ? allowedTransitions(sub.value.status) : []);
		const merchantAddressText = computed(() => {
			const address = sub.value?.shipping_address;
			if (!address) return "";
			return [
				address.address_line1,
				address.city,
				address.region,
				address.country
			].filter((part) => typeof part === "string" && part.length > 0).join("، ");
		});
		function variantLabel(attributes) {
			if (attributes && Object.keys(attributes).length > 0) return Object.entries(attributes).map(([key, value]) => `${key}: ${value}`).join(" — ");
			return "";
		}
		function actionColor(next) {
			if (next === "cancelled" || next === "refunded") return "warning";
			if (next === "completed" || next === "delivered") return "success";
		}
		async function load() {
			try {
				await orders.fetchMerchantSubOrder(String(route.params.id));
			} catch {}
		}
		async function downloadInvoice(id, number) {
			await billing.downloadPdf(`/api/v1/account/store/invoices/${id}/pdf`, `${number}.pdf`);
		}
		async function transition(next) {
			if (!sub.value || pendingAction.value) return;
			pendingAction.value = next;
			try {
				await orders.transitionSubOrder(sub.value.id, {
					status: next,
					note: note.value.trim() || null
				});
				alertType.value = "success";
				alert.value = `تم تحديث الحالة إلى «${orderStatusLabel(next)}».`;
				note.value = "";
				load();
			} catch (e) {
				const err = e;
				alertType.value = "error";
				if (err.code === "conflict") alert.value = "تعذّر الانتقال — الحالة تغيّرت من جهة أخرى، أعد تحميل الصفحة.";
				else alert.value = err.message ?? "تعذّر تحديث الحالة.";
				load();
			} finally {
				pendingAction.value = null;
			}
		}
		watch(() => route.params.id, () => {
			if (route.name?.toString().startsWith("account-store-orders-")) load();
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseBadge = BaseBadge_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_OrderStatusTimeline = OrderStatusTimeline_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-30cdeda1><div class="d-flex align-center gap-3 mb-5" data-aos="fade-down" data-aos-duration="800" data-v-30cdeda1>`);
			_push(ssrRenderComponent(VBtn, {
				icon: "",
				variant: "tonal",
				size: "small",
				"aria-label": "رجوع",
				onClick: ($event) => unref(router).push("/account/store/orders")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VIcon, { icon: "mdi-arrow-right" }, null, _parent, _scopeId));
					else return [createVNode(VIcon, { icon: "mdi-arrow-right" })];
				}),
				_: 1
			}, _parent));
			_push(`<div data-v-30cdeda1><h1 class="text-h6 font-weight-bold ink mb-0" data-v-30cdeda1> طلب ${ssrInterpolate(unref(sub)?.store?.name ?? "")}</h1><p class="text-body-2 text-slate-600 mb-0" data-v-30cdeda1><span dir="ltr" data-v-30cdeda1>#${ssrInterpolate(unref(sub)?.public_id ?? "")}</span> — تفاصيل وإدارة الحالة. </p></div></div>`);
			if (unref(orders).merchantDetailLoading && !unref(sub)) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 6
			}, null, _parent));
			else if (unref(orders).merchantDetailError && !unref(sub)) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر فتح الطلب",
				description: unref(orders).merchantDetailError,
				onRetry: ($event) => load()
			}, null, _parent));
			else if (unref(sub)) {
				_push(`<!--[-->`);
				if (unref(alert)) {
					_push(`<div class="mb-4" data-v-30cdeda1>`);
					_push(ssrRenderComponent(_component_BaseAlert, {
						"model-value": true,
						type: unref(alertType),
						title: unref(alertType) === "success" ? "تمت العملية" : "تعذّر تحديث الحالة",
						text: unref(alert),
						dismissible: "",
						"onUpdate:modelValue": ($event) => alert.value = ""
					}, null, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`<div class="mb-4 d-flex flex-wrap gap-2 align-center" data-v-30cdeda1>`);
				_push(ssrRenderComponent(_component_BaseBadge, {
					label: unref(orderStatusLabel)(unref(sub).status),
					color: unref(orderStatusColor)(unref(sub).status)
				}, null, _parent));
				if (unref(sub).invoice) _push(ssrRenderComponent(_component_BaseButton, {
					label: "فاتورة",
					variant: "ghost",
					size: "small",
					onClick: ($event) => downloadInvoice(unref(sub).invoice.id, unref(sub).invoice.number)
				}, null, _parent));
				else _push(`<!---->`);
				_push(`<span class="text-caption text-slate-500" data-v-30cdeda1>${ssrInterpolate(unref(formatOrderDate)(unref(sub).created_at))}</span></div>`);
				if (unref(sub).customer || unref(sub).shipping_address) _push(ssrRenderComponent(_component_BaseCard, {
					class: "pa-5 mb-4",
					"data-aos": "fade-up"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<h2 class="text-subtitle-1 font-weight-bold text-ink mb-3" data-v-30cdeda1${_scopeId}>بيانات التوصيل</h2><div class="delivery-row" data-v-30cdeda1${_scopeId}><span data-v-30cdeda1${_scopeId}>المستلم</span><span class="text-body-2 text-slate-600" data-v-30cdeda1${_scopeId}>${ssrInterpolate(unref(sub).customer?.name || "—")}</span></div><div class="delivery-row" data-v-30cdeda1${_scopeId}><span data-v-30cdeda1${_scopeId}>الهاتف</span><span class="text-body-2 text-slate-600" dir="ltr" data-v-30cdeda1${_scopeId}>${ssrInterpolate(unref(sub).customer?.phone || "—")}</span></div><div class="delivery-row" data-v-30cdeda1${_scopeId}><span data-v-30cdeda1${_scopeId}>العنوان</span><span class="text-body-2 text-slate-600" data-v-30cdeda1${_scopeId}>${ssrInterpolate(unref(merchantAddressText) || "—")}</span></div>`);
						else return [
							createVNode("h2", { class: "text-subtitle-1 font-weight-bold text-ink mb-3" }, "بيانات التوصيل"),
							createVNode("div", { class: "delivery-row" }, [createVNode("span", null, "المستلم"), createVNode("span", { class: "text-body-2 text-slate-600" }, toDisplayString(unref(sub).customer?.name || "—"), 1)]),
							createVNode("div", { class: "delivery-row" }, [createVNode("span", null, "الهاتف"), createVNode("span", {
								class: "text-body-2 text-slate-600",
								dir: "ltr"
							}, toDisplayString(unref(sub).customer?.phone || "—"), 1)]),
							createVNode("div", { class: "delivery-row" }, [createVNode("span", null, "العنوان"), createVNode("span", { class: "text-body-2 text-slate-600" }, toDisplayString(unref(merchantAddressText) || "—"), 1)])
						];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "pa-5 mb-4",
					"data-aos": "fade-up",
					"data-aos-delay": "100"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<h2 class="text-subtitle-1 font-weight-bold text-ink mb-3" data-v-30cdeda1${_scopeId}>بنود الطلب</h2><!--[-->`);
							ssrRenderList(unref(sub).items ?? [], (item) => {
								_push(`<div class="item-row" data-v-30cdeda1${_scopeId}><div class="item-name" data-v-30cdeda1${_scopeId}><span class="font-weight-medium text-ink" data-v-30cdeda1${_scopeId}>${ssrInterpolate(item.product_name)}</span>`);
								if (item.variant_attributes) _push(`<span class="text-caption text-slate-500 d-block" data-v-30cdeda1${_scopeId}>${ssrInterpolate(variantLabel(item.variant_attributes))}</span>`);
								else _push(`<!---->`);
								_push(`</div><div class="item-price text-nowrap" data-v-30cdeda1${_scopeId}>${ssrInterpolate(unref(displayPrice)(item.unit_price, item.currency))} × ${ssrInterpolate(item.quantity)} <span class="ms-2 font-weight-bold text-primary" data-v-30cdeda1${_scopeId}>${ssrInterpolate(unref(displayPrice)(item.line_total, item.currency))}</span></div></div>`);
							});
							_push(`<!--]-->`);
							_push(ssrRenderComponent(VDivider, { class: "my-3" }, null, _parent, _scopeId));
							_push(`<div class="sub-totals" data-v-30cdeda1${_scopeId}><div class="sub-row" data-v-30cdeda1${_scopeId}><span data-v-30cdeda1${_scopeId}>مجموع فرعي</span><span data-v-30cdeda1${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(sub).subtotal, unref(sub).currency))}</span></div>`);
							if (unref(sub).shipping_fee_minor > 0) _push(`<div class="sub-row" data-v-30cdeda1${_scopeId}><span data-v-30cdeda1${_scopeId}>الشحن</span><span data-v-30cdeda1${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(sub).shipping_fee, unref(sub).currency))}</span></div>`);
							else _push(`<!---->`);
							_push(`<div class="sub-row sub-total-row" data-v-30cdeda1${_scopeId}><span class="font-weight-bold" data-v-30cdeda1${_scopeId}>إجمالي الطلب</span><span class="font-weight-bold text-primary" data-v-30cdeda1${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(sub).total, unref(sub).currency))}</span></div></div>`);
							if (unref(sub).notes) _push(`<div class="notes-box mt-3" data-v-30cdeda1${_scopeId}><span class="text-caption font-weight-bold" data-v-30cdeda1${_scopeId}>ملاحظات العميل: </span><span class="text-caption text-slate-600" data-v-30cdeda1${_scopeId}>${ssrInterpolate(unref(sub).notes)}</span></div>`);
							else _push(`<!---->`);
						} else return [
							createVNode("h2", { class: "text-subtitle-1 font-weight-bold text-ink mb-3" }, "بنود الطلب"),
							(openBlock(true), createBlock(Fragment, null, renderList(unref(sub).items ?? [], (item) => {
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
								createVNode("div", { class: "sub-row" }, [createVNode("span", null, "مجموع فرعي"), createVNode("span", null, toDisplayString(unref(displayPrice)(unref(sub).subtotal, unref(sub).currency)), 1)]),
								unref(sub).shipping_fee_minor > 0 ? (openBlock(), createBlock("div", {
									key: 0,
									class: "sub-row"
								}, [createVNode("span", null, "الشحن"), createVNode("span", null, toDisplayString(unref(displayPrice)(unref(sub).shipping_fee, unref(sub).currency)), 1)])) : createCommentVNode("", true),
								createVNode("div", { class: "sub-row sub-total-row" }, [createVNode("span", { class: "font-weight-bold" }, "إجمالي الطلب"), createVNode("span", { class: "font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(sub).total, unref(sub).currency)), 1)])
							]),
							unref(sub).notes ? (openBlock(), createBlock("div", {
								key: 0,
								class: "notes-box mt-3"
							}, [createVNode("span", { class: "text-caption font-weight-bold" }, "ملاحظات العميل: "), createVNode("span", { class: "text-caption text-slate-600" }, toDisplayString(unref(sub).notes), 1)])) : createCommentVNode("", true)
						];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 mb-4" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<h2 class="text-subtitle-1 font-weight-bold text-ink mb-1" data-v-30cdeda1${_scopeId}>تحديث الحالة</h2><p class="text-body-2 text-slate-600 mb-4" data-v-30cdeda1${_scopeId}> الانتقالات المتاحة من الحالة الحالية — كل انتقال يُسجَّل بتاريخ يظهر للعميل. </p>`);
							if (unref(nextActions).length) {
								_push(`<div class="d-flex flex-wrap gap-2" data-v-30cdeda1${_scopeId}><!--[-->`);
								ssrRenderList(unref(nextActions), (next) => {
									_push(ssrRenderComponent(_component_BaseButton, {
										key: next,
										label: unref(orderStatusLabel)(next),
										color: actionColor(next),
										loading: unref(orders).transitioningId === unref(sub).id && unref(pendingAction) === next,
										onClick: ($event) => transition(next)
									}, null, _parent, _scopeId));
								});
								_push(`<!--]--></div>`);
							} else _push(ssrRenderComponent(_component_BaseEmptyState, {
								icon: "mdi-check-decagram-outline",
								title: "لا انتقالات متاحة",
								text: "الطلب في حالة نهائية.",
								class: "my-2"
							}, null, _parent, _scopeId));
							_push(`<div class="mt-4" data-v-30cdeda1${_scopeId}>`);
							_push(ssrRenderComponent(VTextarea, {
								modelValue: unref(note),
								"onUpdate:modelValue": ($event) => isRef(note) ? note.value = $event : null,
								rows: "2",
								variant: "outlined",
								density: "comfortable",
								label: "ملاحظة مرفقة بالانتقال (اختياري)",
								"hide-details": ""
							}, null, _parent, _scopeId));
							_push(`</div>`);
						} else return [
							createVNode("h2", { class: "text-subtitle-1 font-weight-bold text-ink mb-1" }, "تحديث الحالة"),
							createVNode("p", { class: "text-body-2 text-slate-600 mb-4" }, " الانتقالات المتاحة من الحالة الحالية — كل انتقال يُسجَّل بتاريخ يظهر للعميل. "),
							unref(nextActions).length ? (openBlock(), createBlock("div", {
								key: 0,
								class: "d-flex flex-wrap gap-2"
							}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(nextActions), (next) => {
								return openBlock(), createBlock(_component_BaseButton, {
									key: next,
									label: unref(orderStatusLabel)(next),
									color: actionColor(next),
									loading: unref(orders).transitioningId === unref(sub).id && unref(pendingAction) === next,
									onClick: ($event) => transition(next)
								}, null, 8, [
									"label",
									"color",
									"loading",
									"onClick"
								]);
							}), 128))])) : (openBlock(), createBlock(_component_BaseEmptyState, {
								key: 1,
								icon: "mdi-check-decagram-outline",
								title: "لا انتقالات متاحة",
								text: "الطلب في حالة نهائية.",
								class: "my-2"
							})),
							createVNode("div", { class: "mt-4" }, [createVNode(VTextarea, {
								modelValue: unref(note),
								"onUpdate:modelValue": ($event) => isRef(note) ? note.value = $event : null,
								rows: "2",
								variant: "outlined",
								density: "comfortable",
								label: "ملاحظة مرفقة بالانتقال (اختياري)",
								"hide-details": ""
							}, null, 8, ["modelValue", "onUpdate:modelValue"])])
						];
					}),
					_: 1
				}, _parent));
				if (unref(sub).status_history?.length) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 mb-4" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<h2 class="text-subtitle-1 font-weight-bold text-ink mb-3" data-v-30cdeda1${_scopeId}>سجل حالة الطلب</h2>`);
							_push(ssrRenderComponent(_component_OrderStatusTimeline, { entries: unref(sub).status_history }, null, _parent, _scopeId));
						} else return [createVNode("h2", { class: "text-subtitle-1 font-weight-bold text-ink mb-3" }, "سجل حالة الطلب"), createVNode(_component_OrderStatusTimeline, { entries: unref(sub).status_history }, null, 8, ["entries"])];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/store/orders/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/orders/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = /*#__PURE__*/ _plugin_vue_export_helper_default(_id__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-30cdeda1"]]);

export { _id__default as default };
//# sourceMappingURL=_id_-CGr4-EYZ.mjs.map
