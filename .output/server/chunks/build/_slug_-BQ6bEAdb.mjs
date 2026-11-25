import { a as useRoute, aG as useAsyncData, A as useRuntimeConfig, aF as useSeoMeta$1, u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { l as ldCategoryPage, b as ldBreadcrumb, c as absoluteUrl } from './seo-BCZKG3QB.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VBreadcrumbs, a as VBreadcrumbsItem } from './VBreadcrumbs-CNHpV8Q-.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { P as ProductCard_default } from './ProductCard-w1GhFn5U.mjs';
import { p as productFromBrief } from './minimal-product-iKWoXMTX.mjs';
import { defineComponent, computed, ref, withAsyncContext, watch, mergeProps, withCtx, unref, createTextVNode, toDisplayString, createVNode, isRef, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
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
import './density-DwNrJ-q5.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VBadge-D78xtx_J.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseCard-DVVmWzxZ.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';
import './VSelect-u-UCs2f0.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './VList-Cl9exoxr.mjs';
import './VDivider-BADHi5Jd.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VTextField-XB_xfb4H.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
import './auth-xTqoD1xO.mjs';
import './useAssetUrl-DW7v3Q9x.mjs';
import './money-CQVfVBzK.mjs';

//#region app/pages/categories/[slug].vue?vue&type=script&setup=true&lang.ts
var _slug__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[slug]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const categorySlug = computed(() => String(route.params.slug ?? ""));
		const page = ref(1);
		const sort = ref(null);
		const sortOptions = [
			{
				label: "الأحدث",
				value: "newest"
			},
			{
				label: "السعر: من الأقل للأعلى",
				value: "price_asc"
			},
			{
				label: "السعر: من الأعلى للأقل",
				value: "price_desc"
			}
		];
		const { data, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(() => `category-browse-${categorySlug.value}-${page.value}-${sort.value ?? ""}`, async () => {
			const slug = categorySlug.value;
			if (!slug) return null;
			const params = new URLSearchParams();
			params.set("page", String(page.value));
			if (sort.value) params.set("sort", sort.value);
			return api(`/api/v1/categories/${encodeURIComponent(slug)}?${params.toString()}`);
		}, {
			lazy: true,
			watch: [
				categorySlug,
				page,
				sort
			]
		})), __temp = await __temp, __restore(), __temp);
		const products = computed(() => data.value?.data ?? []);
		const meta = computed(() => data.value?.meta.pagination ?? null);
		const category = computed(() => data.value?.meta.category ?? null);
		const loading = computed(() => pending.value);
		const hasFilters = computed(() => sort.value !== null);
		const errorCode = computed(() => mapFetchError(error.value).code);
		const errorMessage = computed(() => {
			if (mapFetchError(error.value).status === 404) return "لم يتم العثور على هذا التصنيف أو أنه غير متاح حاليًا.";
			return mapFetchError(error.value).message;
		});
		function clearFilters() {
			sort.value = null;
			page.value = 1;
		}
		/** تغيير الصفحة فقط — watch([page]) يحمّل النتائج تلقائيًا */
		function goToPage(value) {
			const next = Math.min(Math.max(1, Math.trunc(value) || 1), meta.value?.last_page ?? 1);
			if (next === page.value) return;
			page.value = next;
			(void 0).scrollTo({
				top: 0,
				behavior: "smooth"
			});
		}
		watch([page, meta], ([next, m]) => {
			if (m && m.last_page > 0 && next > m.last_page) page.value = m.last_page;
		});
		watch(sort, () => {
			page.value = 1;
		});
		const siteUrl = useRuntimeConfig().public.siteUrl;
		useSeoMeta$1({
			title: () => category.value ? category.value.meta_title || `${category.value.name} — شبكني` : "تصنيف — شبكني",
			description: () => category.value?.meta_description || category.value?.description || "",
			ogTitle: () => category.value?.name,
			ogDescription: () => category.value?.meta_description || category.value?.description || "",
			ogType: "website"
		});
		useHead$1({
			link: () => [{
				rel: "canonical",
				href: absoluteUrl(`/categories/${categorySlug.value}`, siteUrl)
			}],
			script: () => category.value ? [{
				type: "application/ld+json",
				innerHTML: JSON.stringify(ldCategoryPage(category.value, siteUrl)),
				key: "ld-category"
			}, {
				type: "application/ld+json",
				innerHTML: JSON.stringify(ldBreadcrumb([
					{
						name: "الرئيسية",
						path: "/"
					},
					{
						name: "التصنيفات",
						path: "/categories"
					},
					{ name: category.value.name }
				], siteUrl)),
				key: "ld-category-breadcrumb"
			}] : []
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseSelect = BaseSelect_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_ProductCard = ProductCard_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-category" }, _attrs))} data-v-d49042ac>`);
			_push(ssrRenderComponent(VContainer, {
				"max-width": "var(--shk-container-max-width)",
				class: "py-8"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (unref(pending)) _push(ssrRenderComponent(_component_BaseSkeleton, {
							type: "article",
							lines: 6
						}, null, _parent, _scopeId));
						else if (!unref(category)) _push(ssrRenderComponent(_component_BaseErrorState, {
							code: unref(errorCode),
							title: "التصنيف غير متاح",
							description: unref(errorMessage),
							onRetry: unref(refresh)
						}, null, _parent, _scopeId));
						else {
							_push(`<!--[--><section class="category-page-hero mb-8 shk-hero" data-v-d49042ac${_scopeId}><div class="category-page-hero-inner shk-hero-inner" data-aos="fade-down" data-aos-duration="800" data-v-d49042ac${_scopeId}>`);
							_push(ssrRenderComponent(VBreadcrumbs, { class: "category-page-breadcrumbs px-0 pt-0 mb-4" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VBreadcrumbsItem, {
											to: "/",
											class: "text-body-2"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`الرئيسية`);
												else return [createTextVNode("الرئيسية")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VBreadcrumbsItem, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`التصنيفات`);
												else return [createTextVNode("التصنيفات")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VBreadcrumbsItem, { class: "text-body-2 font-weight-semibold" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(unref(category).name)}`);
												else return [createTextVNode(toDisplayString(unref(category).name), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [
										createVNode(VBreadcrumbsItem, {
											to: "/",
											class: "text-body-2"
										}, {
											default: withCtx(() => [createTextVNode("الرئيسية")]),
											_: 1
										}),
										createVNode(VBreadcrumbsItem, null, {
											default: withCtx(() => [createTextVNode("التصنيفات")]),
											_: 1
										}),
										createVNode(VBreadcrumbsItem, { class: "text-body-2 font-weight-semibold" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(category).name), 1)]),
											_: 1
										})
									];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`<div class="d-flex align-center flex-wrap ga-4" data-v-d49042ac${_scopeId}><div class="category-page-icon" data-v-d49042ac${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, {
								icon: "mdi-shape-outline",
								size: "30"
							}, null, _parent, _scopeId));
							_push(`</div><div data-v-d49042ac${_scopeId}><h1 class="category-page-title mb-1" data-v-d49042ac${_scopeId}>${ssrInterpolate(unref(category).name)}</h1>`);
							if (unref(category).description) _push(`<p class="category-page-sub mb-0" data-v-d49042ac${_scopeId}>${ssrInterpolate(unref(category).description)}</p>`);
							else _push(`<!---->`);
							_push(`</div></div></div></section><div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-6" data-aos="fade-down" data-v-d49042ac${_scopeId}><div class="text-body-2 text-slate-600" data-v-d49042ac${_scopeId}> عرض <strong class="text-ink" data-v-d49042ac${_scopeId}>${ssrInterpolate(unref(products).length)}</strong> منتج في هذا التصنيف </div><div class="d-flex align-center ga-3" data-v-d49042ac${_scopeId}>`);
							_push(ssrRenderComponent(_component_BaseSelect, {
								modelValue: unref(sort),
								"onUpdate:modelValue": ($event) => isRef(sort) ? sort.value = $event : null,
								label: "الترتيب",
								items: sortOptions,
								"item-title": "label",
								"item-value": "value",
								clearable: "",
								class: "sort-select"
							}, null, _parent, _scopeId));
							if (unref(hasFilters)) _push(ssrRenderComponent(_component_BaseButton, {
								label: "مسح الفلاتر",
								variant: "ghost",
								size: "small",
								color: "primary",
								onClick: clearFilters
							}, null, _parent, _scopeId));
							else _push(`<!---->`);
							_push(`</div></div>`);
							if (!unref(products).length && !unref(loading)) _push(ssrRenderComponent(_component_BaseEmptyState, {
								icon: "mdi-package-variant-remove",
								title: "لا توجد منتجات في هذا التصنيف",
								text: "جرّب تصنيفًا آخر أو أعد ضبط الفلاتر."
							}, null, _parent, _scopeId));
							else _push(ssrRenderComponent(VRow, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<!--[-->`);
										ssrRenderList(unref(products), (product, index) => {
											_push(ssrRenderComponent(VCol, {
												key: product.id,
												cols: "6",
												sm: "6",
												md: "4",
												lg: "3",
												"data-aos": "fade-up",
												"data-aos-delay": index % 12 * 100
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(_component_ProductCard, { product: unref(productFromBrief)({
														id: product.id,
														public_id: product.public_id,
														slug: product.slug,
														name: product.name,
														price: product.price,
														price_minor: product.price_minor,
														price_prev_minor: product.price_prev_minor,
														discount_percent: product.discount_percent ?? 0,
														currency: product.currency ?? "KWD",
														main_image: product.main_image,
														stock: product.stock,
														store: product.store,
														created_at: product.created_at,
														variants: product.variants
													}) }, null, _parent, _scopeId));
													else return [createVNode(_component_ProductCard, { product: unref(productFromBrief)({
														id: product.id,
														public_id: product.public_id,
														slug: product.slug,
														name: product.name,
														price: product.price,
														price_minor: product.price_minor,
														price_prev_minor: product.price_prev_minor,
														discount_percent: product.discount_percent ?? 0,
														currency: product.currency ?? "KWD",
														main_image: product.main_image,
														stock: product.stock,
														store: product.store,
														created_at: product.created_at,
														variants: product.variants
													}) }, null, 8, ["product"])];
												}),
												_: 2
											}, _parent, _scopeId));
										});
										_push(`<!--]-->`);
									} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(products), (product, index) => {
										return openBlock(), createBlock(VCol, {
											key: product.id,
											cols: "6",
											sm: "6",
											md: "4",
											lg: "3",
											"data-aos": "fade-up",
											"data-aos-delay": index % 12 * 100
										}, {
											default: withCtx(() => [createVNode(_component_ProductCard, { product: unref(productFromBrief)({
												id: product.id,
												public_id: product.public_id,
												slug: product.slug,
												name: product.name,
												price: product.price,
												price_minor: product.price_minor,
												price_prev_minor: product.price_prev_minor,
												discount_percent: product.discount_percent ?? 0,
												currency: product.currency ?? "KWD",
												main_image: product.main_image,
												stock: product.stock,
												store: product.store,
												created_at: product.created_at,
												variants: product.variants
											}) }, null, 8, ["product"])]),
											_: 2
										}, 1032, ["data-aos-delay"]);
									}), 128))];
								}),
								_: 1
							}, _parent, _scopeId));
							if (unref(meta) && unref(meta).last_page > 1) {
								_push(`<div class="category-pagination" data-v-d49042ac${_scopeId}>`);
								_push(ssrRenderComponent(VPagination, {
									modelValue: unref(page),
									"onUpdate:modelValue": [($event) => isRef(page) ? page.value = $event : null, goToPage],
									length: unref(meta).last_page,
									"total-visible": 5,
									size: "large",
									color: "accent",
									density: "comfortable"
								}, null, _parent, _scopeId));
								_push(`<div class="category-pagination-caption" data-v-d49042ac${_scopeId}> صفحة <strong data-v-d49042ac${_scopeId}>${ssrInterpolate(unref(meta).current_page)}</strong> من ${ssrInterpolate(unref(meta).last_page)} <span class="category-pagination-sep" data-v-d49042ac${_scopeId}>•</span> ${ssrInterpolate(unref(meta).total)} منتج </div></div>`);
							} else _push(`<!---->`);
							_push(`<!--]-->`);
						}
					} else return [unref(pending) ? (openBlock(), createBlock(_component_BaseSkeleton, {
						key: 0,
						type: "article",
						lines: 6
					})) : !unref(category) ? (openBlock(), createBlock(_component_BaseErrorState, {
						key: 1,
						code: unref(errorCode),
						title: "التصنيف غير متاح",
						description: unref(errorMessage),
						onRetry: unref(refresh)
					}, null, 8, [
						"code",
						"description",
						"onRetry"
					])) : (openBlock(), createBlock(Fragment, { key: 2 }, [
						createVNode("section", { class: "category-page-hero mb-8 shk-hero" }, [createVNode("div", {
							class: "category-page-hero-inner shk-hero-inner",
							"data-aos": "fade-down",
							"data-aos-duration": "800"
						}, [createVNode(VBreadcrumbs, { class: "category-page-breadcrumbs px-0 pt-0 mb-4" }, {
							default: withCtx(() => [
								createVNode(VBreadcrumbsItem, {
									to: "/",
									class: "text-body-2"
								}, {
									default: withCtx(() => [createTextVNode("الرئيسية")]),
									_: 1
								}),
								createVNode(VBreadcrumbsItem, null, {
									default: withCtx(() => [createTextVNode("التصنيفات")]),
									_: 1
								}),
								createVNode(VBreadcrumbsItem, { class: "text-body-2 font-weight-semibold" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(category).name), 1)]),
									_: 1
								})
							]),
							_: 1
						}), createVNode("div", { class: "d-flex align-center flex-wrap ga-4" }, [createVNode("div", { class: "category-page-icon" }, [createVNode(VIcon, {
							icon: "mdi-shape-outline",
							size: "30"
						})]), createVNode("div", null, [createVNode("h1", { class: "category-page-title mb-1" }, toDisplayString(unref(category).name), 1), unref(category).description ? (openBlock(), createBlock("p", {
							key: 0,
							class: "category-page-sub mb-0"
						}, toDisplayString(unref(category).description), 1)) : createCommentVNode("", true)])])])]),
						createVNode("div", {
							class: "d-flex align-center justify-space-between flex-wrap ga-3 mb-6",
							"data-aos": "fade-down"
						}, [createVNode("div", { class: "text-body-2 text-slate-600" }, [
							createTextVNode(" عرض "),
							createVNode("strong", { class: "text-ink" }, toDisplayString(unref(products).length), 1),
							createTextVNode(" منتج في هذا التصنيف ")
						]), createVNode("div", { class: "d-flex align-center ga-3" }, [createVNode(_component_BaseSelect, {
							modelValue: unref(sort),
							"onUpdate:modelValue": ($event) => isRef(sort) ? sort.value = $event : null,
							label: "الترتيب",
							items: sortOptions,
							"item-title": "label",
							"item-value": "value",
							clearable: "",
							class: "sort-select"
						}, null, 8, ["modelValue", "onUpdate:modelValue"]), unref(hasFilters) ? (openBlock(), createBlock(_component_BaseButton, {
							key: 0,
							label: "مسح الفلاتر",
							variant: "ghost",
							size: "small",
							color: "primary",
							onClick: clearFilters
						})) : createCommentVNode("", true)])]),
						!unref(products).length && !unref(loading) ? (openBlock(), createBlock(_component_BaseEmptyState, {
							key: 0,
							icon: "mdi-package-variant-remove",
							title: "لا توجد منتجات في هذا التصنيف",
							text: "جرّب تصنيفًا آخر أو أعد ضبط الفلاتر."
						})) : (openBlock(), createBlock(VRow, { key: 1 }, {
							default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(products), (product, index) => {
								return openBlock(), createBlock(VCol, {
									key: product.id,
									cols: "6",
									sm: "6",
									md: "4",
									lg: "3",
									"data-aos": "fade-up",
									"data-aos-delay": index % 12 * 100
								}, {
									default: withCtx(() => [createVNode(_component_ProductCard, { product: unref(productFromBrief)({
										id: product.id,
										public_id: product.public_id,
										slug: product.slug,
										name: product.name,
										price: product.price,
										price_minor: product.price_minor,
										price_prev_minor: product.price_prev_minor,
										discount_percent: product.discount_percent ?? 0,
										currency: product.currency ?? "KWD",
										main_image: product.main_image,
										stock: product.stock,
										store: product.store,
										created_at: product.created_at,
										variants: product.variants
									}) }, null, 8, ["product"])]),
									_: 2
								}, 1032, ["data-aos-delay"]);
							}), 128))]),
							_: 1
						})),
						unref(meta) && unref(meta).last_page > 1 ? (openBlock(), createBlock("div", {
							key: 2,
							class: "category-pagination"
						}, [createVNode(VPagination, {
							modelValue: unref(page),
							"onUpdate:modelValue": [($event) => isRef(page) ? page.value = $event : null, goToPage],
							length: unref(meta).last_page,
							"total-visible": 5,
							size: "large",
							color: "accent",
							density: "comfortable"
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"length"
						]), createVNode("div", { class: "category-pagination-caption" }, [
							createTextVNode(" صفحة "),
							createVNode("strong", null, toDisplayString(unref(meta).current_page), 1),
							createTextVNode(" من " + toDisplayString(unref(meta).last_page) + " ", 1),
							createVNode("span", { class: "category-pagination-sep" }, "•"),
							createTextVNode(" " + toDisplayString(unref(meta).total) + " منتج ", 1)
						])])) : createCommentVNode("", true)
					], 64))];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/categories/[slug].vue
var _sfc_setup = _slug__vue_vue_type_script_setup_true_lang_default.setup;
_slug__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/categories/[slug].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _slug__default = /*#__PURE__*/ _plugin_vue_export_helper_default(_slug__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d49042ac"]]);

export { _slug__default as default };
//# sourceMappingURL=_slug_-BQ6bEAdb.mjs.map
