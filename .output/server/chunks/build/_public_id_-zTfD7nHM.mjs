import { a as useRoute, b as useRouter, aG as useAsyncData, aF as useSeoMeta$1, u as useHead$1, N as NuxtLink, A as useRuntimeConfig, g as genericComponent, E as useLocale, x as provideTheme, K as useProxiedModel, U as clamp, ax as range, f as useRender, p as propsFactory, I as IconValue, m as makeThemeProps, k as makeComponentProps } from '../virtual/entry.mjs';
import { V as VList, a as VListItem, c as VListItemTitle } from './VList-Cl9exoxr.mjs';
import { a as api } from './http-CY3k4che.mjs';
import { u as useAuthStore, a as useCartStore } from './auth-xTqoD1xO.mjs';
import { m as makeTagProps, b as makeSizeProps } from './tag-1e3wh9iN.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { m as makeDensityProps } from './density-DwNrJ-q5.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { a as absoluteAsset, c as absoluteUrl, d as ldProduct, b as ldBreadcrumb } from './seo-BCZKG3QB.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { V as VCard } from './VCard-DcnrgeKe.mjs';
import { V as VDialog } from './VDialog-DKTNQXq5.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { V as VSnackbar } from './VSnackbar-CZmO4RgC.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VBreadcrumbs, a as VBreadcrumbsItem } from './VBreadcrumbs-CNHpV8Q-.mjs';
import { I as InfluencerCard_default } from './InfluencerCard-CgFlYA_5.mjs';
import { P as ProductCard_default } from './ProductCard-w1GhFn5U.mjs';
import { defineComponent, withAsyncContext, computed, ref, watch, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, isRef, shallowRef, useId, normalizeStyle, normalizeClass, createElementVNode, nextTick, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderAttrs } from 'vue/server-renderer';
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
import './intersect-CAzPcS77.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './VDivider-BADHi5Jd.mjs';
import './transitions-B-gL5Oud.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './VAvatar-BATixjWT.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './VChip-8qkSIbgE.mjs';
import './influencers-CzrOWd_l.mjs';

