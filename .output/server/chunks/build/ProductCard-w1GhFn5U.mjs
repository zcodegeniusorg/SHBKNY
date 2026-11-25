import { b as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { a as useCartStore } from './auth-xTqoD1xO.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { defineComponent, computed, ref, mergeProps, unref, withCtx, createTextVNode, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, withModifiers, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderClass, ssrRenderStyle, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderAttr } from 'vue/server-renderer';

//#region app/components/feature/ProductCard.vue?vue&type=script&setup=true&lang.ts
var ProductCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ProductCard",
	__ssrInlineRender: true,
	props: {
		product: {},
		badge: { default: null },
		badgeTone: { default: "accent" }
	},
	setup(__props) {
		const props = __props;
		const cartStore = useCartStore();
		const assetUrl = useAssetUrl();
		const router = useRouter();
		const imageSrc = computed(() => assetUrl(props.product.main_image));
		const isOutOfStock = computed(() => (props.product.stock ?? 1) === 0);
		const adding = ref(false);
		const productHref = computed(() => props.product.public_id ? `/products/${props.product.public_id}` : "");
		/**
		* أرخص تركيبة نشطة بها مخزون — تُضاف فورًا من البطاقة (متجر/أقسام/رئيسية).
		* الخادم يُرجع `variants` المختصرة من الموارد العامة؛ إن لم تكن محمَّلة
		* (مصدر قديم مثل المفضلة) نعود إلى السلوك الآمن: فتح صفحة المنتج.
		*/
		const purchasableVariant = computed(() => {
			const options = (props.product.variants ?? []).filter((v) => v.is_active && (v.has_stock || v.stock > 0));
			if (options.length === 0) return null;
			return options.reduce((best, v) => v.price_minor < best.price_minor ? v : best);
		});
		async function addToCart() {
			if (isOutOfStock.value || adding.value) return;
			adding.value = true;
			try {
				if (purchasableVariant.value) await cartStore.add({
					productId: props.product.id,
					variantId: purchasableVariant.value.id
				});
				else if (!props.product.public_id) cartStore.flash("هذا المنتج غير متوفّر حاليًا.", "error");
				else {
					cartStore.flash("اختر الخيار (مقاس/لون) من صفحة المنتج أولًا.");
					await router.push(productHref.value);
				}
			} catch {} finally {
				adding.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(NuxtLink, mergeProps({
				to: unref(productHref),
				class: "product-card-link",
				"aria-label": __props.product.name
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="${ssrRenderClass([{ "product-card--out-of-stock": unref(isOutOfStock) }, "product-card"])}" data-v-b161cdd0${_scopeId}><div class="product-image-wrap" data-v-b161cdd0${_scopeId}>`);
						if (__props.product.main_image) _push(ssrRenderComponent(VImg, {
							src: unref(imageSrc),
							alt: __props.product.name,
							cover: "",
							height: "170",
							class: "product-image"
						}, null, _parent, _scopeId));
						else {
							_push(`<div class="product-image product-image--placeholder d-flex align-center justify-center" data-v-b161cdd0${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, {
								size: "48",
								class: "product-placeholder-icon"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-image-outline`);
									else return [createTextVNode("mdi-image-outline")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div>`);
						}
						if ((__props.product.discount_percent ?? 0) > 0) _push(`<div class="product-badge product-badge--discount" style="${ssrRenderStyle({
							insetInlineStart: "10px",
							top: "10px"
						})}" data-v-b161cdd0${_scopeId}> -${ssrInterpolate(__props.product.discount_percent)}% </div>`);
						else _push(`<!---->`);
						_push(`<button class="product-wishlist-btn" aria-label="إضافة للمفضلة" style="${ssrRenderStyle({
							position: "absolute",
							top: "10px",
							insetInlineEnd: "10px"
						})}" data-v-b161cdd0${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, { size: "18" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-heart-outline`);
								else return [createTextVNode("mdi-heart-outline")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</button></div><div class="product-body" data-v-b161cdd0${_scopeId}><div class="product-name" data-v-b161cdd0${_scopeId}>${ssrInterpolate(__props.product.name)}</div>`);
						if (__props.product.short_description) _push(`<div class="product-short-description" style="${ssrRenderStyle({
							display: "-webkit-box",
							"-webkit-line-clamp": 2,
							"-webkit-box-orient": "vertical",
							overflow: "hidden",
							color: "#6B7280",
							fontFamily: "Tajawal, sans-serif",
							fontSize: "12.5px",
							fontWeight: "500",
							marginBottom: "8px",
							lineHeight: "1.4"
						})}" data-v-b161cdd0${_scopeId}>${ssrInterpolate(__props.product.short_description)}</div>`);
						else _push(`<!---->`);
						if (__props.product.price || __props.product.rating !== void 0 || (__props.product.reviews_count ?? 0) > 0 || __props.product.price_prev) {
							_push(`<div class="product-pricing" style="${ssrRenderStyle({
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginTop: "6px"
							})}" data-v-b161cdd0${_scopeId}><div class="product-rating-row" style="${ssrRenderStyle({
								display: "flex",
								alignItems: "center",
								fontFamily: "Tajawal, sans-serif"
							})}" data-v-b161cdd0${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, {
								class: "product-rating-star",
								size: "14",
								style: { color: "#F7CF74" }
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-star-outline`);
									else return [createTextVNode("mdi-star-outline")];
								}),
								_: 1
							}, _parent, _scopeId));
							if (__props.product.rating !== void 0) _push(`<span class="product-rating-value" style="${ssrRenderStyle({ color: "#F7CF74" })}" data-v-b161cdd0${_scopeId}>${ssrInterpolate(__props.product.rating)}</span>`);
							else _push(`<!---->`);
							if ((__props.product.reviews_count ?? 0) > 0) _push(`<span class="product-rating-count" style="${ssrRenderStyle({
								color: "#6B7280",
								fontFamily: "Tajawal, sans-serif",
								fontSize: "11px"
							})}" data-v-b161cdd0${_scopeId}> (${ssrInterpolate(__props.product.reviews_count)}) </span>`);
							else _push(`<!---->`);
							_push(`</div>`);
							if (__props.product.price_prev && Number(__props.product.price_prev) > 0 && (__props.product.discount_percent ?? 0) > 0) _push(`<div class="product-price-prev" style="${ssrRenderStyle({
								color: "#6B7280",
								fontFamily: "Tajawal, sans-serif",
								fontSize: "12px",
								fontWeight: "400",
								textDecoration: "line-through",
								marginRight: "4px",
								flexShrink: "0"
							})}" data-v-b161cdd0${_scopeId}>${ssrInterpolate(unref(displayPrice)(__props.product.price_prev, __props.product.currency))}</div>`);
							else _push(`<!---->`);
							if (__props.product.price) _push(`<span class="product-price-current" style="${ssrRenderStyle({
								color: "#101418",
								fontFamily: "Tajawal, sans-serif",
								fontSize: "14px",
								fontWeight: "700"
							})}" data-v-b161cdd0${_scopeId}>${ssrInterpolate(unref(displayPrice)(__props.product.price, __props.product.currency))}</span>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else _push(`<!---->`);
						_push(`<button class="product-cart-btn"${ssrIncludeBooleanAttr(unref(isOutOfStock) || adding.value) ? " disabled" : ""}${ssrRenderAttr("aria-label", `أضف ${__props.product.name} إلى السلة`)} style="${ssrRenderStyle({
							width: "100%",
							marginTop: "8px"
						})}" data-v-b161cdd0${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "16",
							class: "me-1"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-cart-outline`);
								else return [createTextVNode("mdi-cart-outline")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(` ${ssrInterpolate(adding.value ? "جارٍ الإضافة…" : "أضف إلى السلة")}</button></div></div>`);
					} else return [createVNode("div", { class: ["product-card", { "product-card--out-of-stock": unref(isOutOfStock) }] }, [createVNode("div", { class: "product-image-wrap" }, [
						__props.product.main_image ? (openBlock(), createBlock(VImg, {
							key: 0,
							src: unref(imageSrc),
							alt: __props.product.name,
							cover: "",
							height: "170",
							class: "product-image"
						}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
							key: 1,
							class: "product-image product-image--placeholder d-flex align-center justify-center"
						}, [createVNode(VIcon, {
							size: "48",
							class: "product-placeholder-icon"
						}, {
							default: withCtx(() => [createTextVNode("mdi-image-outline")]),
							_: 1
						})])),
						(__props.product.discount_percent ?? 0) > 0 ? (openBlock(), createBlock("div", {
							key: 2,
							class: "product-badge product-badge--discount",
							style: {
								insetInlineStart: "10px",
								top: "10px"
							}
						}, " -" + toDisplayString(__props.product.discount_percent) + "% ", 1)) : createCommentVNode("", true),
						createVNode("button", {
							class: "product-wishlist-btn",
							"aria-label": "إضافة للمفضلة",
							onClick: withModifiers(() => {}, ["prevent"]),
							style: {
								position: "absolute",
								top: "10px",
								insetInlineEnd: "10px"
							}
						}, [createVNode(VIcon, { size: "18" }, {
							default: withCtx(() => [createTextVNode("mdi-heart-outline")]),
							_: 1
						})], 8, ["onClick"])
					]), createVNode("div", { class: "product-body" }, [
						createVNode("div", { class: "product-name" }, toDisplayString(__props.product.name), 1),
						__props.product.short_description ? (openBlock(), createBlock("div", {
							key: 0,
							class: "product-short-description",
							style: {
								display: "-webkit-box",
								"-webkit-line-clamp": 2,
								"-webkit-box-orient": "vertical",
								overflow: "hidden",
								color: "#6B7280",
								fontFamily: "Tajawal, sans-serif",
								fontSize: "12.5px",
								fontWeight: "500",
								marginBottom: "8px",
								lineHeight: "1.4"
							}
						}, toDisplayString(__props.product.short_description), 1)) : createCommentVNode("", true),
						__props.product.price || __props.product.rating !== void 0 || (__props.product.reviews_count ?? 0) > 0 || __props.product.price_prev ? (openBlock(), createBlock("div", {
							key: 1,
							class: "product-pricing",
							style: {
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginTop: "6px"
							}
						}, [
							createVNode("div", {
								class: "product-rating-row",
								style: {
									display: "flex",
									alignItems: "center",
									fontFamily: "Tajawal, sans-serif"
								}
							}, [
								createVNode(VIcon, {
									class: "product-rating-star",
									size: "14",
									style: { color: "#F7CF74" }
								}, {
									default: withCtx(() => [createTextVNode("mdi-star-outline")]),
									_: 1
								}),
								__props.product.rating !== void 0 ? (openBlock(), createBlock("span", {
									key: 0,
									class: "product-rating-value",
									style: { color: "#F7CF74" }
								}, toDisplayString(__props.product.rating), 1)) : createCommentVNode("", true),
								(__props.product.reviews_count ?? 0) > 0 ? (openBlock(), createBlock("span", {
									key: 1,
									class: "product-rating-count",
									style: {
										color: "#6B7280",
										fontFamily: "Tajawal, sans-serif",
										fontSize: "11px"
									}
								}, " (" + toDisplayString(__props.product.reviews_count) + ") ", 1)) : createCommentVNode("", true)
							]),
							__props.product.price_prev && Number(__props.product.price_prev) > 0 && (__props.product.discount_percent ?? 0) > 0 ? (openBlock(), createBlock("div", {
								key: 0,
								class: "product-price-prev",
								style: {
									color: "#6B7280",
									fontFamily: "Tajawal, sans-serif",
									fontSize: "12px",
									fontWeight: "400",
									textDecoration: "line-through",
									marginRight: "4px",
									flexShrink: "0"
								}
							}, toDisplayString(unref(displayPrice)(__props.product.price_prev, __props.product.currency)), 1)) : createCommentVNode("", true),
							__props.product.price ? (openBlock(), createBlock("span", {
								key: 1,
								class: "product-price-current",
								style: {
									color: "#101418",
									fontFamily: "Tajawal, sans-serif",
									fontSize: "14px",
									fontWeight: "700"
								}
							}, toDisplayString(unref(displayPrice)(__props.product.price, __props.product.currency)), 1)) : createCommentVNode("", true)
						])) : createCommentVNode("", true),
						createVNode("button", {
							class: "product-cart-btn",
							disabled: unref(isOutOfStock) || adding.value,
							"aria-label": `أضف ${__props.product.name} إلى السلة`,
							onClick: withModifiers(addToCart, ["prevent", "stop"]),
							style: {
								width: "100%",
								marginTop: "8px"
							}
						}, [createVNode(VIcon, {
							size: "16",
							class: "me-1"
						}, {
							default: withCtx(() => [createTextVNode("mdi-cart-outline")]),
							_: 1
						}), createTextVNode(" " + toDisplayString(adding.value ? "جارٍ الإضافة…" : "أضف إلى السلة"), 1)], 8, ["disabled", "aria-label"])
					])], 2)];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/feature/ProductCard.vue
var _sfc_setup = ProductCard_vue_vue_type_script_setup_true_lang_default.setup;
ProductCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/ProductCard.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ProductCard_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(ProductCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b161cdd0"]]), { __name: "ProductCard" });

export { ProductCard_default as P };
//# sourceMappingURL=ProductCard-w1GhFn5U.mjs.map
