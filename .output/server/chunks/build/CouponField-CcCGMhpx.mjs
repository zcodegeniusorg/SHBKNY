import { a as useCartStore } from './auth-xTqoD1xO.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, isRef, toDisplayString, useSSRContext } from 'vue';
import { storeToRefs } from 'pinia';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';

//#region app/components/CouponField.vue?vue&type=script&setup=true&lang.ts
/**
* حقل كوبون مشترك بين السلة وإتمام الطلب (S2).
*
* - يعرض الكوبون المخزَّن على السلة مع قيمته أو علامة «غير صالح».
* - المعاينة (preview) تُظهر قيمة الخصم قبل التأكيد؛ التطبيق يخزّنه
*   على السلة فيُطبَّق تلقائيًا عند إتمام الطلب (يُعاد التحقق خادميًا).
*/
var CouponField_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CouponField",
	__ssrInlineRender: true,
	setup(__props) {
		const cart = useCartStore();
		const { cart: cartModel, currency, couponError } = storeToRefs(cart);
		const code = ref("");
		const busy = ref(false);
		const localError = ref("");
		const applied = computed(() => cartModel.value?.coupon ?? null);
		const canPreview = computed(() => !cart.isEmpty && !busy.value && code.value.trim() !== "");
		function freeShippingFor(group) {
			return applied.value?.free_shipping_stores?.includes(group) ?? false;
		}
		async function doPreview() {
			localError.value = "";
			try {
				const preview = await cart.previewCoupon(code.value.trim()).catch(() => null);
				if (preview === null) return;
				localError.value = `الخصم المتوقع: ${displayPrice(preview.discount, currency.value)}` + (preview.free_shipping ? " + شحن مجاني" : "");
			} catch {}
		}
		async function doApply() {
			localError.value = "";
			busy.value = true;
			try {
				await cart.applyCoupon(code.value.trim());
				code.value = "";
			} catch {} finally {
				busy.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseTextField = BaseTextField_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "coupon-field" }, _attrs))} data-v-d9a6bdeb><label class="text-caption text-slate-600" data-v-d9a6bdeb>كود الخصم</label>`);
			if (unref(applied)) {
				_push(`<div class="d-flex align-center justify-space-between mt-2" data-v-d9a6bdeb>`);
				if (unref(applied).invalid) {
					_push(`<div class="d-flex align-center gap-2" data-v-d9a6bdeb>`);
					_push(ssrRenderComponent(VIcon, {
						size: "18",
						color: "warning"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`mdi-alert-circle-outline`);
							else return [createTextVNode("mdi-alert-circle-outline")];
						}),
						_: 1
					}, _parent));
					_push(`<span class="text-body-2 font-weight-semibold" dir="ltr" data-v-d9a6bdeb>${ssrInterpolate(unref(applied).code)}</span><span class="text-caption text-warning" data-v-d9a6bdeb>لم يعد صالحًا</span></div>`);
				} else {
					_push(`<div class="applied-chip d-flex align-center gap-2" data-v-d9a6bdeb>`);
					_push(ssrRenderComponent(VIcon, {
						size: "18",
						color: "success"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`mdi-ticket-check`);
							else return [createTextVNode("mdi-ticket-check")];
						}),
						_: 1
					}, _parent));
					_push(`<span class="text-body-2 font-weight-semibold" dir="ltr" data-v-d9a6bdeb>${ssrInterpolate(unref(applied).code)}</span>`);
					if (unref(applied).discount_minor) _push(`<span class="chip-value" data-v-d9a6bdeb> −${ssrInterpolate(unref(displayPrice)(unref(applied).discount ?? "0", unref(currency)))}</span>`);
					else if (unref(applied).free_shipping) _push(`<span class="chip-value chip-value--ship" data-v-d9a6bdeb>شحن مجاني</span>`);
					else _push(`<!---->`);
					_push(`<button type="button" class="chip-remove"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""} title="إزالة الكوبون" data-v-d9a6bdeb>`);
					_push(ssrRenderComponent(VIcon, {
						size: "16",
						color: unref(busy) ? "disabled" : "error"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`mdi-close`);
							else return [createTextVNode("mdi-close")];
						}),
						_: 1
					}, _parent));
					_push(`</button></div>`);
				}
				_push(`</div>`);
			} else {
				_push(`<div class="d-flex align-center gap-2" data-v-d9a6bdeb>`);
				_push(ssrRenderComponent(_component_BaseTextField, {
					modelValue: unref(code),
					"onUpdate:modelValue": ($event) => isRef(code) ? code.value = $event : null,
					placeholder: "أدخل الكود...",
					dir: "ltr",
					class: "coupon-input",
					clearable: "",
					"hide-details": "",
					disabled: unref(busy) || unref(cart).isEmpty,
					onKeydown: ($event) => unref(canPreview) ? doPreview() : void 0
				}, null, _parent));
				_push(ssrRenderComponent(VBtn, {
					color: "accent",
					variant: "tonal",
					size: "small",
					loading: unref(busy),
					disabled: !unref(canPreview),
					onClick: doApply
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` تطبيق `);
						else return [createTextVNode(" تطبيق ")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			}
			if (unref(couponError)) _push(`<div class="text-caption text-error mt-1" data-v-d9a6bdeb>${ssrInterpolate(unref(couponError))}</div>`);
			else if (unref(localError)) _push(`<div class="text-caption text-success mt-1" data-v-d9a6bdeb>${ssrInterpolate(unref(localError))}</div>`);
			else _push(`<!---->`);
			if (unref(applied)?.free_shipping_stores && unref(applied).free_shipping_stores.length) {
				_push(`<div class="coupon-stores mt-2" data-v-d9a6bdeb><!--[-->`);
				ssrRenderList(unref(cart).stores, (group) => {
					_push(`<span class="${ssrRenderClass([{ "coupon-store-tag--free": freeShippingFor(group.id) }, "coupon-store-tag"])}" data-v-d9a6bdeb>`);
					_push(ssrRenderComponent(VIcon, { size: "12" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(freeShippingFor(group.id) ? "mdi-truck-check-outline" : "mdi-truck-outline")}`);
							else return [createTextVNode(toDisplayString(freeShippingFor(group.id) ? "mdi-truck-check-outline" : "mdi-truck-outline"), 1)];
						}),
						_: 2
					}, _parent));
					_push(` ${ssrInterpolate(group.name)}: ${ssrInterpolate(freeShippingFor(group.id) ? "شحن مجاني" : "شحن اعتيادي")}</span>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/CouponField.vue
var _sfc_setup = CouponField_vue_vue_type_script_setup_true_lang_default.setup;
CouponField_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/CouponField.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var CouponField_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(CouponField_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d9a6bdeb"]]), { __name: "CouponField" });

export { CouponField_default as C };
//# sourceMappingURL=CouponField-CcCGMhpx.mjs.map