//#region app/components/feature/ProductRelatedSection.vue?vue&type=script&setup=true&lang.ts
var ProductRelatedSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ProductRelatedSection",
	__ssrInlineRender: true,
	props: { productId: {} },
	async setup(__props) {
		let __temp, __restore;
		const props = __props;
		const { data, status, error, refresh } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(`product-related-${props.productId}`, async () => {
			return (await api(`/api/v1/products/${props.productId}/related`)).data ?? [];
		})), __temp = await __temp, __restore(), __temp);
		const products = computed(() => data.value ?? []);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_ProductCard = ProductCard_default;
			_push(`<section${ssrRenderAttrs(_attrs)}><div class="d-flex align-center justify-space-between mb-4"><h3 class="text-h6 font-weight-bold text-ink mb-0">منتجات مشابهة</h3></div>`);
			if (unref(status) === "pending") _push(ssrRenderComponent(VRow, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<!--[-->`);
						ssrRenderList(4, (i) => {
							_push(ssrRenderComponent(VCol, {
								key: i,
								cols: "6",
								lg: "3"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(_component_BaseSkeleton, {
										type: "card",
										lines: 3
									}, null, _parent, _scopeId));
									else return [createVNode(_component_BaseSkeleton, {
										type: "card",
										lines: 3
									})];
								}),
								_: 2
							}, _parent, _scopeId));
						});
						_push(`<!--]-->`);
					} else return [(openBlock(), createBlock(Fragment, null, renderList(4, (i) => {
						return createVNode(VCol, {
							key: i,
							cols: "6",
							lg: "3"
						}, {
							default: withCtx(() => [createVNode(_component_BaseSkeleton, {
								type: "card",
								lines: 3
							})]),
							_: 1
						});
					}), 64))];
				}),
				_: 1
			}, _parent));
			else if (unref(error)) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل المنتجات المشابهة",
				description: unref(error).message,
				onRetry: unref(refresh)
			}, null, _parent));
			else if (unref(products).length) _push(ssrRenderComponent(VRow, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<!--[-->`);
						ssrRenderList(unref(products), (product) => {
							_push(ssrRenderComponent(VCol, {
								key: product.public_id,
								cols: "6",
								lg: "3"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(_component_ProductCard, { product }, null, _parent, _scopeId));
									else return [createVNode(_component_ProductCard, { product }, null, 8, ["product"])];
								}),
								_: 2
							}, _parent, _scopeId));
						});
						_push(`<!--]-->`);
					} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(products), (product) => {
						return openBlock(), createBlock(VCol, {
							key: product.public_id,
							cols: "6",
							lg: "3"
						}, {
							default: withCtx(() => [createVNode(_component_ProductCard, { product }, null, 8, ["product"])]),
							_: 2
						}, 1024);
					}), 128))];
				}),
				_: 1
			}, _parent));
			else {
				_push(`<div class="pa-6 text-center bg-surface rounded-lg">`);
				_push(ssrRenderComponent(VIcon, {
					size: "40",
					color: "slate-300",
					class: "mb-2"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`mdi-view-grid-outline`);
						else return [createTextVNode("mdi-view-grid-outline")];
					}),
					_: 1
				}, _parent));
				_push(`<p class="text-slate-500 mb-0">لا توجد منتجات مشابهة بعد.</p></div>`);
			}
			_push(`</section>`);
		};
	}
});
//#endregion
//#region app/components/feature/ProductRelatedSection.vue
var _sfc_setup$1 = ProductRelatedSection_vue_vue_type_script_setup_true_lang_default.setup;
ProductRelatedSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/ProductRelatedSection.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ProductRelatedSection_default = Object.assign(ProductRelatedSection_vue_vue_type_script_setup_true_lang_default, { __name: "ProductRelatedSection" });
//#endregion
//#region node_modules/vuetify/lib/components/VRating/VRating.js
var makeVRatingProps = propsFactory({
	name: String,
	itemAriaLabel: {
		type: String,
		default: "$vuetify.rating.ariaLabel.item"
	},
	activeColor: String,
	color: String,
	clearable: Boolean,
	disabled: Boolean,
	emptyIcon: {
		type: IconValue,
		default: "$ratingEmpty"
	},
	fullIcon: {
		type: IconValue,
		default: "$ratingFull"
	},
	halfIncrements: Boolean,
	hover: Boolean,
	length: {
		type: [Number, String],
		default: 5
	},
	readonly: Boolean,
	modelValue: {
		type: [Number, String],
		default: 0
	},
	itemLabels: Array,
	itemLabelPosition: {
		type: String,
		default: "top",
		validator: (v) => ["top", "bottom"].includes(v)
	},
	ripple: Boolean,
	...makeComponentProps(),
	...makeDensityProps(),
	...makeSizeProps(),
	...makeTagProps(),
	...makeThemeProps()
}, "VRating");
var VRating = genericComponent()({
	name: "VRating",
	props: makeVRatingProps(),
	emits: { "update:modelValue": (value) => true },
	setup(props, { slots }) {
		const { t } = useLocale();
		const { themeClasses } = provideTheme(props);
		const root = ref();
		const rating = useProxiedModel(props, "modelValue");
		const normalizedValue = computed(() => clamp(parseFloat(rating.value), 0, Number(props.length)));
		const range$1 = computed(() => range(Number(props.length), 1));
		const increments = computed(() => range$1.value.flatMap((v) => props.halfIncrements ? [v - .5, v] : [v]));
		const hoverIndex = shallowRef(-1);
		const itemState = computed(() => increments.value.map((value) => {
			const isHovering = props.hover && hoverIndex.value > -1;
			const isFilled = normalizedValue.value >= value;
			const isHovered = hoverIndex.value >= value;
			const icon = (isHovering ? isHovered : isFilled) ? props.fullIcon : props.emptyIcon;
			const activeColor = props.activeColor ?? props.color;
			return {
				isFilled,
				isHovered,
				icon,
				color: isFilled || isHovered ? activeColor : props.color,
				activeColor
			};
		}));
		const eventState = computed(() => [0, ...increments.value].map((value) => {
			function onMouseenter() {
				hoverIndex.value = value;
			}
			function onMouseleave() {
				hoverIndex.value = -1;
			}
			function onClick() {
				if (props.disabled || props.readonly) return;
				rating.value = normalizedValue.value === value && props.clearable ? 0 : value;
			}
			return {
				onMouseenter: props.hover ? onMouseenter : void 0,
				onMouseleave: props.hover ? onMouseleave : void 0,
				onClick
			};
		}));
		const currentItemIndex = computed(() => {
			return props.halfIncrements ? 1 + Math.floor(Math.max(0, Number(rating.value ?? 0) - .5)) * 2 : Math.floor(Math.max(0, Number(rating.value ?? 0) - 1));
		});
		function moveCurrentFocus() {
			(root.value?.querySelector("[tabindex=\"0\"]"))?.focus();
		}
		function onItemKeydown(event) {
			if (props.disabled || props.readonly) return;
			if (event.ctrlKey || event.altKey) return;
			const step = props.halfIncrements ? .5 : 1;
			if (event.key === "ArrowRight") {
				const newValue = Math.min(Number(props.length), Number(rating.value ?? 0) + step);
				rating.value = newValue;
				nextTick(() => moveCurrentFocus());
			}
			if (event.key === "ArrowLeft") {
				const newValue = Math.max(0, Number(rating.value ?? 0) - step);
				rating.value = newValue;
				nextTick(() => moveCurrentFocus());
			}
		}
		const uid = useId();
		const name = computed(() => props.name ?? `v-rating-${uid}`);
		function VRatingItem({ value, index, showStar = true }) {
			const { onMouseenter, onMouseleave, onClick } = eventState.value[index + 1];
			const id = `${name.value}-${String(value).replace(".", "-")}`;
			const isFocusable = index === currentItemIndex.value;
			const btnProps = {
				color: itemState.value[index]?.color,
				density: props.density,
				disabled: props.disabled,
				icon: itemState.value[index]?.icon,
				ripple: props.ripple,
				size: props.size,
				variant: "plain",
				tabindex: isFocusable ? 0 : -1,
				onKeydown: onItemKeydown
			};
			return createElementVNode(Fragment, null, [createElementVNode("label", {
				"for": id,
				"class": normalizeClass({
					"v-rating__item--half": props.halfIncrements && value % 1 > 0,
					"v-rating__item--full": props.halfIncrements && value % 1 === 0
				}),
				"onMouseenter": onMouseenter,
				"onMouseleave": onMouseleave,
				"onClick": onClick
			}, [createElementVNode("span", { "class": "v-rating__hidden" }, [t(props.itemAriaLabel, value, props.length)]), !showStar ? void 0 : slots.item ? slots.item({
				...itemState.value[index],
				props: btnProps,
				value,
				index,
				rating: normalizedValue.value
			}) : createVNode(VBtn, mergeProps({ "aria-label": t(props.itemAriaLabel, value, props.length) }, btnProps), null)]), createElementVNode("input", {
				"class": "v-rating__hidden",
				"name": name.value,
				"id": id,
				"type": "radio",
				"value": value,
				"checked": normalizedValue.value === value,
				"tabindex": -1,
				"readonly": props.readonly,
				"disabled": props.disabled
			}, null)]);
		}
		function createLabel(labelProps) {
			if (slots["item-label"]) return slots["item-label"](labelProps);
			if (labelProps.label) return createElementVNode("span", null, [labelProps.label]);
			return createElementVNode("span", null, [createTextVNode("\xA0")]);
		}
		useRender(() => {
			const hasLabels = !!props.itemLabels?.length || slots["item-label"];
			return createVNode(props.tag, {
				"class": normalizeClass([
					"v-rating",
					{
						"v-rating--hover": props.hover,
						"v-rating--readonly": props.readonly
					},
					themeClasses.value,
					props.class
				]),
				"style": normalizeStyle(props.style),
				"ref": root
			}, { default: () => [createVNode(VRatingItem, {
				"value": 0,
				"index": -1,
				"showStar": false
			}, null), range$1.value.map((value, i) => createElementVNode("div", { "class": "v-rating__wrapper" }, [
				hasLabels && props.itemLabelPosition === "top" ? createLabel({
					value,
					index: i,
					label: props.itemLabels?.[i]
				}) : void 0,
				createElementVNode("div", { "class": "v-rating__item" }, [props.halfIncrements ? createElementVNode(Fragment, null, [createVNode(VRatingItem, {
					"value": value - .5,
					"index": i * 2
				}, null), createVNode(VRatingItem, {
					"value": value,
					"index": i * 2 + 1
				}, null)]) : createVNode(VRatingItem, {
					"value": value,
					"index": i
				}, null)]),
				hasLabels && props.itemLabelPosition === "bottom" ? createLabel({
					value,
					index: i,
					label: props.itemLabels?.[i]
				}) : void 0
			]))] });
		});
		return {};
	}
});
//#endregion
//#region app/pages/products/[public_id].vue?vue&type=script&setup=true&lang.ts
var _public_id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[public_id]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const router = useRouter();
		const publicId = route.params.public_id;
		const authStore = useAuthStore();
		const cartStore = useCartStore();
		const { data, status, error } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(`product-${publicId}`, async () => {
			return (await api(`/api/v1/products/${publicId}`)).data;
		}, { lazy: true })), __temp = await __temp, __restore(), __temp);
		const product = computed(() => data.value ?? null);
		const activeVideo = computed(() => product.value?.videos?.length ? product.value.videos[0] : null);
		const activeVideoUrl = computed(() => activeVideo.value ? assetUrl(activeVideo.value.url) : "");
		const assetUrl = useAssetUrl();
		const activeIndex = ref(0);
		const selectedVariantId = ref(null);
		const quantity = ref(1);
		const zoomOpen = ref(false);
		const snackbar = ref(false);
		const snackbarText = ref("");
		const adding = ref(false);
		const buyingNow = ref(false);
		const gallery = computed(() => {
			const images = (product.value?.images ?? []).map((img) => assetUrl(img.path)).filter((p) => !!p);
			if (product.value?.main_image && !images.includes(product.value.main_image)) return [assetUrl(product.value.main_image), ...images];
			return images.length ? images : product.value?.main_image ? [assetUrl(product.value.main_image)] : [];
		});
		const activeVariants = computed(() => (product.value?.variants ?? []).filter((v) => v.is_active));
		const availableVariants = computed(() => activeVariants.value);
		const selectedVariant = computed(() => activeVariants.value.find((v) => v.id === selectedVariantId.value) ?? null);
		watch(availableVariants, (variants) => {
			if (variants.length && selectedVariantId.value === null) selectedVariantId.value = variants.find((v) => v.has_stock)?.id ?? variants[0].id;
		}, { immediate: true });
		const activeImage = computed(() => {
			if (selectedVariant.value?.image) return assetUrl(selectedVariant.value.image);
			return gallery.value[activeIndex.value] ?? "";
		});
		const currentStock = computed(() => {
			if (selectedVariant.value) return selectedVariant.value.stock;
			return product.value?.available_stock ?? product.value?.stock ?? 0;
		});
		const isLowStock = computed(() => {
			const alert = selectedVariant.value?.stock_alert ?? product.value?.stock_alert ?? 0;
			return currentStock.value > 0 && currentStock.value <= alert;
		});
		const currentPrice = computed(() => selectedVariant.value?.price ?? product.value?.price ?? "");
		const currentPricePrev = computed(() => selectedVariant.value?.price_prev ?? product.value?.price_prev ?? "");
		const currentPricePrevMinor = computed(() => selectedVariant.value?.price_prev_minor ?? product.value?.price_prev_minor ?? null);
		const currentDiscount = computed(() => selectedVariant.value?.discount_percent ?? product.value?.discount_percent ?? 0);
		const hasDiscount = computed(() => currentDiscount.value > 0 && currentPricePrevMinor.value !== null);
		/** إجمالي السطر (سعر × كمية) من الوحدة الرئيسية — العرض فقط [2.2.6]. */
		const lineTotal = computed(() => {
			const value = Number(currentPrice.value);
			return Number.isNaN(value) ? currentPrice.value : String(value * quantity.value);
		});
		const dimensionsLabel = computed(() => {
			const d = product.value?.dimensions;
			if (!d) return "";
			const parts = [
				d.length_cm,
				d.width_cm,
				d.height_cm
			].filter((v) => v !== null);
			return parts.length ? `${parts.join(" × ")} سم` : "";
		});
		function selectImage(index) {
			activeIndex.value = index;
			selectedVariantId.value = null;
		}
		function selectVariant(variant) {
			selectedVariantId.value = selectedVariantId.value === variant.id ? null : variant.id;
			quantity.value = 1;
		}
		const VARIANT_KEY_AR = {
			color: "اللون",
			size: "المقاس"
		};
		function variantLabel(variant) {
			if (variant.attributes && Object.keys(variant.attributes).length > 0) return Object.entries(variant.attributes).map(([key, value]) => `${VARIANT_KEY_AR[key] ?? key}: ${value}`).join(" — ");
			return `الخيار ${variant.id}`;
		}
		function requireLogin() {
			if (authStore.isAuthenticated) return true;
			router.push({
				path: "/login",
				query: { redirect: route.fullPath }
			});
			return false;
		}
		async function addToCart() {
			if (!requireLogin()) return;
			adding.value = true;
			try {
				await cartStore.add({
					productId: product.value.id,
					variantId: selectedVariant.value?.id ?? null,
					quantity: quantity.value
				});
				cartStore.openDrawer();
			} finally {
				adding.value = false;
			}
		}
		/** اشترِ الآن: يُضيف المنتج (بالكمية المختارة) ثم ينتقل مباشرة إلى إتمام الطلب. */
		async function buyNow() {
			if (!requireLogin()) return;
			buyingNow.value = true;
			snackbarText.value = "";
			try {
				await cartStore.add({
					productId: product.value.id,
					variantId: selectedVariant.value?.id ?? null,
					quantity: quantity.value
				});
			} catch {
				return;
			} finally {
				buyingNow.value = false;
			}
			router.push("/checkout");
		}
		const perks = [
			{
				label: "شحن سريع",
				icon: "mdi-truck-fast-outline"
			},
			{
				label: "إرجاع سهل",
				icon: "mdi-rotate-left"
			},
			{
				label: "دفع آمن",
				icon: "mdi-shield-lock-outline"
			}
		];
		const config = useRuntimeConfig();
		const siteUrl = config.public.siteUrl;
		const apiBase = config.public.apiBase;
		const productSeo = computed(() => product.value?.seo ?? {});
		const seoMeta = computed(() => {
			const p = product.value;
			const seo = productSeo.value;
			const image = p?.main_image ? absoluteAsset(p.main_image, apiBase) : "";
			return {
				canonical: seo.canonical || absoluteUrl(`/products/${publicId}`, siteUrl),
				title: seo.title || (p ? `${p.name} | SHBKNY` : "منتج | SHBKNY"),
				description: seo.description || p?.short_description || p?.description || "",
				ogTitle: seo.og?.title || seo.og_title || p?.name || void 0,
				ogDescription: seo.og?.description || seo.og_description || p?.short_description || p?.description || "",
				ogImage: seo.og?.image || image || void 0
			};
		});
		useSeoMeta$1({
			title: () => seoMeta.value.title,
			description: () => seoMeta.value.description,
			ogTitle: () => seoMeta.value.ogTitle,
			ogDescription: () => seoMeta.value.ogDescription,
			ogType: "website",
			ogImage: () => seoMeta.value.ogImage,
			ogImageAlt: () => product.value?.name
		});
		useHead$1({
			link: () => [{
				rel: "canonical",
				href: seoMeta.value.canonical
			}],
			script: () => product.value ? [{
				type: "application/ld+json",
				innerHTML: JSON.stringify(ldProduct(product.value, siteUrl, apiBase)),
				key: "ld-product"
			}, {
				type: "application/ld+json",
				innerHTML: JSON.stringify(ldBreadcrumb([
					{
						name: "الرئيسية",
						path: "/"
					},
					...product.value.categories?.map((category) => ({
						name: category.name,
						path: `/categories/${category.slug}`
					})) ?? [],
					{ name: product.value.name }
				], siteUrl)),
				key: "ld-product-breadcrumb"
			}] : []
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseBadge = BaseBadge_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseButton = BaseButton_default;
			const _component_InfluencerCard = InfluencerCard_default;
			const _component_ProductRelatedSection = ProductRelatedSection_default;
			_push(ssrRenderComponent(VContainer, mergeProps({
				"max-width": "var(--shk-container-max-width)",
				class: "py-6"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (unref(status) === "pending") _push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseSkeleton, {
												type: "media",
												class: "mb-4"
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseSkeleton, {
												type: "media",
												class: "mb-4"
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(_component_BaseSkeleton, {
													type: "list",
													lines: 4
												}, null, _parent, _scopeId));
												_push(ssrRenderComponent(_component_BaseSkeleton, {
													type: "card",
													lines: 2,
													class: "mt-4"
												}, null, _parent, _scopeId));
											} else return [createVNode(_component_BaseSkeleton, {
												type: "list",
												lines: 4
											}), createVNode(_component_BaseSkeleton, {
												type: "card",
												lines: 2,
												class: "mt-4"
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseSkeleton, {
										type: "media",
										class: "mb-4"
									})]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseSkeleton, {
										type: "list",
										lines: 4
									}), createVNode(_component_BaseSkeleton, {
										type: "card",
										lines: 2,
										class: "mt-4"
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						else if (unref(error) || !unref(product)) _push(ssrRenderComponent(_component_BaseErrorState, {
							title: "المنتج غير موجود",
							description: unref(error)?.message || "لم نتمكن من العثور على هذا المنتج.",
							class: "my-12"
						}, null, _parent, _scopeId));
						else {
							_push(`<!--[-->`);
							_push(ssrRenderComponent(VBreadcrumbs, {
								class: "px-0 pt-4 pb-2",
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
										if (unref(product).categories?.[0]) _push(ssrRenderComponent(VBreadcrumbsItem, { to: `/categories/${unref(product).categories[0].slug}` }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(unref(product).categories[0].name)}`);
												else return [createTextVNode(toDisplayString(unref(product).categories[0].name), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										else _push(`<!---->`);
										_push(ssrRenderComponent(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(unref(product).name)}`);
												else return [createTextVNode(toDisplayString(unref(product).name), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [
										createVNode(VBreadcrumbsItem, { to: "/" }, {
											default: withCtx(() => [createTextVNode("الرئيسية")]),
											_: 1
										}),
										unref(product).categories?.[0] ? (openBlock(), createBlock(VBreadcrumbsItem, {
											key: 0,
											to: `/categories/${unref(product).categories[0].slug}`
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(product).categories[0].name), 1)]),
											_: 1
										}, 8, ["to"])) : createCommentVNode("", true),
										createVNode(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(product).name), 1)]),
											_: 1
										})
									];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(VRow, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "6",
											"data-aos": "fade-up"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(_component_BaseCard, { class: "pa-4 shadow-sm" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(VImg, {
																	src: unref(activeImage),
																	alt: unref(product).name,
																	class: "gallery-main rounded-lg",
																	height: "420",
																	cover: "",
																	onClick: ($event) => zoomOpen.value = true,
																	style: {
																		transition: "transform var(--shk-duration-fast) ease",
																		cursor: "zoom-in"
																	}
																}, {
																	error: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) {
																			_push(`<div class="d-flex align-center justify-center gallery-main" style="${ssrRenderStyle({ "height": "420px" })}" data-v-350340e1${_scopeId}>`);
																			_push(ssrRenderComponent(VIcon, {
																				size: "64",
																				class: "text-slate-600"
																			}, {
																				default: withCtx((_, _push, _parent, _scopeId) => {
																					if (_push) _push(`mdi-image-outline`);
																					else return [createTextVNode("mdi-image-outline")];
																				}),
																				_: 1
																			}, _parent, _scopeId));
																			_push(`</div>`);
																		} else return [createVNode("div", {
																			class: "d-flex align-center justify-center gallery-main",
																			style: { "height": "420px" }
																		}, [createVNode(VIcon, {
																			size: "64",
																			class: "text-slate-600"
																		}, {
																			default: withCtx(() => [createTextVNode("mdi-image-outline")]),
																			_: 1
																		})])];
																	}),
																	_: 1
																}, _parent, _scopeId));
																if (unref(gallery).length > 1) {
																	_push(`<div class="d-flex gap-2 mt-3 overflow-x-auto" data-v-350340e1${_scopeId}><!--[-->`);
																	ssrRenderList(unref(gallery), (img, i) => {
																		_push(`<button type="button" class="${ssrRenderClass([{ "gallery-thumb--active": i === unref(activeIndex) }, "gallery-thumb rounded-lg pa-0"])}" data-v-350340e1${_scopeId}>`);
																		_push(ssrRenderComponent(VImg, {
																			src: img,
																			cover: "",
																			width: "72",
																			height: "72"
																		}, null, _parent, _scopeId));
																		_push(`</button>`);
																	});
																	_push(`<!--]--></div>`);
																} else _push(`<!---->`);
															} else return [createVNode(VImg, {
																src: unref(activeImage),
																alt: unref(product).name,
																class: "gallery-main rounded-lg",
																height: "420",
																cover: "",
																onClick: ($event) => zoomOpen.value = true,
																style: {
																	transition: "transform var(--shk-duration-fast) ease",
																	cursor: "zoom-in"
																}
															}, {
																error: withCtx(() => [createVNode("div", {
																	class: "d-flex align-center justify-center gallery-main",
																	style: { "height": "420px" }
																}, [createVNode(VIcon, {
																	size: "64",
																	class: "text-slate-600"
																}, {
																	default: withCtx(() => [createTextVNode("mdi-image-outline")]),
																	_: 1
																})])]),
																_: 1
															}, 8, [
																"src",
																"alt",
																"onClick"
															]), unref(gallery).length > 1 ? (openBlock(), createBlock("div", {
																key: 0,
																class: "d-flex gap-2 mt-3 overflow-x-auto"
															}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(gallery), (img, i) => {
																return openBlock(), createBlock("button", {
																	key: i,
																	type: "button",
																	class: ["gallery-thumb rounded-lg pa-0", { "gallery-thumb--active": i === unref(activeIndex) }],
																	onClick: ($event) => selectImage(i)
																}, [createVNode(VImg, {
																	src: img,
																	cover: "",
																	width: "72",
																	height: "72"
																}, null, 8, ["src"])], 10, ["onClick"]);
															}), 128))])) : createCommentVNode("", true)];
														}),
														_: 1
													}, _parent, _scopeId));
													if (unref(activeVideo)) _push(ssrRenderComponent(VCard, { class: "mt-4 pa-2" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`<video${ssrRenderAttr("src", unref(activeVideoUrl))} controls class="rounded-lg w-100" style="${ssrRenderStyle({ "max-height": "320px" })}" data-v-350340e1${_scopeId}></video>`);
															else return [createVNode("video", {
																src: unref(activeVideoUrl),
																controls: "",
																class: "rounded-lg w-100",
																style: { "max-height": "320px" }
															}, null, 8, ["src"])];
														}),
														_: 1
													}, _parent, _scopeId));
													else _push(`<!---->`);
												} else return [createVNode(_component_BaseCard, { class: "pa-4 shadow-sm" }, {
													default: withCtx(() => [createVNode(VImg, {
														src: unref(activeImage),
														alt: unref(product).name,
														class: "gallery-main rounded-lg",
														height: "420",
														cover: "",
														onClick: ($event) => zoomOpen.value = true,
														style: {
															transition: "transform var(--shk-duration-fast) ease",
															cursor: "zoom-in"
														}
													}, {
														error: withCtx(() => [createVNode("div", {
															class: "d-flex align-center justify-center gallery-main",
															style: { "height": "420px" }
														}, [createVNode(VIcon, {
															size: "64",
															class: "text-slate-600"
														}, {
															default: withCtx(() => [createTextVNode("mdi-image-outline")]),
															_: 1
														})])]),
														_: 1
													}, 8, [
														"src",
														"alt",
														"onClick"
													]), unref(gallery).length > 1 ? (openBlock(), createBlock("div", {
														key: 0,
														class: "d-flex gap-2 mt-3 overflow-x-auto"
													}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(gallery), (img, i) => {
														return openBlock(), createBlock("button", {
															key: i,
															type: "button",
															class: ["gallery-thumb rounded-lg pa-0", { "gallery-thumb--active": i === unref(activeIndex) }],
															onClick: ($event) => selectImage(i)
														}, [createVNode(VImg, {
															src: img,
															cover: "",
															width: "72",
															height: "72"
														}, null, 8, ["src"])], 10, ["onClick"]);
													}), 128))])) : createCommentVNode("", true)]),
													_: 1
												}), unref(activeVideo) ? (openBlock(), createBlock(VCard, {
													key: 0,
													class: "mt-4 pa-2"
												}, {
													default: withCtx(() => [createVNode("video", {
														src: unref(activeVideoUrl),
														controls: "",
														class: "rounded-lg w-100",
														style: { "max-height": "320px" }
													}, null, 8, ["src"])]),
													_: 1
												})) : createCommentVNode("", true)];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "6",
											"data-aos": "fade-up",
											"data-aos-delay": "100"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(`<div class="product-summary" data-v-350340e1${_scopeId}><div class="d-flex align-center gap-2 mb-2 flex-wrap" data-v-350340e1${_scopeId}><!--[-->`);
													ssrRenderList(unref(product).categories ?? [], (cat) => {
														_push(ssrRenderComponent(_component_BaseBadge, {
															key: cat.id,
															label: cat.name,
															color: "primary-soft",
															"text-color": "primary",
															size: "small"
														}, null, _parent, _scopeId));
													});
													_push(`<!--]--></div><h1 class="text-h4 font-weight-bold text-ink mb-1" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(product).name)}</h1>`);
													if (unref(product).rating != null) {
														_push(`<div class="d-flex align-center ga-2 mb-2" data-v-350340e1${_scopeId}>`);
														_push(ssrRenderComponent(VRating, {
															"model-value": Number(unref(product).rating),
															readonly: "",
															size: "18",
															density: "compact",
															color: "warning",
															"half-increments": ""
														}, null, _parent, _scopeId));
														_push(`<span class="text-caption text-slate-600" data-v-350340e1${_scopeId}> (${ssrInterpolate(unref(product).reviews_count ?? 0)} تقييم) </span></div>`);
													} else _push(`<!---->`);
													if (unref(product).store) _push(ssrRenderComponent(_component_NuxtLink, {
														to: `/stores/${unref(product).store.slug}`,
														class: "store-chip-card d-inline-flex align-center ga-3 pa-3 mt-3 mb-2 rounded-lg text-decoration-none"
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<span class="store-chip-avatar d-flex align-center justify-center" data-v-350340e1${_scopeId}>`);
																_push(ssrRenderComponent(VIcon, {
																	size: "20",
																	color: "accent"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`mdi-store-outline`);
																		else return [createTextVNode("mdi-store-outline")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(`</span><span class="d-flex flex-column align-start lh-sm" data-v-350340e1${_scopeId}><span class="text-caption text-slate-600" data-v-350340e1${_scopeId}>المتجر</span><span class="text-subtitle-1 text-primary font-weight-bold" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(product).store.name)}</span></span>`);
																_push(ssrRenderComponent(VIcon, {
																	size: "20",
																	class: "store-chip-arrow"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`mdi-chevron-left`);
																		else return [createTextVNode("mdi-chevron-left")];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [
																createVNode("span", { class: "store-chip-avatar d-flex align-center justify-center" }, [createVNode(VIcon, {
																	size: "20",
																	color: "accent"
																}, {
																	default: withCtx(() => [createTextVNode("mdi-store-outline")]),
																	_: 1
																})]),
																createVNode("span", { class: "d-flex flex-column align-start lh-sm" }, [createVNode("span", { class: "text-caption text-slate-600" }, "المتجر"), createVNode("span", { class: "text-subtitle-1 text-primary font-weight-bold" }, toDisplayString(unref(product).store.name), 1)]),
																createVNode(VIcon, {
																	size: "20",
																	class: "store-chip-arrow"
																}, {
																	default: withCtx(() => [createTextVNode("mdi-chevron-left")]),
																	_: 1
																})
															];
														}),
														_: 1
													}, _parent, _scopeId));
													else _push(`<!---->`);
													_push(`<div class="d-flex align-end gap-3 mt-4 mb-3" data-v-350340e1${_scopeId}><span class="text-h4 font-weight-bold text-primary" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(currentPrice), unref(product).currency))}</span>`);
													if (unref(hasDiscount)) _push(`<span class="text-h6 text-slate-400 text-decoration-line-through" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(currentPricePrev), unref(product).currency))}</span>`);
													else _push(`<!---->`);
													if (unref(hasDiscount)) _push(ssrRenderComponent(_component_BaseBadge, {
														label: `خصم ${unref(currentDiscount)}%`,
														color: "error",
														class: "mb-2"
													}, null, _parent, _scopeId));
													else _push(`<!---->`);
													_push(`</div>`);
													if (unref(activeVariants).length) {
														_push(`<div class="mb-4" data-v-350340e1${_scopeId}><div class="text-subtitle-2 font-weight-bold text-ink mb-2" data-v-350340e1${_scopeId}>الخيارات المتاحة</div><div class="d-flex flex-wrap gap-2" data-v-350340e1${_scopeId}><!--[-->`);
														ssrRenderList(unref(availableVariants), (variant) => {
															_push(ssrRenderComponent(_component_BaseButton, {
																key: variant.id,
																label: variantLabel(variant),
																variant: unref(selectedVariantId) === variant.id ? "solid" : "outline",
																color: unref(selectedVariantId) === variant.id ? "primary" : "info",
																size: "small",
																disabled: !variant.has_stock,
																onClick: ($event) => selectVariant(variant)
															}, null, _parent, _scopeId));
														});
														_push(`<!--]--></div></div>`);
													} else _push(`<!---->`);
													_push(`<div class="mb-4" data-v-350340e1${_scopeId}>`);
													if (unref(currentStock) > 0) {
														_push(`<span class="${ssrRenderClass([unref(isLowStock) ? "text-warning" : "text-success", "text-subtitle-2 font-weight-medium"])}" data-v-350340e1${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															size: "16",
															class: "me-1"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(unref(isLowStock) ? "mdi-alert-outline" : "mdi-check-circle-outline")}`);
																else return [createTextVNode(toDisplayString(unref(isLowStock) ? "mdi-alert-outline" : "mdi-check-circle-outline"), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(` ${ssrInterpolate(unref(isLowStock) ? "متوفر بكميات محدودة" : "متوفر")} (${ssrInterpolate(unref(currentStock))}) </span>`);
													} else {
														_push(`<span class="text-subtitle-2 font-weight-medium text-error" data-v-350340e1${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															size: "16",
															class: "me-1"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-close-circle-outline`);
																else return [createTextVNode("mdi-close-circle-outline")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(` غير متوفر حاليًا </span>`);
													}
													_push(`</div><div class="buy-box mb-6" data-v-350340e1${_scopeId}><div class="d-flex align-center gap-3" data-v-350340e1${_scopeId}><div class="qty-stepper d-flex align-center" aria-label="الكمية" data-v-350340e1${_scopeId}><button type="button" class="qty-btn"${ssrIncludeBooleanAttr(unref(quantity) <= 1) ? " disabled" : ""} data-v-350340e1${_scopeId}>`);
													_push(ssrRenderComponent(VIcon, { size: "18" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`mdi-minus`);
															else return [createTextVNode("mdi-minus")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`</button><span class="qty-value text-body-1 font-weight-bold" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(quantity))}</span><button type="button" class="qty-btn"${ssrIncludeBooleanAttr(unref(quantity) >= unref(currentStock)) ? " disabled" : ""} data-v-350340e1${_scopeId}>`);
													_push(ssrRenderComponent(VIcon, { size: "18" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`mdi-plus`);
															else return [createTextVNode("mdi-plus")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`</button></div><span class="text-subtitle-2 text-slate-600 d-flex align-center ga-1" data-v-350340e1${_scopeId}> الإجمالي: <span class="text-primary font-weight-bold text-subtitle-1" dir="ltr" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(displayPrice)(unref(lineTotal), unref(product).currency))}</span></span></div><div class="buy-actions d-flex flex-column ga-2 mt-3" data-v-350340e1${_scopeId}>`);
													_push(ssrRenderComponent(_component_BaseButton, {
														block: "",
														color: "accent",
														class: "product-cta",
														disabled: unref(currentStock) <= 0,
														loading: unref(buyingNow),
														onClick: buyNow
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(VIcon, {
																	icon: "mdi-lightning-bolt",
																	size: "20",
																	class: "me-2"
																}, null, _parent, _scopeId));
																_push(` اشترِ الآن `);
															} else return [createVNode(VIcon, {
																icon: "mdi-lightning-bolt",
																size: "20",
																class: "me-2"
															}), createTextVNode(" اشترِ الآن ")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(_component_BaseButton, {
														block: "",
														color: "primary",
														variant: "soft",
														class: "product-cta",
														disabled: unref(currentStock) <= 0,
														loading: unref(adding),
														onClick: addToCart
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(VIcon, {
																	icon: "mdi-cart-plus-outline",
																	size: "20",
																	class: "me-2"
																}, null, _parent, _scopeId));
																_push(` أضف إلى السلة `);
															} else return [createVNode(VIcon, {
																icon: "mdi-cart-plus-outline",
																size: "20",
																class: "me-2"
															}), createTextVNode(" أضف إلى السلة ")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`</div></div>`);
													if (unref(product).short_description) _push(`<p class="text-body-1 text-slate-700" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(product).short_description)}</p>`);
													else _push(`<!---->`);
													_push(`<div class="product-perks d-flex flex-wrap gap-3 mt-6 pt-4 border-t" data-v-350340e1${_scopeId}><!--[-->`);
													ssrRenderList(perks, (perk) => {
														_push(`<div class="perk-item" data-v-350340e1${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															icon: perk.icon,
															size: "18",
															class: "perk-icon"
														}, null, _parent, _scopeId));
														_push(`<span class="text-caption" data-v-350340e1${_scopeId}>${ssrInterpolate(perk.label)}</span></div>`);
													});
													_push(`<!--]--></div></div>`);
												} else return [createVNode("div", { class: "product-summary" }, [
													createVNode("div", { class: "d-flex align-center gap-2 mb-2 flex-wrap" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(product).categories ?? [], (cat) => {
														return openBlock(), createBlock(_component_BaseBadge, {
															key: cat.id,
															label: cat.name,
															color: "primary-soft",
															"text-color": "primary",
															size: "small"
														}, null, 8, ["label"]);
													}), 128))]),
													createVNode("h1", { class: "text-h4 font-weight-bold text-ink mb-1" }, toDisplayString(unref(product).name), 1),
													unref(product).rating != null ? (openBlock(), createBlock("div", {
														key: 0,
														class: "d-flex align-center ga-2 mb-2"
													}, [createVNode(VRating, {
														"model-value": Number(unref(product).rating),
														readonly: "",
														size: "18",
														density: "compact",
														color: "warning",
														"half-increments": ""
													}, null, 8, ["model-value"]), createVNode("span", { class: "text-caption text-slate-600" }, " (" + toDisplayString(unref(product).reviews_count ?? 0) + " تقييم) ", 1)])) : createCommentVNode("", true),
													unref(product).store ? (openBlock(), createBlock(_component_NuxtLink, {
														key: 1,
														to: `/stores/${unref(product).store.slug}`,
														class: "store-chip-card d-inline-flex align-center ga-3 pa-3 mt-3 mb-2 rounded-lg text-decoration-none"
													}, {
														default: withCtx(() => [
															createVNode("span", { class: "store-chip-avatar d-flex align-center justify-center" }, [createVNode(VIcon, {
																size: "20",
																color: "accent"
															}, {
																default: withCtx(() => [createTextVNode("mdi-store-outline")]),
																_: 1
															})]),
															createVNode("span", { class: "d-flex flex-column align-start lh-sm" }, [createVNode("span", { class: "text-caption text-slate-600" }, "المتجر"), createVNode("span", { class: "text-subtitle-1 text-primary font-weight-bold" }, toDisplayString(unref(product).store.name), 1)]),
															createVNode(VIcon, {
																size: "20",
																class: "store-chip-arrow"
															}, {
																default: withCtx(() => [createTextVNode("mdi-chevron-left")]),
																_: 1
															})
														]),
														_: 1
													}, 8, ["to"])) : createCommentVNode("", true),
													createVNode("div", { class: "d-flex align-end gap-3 mt-4 mb-3" }, [
														createVNode("span", { class: "text-h4 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(currentPrice), unref(product).currency)), 1),
														unref(hasDiscount) ? (openBlock(), createBlock("span", {
															key: 0,
															class: "text-h6 text-slate-400 text-decoration-line-through"
														}, toDisplayString(unref(displayPrice)(unref(currentPricePrev), unref(product).currency)), 1)) : createCommentVNode("", true),
														unref(hasDiscount) ? (openBlock(), createBlock(_component_BaseBadge, {
															key: 1,
															label: `خصم ${unref(currentDiscount)}%`,
															color: "error",
															class: "mb-2"
														}, null, 8, ["label"])) : createCommentVNode("", true)
													]),
													unref(activeVariants).length ? (openBlock(), createBlock("div", {
														key: 2,
														class: "mb-4"
													}, [createVNode("div", { class: "text-subtitle-2 font-weight-bold text-ink mb-2" }, "الخيارات المتاحة"), createVNode("div", { class: "d-flex flex-wrap gap-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(availableVariants), (variant) => {
														return openBlock(), createBlock(_component_BaseButton, {
															key: variant.id,
															label: variantLabel(variant),
															variant: unref(selectedVariantId) === variant.id ? "solid" : "outline",
															color: unref(selectedVariantId) === variant.id ? "primary" : "info",
															size: "small",
															disabled: !variant.has_stock,
															onClick: ($event) => selectVariant(variant)
														}, null, 8, [
															"label",
															"variant",
															"color",
															"disabled",
															"onClick"
														]);
													}), 128))])])) : createCommentVNode("", true),
													createVNode("div", { class: "mb-4" }, [unref(currentStock) > 0 ? (openBlock(), createBlock("span", {
														key: 0,
														class: ["text-subtitle-2 font-weight-medium", unref(isLowStock) ? "text-warning" : "text-success"]
													}, [createVNode(VIcon, {
														size: "16",
														class: "me-1"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(isLowStock) ? "mdi-alert-outline" : "mdi-check-circle-outline"), 1)]),
														_: 1
													}), createTextVNode(" " + toDisplayString(unref(isLowStock) ? "متوفر بكميات محدودة" : "متوفر") + " (" + toDisplayString(unref(currentStock)) + ") ", 1)], 2)) : (openBlock(), createBlock("span", {
														key: 1,
														class: "text-subtitle-2 font-weight-medium text-error"
													}, [createVNode(VIcon, {
														size: "16",
														class: "me-1"
													}, {
														default: withCtx(() => [createTextVNode("mdi-close-circle-outline")]),
														_: 1
													}), createTextVNode(" غير متوفر حاليًا ")]))]),
													createVNode("div", { class: "buy-box mb-6" }, [createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode("div", {
														class: "qty-stepper d-flex align-center",
														"aria-label": "الكمية"
													}, [
														createVNode("button", {
															type: "button",
															class: "qty-btn",
															disabled: unref(quantity) <= 1,
															onClick: ($event) => quantity.value--
														}, [createVNode(VIcon, { size: "18" }, {
															default: withCtx(() => [createTextVNode("mdi-minus")]),
															_: 1
														})], 8, ["disabled", "onClick"]),
														createVNode("span", { class: "qty-value text-body-1 font-weight-bold" }, toDisplayString(unref(quantity)), 1),
														createVNode("button", {
															type: "button",
															class: "qty-btn",
															disabled: unref(quantity) >= unref(currentStock),
															onClick: ($event) => quantity.value++
														}, [createVNode(VIcon, { size: "18" }, {
															default: withCtx(() => [createTextVNode("mdi-plus")]),
															_: 1
														})], 8, ["disabled", "onClick"])
													]), createVNode("span", { class: "text-subtitle-2 text-slate-600 d-flex align-center ga-1" }, [createTextVNode(" الإجمالي: "), createVNode("span", {
														class: "text-primary font-weight-bold text-subtitle-1",
														dir: "ltr"
													}, toDisplayString(unref(displayPrice)(unref(lineTotal), unref(product).currency)), 1)])]), createVNode("div", { class: "buy-actions d-flex flex-column ga-2 mt-3" }, [createVNode(_component_BaseButton, {
														block: "",
														color: "accent",
														class: "product-cta",
														disabled: unref(currentStock) <= 0,
														loading: unref(buyingNow),
														onClick: buyNow
													}, {
														default: withCtx(() => [createVNode(VIcon, {
															icon: "mdi-lightning-bolt",
															size: "20",
															class: "me-2"
														}), createTextVNode(" اشترِ الآن ")]),
														_: 1
													}, 8, ["disabled", "loading"]), createVNode(_component_BaseButton, {
														block: "",
														color: "primary",
														variant: "soft",
														class: "product-cta",
														disabled: unref(currentStock) <= 0,
														loading: unref(adding),
														onClick: addToCart
													}, {
														default: withCtx(() => [createVNode(VIcon, {
															icon: "mdi-cart-plus-outline",
															size: "20",
															class: "me-2"
														}), createTextVNode(" أضف إلى السلة ")]),
														_: 1
													}, 8, ["disabled", "loading"])])]),
													unref(product).short_description ? (openBlock(), createBlock("p", {
														key: 3,
														class: "text-body-1 text-slate-700"
													}, toDisplayString(unref(product).short_description), 1)) : createCommentVNode("", true),
													createVNode("div", { class: "product-perks d-flex flex-wrap gap-3 mt-6 pt-4 border-t" }, [(openBlock(), createBlock(Fragment, null, renderList(perks, (perk) => {
														return createVNode("div", {
															key: perk.label,
															class: "perk-item"
														}, [createVNode(VIcon, {
															icon: perk.icon,
															size: "18",
															class: "perk-icon"
														}, null, 8, ["icon"]), createVNode("span", { class: "text-caption" }, toDisplayString(perk.label), 1)]);
													}), 64))])
												])];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(VCol, {
										cols: "12",
										md: "6",
										"data-aos": "fade-up"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-4 shadow-sm" }, {
											default: withCtx(() => [createVNode(VImg, {
												src: unref(activeImage),
												alt: unref(product).name,
												class: "gallery-main rounded-lg",
												height: "420",
												cover: "",
												onClick: ($event) => zoomOpen.value = true,
												style: {
													transition: "transform var(--shk-duration-fast) ease",
													cursor: "zoom-in"
												}
											}, {
												error: withCtx(() => [createVNode("div", {
													class: "d-flex align-center justify-center gallery-main",
													style: { "height": "420px" }
												}, [createVNode(VIcon, {
													size: "64",
													class: "text-slate-600"
												}, {
													default: withCtx(() => [createTextVNode("mdi-image-outline")]),
													_: 1
												})])]),
												_: 1
											}, 8, [
												"src",
												"alt",
												"onClick"
											]), unref(gallery).length > 1 ? (openBlock(), createBlock("div", {
												key: 0,
												class: "d-flex gap-2 mt-3 overflow-x-auto"
											}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(gallery), (img, i) => {
												return openBlock(), createBlock("button", {
													key: i,
													type: "button",
													class: ["gallery-thumb rounded-lg pa-0", { "gallery-thumb--active": i === unref(activeIndex) }],
													onClick: ($event) => selectImage(i)
												}, [createVNode(VImg, {
													src: img,
													cover: "",
													width: "72",
													height: "72"
												}, null, 8, ["src"])], 10, ["onClick"]);
											}), 128))])) : createCommentVNode("", true)]),
											_: 1
										}), unref(activeVideo) ? (openBlock(), createBlock(VCard, {
											key: 0,
											class: "mt-4 pa-2"
										}, {
											default: withCtx(() => [createVNode("video", {
												src: unref(activeVideoUrl),
												controls: "",
												class: "rounded-lg w-100",
												style: { "max-height": "320px" }
											}, null, 8, ["src"])]),
											_: 1
										})) : createCommentVNode("", true)]),
										_: 1
									}), createVNode(VCol, {
										cols: "12",
										md: "6",
										"data-aos": "fade-up",
										"data-aos-delay": "100"
									}, {
										default: withCtx(() => [createVNode("div", { class: "product-summary" }, [
											createVNode("div", { class: "d-flex align-center gap-2 mb-2 flex-wrap" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(product).categories ?? [], (cat) => {
												return openBlock(), createBlock(_component_BaseBadge, {
													key: cat.id,
													label: cat.name,
													color: "primary-soft",
													"text-color": "primary",
													size: "small"
												}, null, 8, ["label"]);
											}), 128))]),
											createVNode("h1", { class: "text-h4 font-weight-bold text-ink mb-1" }, toDisplayString(unref(product).name), 1),
											unref(product).rating != null ? (openBlock(), createBlock("div", {
												key: 0,
												class: "d-flex align-center ga-2 mb-2"
											}, [createVNode(VRating, {
												"model-value": Number(unref(product).rating),
												readonly: "",
												size: "18",
												density: "compact",
												color: "warning",
												"half-increments": ""
											}, null, 8, ["model-value"]), createVNode("span", { class: "text-caption text-slate-600" }, " (" + toDisplayString(unref(product).reviews_count ?? 0) + " تقييم) ", 1)])) : createCommentVNode("", true),
											unref(product).store ? (openBlock(), createBlock(_component_NuxtLink, {
												key: 1,
												to: `/stores/${unref(product).store.slug}`,
												class: "store-chip-card d-inline-flex align-center ga-3 pa-3 mt-3 mb-2 rounded-lg text-decoration-none"
											}, {
												default: withCtx(() => [
													createVNode("span", { class: "store-chip-avatar d-flex align-center justify-center" }, [createVNode(VIcon, {
														size: "20",
														color: "accent"
													}, {
														default: withCtx(() => [createTextVNode("mdi-store-outline")]),
														_: 1
													})]),
													createVNode("span", { class: "d-flex flex-column align-start lh-sm" }, [createVNode("span", { class: "text-caption text-slate-600" }, "المتجر"), createVNode("span", { class: "text-subtitle-1 text-primary font-weight-bold" }, toDisplayString(unref(product).store.name), 1)]),
													createVNode(VIcon, {
														size: "20",
														class: "store-chip-arrow"
													}, {
														default: withCtx(() => [createTextVNode("mdi-chevron-left")]),
														_: 1
													})
												]),
												_: 1
											}, 8, ["to"])) : createCommentVNode("", true),
											createVNode("div", { class: "d-flex align-end gap-3 mt-4 mb-3" }, [
												createVNode("span", { class: "text-h4 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(currentPrice), unref(product).currency)), 1),
												unref(hasDiscount) ? (openBlock(), createBlock("span", {
													key: 0,
													class: "text-h6 text-slate-400 text-decoration-line-through"
												}, toDisplayString(unref(displayPrice)(unref(currentPricePrev), unref(product).currency)), 1)) : createCommentVNode("", true),
												unref(hasDiscount) ? (openBlock(), createBlock(_component_BaseBadge, {
													key: 1,
													label: `خصم ${unref(currentDiscount)}%`,
													color: "error",
													class: "mb-2"
												}, null, 8, ["label"])) : createCommentVNode("", true)
											]),
											unref(activeVariants).length ? (openBlock(), createBlock("div", {
												key: 2,
												class: "mb-4"
											}, [createVNode("div", { class: "text-subtitle-2 font-weight-bold text-ink mb-2" }, "الخيارات المتاحة"), createVNode("div", { class: "d-flex flex-wrap gap-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(availableVariants), (variant) => {
												return openBlock(), createBlock(_component_BaseButton, {
													key: variant.id,
													label: variantLabel(variant),
													variant: unref(selectedVariantId) === variant.id ? "solid" : "outline",
													color: unref(selectedVariantId) === variant.id ? "primary" : "info",
													size: "small",
													disabled: !variant.has_stock,
													onClick: ($event) => selectVariant(variant)
												}, null, 8, [
													"label",
													"variant",
													"color",
													"disabled",
													"onClick"
												]);
											}), 128))])])) : createCommentVNode("", true),
											createVNode("div", { class: "mb-4" }, [unref(currentStock) > 0 ? (openBlock(), createBlock("span", {
												key: 0,
												class: ["text-subtitle-2 font-weight-medium", unref(isLowStock) ? "text-warning" : "text-success"]
											}, [createVNode(VIcon, {
												size: "16",
												class: "me-1"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(isLowStock) ? "mdi-alert-outline" : "mdi-check-circle-outline"), 1)]),
												_: 1
											}), createTextVNode(" " + toDisplayString(unref(isLowStock) ? "متوفر بكميات محدودة" : "متوفر") + " (" + toDisplayString(unref(currentStock)) + ") ", 1)], 2)) : (openBlock(), createBlock("span", {
												key: 1,
												class: "text-subtitle-2 font-weight-medium text-error"
											}, [createVNode(VIcon, {
												size: "16",
												class: "me-1"
											}, {
												default: withCtx(() => [createTextVNode("mdi-close-circle-outline")]),
												_: 1
											}), createTextVNode(" غير متوفر حاليًا ")]))]),
											createVNode("div", { class: "buy-box mb-6" }, [createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode("div", {
												class: "qty-stepper d-flex align-center",
												"aria-label": "الكمية"
											}, [
												createVNode("button", {
													type: "button",
													class: "qty-btn",
													disabled: unref(quantity) <= 1,
													onClick: ($event) => quantity.value--
												}, [createVNode(VIcon, { size: "18" }, {
													default: withCtx(() => [createTextVNode("mdi-minus")]),
													_: 1
												})], 8, ["disabled", "onClick"]),
												createVNode("span", { class: "qty-value text-body-1 font-weight-bold" }, toDisplayString(unref(quantity)), 1),
												createVNode("button", {
													type: "button",
													class: "qty-btn",
													disabled: unref(quantity) >= unref(currentStock),
													onClick: ($event) => quantity.value++
												}, [createVNode(VIcon, { size: "18" }, {
													default: withCtx(() => [createTextVNode("mdi-plus")]),
													_: 1
												})], 8, ["disabled", "onClick"])
											]), createVNode("span", { class: "text-subtitle-2 text-slate-600 d-flex align-center ga-1" }, [createTextVNode(" الإجمالي: "), createVNode("span", {
												class: "text-primary font-weight-bold text-subtitle-1",
												dir: "ltr"
											}, toDisplayString(unref(displayPrice)(unref(lineTotal), unref(product).currency)), 1)])]), createVNode("div", { class: "buy-actions d-flex flex-column ga-2 mt-3" }, [createVNode(_component_BaseButton, {
												block: "",
												color: "accent",
												class: "product-cta",
												disabled: unref(currentStock) <= 0,
												loading: unref(buyingNow),
												onClick: buyNow
											}, {
												default: withCtx(() => [createVNode(VIcon, {
													icon: "mdi-lightning-bolt",
													size: "20",
													class: "me-2"
												}), createTextVNode(" اشترِ الآن ")]),
												_: 1
											}, 8, ["disabled", "loading"]), createVNode(_component_BaseButton, {
												block: "",
												color: "primary",
												variant: "soft",
												class: "product-cta",
												disabled: unref(currentStock) <= 0,
												loading: unref(adding),
												onClick: addToCart
											}, {
												default: withCtx(() => [createVNode(VIcon, {
													icon: "mdi-cart-plus-outline",
													size: "20",
													class: "me-2"
												}), createTextVNode(" أضف إلى السلة ")]),
												_: 1
											}, 8, ["disabled", "loading"])])]),
											unref(product).short_description ? (openBlock(), createBlock("p", {
												key: 3,
												class: "text-body-1 text-slate-700"
											}, toDisplayString(unref(product).short_description), 1)) : createCommentVNode("", true),
											createVNode("div", { class: "product-perks d-flex flex-wrap gap-3 mt-6 pt-4 border-t" }, [(openBlock(), createBlock(Fragment, null, renderList(perks, (perk) => {
												return createVNode("div", {
													key: perk.label,
													class: "perk-item"
												}, [createVNode(VIcon, {
													icon: perk.icon,
													size: "18",
													class: "perk-icon"
												}, null, 8, ["icon"]), createVNode("span", { class: "text-caption" }, toDisplayString(perk.label), 1)]);
											}), 64))])
										])]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(VRow, { class: "mt-6" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "8",
											"data-aos": "fade-up"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-6 h-100" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`<h3 class="text-h6 font-weight-bold text-ink mb-3" data-v-350340e1${_scopeId}>الوصف</h3><div class="whitespace-pre-wrap leading-relaxed text-body-1 text-slate-700" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(product).full_description || unref(product).description || "لا يوجد وصف لهذا المنتج.")}</div>`);
														else return [createVNode("h3", { class: "text-h6 font-weight-bold text-ink mb-3" }, "الوصف"), createVNode("div", { class: "whitespace-pre-wrap leading-relaxed text-body-1 text-slate-700" }, toDisplayString(unref(product).full_description || unref(product).description || "لا يوجد وصف لهذا المنتج."), 1)];
													}),
													_: 1
												}, _parent, _scopeId));
												else return [createVNode(_component_BaseCard, { class: "pa-6 h-100" }, {
													default: withCtx(() => [createVNode("h3", { class: "text-h6 font-weight-bold text-ink mb-3" }, "الوصف"), createVNode("div", { class: "whitespace-pre-wrap leading-relaxed text-body-1 text-slate-700" }, toDisplayString(unref(product).full_description || unref(product).description || "لا يوجد وصف لهذا المنتج."), 1)]),
													_: 1
												})];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VCol, {
											cols: "12",
											md: "4",
											"data-aos": "fade-up",
											"data-aos-delay": "100"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-6" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<h3 class="text-h6 font-weight-bold text-ink mb-3" data-v-350340e1${_scopeId}>المواصفات</h3>`);
															_push(ssrRenderComponent(VList, {
																density: "compact",
																class: "bg-transparent"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		if (unref(product).sku) _push(ssrRenderComponent(VListItem, { class: "px-0" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(VListItemTitle, { class: "d-flex justify-space-between" }, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(`<span class="text-slate-600" data-v-350340e1${_scopeId}>رمز المنتج</span><span class="text-ink font-weight-medium" dir="ltr" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(product).sku)}</span>`);
																						else return [createVNode("span", { class: "text-slate-600" }, "رمز المنتج"), createVNode("span", {
																							class: "text-ink font-weight-medium",
																							dir: "ltr"
																						}, toDisplayString(unref(product).sku), 1)];
																					}),
																					_: 1
																				}, _parent, _scopeId));
																				else return [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																					default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "رمز المنتج"), createVNode("span", {
																						class: "text-ink font-weight-medium",
																						dir: "ltr"
																					}, toDisplayString(unref(product).sku), 1)]),
																					_: 1
																				})];
																			}),
																			_: 1
																		}, _parent, _scopeId));
																		else _push(`<!---->`);
																		if (unref(product).weight_grams) _push(ssrRenderComponent(VListItem, { class: "px-0" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(VListItemTitle, { class: "d-flex justify-space-between" }, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(`<span class="text-slate-600" data-v-350340e1${_scopeId}>الوزن</span><span class="text-ink font-weight-medium" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(product).weight_grams)} غم</span>`);
																						else return [createVNode("span", { class: "text-slate-600" }, "الوزن"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).weight_grams) + " غم", 1)];
																					}),
																					_: 1
																				}, _parent, _scopeId));
																				else return [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																					default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الوزن"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).weight_grams) + " غم", 1)]),
																					_: 1
																				})];
																			}),
																			_: 1
																		}, _parent, _scopeId));
																		else _push(`<!---->`);
																		if (unref(dimensionsLabel)) _push(ssrRenderComponent(VListItem, { class: "px-0" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(VListItemTitle, { class: "d-flex justify-space-between" }, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(`<span class="text-slate-600" data-v-350340e1${_scopeId}>الأبعاد</span><span class="text-ink font-weight-medium" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(dimensionsLabel))}</span>`);
																						else return [createVNode("span", { class: "text-slate-600" }, "الأبعاد"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(dimensionsLabel)), 1)];
																					}),
																					_: 1
																				}, _parent, _scopeId));
																				else return [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																					default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الأبعاد"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(dimensionsLabel)), 1)]),
																					_: 1
																				})];
																			}),
																			_: 1
																		}, _parent, _scopeId));
																		else _push(`<!---->`);
																		_push(ssrRenderComponent(VListItem, { class: "px-0" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(VListItemTitle, { class: "d-flex justify-space-between" }, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(`<span class="text-slate-600" data-v-350340e1${_scopeId}>مدة التجهيز</span><span class="text-ink font-weight-medium" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(product).lead_time_days)} يوم</span>`);
																						else return [createVNode("span", { class: "text-slate-600" }, "مدة التجهيز"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).lead_time_days) + " يوم", 1)];
																					}),
																					_: 1
																				}, _parent, _scopeId));
																				else return [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																					default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "مدة التجهيز"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).lead_time_days) + " يوم", 1)]),
																					_: 1
																				})];
																			}),
																			_: 1
																		}, _parent, _scopeId));
																		if (unref(product).warranty) _push(ssrRenderComponent(VListItem, { class: "px-0" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(VListItemTitle, { class: "d-flex flex-column align-start" }, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(`<span class="text-slate-600 mb-1" data-v-350340e1${_scopeId}>الضمان</span><span class="text-ink font-weight-medium whitespace-pre-wrap" data-v-350340e1${_scopeId}>${ssrInterpolate(unref(product).warranty)}</span>`);
																						else return [createVNode("span", { class: "text-slate-600 mb-1" }, "الضمان"), createVNode("span", { class: "text-ink font-weight-medium whitespace-pre-wrap" }, toDisplayString(unref(product).warranty), 1)];
																					}),
																					_: 1
																				}, _parent, _scopeId));
																				else return [createVNode(VListItemTitle, { class: "d-flex flex-column align-start" }, {
																					default: withCtx(() => [createVNode("span", { class: "text-slate-600 mb-1" }, "الضمان"), createVNode("span", { class: "text-ink font-weight-medium whitespace-pre-wrap" }, toDisplayString(unref(product).warranty), 1)]),
																					_: 1
																				})];
																			}),
																			_: 1
																		}, _parent, _scopeId));
																		else _push(`<!---->`);
																	} else return [
																		unref(product).sku ? (openBlock(), createBlock(VListItem, {
																			key: 0,
																			class: "px-0"
																		}, {
																			default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																				default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "رمز المنتج"), createVNode("span", {
																					class: "text-ink font-weight-medium",
																					dir: "ltr"
																				}, toDisplayString(unref(product).sku), 1)]),
																				_: 1
																			})]),
																			_: 1
																		})) : createCommentVNode("", true),
																		unref(product).weight_grams ? (openBlock(), createBlock(VListItem, {
																			key: 1,
																			class: "px-0"
																		}, {
																			default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																				default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الوزن"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).weight_grams) + " غم", 1)]),
																				_: 1
																			})]),
																			_: 1
																		})) : createCommentVNode("", true),
																		unref(dimensionsLabel) ? (openBlock(), createBlock(VListItem, {
																			key: 2,
																			class: "px-0"
																		}, {
																			default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																				default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الأبعاد"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(dimensionsLabel)), 1)]),
																				_: 1
																			})]),
																			_: 1
																		})) : createCommentVNode("", true),
																		createVNode(VListItem, { class: "px-0" }, {
																			default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																				default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "مدة التجهيز"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).lead_time_days) + " يوم", 1)]),
																				_: 1
																			})]),
																			_: 1
																		}),
																		unref(product).warranty ? (openBlock(), createBlock(VListItem, {
																			key: 3,
																			class: "px-0"
																		}, {
																			default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex flex-column align-start" }, {
																				default: withCtx(() => [createVNode("span", { class: "text-slate-600 mb-1" }, "الضمان"), createVNode("span", { class: "text-ink font-weight-medium whitespace-pre-wrap" }, toDisplayString(unref(product).warranty), 1)]),
																				_: 1
																			})]),
																			_: 1
																		})) : createCommentVNode("", true)
																	];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [createVNode("h3", { class: "text-h6 font-weight-bold text-ink mb-3" }, "المواصفات"), createVNode(VList, {
															density: "compact",
															class: "bg-transparent"
														}, {
															default: withCtx(() => [
																unref(product).sku ? (openBlock(), createBlock(VListItem, {
																	key: 0,
																	class: "px-0"
																}, {
																	default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																		default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "رمز المنتج"), createVNode("span", {
																			class: "text-ink font-weight-medium",
																			dir: "ltr"
																		}, toDisplayString(unref(product).sku), 1)]),
																		_: 1
																	})]),
																	_: 1
																})) : createCommentVNode("", true),
																unref(product).weight_grams ? (openBlock(), createBlock(VListItem, {
																	key: 1,
																	class: "px-0"
																}, {
																	default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																		default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الوزن"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).weight_grams) + " غم", 1)]),
																		_: 1
																	})]),
																	_: 1
																})) : createCommentVNode("", true),
																unref(dimensionsLabel) ? (openBlock(), createBlock(VListItem, {
																	key: 2,
																	class: "px-0"
																}, {
																	default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																		default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الأبعاد"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(dimensionsLabel)), 1)]),
																		_: 1
																	})]),
																	_: 1
																})) : createCommentVNode("", true),
																createVNode(VListItem, { class: "px-0" }, {
																	default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																		default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "مدة التجهيز"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).lead_time_days) + " يوم", 1)]),
																		_: 1
																	})]),
																	_: 1
																}),
																unref(product).warranty ? (openBlock(), createBlock(VListItem, {
																	key: 3,
																	class: "px-0"
																}, {
																	default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex flex-column align-start" }, {
																		default: withCtx(() => [createVNode("span", { class: "text-slate-600 mb-1" }, "الضمان"), createVNode("span", { class: "text-ink font-weight-medium whitespace-pre-wrap" }, toDisplayString(unref(product).warranty), 1)]),
																		_: 1
																	})]),
																	_: 1
																})) : createCommentVNode("", true)
															]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												else return [createVNode(_component_BaseCard, { class: "pa-6" }, {
													default: withCtx(() => [createVNode("h3", { class: "text-h6 font-weight-bold text-ink mb-3" }, "المواصفات"), createVNode(VList, {
														density: "compact",
														class: "bg-transparent"
													}, {
														default: withCtx(() => [
															unref(product).sku ? (openBlock(), createBlock(VListItem, {
																key: 0,
																class: "px-0"
															}, {
																default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																	default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "رمز المنتج"), createVNode("span", {
																		class: "text-ink font-weight-medium",
																		dir: "ltr"
																	}, toDisplayString(unref(product).sku), 1)]),
																	_: 1
																})]),
																_: 1
															})) : createCommentVNode("", true),
															unref(product).weight_grams ? (openBlock(), createBlock(VListItem, {
																key: 1,
																class: "px-0"
															}, {
																default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																	default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الوزن"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).weight_grams) + " غم", 1)]),
																	_: 1
																})]),
																_: 1
															})) : createCommentVNode("", true),
															unref(dimensionsLabel) ? (openBlock(), createBlock(VListItem, {
																key: 2,
																class: "px-0"
															}, {
																default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																	default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الأبعاد"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(dimensionsLabel)), 1)]),
																	_: 1
																})]),
																_: 1
															})) : createCommentVNode("", true),
															createVNode(VListItem, { class: "px-0" }, {
																default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
																	default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "مدة التجهيز"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).lead_time_days) + " يوم", 1)]),
																	_: 1
																})]),
																_: 1
															}),
															unref(product).warranty ? (openBlock(), createBlock(VListItem, {
																key: 3,
																class: "px-0"
															}, {
																default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex flex-column align-start" }, {
																	default: withCtx(() => [createVNode("span", { class: "text-slate-600 mb-1" }, "الضمان"), createVNode("span", { class: "text-ink font-weight-medium whitespace-pre-wrap" }, toDisplayString(unref(product).warranty), 1)]),
																	_: 1
																})]),
																_: 1
															})) : createCommentVNode("", true)
														]),
														_: 1
													})]),
													_: 1
												})];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(VCol, {
										cols: "12",
										md: "8",
										"data-aos": "fade-up"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-6 h-100" }, {
											default: withCtx(() => [createVNode("h3", { class: "text-h6 font-weight-bold text-ink mb-3" }, "الوصف"), createVNode("div", { class: "whitespace-pre-wrap leading-relaxed text-body-1 text-slate-700" }, toDisplayString(unref(product).full_description || unref(product).description || "لا يوجد وصف لهذا المنتج."), 1)]),
											_: 1
										})]),
										_: 1
									}), createVNode(VCol, {
										cols: "12",
										md: "4",
										"data-aos": "fade-up",
										"data-aos-delay": "100"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-6" }, {
											default: withCtx(() => [createVNode("h3", { class: "text-h6 font-weight-bold text-ink mb-3" }, "المواصفات"), createVNode(VList, {
												density: "compact",
												class: "bg-transparent"
											}, {
												default: withCtx(() => [
													unref(product).sku ? (openBlock(), createBlock(VListItem, {
														key: 0,
														class: "px-0"
													}, {
														default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
															default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "رمز المنتج"), createVNode("span", {
																class: "text-ink font-weight-medium",
																dir: "ltr"
															}, toDisplayString(unref(product).sku), 1)]),
															_: 1
														})]),
														_: 1
													})) : createCommentVNode("", true),
													unref(product).weight_grams ? (openBlock(), createBlock(VListItem, {
														key: 1,
														class: "px-0"
													}, {
														default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
															default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الوزن"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).weight_grams) + " غم", 1)]),
															_: 1
														})]),
														_: 1
													})) : createCommentVNode("", true),
													unref(dimensionsLabel) ? (openBlock(), createBlock(VListItem, {
														key: 2,
														class: "px-0"
													}, {
														default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
															default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الأبعاد"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(dimensionsLabel)), 1)]),
															_: 1
														})]),
														_: 1
													})) : createCommentVNode("", true),
													createVNode(VListItem, { class: "px-0" }, {
														default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
															default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "مدة التجهيز"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).lead_time_days) + " يوم", 1)]),
															_: 1
														})]),
														_: 1
													}),
													unref(product).warranty ? (openBlock(), createBlock(VListItem, {
														key: 3,
														class: "px-0"
													}, {
														default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex flex-column align-start" }, {
															default: withCtx(() => [createVNode("span", { class: "text-slate-600 mb-1" }, "الضمان"), createVNode("span", { class: "text-ink font-weight-medium whitespace-pre-wrap" }, toDisplayString(unref(product).warranty), 1)]),
															_: 1
														})]),
														_: 1
													})) : createCommentVNode("", true)
												]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							if (unref(product).promoters && unref(product).promoters.length > 0) {
								_push(`<div class="mt-10" data-aos="fade-down" data-v-350340e1${_scopeId}><div class="d-flex align-center justify-space-between mb-6" data-v-350340e1${_scopeId}><div data-v-350340e1${_scopeId}><h2 class="text-h5 font-weight-bold text-ink" data-v-350340e1${_scopeId}>ينصح به</h2><p class="text-slate-600 mt-1" data-v-350340e1${_scopeId}>مشاهير يستخدمون ويروجون لهذا المنتج</p></div></div>`);
								_push(ssrRenderComponent(VRow, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<!--[-->`);
											ssrRenderList(unref(product).promoters, (promoter, index) => {
												_push(ssrRenderComponent(VCol, {
													key: promoter.username,
													cols: "12",
													sm: "6",
													md: "4",
													lg: "3",
													"data-aos": "fade-up",
													"data-aos-delay": index % 8 * 100
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_InfluencerCard, { influencer: promoter }, null, _parent, _scopeId));
														else return [createVNode(_component_InfluencerCard, { influencer: promoter }, null, 8, ["influencer"])];
													}),
													_: 2
												}, _parent, _scopeId));
											});
											_push(`<!--]-->`);
										} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(product).promoters, (promoter, index) => {
											return openBlock(), createBlock(VCol, {
												key: promoter.username,
												cols: "12",
												sm: "6",
												md: "4",
												lg: "3",
												"data-aos": "fade-up",
												"data-aos-delay": index % 8 * 100
											}, {
												default: withCtx(() => [createVNode(_component_InfluencerCard, { influencer: promoter }, null, 8, ["influencer"])]),
												_: 2
											}, 1032, ["data-aos-delay"]);
										}), 128))];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div>`);
							} else _push(`<!---->`);
							_push(`<div class="mt-10" data-aos="fade-up" data-v-350340e1${_scopeId}>`);
							_push(ssrRenderComponent(_component_ProductRelatedSection, { "product-id": unref(product).public_id }, null, _parent, _scopeId));
							_push(`</div>`);
							_push(ssrRenderComponent(VDialog, {
								modelValue: unref(zoomOpen),
								"onUpdate:modelValue": ($event) => isRef(zoomOpen) ? zoomOpen.value = $event : null,
								"max-width": "900",
								transition: "scale-transition"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(VCard, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(VBtn, {
													icon: "",
													variant: "text",
													size: "small",
													class: "ma-2 ms-auto",
													onClick: ($event) => zoomOpen.value = false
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
												_push(ssrRenderComponent(VImg, {
													src: unref(activeImage),
													alt: unref(product).name,
													"max-height": "80vh",
													contain: ""
												}, null, _parent, _scopeId));
											} else return [createVNode(VBtn, {
												icon: "",
												variant: "text",
												size: "small",
												class: "ma-2 ms-auto",
												onClick: ($event) => zoomOpen.value = false
											}, {
												default: withCtx(() => [createVNode(VIcon, null, {
													default: withCtx(() => [createTextVNode("mdi-close")]),
													_: 1
												})]),
												_: 1
											}, 8, ["onClick"]), createVNode(VImg, {
												src: unref(activeImage),
												alt: unref(product).name,
												"max-height": "80vh",
												contain: ""
											}, null, 8, ["src", "alt"])];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(VCard, null, {
										default: withCtx(() => [createVNode(VBtn, {
											icon: "",
											variant: "text",
											size: "small",
											class: "ma-2 ms-auto",
											onClick: ($event) => zoomOpen.value = false
										}, {
											default: withCtx(() => [createVNode(VIcon, null, {
												default: withCtx(() => [createTextVNode("mdi-close")]),
												_: 1
											})]),
											_: 1
										}, 8, ["onClick"]), createVNode(VImg, {
											src: unref(activeImage),
											alt: unref(product).name,
											"max-height": "80vh",
											contain: ""
										}, null, 8, ["src", "alt"])]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(VSnackbar, {
								modelValue: unref(snackbar),
								"onUpdate:modelValue": ($event) => isRef(snackbar) ? snackbar.value = $event : null,
								timeout: 3e3,
								location: "bottom"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`${ssrInterpolate(unref(snackbarText))}`);
									else return [createTextVNode(toDisplayString(unref(snackbarText)), 1)];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`<!--]-->`);
						}
					} else return [unref(status) === "pending" ? (openBlock(), createBlock(VRow, { key: 0 }, {
						default: withCtx(() => [createVNode(VCol, {
							cols: "12",
							md: "6"
						}, {
							default: withCtx(() => [createVNode(_component_BaseSkeleton, {
								type: "media",
								class: "mb-4"
							})]),
							_: 1
						}), createVNode(VCol, {
							cols: "12",
							md: "6"
						}, {
							default: withCtx(() => [createVNode(_component_BaseSkeleton, {
								type: "list",
								lines: 4
							}), createVNode(_component_BaseSkeleton, {
								type: "card",
								lines: 2,
								class: "mt-4"
							})]),
							_: 1
						})]),
						_: 1
					})) : unref(error) || !unref(product) ? (openBlock(), createBlock(_component_BaseErrorState, {
						key: 1,
						title: "المنتج غير موجود",
						description: unref(error)?.message || "لم نتمكن من العثور على هذا المنتج.",
						class: "my-12"
					}, null, 8, ["description"])) : (openBlock(), createBlock(Fragment, { key: 2 }, [
						createVNode(VBreadcrumbs, {
							class: "px-0 pt-4 pb-2",
							"data-aos": "fade-down"
						}, {
							default: withCtx(() => [
								createVNode(VBreadcrumbsItem, { to: "/" }, {
									default: withCtx(() => [createTextVNode("الرئيسية")]),
									_: 1
								}),
								unref(product).categories?.[0] ? (openBlock(), createBlock(VBreadcrumbsItem, {
									key: 0,
									to: `/categories/${unref(product).categories[0].slug}`
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(product).categories[0].name), 1)]),
									_: 1
								}, 8, ["to"])) : createCommentVNode("", true),
								createVNode(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(product).name), 1)]),
									_: 1
								})
							]),
							_: 1
						}),
						createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "6",
								"data-aos": "fade-up"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-4 shadow-sm" }, {
									default: withCtx(() => [createVNode(VImg, {
										src: unref(activeImage),
										alt: unref(product).name,
										class: "gallery-main rounded-lg",
										height: "420",
										cover: "",
										onClick: ($event) => zoomOpen.value = true,
										style: {
											transition: "transform var(--shk-duration-fast) ease",
											cursor: "zoom-in"
										}
									}, {
										error: withCtx(() => [createVNode("div", {
											class: "d-flex align-center justify-center gallery-main",
											style: { "height": "420px" }
										}, [createVNode(VIcon, {
											size: "64",
											class: "text-slate-600"
										}, {
											default: withCtx(() => [createTextVNode("mdi-image-outline")]),
											_: 1
										})])]),
										_: 1
									}, 8, [
										"src",
										"alt",
										"onClick"
									]), unref(gallery).length > 1 ? (openBlock(), createBlock("div", {
										key: 0,
										class: "d-flex gap-2 mt-3 overflow-x-auto"
									}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(gallery), (img, i) => {
										return openBlock(), createBlock("button", {
											key: i,
											type: "button",
											class: ["gallery-thumb rounded-lg pa-0", { "gallery-thumb--active": i === unref(activeIndex) }],
											onClick: ($event) => selectImage(i)
										}, [createVNode(VImg, {
											src: img,
											cover: "",
											width: "72",
											height: "72"
										}, null, 8, ["src"])], 10, ["onClick"]);
									}), 128))])) : createCommentVNode("", true)]),
									_: 1
								}), unref(activeVideo) ? (openBlock(), createBlock(VCard, {
									key: 0,
									class: "mt-4 pa-2"
								}, {
									default: withCtx(() => [createVNode("video", {
										src: unref(activeVideoUrl),
										controls: "",
										class: "rounded-lg w-100",
										style: { "max-height": "320px" }
									}, null, 8, ["src"])]),
									_: 1
								})) : createCommentVNode("", true)]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "6",
								"data-aos": "fade-up",
								"data-aos-delay": "100"
							}, {
								default: withCtx(() => [createVNode("div", { class: "product-summary" }, [
									createVNode("div", { class: "d-flex align-center gap-2 mb-2 flex-wrap" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(product).categories ?? [], (cat) => {
										return openBlock(), createBlock(_component_BaseBadge, {
											key: cat.id,
											label: cat.name,
											color: "primary-soft",
											"text-color": "primary",
											size: "small"
										}, null, 8, ["label"]);
									}), 128))]),
									createVNode("h1", { class: "text-h4 font-weight-bold text-ink mb-1" }, toDisplayString(unref(product).name), 1),
									unref(product).rating != null ? (openBlock(), createBlock("div", {
										key: 0,
										class: "d-flex align-center ga-2 mb-2"
									}, [createVNode(VRating, {
										"model-value": Number(unref(product).rating),
										readonly: "",
										size: "18",
										density: "compact",
										color: "warning",
										"half-increments": ""
									}, null, 8, ["model-value"]), createVNode("span", { class: "text-caption text-slate-600" }, " (" + toDisplayString(unref(product).reviews_count ?? 0) + " تقييم) ", 1)])) : createCommentVNode("", true),
									unref(product).store ? (openBlock(), createBlock(_component_NuxtLink, {
										key: 1,
										to: `/stores/${unref(product).store.slug}`,
										class: "store-chip-card d-inline-flex align-center ga-3 pa-3 mt-3 mb-2 rounded-lg text-decoration-none"
									}, {
										default: withCtx(() => [
											createVNode("span", { class: "store-chip-avatar d-flex align-center justify-center" }, [createVNode(VIcon, {
												size: "20",
												color: "accent"
											}, {
												default: withCtx(() => [createTextVNode("mdi-store-outline")]),
												_: 1
											})]),
											createVNode("span", { class: "d-flex flex-column align-start lh-sm" }, [createVNode("span", { class: "text-caption text-slate-600" }, "المتجر"), createVNode("span", { class: "text-subtitle-1 text-primary font-weight-bold" }, toDisplayString(unref(product).store.name), 1)]),
											createVNode(VIcon, {
												size: "20",
												class: "store-chip-arrow"
											}, {
												default: withCtx(() => [createTextVNode("mdi-chevron-left")]),
												_: 1
											})
										]),
										_: 1
									}, 8, ["to"])) : createCommentVNode("", true),
									createVNode("div", { class: "d-flex align-end gap-3 mt-4 mb-3" }, [
										createVNode("span", { class: "text-h4 font-weight-bold text-primary" }, toDisplayString(unref(displayPrice)(unref(currentPrice), unref(product).currency)), 1),
										unref(hasDiscount) ? (openBlock(), createBlock("span", {
											key: 0,
											class: "text-h6 text-slate-400 text-decoration-line-through"
										}, toDisplayString(unref(displayPrice)(unref(currentPricePrev), unref(product).currency)), 1)) : createCommentVNode("", true),
										unref(hasDiscount) ? (openBlock(), createBlock(_component_BaseBadge, {
											key: 1,
											label: `خصم ${unref(currentDiscount)}%`,
											color: "error",
											class: "mb-2"
										}, null, 8, ["label"])) : createCommentVNode("", true)
									]),
									unref(activeVariants).length ? (openBlock(), createBlock("div", {
										key: 2,
										class: "mb-4"
									}, [createVNode("div", { class: "text-subtitle-2 font-weight-bold text-ink mb-2" }, "الخيارات المتاحة"), createVNode("div", { class: "d-flex flex-wrap gap-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(availableVariants), (variant) => {
										return openBlock(), createBlock(_component_BaseButton, {
											key: variant.id,
											label: variantLabel(variant),
											variant: unref(selectedVariantId) === variant.id ? "solid" : "outline",
											color: unref(selectedVariantId) === variant.id ? "primary" : "info",
											size: "small",
											disabled: !variant.has_stock,
											onClick: ($event) => selectVariant(variant)
										}, null, 8, [
											"label",
											"variant",
											"color",
											"disabled",
											"onClick"
										]);
									}), 128))])])) : createCommentVNode("", true),
									createVNode("div", { class: "mb-4" }, [unref(currentStock) > 0 ? (openBlock(), createBlock("span", {
										key: 0,
										class: ["text-subtitle-2 font-weight-medium", unref(isLowStock) ? "text-warning" : "text-success"]
									}, [createVNode(VIcon, {
										size: "16",
										class: "me-1"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(isLowStock) ? "mdi-alert-outline" : "mdi-check-circle-outline"), 1)]),
										_: 1
									}), createTextVNode(" " + toDisplayString(unref(isLowStock) ? "متوفر بكميات محدودة" : "متوفر") + " (" + toDisplayString(unref(currentStock)) + ") ", 1)], 2)) : (openBlock(), createBlock("span", {
										key: 1,
										class: "text-subtitle-2 font-weight-medium text-error"
									}, [createVNode(VIcon, {
										size: "16",
										class: "me-1"
									}, {
										default: withCtx(() => [createTextVNode("mdi-close-circle-outline")]),
										_: 1
									}), createTextVNode(" غير متوفر حاليًا ")]))]),
									createVNode("div", { class: "buy-box mb-6" }, [createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode("div", {
										class: "qty-stepper d-flex align-center",
										"aria-label": "الكمية"
									}, [
										createVNode("button", {
											type: "button",
											class: "qty-btn",
											disabled: unref(quantity) <= 1,
											onClick: ($event) => quantity.value--
										}, [createVNode(VIcon, { size: "18" }, {
											default: withCtx(() => [createTextVNode("mdi-minus")]),
											_: 1
										})], 8, ["disabled", "onClick"]),
										createVNode("span", { class: "qty-value text-body-1 font-weight-bold" }, toDisplayString(unref(quantity)), 1),
										createVNode("button", {
											type: "button",
											class: "qty-btn",
											disabled: unref(quantity) >= unref(currentStock),
											onClick: ($event) => quantity.value++
										}, [createVNode(VIcon, { size: "18" }, {
											default: withCtx(() => [createTextVNode("mdi-plus")]),
											_: 1
										})], 8, ["disabled", "onClick"])
									]), createVNode("span", { class: "text-subtitle-2 text-slate-600 d-flex align-center ga-1" }, [createTextVNode(" الإجمالي: "), createVNode("span", {
										class: "text-primary font-weight-bold text-subtitle-1",
										dir: "ltr"
									}, toDisplayString(unref(displayPrice)(unref(lineTotal), unref(product).currency)), 1)])]), createVNode("div", { class: "buy-actions d-flex flex-column ga-2 mt-3" }, [createVNode(_component_BaseButton, {
										block: "",
										color: "accent",
										class: "product-cta",
										disabled: unref(currentStock) <= 0,
										loading: unref(buyingNow),
										onClick: buyNow
									}, {
										default: withCtx(() => [createVNode(VIcon, {
											icon: "mdi-lightning-bolt",
											size: "20",
											class: "me-2"
										}), createTextVNode(" اشترِ الآن ")]),
										_: 1
									}, 8, ["disabled", "loading"]), createVNode(_component_BaseButton, {
										block: "",
										color: "primary",
										variant: "soft",
										class: "product-cta",
										disabled: unref(currentStock) <= 0,
										loading: unref(adding),
										onClick: addToCart
									}, {
										default: withCtx(() => [createVNode(VIcon, {
											icon: "mdi-cart-plus-outline",
											size: "20",
											class: "me-2"
										}), createTextVNode(" أضف إلى السلة ")]),
										_: 1
									}, 8, ["disabled", "loading"])])]),
									unref(product).short_description ? (openBlock(), createBlock("p", {
										key: 3,
										class: "text-body-1 text-slate-700"
									}, toDisplayString(unref(product).short_description), 1)) : createCommentVNode("", true),
									createVNode("div", { class: "product-perks d-flex flex-wrap gap-3 mt-6 pt-4 border-t" }, [(openBlock(), createBlock(Fragment, null, renderList(perks, (perk) => {
										return createVNode("div", {
											key: perk.label,
											class: "perk-item"
										}, [createVNode(VIcon, {
											icon: perk.icon,
											size: "18",
											class: "perk-icon"
										}, null, 8, ["icon"]), createVNode("span", { class: "text-caption" }, toDisplayString(perk.label), 1)]);
									}), 64))])
								])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(VRow, { class: "mt-6" }, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "8",
								"data-aos": "fade-up"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-6 h-100" }, {
									default: withCtx(() => [createVNode("h3", { class: "text-h6 font-weight-bold text-ink mb-3" }, "الوصف"), createVNode("div", { class: "whitespace-pre-wrap leading-relaxed text-body-1 text-slate-700" }, toDisplayString(unref(product).full_description || unref(product).description || "لا يوجد وصف لهذا المنتج."), 1)]),
									_: 1
								})]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "4",
								"data-aos": "fade-up",
								"data-aos-delay": "100"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-6" }, {
									default: withCtx(() => [createVNode("h3", { class: "text-h6 font-weight-bold text-ink mb-3" }, "المواصفات"), createVNode(VList, {
										density: "compact",
										class: "bg-transparent"
									}, {
										default: withCtx(() => [
											unref(product).sku ? (openBlock(), createBlock(VListItem, {
												key: 0,
												class: "px-0"
											}, {
												default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
													default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "رمز المنتج"), createVNode("span", {
														class: "text-ink font-weight-medium",
														dir: "ltr"
													}, toDisplayString(unref(product).sku), 1)]),
													_: 1
												})]),
												_: 1
											})) : createCommentVNode("", true),
											unref(product).weight_grams ? (openBlock(), createBlock(VListItem, {
												key: 1,
												class: "px-0"
											}, {
												default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
													default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الوزن"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).weight_grams) + " غم", 1)]),
													_: 1
												})]),
												_: 1
											})) : createCommentVNode("", true),
											unref(dimensionsLabel) ? (openBlock(), createBlock(VListItem, {
												key: 2,
												class: "px-0"
											}, {
												default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
													default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "الأبعاد"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(dimensionsLabel)), 1)]),
													_: 1
												})]),
												_: 1
											})) : createCommentVNode("", true),
											createVNode(VListItem, { class: "px-0" }, {
												default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex justify-space-between" }, {
													default: withCtx(() => [createVNode("span", { class: "text-slate-600" }, "مدة التجهيز"), createVNode("span", { class: "text-ink font-weight-medium" }, toDisplayString(unref(product).lead_time_days) + " يوم", 1)]),
													_: 1
												})]),
												_: 1
											}),
											unref(product).warranty ? (openBlock(), createBlock(VListItem, {
												key: 3,
												class: "px-0"
											}, {
												default: withCtx(() => [createVNode(VListItemTitle, { class: "d-flex flex-column align-start" }, {
													default: withCtx(() => [createVNode("span", { class: "text-slate-600 mb-1" }, "الضمان"), createVNode("span", { class: "text-ink font-weight-medium whitespace-pre-wrap" }, toDisplayString(unref(product).warranty), 1)]),
													_: 1
												})]),
												_: 1
											})) : createCommentVNode("", true)
										]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						}),
						unref(product).promoters && unref(product).promoters.length > 0 ? (openBlock(), createBlock("div", {
							key: 0,
							class: "mt-10",
							"data-aos": "fade-down"
						}, [createVNode("div", { class: "d-flex align-center justify-space-between mb-6" }, [createVNode("div", null, [createVNode("h2", { class: "text-h5 font-weight-bold text-ink" }, "ينصح به"), createVNode("p", { class: "text-slate-600 mt-1" }, "مشاهير يستخدمون ويروجون لهذا المنتج")])]), createVNode(VRow, null, {
							default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(product).promoters, (promoter, index) => {
								return openBlock(), createBlock(VCol, {
									key: promoter.username,
									cols: "12",
									sm: "6",
									md: "4",
									lg: "3",
									"data-aos": "fade-up",
									"data-aos-delay": index % 8 * 100
								}, {
									default: withCtx(() => [createVNode(_component_InfluencerCard, { influencer: promoter }, null, 8, ["influencer"])]),
									_: 2
								}, 1032, ["data-aos-delay"]);
							}), 128))]),
							_: 1
						})])) : createCommentVNode("", true),
						createVNode("div", {
							class: "mt-10",
							"data-aos": "fade-up"
						}, [createVNode(_component_ProductRelatedSection, { "product-id": unref(product).public_id }, null, 8, ["product-id"])]),
						createVNode(VDialog, {
							modelValue: unref(zoomOpen),
							"onUpdate:modelValue": ($event) => isRef(zoomOpen) ? zoomOpen.value = $event : null,
							"max-width": "900",
							transition: "scale-transition"
						}, {
							default: withCtx(() => [createVNode(VCard, null, {
								default: withCtx(() => [createVNode(VBtn, {
									icon: "",
									variant: "text",
									size: "small",
									class: "ma-2 ms-auto",
									onClick: ($event) => zoomOpen.value = false
								}, {
									default: withCtx(() => [createVNode(VIcon, null, {
										default: withCtx(() => [createTextVNode("mdi-close")]),
										_: 1
									})]),
									_: 1
								}, 8, ["onClick"]), createVNode(VImg, {
									src: unref(activeImage),
									alt: unref(product).name,
									"max-height": "80vh",
									contain: ""
								}, null, 8, ["src", "alt"])]),
								_: 1
							})]),
							_: 1
						}, 8, ["modelValue", "onUpdate:modelValue"]),
						createVNode(VSnackbar, {
							modelValue: unref(snackbar),
							"onUpdate:modelValue": ($event) => isRef(snackbar) ? snackbar.value = $event : null,
							timeout: 3e3,
							location: "bottom"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(snackbarText)), 1)]),
							_: 1
						}, 8, ["modelValue", "onUpdate:modelValue"])
					], 64))];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/pages/products/[public_id].vue
var _sfc_setup = _public_id__vue_vue_type_script_setup_true_lang_default.setup;
_public_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/[public_id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _public_id__default = /*#__PURE__*/ _plugin_vue_export_helper_default(_public_id__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-350340e1"]]);

export { _public_id__default as default };
//# sourceMappingURL=_public_id_-zTfD7nHM.mjs.map
