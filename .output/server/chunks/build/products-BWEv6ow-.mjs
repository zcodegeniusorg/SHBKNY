import { a as useRoute, b as useRouter, aG as useAsyncData, A as useRuntimeConfig, aF as useSeoMeta$1, u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { g as ldCollectionPage, b as ldBreadcrumb, c as absoluteUrl } from './seo-BCZKG3QB.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { P as ProductCard_default } from './ProductCard-w1GhFn5U.mjs';
import { F as FilterRailLayout_default } from './FilterRailLayout-CT6QXMvS.mjs';
import { defineComponent, ref, withAsyncContext, computed, watch, withCtx, unref, createVNode, openBlock, createBlock, Fragment, renderList, isRef, createTextVNode, toDisplayString, createCommentVNode, withKeys, useSSRContext } from 'vue';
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
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './transitions-B-gL5Oud.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VBadge-D78xtx_J.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './VSelect-u-UCs2f0.mjs';
import './VList-Cl9exoxr.mjs';
import './VDivider-BADHi5Jd.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
import './auth-xTqoD1xO.mjs';
import './useAssetUrl-DW7v3Q9x.mjs';
import './money-CQVfVBzK.mjs';

//#region app/pages/products/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const router = useRouter();
		const page = ref(Number(route.query.page) || 1);
		const filters = ref({
			search: String(route.query.q ?? ""),
			category_id: Number(route.query.category_id) || null,
			min_price: String(route.query.min_price ?? ""),
			max_price: String(route.query.max_price ?? ""),
			sort: String(route.query.sort ?? "latest")
		});
		const sortOptions = [
			{
				label: "الأحدث",
				value: "latest"
			},
			{
				label: "الأكثر مبيعًا",
				value: "best-sellers"
			},
			{
				label: "السعر: من الأقل للأعلى",
				value: "price-asc"
			},
			{
				label: "السعر: من الأعلى للأقل",
				value: "price-desc"
			}
		];
		const { data: treeData } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("catalog-tree", async () => {
			return (await api("/api/v1/categories")).data;
		}, { lazy: true })), __temp = await __temp, __restore(), __temp);
		const categoryOptions = computed(() => {
			const out = [];
			for (const node of treeData.value ?? []) {
				out.push({
					title: node.name,
					value: node.id
				});
				for (const child of node.children ?? []) out.push({
					title: `— ${child.name}`,
					value: child.id
				});
			}
			return out;
		});
		const hasActiveFilters = computed(() => !!filters.value.search || !!filters.value.category_id || !!filters.value.min_price || !!filters.value.max_price || filters.value.sort !== "latest");
		const { data, status, error, refresh } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("products-catalog", async () => {
			const params = new URLSearchParams({
				page: String(page.value),
				per_page: "12"
			});
			if (filters.value.search) params.set("search", filters.value.search);
			if (filters.value.category_id) params.set("category_id", String(filters.value.category_id));
			if (filters.value.min_price) params.set("min_price", filters.value.min_price);
			if (filters.value.max_price) params.set("max_price", filters.value.max_price);
			if (filters.value.sort !== "latest") params.set("sort", filters.value.sort);
			return await api(`/api/v1/products?${params.toString()}`);
		}, {
			lazy: true,
			watch: [page]
		})), __temp = await __temp, __restore(), __temp);
		const products = computed(() => data.value?.data ?? []);
		const meta = computed(() => data.value?.meta?.pagination ?? null);
		computed(() => mapFetchError(error.value).message);
		function syncQuery() {
			const query = {};
			if (page.value !== 1) query.page = String(page.value);
			if (filters.value.search) query.q = filters.value.search;
			if (filters.value.category_id) query.category_id = String(filters.value.category_id);
			if (filters.value.min_price) query.min_price = filters.value.min_price;
			if (filters.value.max_price) query.max_price = filters.value.max_price;
			if (filters.value.sort !== "latest") query.sort = filters.value.sort;
			router.push({ query });
		}
		/** تغيير الصفحة فقط — بدون إعادة تعيين للفلاتر */
		function goToPage(value) {
			const next = Math.min(Math.max(1, Math.trunc(value) || 1), meta.value?.last_page ?? 1);
			if (next === page.value) return;
			page.value = next;
			syncQuery();
			(void 0).scrollTo({
				top: 0,
				behavior: "smooth"
			});
		}
		function applyFilters() {
			const changedToPageOne = page.value !== 1;
			if (changedToPageOne) page.value = 1;
			syncQuery();
			refresh();
			if (changedToPageOne) (void 0).scrollTo({
				top: 0,
				behavior: "smooth"
			});
		}
		watch([page, meta], ([next, m]) => {
			if (m && m.last_page > 0 && next > m.last_page) page.value = m.last_page;
		});
		function resetFilters() {
			filters.value = {
				search: "",
				category_id: null,
				min_price: "",
				max_price: "",
				sort: "latest"
			};
			applyFilters();
		}
		const siteUrl = useRuntimeConfig().public.siteUrl;
		useSeoMeta$1({
			title: "تسوّق المنتجات — شبكني",
			description: "تصفّح كل المنتجات من المتاجر الموثوقة على منصة شبكني — ابحث وصفِّ ورتّب حسب السعر والأحدث.",
			ogTitle: "تسوّق المنتجات — شبكني",
			ogDescription: "تصفّح كل المنتجات من المتاجر الموثوقة على منصة شبكني.",
			ogType: "website"
		});
		useHead$1({
			link: () => [{
				rel: "canonical",
				href: absoluteUrl("/products", siteUrl)
			}],
			script: () => [{
				type: "application/ld+json",
				innerHTML: JSON.stringify(ldCollectionPage({
					name: "تسوّق المنتجات",
					description: "كل المنتجات من المتاجر الموثوقة على منصة شبكني."
				}, siteUrl, "/products")),
				key: "ld-products-page"
			}, {
				type: "application/ld+json",
				innerHTML: JSON.stringify(ldBreadcrumb([{
					name: "الرئيسية",
					path: "/"
				}, {
					name: "المنتجات",
					path: "/products"
				}], siteUrl)),
				key: "ld-products-breadcrumb"
			}]
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_FilterRailLayout = FilterRailLayout_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseSelect = BaseSelect_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_ProductCard = ProductCard_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-3f955565><section class="products-hero mb-8 shk-hero" data-v-3f955565><div class="products-hero-inner shk-hero-inner" data-aos="fade-down" data-aos-duration="800" data-v-3f955565><div class="products-hero-badge mb-3" data-v-3f955565>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-package-variant-closed",
				size: "15",
				class: "me-1"
			}, null, _parent));
			_push(` متجر المنتجات </div><h1 class="products-hero-title mb-2" data-v-3f955565>تسوّق المنتجات</h1><p class="products-hero-sub mb-0" data-v-3f955565> تصفّح كل منتجات المتاجر الموثوقة — ابحث، صفِّ، ورتّب كما تريد. </p></div></section>`);
			_push(ssrRenderComponent(_component_FilterRailLayout, null, {
				rail: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_BaseCard, {
						class: "pa-4 filter-sidebar",
						"data-aos": "fade-up"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between mb-4" data-v-3f955565${_scopeId}><span class="text-h6 font-weight-bold" data-v-3f955565${_scopeId}>تصفية النتائج</span>`);
								if (unref(hasActiveFilters)) _push(ssrRenderComponent(_component_BaseButton, {
									label: "إعادة ضبط",
									variant: "ghost",
									size: "small",
									color: "primary",
									onClick: resetFilters
								}, null, _parent, _scopeId));
								else _push(`<!---->`);
								_push(`</div>`);
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: unref(filters).search,
									"onUpdate:modelValue": ($event) => unref(filters).search = $event,
									placeholder: "ابحث عن منتج...",
									"prepend-inner-icon": "mdi-magnify",
									variant: "outlined",
									class: "mb-4",
									"hide-details": "",
									onKeyup: applyFilters
								}, null, _parent, _scopeId));
								_push(`<div class="mb-4" data-v-3f955565${_scopeId}><div class="text-subtitle-2 font-weight-bold mb-2" data-v-3f955565${_scopeId}>التصنيف</div>`);
								_push(ssrRenderComponent(_component_BaseSelect, {
									modelValue: unref(filters).category_id,
									"onUpdate:modelValue": ($event) => unref(filters).category_id = $event,
									items: unref(categoryOptions),
									"item-title": "title",
									"item-value": "value",
									placeholder: "كل التصنيفات",
									variant: "outlined",
									density: "compact",
									"hide-details": "",
									clearable: ""
								}, null, _parent, _scopeId));
								_push(`</div><div class="mb-4" data-v-3f955565${_scopeId}><div class="text-subtitle-2 font-weight-bold mb-2" data-v-3f955565${_scopeId}>نطاق السعر</div><div class="d-flex align-center ga-2" data-v-3f955565${_scopeId}>`);
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: unref(filters).min_price,
									"onUpdate:modelValue": ($event) => unref(filters).min_price = $event,
									type: "number",
									placeholder: "من",
									variant: "outlined",
									density: "compact",
									"hide-details": "",
									min: "0",
									step: "0.001"
								}, null, _parent, _scopeId));
								_push(`<span data-v-3f955565${_scopeId}>—</span>`);
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: unref(filters).max_price,
									"onUpdate:modelValue": ($event) => unref(filters).max_price = $event,
									type: "number",
									placeholder: "إلى",
									variant: "outlined",
									density: "compact",
									"hide-details": "",
									min: "0",
									step: "0.001"
								}, null, _parent, _scopeId));
								_push(`</div></div>`);
								_push(ssrRenderComponent(_component_BaseButton, {
									label: "تطبيق الفلاتر",
									block: "",
									color: "primary",
									onClick: applyFilters
								}, null, _parent, _scopeId));
							} else return [
								createVNode("div", { class: "d-flex align-center justify-space-between mb-4" }, [createVNode("span", { class: "text-h6 font-weight-bold" }, "تصفية النتائج"), unref(hasActiveFilters) ? (openBlock(), createBlock(_component_BaseButton, {
									key: 0,
									label: "إعادة ضبط",
									variant: "ghost",
									size: "small",
									color: "primary",
									onClick: resetFilters
								})) : createCommentVNode("", true)]),
								createVNode(_component_BaseTextField, {
									modelValue: unref(filters).search,
									"onUpdate:modelValue": ($event) => unref(filters).search = $event,
									placeholder: "ابحث عن منتج...",
									"prepend-inner-icon": "mdi-magnify",
									variant: "outlined",
									class: "mb-4",
									"hide-details": "",
									onKeyup: withKeys(applyFilters, ["enter"])
								}, null, 8, ["modelValue", "onUpdate:modelValue"]),
								createVNode("div", { class: "mb-4" }, [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "التصنيف"), createVNode(_component_BaseSelect, {
									modelValue: unref(filters).category_id,
									"onUpdate:modelValue": ($event) => unref(filters).category_id = $event,
									items: unref(categoryOptions),
									"item-title": "title",
									"item-value": "value",
									placeholder: "كل التصنيفات",
									variant: "outlined",
									density: "compact",
									"hide-details": "",
									clearable: ""
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"items"
								])]),
								createVNode("div", { class: "mb-4" }, [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "نطاق السعر"), createVNode("div", { class: "d-flex align-center ga-2" }, [
									createVNode(_component_BaseTextField, {
										modelValue: unref(filters).min_price,
										"onUpdate:modelValue": ($event) => unref(filters).min_price = $event,
										type: "number",
										placeholder: "من",
										variant: "outlined",
										density: "compact",
										"hide-details": "",
										min: "0",
										step: "0.001"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode("span", null, "—"),
									createVNode(_component_BaseTextField, {
										modelValue: unref(filters).max_price,
										"onUpdate:modelValue": ($event) => unref(filters).max_price = $event,
										type: "number",
										placeholder: "إلى",
										variant: "outlined",
										density: "compact",
										"hide-details": "",
										min: "0",
										step: "0.001"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])
								])]),
								createVNode(_component_BaseButton, {
									label: "تطبيق الفلاتر",
									block: "",
									color: "primary",
									onClick: applyFilters
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(_component_BaseCard, {
						class: "pa-4 filter-sidebar",
						"data-aos": "fade-up"
					}, {
						default: withCtx(() => [
							createVNode("div", { class: "d-flex align-center justify-space-between mb-4" }, [createVNode("span", { class: "text-h6 font-weight-bold" }, "تصفية النتائج"), unref(hasActiveFilters) ? (openBlock(), createBlock(_component_BaseButton, {
								key: 0,
								label: "إعادة ضبط",
								variant: "ghost",
								size: "small",
								color: "primary",
								onClick: resetFilters
							})) : createCommentVNode("", true)]),
							createVNode(_component_BaseTextField, {
								modelValue: unref(filters).search,
								"onUpdate:modelValue": ($event) => unref(filters).search = $event,
								placeholder: "ابحث عن منتج...",
								"prepend-inner-icon": "mdi-magnify",
								variant: "outlined",
								class: "mb-4",
								"hide-details": "",
								onKeyup: withKeys(applyFilters, ["enter"])
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode("div", { class: "mb-4" }, [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "التصنيف"), createVNode(_component_BaseSelect, {
								modelValue: unref(filters).category_id,
								"onUpdate:modelValue": ($event) => unref(filters).category_id = $event,
								items: unref(categoryOptions),
								"item-title": "title",
								"item-value": "value",
								placeholder: "كل التصنيفات",
								variant: "outlined",
								density: "compact",
								"hide-details": "",
								clearable: ""
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"items"
							])]),
							createVNode("div", { class: "mb-4" }, [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "نطاق السعر"), createVNode("div", { class: "d-flex align-center ga-2" }, [
								createVNode(_component_BaseTextField, {
									modelValue: unref(filters).min_price,
									"onUpdate:modelValue": ($event) => unref(filters).min_price = $event,
									type: "number",
									placeholder: "من",
									variant: "outlined",
									density: "compact",
									"hide-details": "",
									min: "0",
									step: "0.001"
								}, null, 8, ["modelValue", "onUpdate:modelValue"]),
								createVNode("span", null, "—"),
								createVNode(_component_BaseTextField, {
									modelValue: unref(filters).max_price,
									"onUpdate:modelValue": ($event) => unref(filters).max_price = $event,
									type: "number",
									placeholder: "إلى",
									variant: "outlined",
									density: "compact",
									"hide-details": "",
									min: "0",
									step: "0.001"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])
							])]),
							createVNode(_component_BaseButton, {
								label: "تطبيق الفلاتر",
								block: "",
								color: "primary",
								onClick: applyFilters
							})
						]),
						_: 1
					})];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="results-toolbar d-flex flex-wrap align-center justify-space-between pa-3 mb-6 gap-4" data-aos="fade-down" data-v-3f955565${_scopeId}><div class="text-body-2 text-slate-600" data-v-3f955565${_scopeId}> عرض <strong class="text-ink" data-v-3f955565${_scopeId}>${ssrInterpolate(unref(meta)?.total || 0)}</strong> منتج </div>`);
						_push(ssrRenderComponent(_component_BaseSelect, {
							modelValue: unref(filters).sort,
							"onUpdate:modelValue": [($event) => unref(filters).sort = $event, applyFilters],
							items: sortOptions,
							"item-title": "label",
							"item-value": "value",
							variant: "outlined",
							density: "compact",
							"hide-details": "",
							style: { maxWidth: "220px" }
						}, null, _parent, _scopeId));
						_push(`</div>`);
						if (unref(status) === "pending") _push(ssrRenderComponent(_component_BaseSkeleton, {
							type: "article",
							lines: 6
						}, null, _parent, _scopeId));
						else if (unref(error)) _push(ssrRenderComponent(_component_BaseErrorState, {
							title: "تعذّر تحميل المنتجات",
							description: unref(error).message,
							onRetry: unref(refresh),
							class: "my-8"
						}, null, _parent, _scopeId));
						else if (!unref(products).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
							icon: "mdi-package-variant-remove",
							title: "لا توجد منتجات",
							text: "لم نعثر على منتجات تطابق معاييرك. جرّب تغيير الفلاتر."
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_BaseButton, {
									label: "مسح الفلاتر",
									variant: "outline",
									onClick: resetFilters
								}, null, _parent, _scopeId));
								else return [createVNode(_component_BaseButton, {
									label: "مسح الفلاتر",
									variant: "outline",
									onClick: resetFilters
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<!--[-->`);
									ssrRenderList(unref(products), (product, index) => {
										_push(ssrRenderComponent(VCol, {
											key: product.public_id,
											cols: "6",
											sm: "6",
											md: "4",
											lg: "3",
											"data-aos": "fade-up",
											"data-aos-delay": index % 12 * 100
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_ProductCard, { product }, null, _parent, _scopeId));
												else return [createVNode(_component_ProductCard, { product }, null, 8, ["product"])];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]-->`);
								} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(products), (product, index) => {
									return openBlock(), createBlock(VCol, {
										key: product.public_id,
										cols: "6",
										sm: "6",
										md: "4",
										lg: "3",
										"data-aos": "fade-up",
										"data-aos-delay": index % 12 * 100
									}, {
										default: withCtx(() => [createVNode(_component_ProductCard, { product }, null, 8, ["product"])]),
										_: 2
									}, 1032, ["data-aos-delay"]);
								}), 128))];
							}),
							_: 1
						}, _parent, _scopeId));
						if (unref(meta) && unref(meta).last_page > 1) {
							_push(`<div class="products-pagination" data-v-3f955565${_scopeId}>`);
							_push(ssrRenderComponent(VPagination, {
								modelValue: unref(page),
								"onUpdate:modelValue": [($event) => isRef(page) ? page.value = $event : null, goToPage],
								length: unref(meta).last_page,
								"total-visible": 7,
								"length-visible": 9,
								size: "large",
								color: "accent",
								density: "comfortable"
							}, null, _parent, _scopeId));
							_push(`<div class="products-pagination-caption" data-v-3f955565${_scopeId}> صفحه <strong data-v-3f955565${_scopeId}>${ssrInterpolate(unref(meta).current_page)}</strong> من ${ssrInterpolate(unref(meta).last_page)} <span class="products-pagination-sep" data-v-3f955565${_scopeId}>•</span> ${ssrInterpolate(unref(meta).total)} منتج </div></div>`);
						} else _push(`<!---->`);
					} else return [
						createVNode("div", {
							class: "results-toolbar d-flex flex-wrap align-center justify-space-between pa-3 mb-6 gap-4",
							"data-aos": "fade-down"
						}, [createVNode("div", { class: "text-body-2 text-slate-600" }, [
							createTextVNode(" عرض "),
							createVNode("strong", { class: "text-ink" }, toDisplayString(unref(meta)?.total || 0), 1),
							createTextVNode(" منتج ")
						]), createVNode(_component_BaseSelect, {
							modelValue: unref(filters).sort,
							"onUpdate:modelValue": [($event) => unref(filters).sort = $event, applyFilters],
							items: sortOptions,
							"item-title": "label",
							"item-value": "value",
							variant: "outlined",
							density: "compact",
							"hide-details": "",
							style: { maxWidth: "220px" }
						}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
						unref(status) === "pending" ? (openBlock(), createBlock(_component_BaseSkeleton, {
							key: 0,
							type: "article",
							lines: 6
						})) : unref(error) ? (openBlock(), createBlock(_component_BaseErrorState, {
							key: 1,
							title: "تعذّر تحميل المنتجات",
							description: unref(error).message,
							onRetry: unref(refresh),
							class: "my-8"
						}, null, 8, ["description", "onRetry"])) : !unref(products).length ? (openBlock(), createBlock(_component_BaseEmptyState, {
							key: 2,
							icon: "mdi-package-variant-remove",
							title: "لا توجد منتجات",
							text: "لم نعثر على منتجات تطابق معاييرك. جرّب تغيير الفلاتر."
						}, {
							default: withCtx(() => [createVNode(_component_BaseButton, {
								label: "مسح الفلاتر",
								variant: "outline",
								onClick: resetFilters
							})]),
							_: 1
						})) : (openBlock(), createBlock(VRow, { key: 3 }, {
							default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(products), (product, index) => {
								return openBlock(), createBlock(VCol, {
									key: product.public_id,
									cols: "6",
									sm: "6",
									md: "4",
									lg: "3",
									"data-aos": "fade-up",
									"data-aos-delay": index % 12 * 100
								}, {
									default: withCtx(() => [createVNode(_component_ProductCard, { product }, null, 8, ["product"])]),
									_: 2
								}, 1032, ["data-aos-delay"]);
							}), 128))]),
							_: 1
						})),
						unref(meta) && unref(meta).last_page > 1 ? (openBlock(), createBlock("div", {
							key: 4,
							class: "products-pagination"
						}, [createVNode(VPagination, {
							modelValue: unref(page),
							"onUpdate:modelValue": [($event) => isRef(page) ? page.value = $event : null, goToPage],
							length: unref(meta).last_page,
							"total-visible": 7,
							"length-visible": 9,
							size: "large",
							color: "accent",
							density: "comfortable"
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"length"
						]), createVNode("div", { class: "products-pagination-caption" }, [
							createTextVNode(" صفحه "),
							createVNode("strong", null, toDisplayString(unref(meta).current_page), 1),
							createTextVNode(" من " + toDisplayString(unref(meta).last_page) + " ", 1),
							createVNode("span", { class: "products-pagination-sep" }, "•"),
							createTextVNode(" " + toDisplayString(unref(meta).total) + " منتج ", 1)
						])])) : createCommentVNode("", true)
					];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/products/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var products_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3f955565"]]);

export { products_default as default };
//# sourceMappingURL=products-BWEv6ow-.mjs.map
