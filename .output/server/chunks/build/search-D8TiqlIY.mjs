import { a as useRoute, b as useRouter, aG as useAsyncData, aF as useSeoMeta$1, A as useRuntimeConfig, u as useHead$1, N as NuxtLink } from '../virtual/entry.mjs';
import { m as mapFetchError, a as api } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { c as absoluteUrl } from './seo-BCZKG3QB.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { S as SectionHeading_default } from './SectionHeading-cQueESaT.mjs';
import { defineComponent, computed, ref, watch, withAsyncContext, mergeProps, unref, isRef, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderClass } from 'vue/server-renderer';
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

//#region app/composables/useSearch.ts
/**
* عمليات البحث المركّب واقتراحات الإكمال التلقائي والتاريخ والشائع.
*/
function useSearch() {
	function queryString(params) {
		const search = new URLSearchParams();
		search.set("q", params.q);
		if (params.type && params.type !== "all") search.set("type", params.type);
		if (params.sort && params.sort !== "relevance") search.set("sort", params.sort);
		if (typeof params.min_price === "number") search.set("min_price", String(params.min_price));
		if (typeof params.max_price === "number") search.set("max_price", String(params.max_price));
		if (typeof params.brand_id === "number") search.set("brand_id", String(params.brand_id));
		if (typeof params.category_id === "number") search.set("category_id", String(params.category_id));
		if (typeof params.page === "number" && params.page > 1) search.set("page", String(params.page));
		if (typeof params.per_page === "number") search.set("per_page", String(params.per_page));
		return search.toString();
	}
	/**
	* بحث. يُستدعى مع `type=all` لإرجاع خلاصة مصنّفة، أو مع نوع محدد لإرجاع
	* صفحة مفهرسة من `data`.
	*/
	async function search(params) {
		const qs = queryString(params);
		if ((params.type ?? "all") === "all") return api(`/api/v1/search?${qs}`);
		return api(`/api/v1/search?${qs}`);
	}
	async function suggest(q) {
		return (await api(`/api/v1/search/suggest?q=${encodeURIComponent(q)}`)).data.items;
	}
	async function history() {
		return (await api("/api/v1/search/history")).data.items;
	}
	async function popular() {
		return (await api("/api/v1/search/popular")).data.items;
	}
	return {
		search,
		suggest,
		history,
		popular,
		toError: mapFetchError
	};
}
//#endregion
//#region app/pages/search.vue?vue&type=script&setup=true&lang.ts
var search_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "search",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const router = useRouter();
		const searchApi = useSearch();
		const q = computed(() => String(route.query.q ?? ""));
		const activeType = ref("all");
		const page = ref(1);
		const sort = ref("relevance");
		const localQuery = ref(q.value);
		watch(q, (value) => {
			localQuery.value = value;
		});
		function goSearch() {
			const term = localQuery.value.trim();
			if (!term) return;
			router.push({ query: {
				...route.query,
				q: term,
				type: "all"
			} });
		}
		const searchSortOptions = [
			{
				label: "الأكثر صلة",
				value: "relevance"
			},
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
		const tabs = [
			{
				key: "all",
				label: "الكل"
			},
			{
				key: "products",
				label: "المنتجات"
			},
			{
				key: "stores",
				label: "المتاجر"
			},
			{
				key: "categories",
				label: "التصنيفات"
			},
			{
				key: "brands",
				label: "العلامات"
			}
		];
		const { data: envelope, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(() => `search-${q.value}-${activeType.value}-${page.value}-${sort.value}`, async () => {
			const term = q.value;
			if (!term) return null;
			return searchApi.search({
				q: term,
				type: activeType.value,
				per_page: 12,
				page: page.value,
				sort: sort.value
			});
		}, {
			lazy: true,
			watch: [
				q,
				activeType,
				page,
				sort
			]
		})), __temp = await __temp, __restore(), __temp);
		watch([
			q,
			activeType,
			sort
		], () => {
			page.value = 1;
		});
		const grouped = computed(() => {
			if (activeType.value === "all" && envelope.value && "products" in envelope.value.data) return envelope.value.data;
			return null;
		});
		const items = computed(() => {
			if (activeType.value === "all" || !envelope.value) return [];
			return envelope.value.data ?? [];
		});
		const groupItems = (key) => grouped.value?.[key]?.items ?? [];
		const groupCount = (key) => grouped.value?.[key]?.count ?? 0;
		function countFor(key) {
			if (key === "all") return totalCount.value;
			return groupCount(key);
		}
		const groupedSections = computed(() => {
			if (!grouped.value) return [];
			return [
				{
					key: "products",
					title: "منتجات",
					icon: "mdi-package-variant-closed",
					items: groupItems("products"),
					count: groupCount("products"),
					target: (i) => `/products/${i.public_id ?? ""}`,
					subtitle: (i) => i.store_name ?? ""
				},
				{
					key: "stores",
					title: "متاجر",
					icon: "mdi-store-outline",
					items: groupItems("stores"),
					count: groupCount("stores"),
					target: (i) => `/stores/${i.slug}`,
					subtitle: (i) => i.description ?? "متجر"
				},
				{
					key: "categories",
					title: "تصنيفات",
					icon: "mdi-shape-outline",
					items: groupItems("categories"),
					count: groupCount("categories"),
					target: (i) => `/categories/${i.slug}`,
					subtitle: (i) => i.parent_name ?? "تصنيف"
				},
				{
					key: "brands",
					title: "علامات",
					icon: "mdi-copyright",
					items: groupItems("brands"),
					count: groupCount("brands"),
					target: (i) => `/search?q=${encodeURIComponent(i.name)}&type=products`,
					subtitle: () => "علامة تجارية"
				}
			].filter((section) => section.items.length > 0);
		});
		const activeItems = computed(() => items.value);
		function iconFor(type) {
			return type === "products" ? "mdi-package-variant-closed" : type === "stores" ? "mdi-store-outline" : type === "categories" ? "mdi-shape-outline" : "mdi-copyright";
		}
		function targetFor(type, item) {
			if (type === "products") return `/products/${item.public_id ?? ""}`;
			if (type === "stores") return `/stores/${item.slug}`;
			if (type === "categories") return `/categories/${item.slug}`;
			return `/search?q=${encodeURIComponent(item.name)}&type=products`;
		}
		function subtitleFor(type, item) {
			if (type === "products") return item.store_name ?? "";
			if (type === "stores") return item.description ?? "متجر";
			if (type === "categories") return item.parent_name ?? "تصنيف";
			return "علامة تجارية";
		}
		const totalCount = computed(() => {
			if (!grouped.value) return items.value.length;
			const groups = grouped.value;
			return groups.products.count + groups.stores.count + groups.categories.count + groups.brands.count;
		});
		const paginationMeta = computed(() => {
			if (activeType.value === "all" || !envelope.value) return null;
			return envelope.value.meta?.pagination ?? null;
		});
		const errorCode = computed(() => mapFetchError(error.value).code);
		const errorMessage = computed(() => mapFetchError(error.value).message);
		let lastTrackedQuery = "";
		watch(envelope, (value) => {
			if (pending.value || value === null || !q.value || lastTrackedQuery === q.value) return;
			lastTrackedQuery = q.value;
			({ q: q.value });
			if (activeType.value !== "all") activeType.value;
		});
		useSeoMeta$1({
			title: () => q.value ? `بحث: ${q.value} — شبكني` : "البحث — شبكني",
			description: () => `نتائج البحث عن «${q.value}» على منصة شبكني.`,
			robots: "noindex, follow"
		});
		const siteUrl = useRuntimeConfig().public.siteUrl;
		useHead$1({ link: () => [{
			rel: "canonical",
			href: absoluteUrl("/search", siteUrl)
		}] });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_NuxtLink = NuxtLink;
			const _component_SectionHeading = SectionHeading_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseSelect = BaseSelect_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-search" }, _attrs))} data-v-166a65df><section class="search-hero shk-hero" data-v-166a65df><div class="search-hero-inner shk-hero-inner" data-v-166a65df><div class="search-hero-content" data-aos="fade-down" data-aos-duration="800" data-v-166a65df><div class="search-hero-badge mb-4" data-v-166a65df>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-magnify",
				size: "15",
				class: "me-1"
			}, null, _parent));
			_push(` نتائج البحث عبر شبكني </div><h1 class="search-hero-title mb-3" data-v-166a65df>نتائج البحث عن «${ssrInterpolate(unref(q))}»</h1><p class="search-hero-sub mb-6" data-v-166a65df>`);
			if (unref(pending)) _push(`<!--[-->جارٍ البحث...<!--]-->`);
			else if (unref(error)) _push(`<!--[-->${ssrInterpolate(unref(errorMessage))}<!--]-->`);
			else if (unref(totalCount) === 0) _push(`<!--[-->لم نعثر على ما يطابق بحثك — جرّب كلمات أخرى أو أقل تحديدًا.<!--]-->`);
			else _push(`<!--[-->عثرنا على <strong class="search-hero-strong" data-v-166a65df>${ssrInterpolate(unref(totalCount))}</strong> نتيجة موزعة على الأقسام التالية<!--]-->`);
			_push(`</p><div class="search-refine d-flex flex-wrap ga-2" data-v-166a65df>`);
			_push(ssrRenderComponent(_component_BaseTextField, {
				modelValue: unref(localQuery),
				"onUpdate:modelValue": ($event) => isRef(localQuery) ? localQuery.value = $event : null,
				placeholder: "حسّن بحثك بكلمات أخرى...",
				"prepend-inner-icon": "mdi-magnify",
				variant: "solo",
				density: "comfortable",
				"hide-details": "",
				class: "search-refine-field",
				onKeyup: goSearch
			}, null, _parent));
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "بحث",
				color: "accent",
				"min-height": "48",
				class: "search-submit-btn",
				onClick: goSearch
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-magnify",
							size: "18",
							class: "me-1"
						}, null, _parent, _scopeId));
						_push(` بحث `);
					} else return [createVNode(VIcon, {
						icon: "mdi-magnify",
						size: "18",
						class: "me-1"
					}), createTextVNode(" بحث ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div></section>`);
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
						else if (unref(error)) _push(ssrRenderComponent(_component_BaseErrorState, {
							code: unref(errorCode),
							title: "تعذّرت عملية البحث",
							description: unref(errorMessage),
							onRetry: unref(refresh)
						}, null, _parent, _scopeId));
						else if (unref(totalCount) === 0) _push(ssrRenderComponent(_component_BaseEmptyState, {
							icon: "mdi-magnify-close",
							title: "لا توجد نتائج",
							text: "لم نعثر على ما يطابق بحثك. جرّب كلمات مختلفة أو أقل تحديدًا."
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_NuxtLink, { to: "/products" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(_component_BaseButton, {
											label: "تصفّح كل المنتجات",
											variant: "outline"
										}, null, _parent, _scopeId));
										else return [createVNode(_component_BaseButton, {
											label: "تصفّح كل المنتجات",
											variant: "outline"
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_NuxtLink, { to: "/products" }, {
									default: withCtx(() => [createVNode(_component_BaseButton, {
										label: "تصفّح كل المنتجات",
										variant: "outline"
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						else {
							_push(`<!--[--><div class="search-tabs mb-6" data-aos="fade-down" data-v-166a65df${_scopeId}><!--[-->`);
							ssrRenderList(tabs, (tab) => {
								_push(ssrRenderComponent(_component_BaseButton, {
									key: tab.key,
									label: `${tab.label} (${countFor(tab.key)})`,
									variant: tab.key === unref(activeType) ? "soft" : "ghost",
									size: "small",
									color: "primary",
									class: ["search-tab", tab.key === unref(activeType) && "search-tab--active"],
									onClick: ($event) => activeType.value = tab.key
								}, null, _parent, _scopeId));
							});
							_push(`<!--]--></div>`);
							if (unref(activeType) === "all") {
								_push(`<div class="d-flex flex-column ga-10" data-v-166a65df${_scopeId}><!--[-->`);
								ssrRenderList(unref(groupedSections), (group, groupIndex) => {
									_push(`<section class="search-group" data-aos="fade-up"${ssrRenderAttr("data-aos-delay", groupIndex % 6 * 100)} data-v-166a65df${_scopeId}>`);
									_push(ssrRenderComponent(_component_SectionHeading, { title: group.title }, null, _parent, _scopeId));
									_push(ssrRenderComponent(VRow, { class: "gy-4" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<!--[-->`);
												ssrRenderList(group.items, (item, index) => {
													_push(ssrRenderComponent(VCol, {
														key: item.id,
														cols: "12",
														sm: "6",
														md: "4",
														lg: "3",
														"data-aos": "fade-up",
														"data-aos-delay": index % 8 * 100
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(_component_BaseCard, {
																hoverable: "",
																class: "h-100"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(_component_NuxtLink, {
																		to: group.target(item),
																		class: "d-block text-decoration-none h-100"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				_push(`<div class="result-card-body" data-v-166a65df${_scopeId}><div class="${ssrRenderClass([`result-icon--${group.key}`, "result-icon"])}" data-v-166a65df${_scopeId}>`);
																				_push(ssrRenderComponent(VIcon, {
																					icon: group.icon,
																					size: "22"
																				}, null, _parent, _scopeId));
																				_push(`</div><div class="result-meta" data-v-166a65df${_scopeId}><div class="result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" data-v-166a65df${_scopeId}>${ssrInterpolate(item.name)}</div><div class="result-sub text-caption text-slate-600" data-v-166a65df${_scopeId}>${ssrInterpolate(group.subtitle(item))}</div>`);
																				if (group.key === "products" && item.price != null) _push(`<div class="result-price" data-v-166a65df${_scopeId}>${ssrInterpolate(unref(displayPrice)(item.price, item.currency ?? "KWD"))}</div>`);
																				else _push(`<!---->`);
																				_push(`</div>`);
																				_push(ssrRenderComponent(VIcon, {
																					icon: "mdi-chevron-left",
																					size: "18",
																					class: "result-arrow"
																				}, null, _parent, _scopeId));
																				_push(`</div>`);
																			} else return [createVNode("div", { class: "result-card-body" }, [
																				createVNode("div", { class: ["result-icon", `result-icon--${group.key}`] }, [createVNode(VIcon, {
																					icon: group.icon,
																					size: "22"
																				}, null, 8, ["icon"])], 2),
																				createVNode("div", { class: "result-meta" }, [
																					createVNode("div", { class: "result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" }, toDisplayString(item.name), 1),
																					createVNode("div", { class: "result-sub text-caption text-slate-600" }, toDisplayString(group.subtitle(item)), 1),
																					group.key === "products" && item.price != null ? (openBlock(), createBlock("div", {
																						key: 0,
																						class: "result-price"
																					}, toDisplayString(unref(displayPrice)(item.price, item.currency ?? "KWD")), 1)) : createCommentVNode("", true)
																				]),
																				createVNode(VIcon, {
																					icon: "mdi-chevron-left",
																					size: "18",
																					class: "result-arrow"
																				})
																			])];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else return [createVNode(_component_NuxtLink, {
																		to: group.target(item),
																		class: "d-block text-decoration-none h-100"
																	}, {
																		default: withCtx(() => [createVNode("div", { class: "result-card-body" }, [
																			createVNode("div", { class: ["result-icon", `result-icon--${group.key}`] }, [createVNode(VIcon, {
																				icon: group.icon,
																				size: "22"
																			}, null, 8, ["icon"])], 2),
																			createVNode("div", { class: "result-meta" }, [
																				createVNode("div", { class: "result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" }, toDisplayString(item.name), 1),
																				createVNode("div", { class: "result-sub text-caption text-slate-600" }, toDisplayString(group.subtitle(item)), 1),
																				group.key === "products" && item.price != null ? (openBlock(), createBlock("div", {
																					key: 0,
																					class: "result-price"
																				}, toDisplayString(unref(displayPrice)(item.price, item.currency ?? "KWD")), 1)) : createCommentVNode("", true)
																			]),
																			createVNode(VIcon, {
																				icon: "mdi-chevron-left",
																				size: "18",
																				class: "result-arrow"
																			})
																		])]),
																		_: 2
																	}, 1032, ["to"])];
																}),
																_: 2
															}, _parent, _scopeId));
															else return [createVNode(_component_BaseCard, {
																hoverable: "",
																class: "h-100"
															}, {
																default: withCtx(() => [createVNode(_component_NuxtLink, {
																	to: group.target(item),
																	class: "d-block text-decoration-none h-100"
																}, {
																	default: withCtx(() => [createVNode("div", { class: "result-card-body" }, [
																		createVNode("div", { class: ["result-icon", `result-icon--${group.key}`] }, [createVNode(VIcon, {
																			icon: group.icon,
																			size: "22"
																		}, null, 8, ["icon"])], 2),
																		createVNode("div", { class: "result-meta" }, [
																			createVNode("div", { class: "result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" }, toDisplayString(item.name), 1),
																			createVNode("div", { class: "result-sub text-caption text-slate-600" }, toDisplayString(group.subtitle(item)), 1),
																			group.key === "products" && item.price != null ? (openBlock(), createBlock("div", {
																				key: 0,
																				class: "result-price"
																			}, toDisplayString(unref(displayPrice)(item.price, item.currency ?? "KWD")), 1)) : createCommentVNode("", true)
																		]),
																		createVNode(VIcon, {
																			icon: "mdi-chevron-left",
																			size: "18",
																			class: "result-arrow"
																		})
																	])]),
																	_: 2
																}, 1032, ["to"])]),
																_: 2
															}, 1024)];
														}),
														_: 2
													}, _parent, _scopeId));
												});
												_push(`<!--]-->`);
											} else return [(openBlock(true), createBlock(Fragment, null, renderList(group.items, (item, index) => {
												return openBlock(), createBlock(VCol, {
													key: item.id,
													cols: "12",
													sm: "6",
													md: "4",
													lg: "3",
													"data-aos": "fade-up",
													"data-aos-delay": index % 8 * 100
												}, {
													default: withCtx(() => [createVNode(_component_BaseCard, {
														hoverable: "",
														class: "h-100"
													}, {
														default: withCtx(() => [createVNode(_component_NuxtLink, {
															to: group.target(item),
															class: "d-block text-decoration-none h-100"
														}, {
															default: withCtx(() => [createVNode("div", { class: "result-card-body" }, [
																createVNode("div", { class: ["result-icon", `result-icon--${group.key}`] }, [createVNode(VIcon, {
																	icon: group.icon,
																	size: "22"
																}, null, 8, ["icon"])], 2),
																createVNode("div", { class: "result-meta" }, [
																	createVNode("div", { class: "result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" }, toDisplayString(item.name), 1),
																	createVNode("div", { class: "result-sub text-caption text-slate-600" }, toDisplayString(group.subtitle(item)), 1),
																	group.key === "products" && item.price != null ? (openBlock(), createBlock("div", {
																		key: 0,
																		class: "result-price"
																	}, toDisplayString(unref(displayPrice)(item.price, item.currency ?? "KWD")), 1)) : createCommentVNode("", true)
																]),
																createVNode(VIcon, {
																	icon: "mdi-chevron-left",
																	size: "18",
																	class: "result-arrow"
																})
															])]),
															_: 2
														}, 1032, ["to"])]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1032, ["data-aos-delay"]);
											}), 128))];
										}),
										_: 2
									}, _parent, _scopeId));
									if (group.count > group.items.length) {
										_push(`<div class="mt-3 text-end" data-v-166a65df${_scopeId}>`);
										_push(ssrRenderComponent(_component_NuxtLink, {
											to: `/search?q=${encodeURIComponent(unref(q))}&type=${group.key}`,
											class: "result-view-all"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(` عرض كل الـ ${ssrInterpolate(group.count)} — ${ssrInterpolate(group.title)} `);
													_push(ssrRenderComponent(VIcon, {
														icon: "mdi-arrow-left",
														size: "16"
													}, null, _parent, _scopeId));
												} else return [createTextVNode(" عرض كل الـ " + toDisplayString(group.count) + " — " + toDisplayString(group.title) + " ", 1), createVNode(VIcon, {
													icon: "mdi-arrow-left",
													size: "16"
												})];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div>`);
									} else _push(`<!---->`);
									_push(`</section>`);
								});
								_push(`<!--]--></div>`);
							} else {
								_push(`<!--[--><div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-5" data-aos="fade-down" data-v-166a65df${_scopeId}><div class="text-body-2 text-slate-600" data-v-166a65df${_scopeId}> عرض <strong class="text-ink" data-v-166a65df${_scopeId}>${ssrInterpolate(unref(activeItems).length)}</strong> من <strong class="text-ink" data-v-166a65df${_scopeId}>${ssrInterpolate(countFor(unref(activeType)))}</strong> نتيجة </div>`);
								if (unref(activeType) === "products") _push(ssrRenderComponent(_component_BaseSelect, {
									modelValue: unref(sort),
									"onUpdate:modelValue": ($event) => isRef(sort) ? sort.value = $event : null,
									items: searchSortOptions,
									"item-title": "label",
									"item-value": "value",
									variant: "outlined",
									density: "compact",
									"hide-details": "",
									style: { maxWidth: "220px" }
								}, null, _parent, _scopeId));
								else _push(`<!---->`);
								_push(`</div>`);
								if (unref(activeItems).length) _push(ssrRenderComponent(VRow, { class: "ga-4" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<!--[-->`);
											ssrRenderList(unref(activeItems), (item, index) => {
												_push(ssrRenderComponent(VCol, {
													key: item.id,
													cols: "12",
													sm: "6",
													md: "4",
													lg: "3",
													"data-aos": "fade-up",
													"data-aos-delay": index % 12 * 100
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseCard, {
															hoverable: "",
															class: "h-100"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(_component_NuxtLink, {
																	to: targetFor(unref(activeType), item),
																	class: "d-block text-decoration-none h-100"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) {
																			_push(`<div class="result-card-body" data-v-166a65df${_scopeId}><div class="${ssrRenderClass([`result-icon--${unref(activeType)}`, "result-icon"])}" data-v-166a65df${_scopeId}>`);
																			_push(ssrRenderComponent(VIcon, {
																				icon: iconFor(unref(activeType)),
																				size: "22"
																			}, null, _parent, _scopeId));
																			_push(`</div><div class="result-meta" data-v-166a65df${_scopeId}><div class="result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" data-v-166a65df${_scopeId}>${ssrInterpolate(item.name)}</div><div class="result-sub text-caption text-slate-600 text-truncate" data-v-166a65df${_scopeId}>${ssrInterpolate(subtitleFor(unref(activeType), item))}</div>`);
																			if (unref(activeType) === "products" && item.price != null) _push(`<div class="result-price" data-v-166a65df${_scopeId}>${ssrInterpolate(unref(displayPrice)(item.price, item.currency ?? "KWD"))}</div>`);
																			else _push(`<!---->`);
																			_push(`</div>`);
																			_push(ssrRenderComponent(VIcon, {
																				icon: "mdi-chevron-left",
																				size: "18",
																				class: "result-arrow"
																			}, null, _parent, _scopeId));
																			_push(`</div>`);
																		} else return [createVNode("div", { class: "result-card-body" }, [
																			createVNode("div", { class: ["result-icon", `result-icon--${unref(activeType)}`] }, [createVNode(VIcon, {
																				icon: iconFor(unref(activeType)),
																				size: "22"
																			}, null, 8, ["icon"])], 2),
																			createVNode("div", { class: "result-meta" }, [
																				createVNode("div", { class: "result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" }, toDisplayString(item.name), 1),
																				createVNode("div", { class: "result-sub text-caption text-slate-600 text-truncate" }, toDisplayString(subtitleFor(unref(activeType), item)), 1),
																				unref(activeType) === "products" && item.price != null ? (openBlock(), createBlock("div", {
																					key: 0,
																					class: "result-price"
																				}, toDisplayString(unref(displayPrice)(item.price, item.currency ?? "KWD")), 1)) : createCommentVNode("", true)
																			]),
																			createVNode(VIcon, {
																				icon: "mdi-chevron-left",
																				size: "18",
																				class: "result-arrow"
																			})
																		])];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(_component_NuxtLink, {
																	to: targetFor(unref(activeType), item),
																	class: "d-block text-decoration-none h-100"
																}, {
																	default: withCtx(() => [createVNode("div", { class: "result-card-body" }, [
																		createVNode("div", { class: ["result-icon", `result-icon--${unref(activeType)}`] }, [createVNode(VIcon, {
																			icon: iconFor(unref(activeType)),
																			size: "22"
																		}, null, 8, ["icon"])], 2),
																		createVNode("div", { class: "result-meta" }, [
																			createVNode("div", { class: "result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" }, toDisplayString(item.name), 1),
																			createVNode("div", { class: "result-sub text-caption text-slate-600 text-truncate" }, toDisplayString(subtitleFor(unref(activeType), item)), 1),
																			unref(activeType) === "products" && item.price != null ? (openBlock(), createBlock("div", {
																				key: 0,
																				class: "result-price"
																			}, toDisplayString(unref(displayPrice)(item.price, item.currency ?? "KWD")), 1)) : createCommentVNode("", true)
																		]),
																		createVNode(VIcon, {
																			icon: "mdi-chevron-left",
																			size: "18",
																			class: "result-arrow"
																		})
																	])]),
																	_: 2
																}, 1032, ["to"])];
															}),
															_: 2
														}, _parent, _scopeId));
														else return [createVNode(_component_BaseCard, {
															hoverable: "",
															class: "h-100"
														}, {
															default: withCtx(() => [createVNode(_component_NuxtLink, {
																to: targetFor(unref(activeType), item),
																class: "d-block text-decoration-none h-100"
															}, {
																default: withCtx(() => [createVNode("div", { class: "result-card-body" }, [
																	createVNode("div", { class: ["result-icon", `result-icon--${unref(activeType)}`] }, [createVNode(VIcon, {
																		icon: iconFor(unref(activeType)),
																		size: "22"
																	}, null, 8, ["icon"])], 2),
																	createVNode("div", { class: "result-meta" }, [
																		createVNode("div", { class: "result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" }, toDisplayString(item.name), 1),
																		createVNode("div", { class: "result-sub text-caption text-slate-600 text-truncate" }, toDisplayString(subtitleFor(unref(activeType), item)), 1),
																		unref(activeType) === "products" && item.price != null ? (openBlock(), createBlock("div", {
																			key: 0,
																			class: "result-price"
																		}, toDisplayString(unref(displayPrice)(item.price, item.currency ?? "KWD")), 1)) : createCommentVNode("", true)
																	]),
																	createVNode(VIcon, {
																		icon: "mdi-chevron-left",
																		size: "18",
																		class: "result-arrow"
																	})
																])]),
																_: 2
															}, 1032, ["to"])]),
															_: 2
														}, 1024)];
													}),
													_: 2
												}, _parent, _scopeId));
											});
											_push(`<!--]-->`);
										} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(activeItems), (item, index) => {
											return openBlock(), createBlock(VCol, {
												key: item.id,
												cols: "12",
												sm: "6",
												md: "4",
												lg: "3",
												"data-aos": "fade-up",
												"data-aos-delay": index % 12 * 100
											}, {
												default: withCtx(() => [createVNode(_component_BaseCard, {
													hoverable: "",
													class: "h-100"
												}, {
													default: withCtx(() => [createVNode(_component_NuxtLink, {
														to: targetFor(unref(activeType), item),
														class: "d-block text-decoration-none h-100"
													}, {
														default: withCtx(() => [createVNode("div", { class: "result-card-body" }, [
															createVNode("div", { class: ["result-icon", `result-icon--${unref(activeType)}`] }, [createVNode(VIcon, {
																icon: iconFor(unref(activeType)),
																size: "22"
															}, null, 8, ["icon"])], 2),
															createVNode("div", { class: "result-meta" }, [
																createVNode("div", { class: "result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" }, toDisplayString(item.name), 1),
																createVNode("div", { class: "result-sub text-caption text-slate-600 text-truncate" }, toDisplayString(subtitleFor(unref(activeType), item)), 1),
																unref(activeType) === "products" && item.price != null ? (openBlock(), createBlock("div", {
																	key: 0,
																	class: "result-price"
																}, toDisplayString(unref(displayPrice)(item.price, item.currency ?? "KWD")), 1)) : createCommentVNode("", true)
															]),
															createVNode(VIcon, {
																icon: "mdi-chevron-left",
																size: "18",
																class: "result-arrow"
															})
														])]),
														_: 2
													}, 1032, ["to"])]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1032, ["data-aos-delay"]);
										}), 128))];
									}),
									_: 1
								}, _parent, _scopeId));
								else _push(ssrRenderComponent(_component_BaseEmptyState, {
									icon: "mdi-magnify-close",
									title: "لا توجد نتائج من هذا النوع",
									text: ""
								}, null, _parent, _scopeId));
								if (unref(paginationMeta) && unref(paginationMeta).last_page > 1) {
									_push(`<div class="d-flex justify-center mt-8" data-v-166a65df${_scopeId}>`);
									_push(ssrRenderComponent(VPagination, {
										modelValue: unref(page),
										"onUpdate:modelValue": ($event) => isRef(page) ? page.value = $event : null,
										length: unref(paginationMeta).last_page,
										"total-visible": 5,
										color: "accent"
									}, null, _parent, _scopeId));
									_push(`</div>`);
								} else _push(`<!---->`);
								_push(`<!--]-->`);
							}
							_push(`<!--]-->`);
						}
					} else return [unref(pending) ? (openBlock(), createBlock(_component_BaseSkeleton, {
						key: 0,
						type: "article",
						lines: 6
					})) : unref(error) ? (openBlock(), createBlock(_component_BaseErrorState, {
						key: 1,
						code: unref(errorCode),
						title: "تعذّرت عملية البحث",
						description: unref(errorMessage),
						onRetry: unref(refresh)
					}, null, 8, [
						"code",
						"description",
						"onRetry"
					])) : unref(totalCount) === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
						key: 2,
						icon: "mdi-magnify-close",
						title: "لا توجد نتائج",
						text: "لم نعثر على ما يطابق بحثك. جرّب كلمات مختلفة أو أقل تحديدًا."
					}, {
						default: withCtx(() => [createVNode(_component_NuxtLink, { to: "/products" }, {
							default: withCtx(() => [createVNode(_component_BaseButton, {
								label: "تصفّح كل المنتجات",
								variant: "outline"
							})]),
							_: 1
						})]),
						_: 1
					})) : (openBlock(), createBlock(Fragment, { key: 3 }, [createVNode("div", {
						class: "search-tabs mb-6",
						"data-aos": "fade-down"
					}, [(openBlock(), createBlock(Fragment, null, renderList(tabs, (tab) => {
						return createVNode(_component_BaseButton, {
							key: tab.key,
							label: `${tab.label} (${countFor(tab.key)})`,
							variant: tab.key === unref(activeType) ? "soft" : "ghost",
							size: "small",
							color: "primary",
							class: ["search-tab", tab.key === unref(activeType) && "search-tab--active"],
							onClick: ($event) => activeType.value = tab.key
						}, null, 8, [
							"label",
							"variant",
							"class",
							"onClick"
						]);
					}), 64))]), unref(activeType) === "all" ? (openBlock(), createBlock("div", {
						key: 0,
						class: "d-flex flex-column ga-10"
					}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(groupedSections), (group, groupIndex) => {
						return openBlock(), createBlock("section", {
							key: group.key,
							class: "search-group",
							"data-aos": "fade-up",
							"data-aos-delay": groupIndex % 6 * 100
						}, [
							createVNode(_component_SectionHeading, { title: group.title }, null, 8, ["title"]),
							createVNode(VRow, { class: "gy-4" }, {
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(group.items, (item, index) => {
									return openBlock(), createBlock(VCol, {
										key: item.id,
										cols: "12",
										sm: "6",
										md: "4",
										lg: "3",
										"data-aos": "fade-up",
										"data-aos-delay": index % 8 * 100
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, {
											hoverable: "",
											class: "h-100"
										}, {
											default: withCtx(() => [createVNode(_component_NuxtLink, {
												to: group.target(item),
												class: "d-block text-decoration-none h-100"
											}, {
												default: withCtx(() => [createVNode("div", { class: "result-card-body" }, [
													createVNode("div", { class: ["result-icon", `result-icon--${group.key}`] }, [createVNode(VIcon, {
														icon: group.icon,
														size: "22"
													}, null, 8, ["icon"])], 2),
													createVNode("div", { class: "result-meta" }, [
														createVNode("div", { class: "result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" }, toDisplayString(item.name), 1),
														createVNode("div", { class: "result-sub text-caption text-slate-600" }, toDisplayString(group.subtitle(item)), 1),
														group.key === "products" && item.price != null ? (openBlock(), createBlock("div", {
															key: 0,
															class: "result-price"
														}, toDisplayString(unref(displayPrice)(item.price, item.currency ?? "KWD")), 1)) : createCommentVNode("", true)
													]),
													createVNode(VIcon, {
														icon: "mdi-chevron-left",
														size: "18",
														class: "result-arrow"
													})
												])]),
												_: 2
											}, 1032, ["to"])]),
											_: 2
										}, 1024)]),
										_: 2
									}, 1032, ["data-aos-delay"]);
								}), 128))]),
								_: 2
							}, 1024),
							group.count > group.items.length ? (openBlock(), createBlock("div", {
								key: 0,
								class: "mt-3 text-end"
							}, [createVNode(_component_NuxtLink, {
								to: `/search?q=${encodeURIComponent(unref(q))}&type=${group.key}`,
								class: "result-view-all"
							}, {
								default: withCtx(() => [createTextVNode(" عرض كل الـ " + toDisplayString(group.count) + " — " + toDisplayString(group.title) + " ", 1), createVNode(VIcon, {
									icon: "mdi-arrow-left",
									size: "16"
								})]),
								_: 2
							}, 1032, ["to"])])) : createCommentVNode("", true)
						], 8, ["data-aos-delay"]);
					}), 128))])) : (openBlock(), createBlock(Fragment, { key: 1 }, [
						createVNode("div", {
							class: "d-flex align-center justify-space-between flex-wrap ga-3 mb-5",
							"data-aos": "fade-down"
						}, [createVNode("div", { class: "text-body-2 text-slate-600" }, [
							createTextVNode(" عرض "),
							createVNode("strong", { class: "text-ink" }, toDisplayString(unref(activeItems).length), 1),
							createTextVNode(" من "),
							createVNode("strong", { class: "text-ink" }, toDisplayString(countFor(unref(activeType))), 1),
							createTextVNode(" نتيجة ")
						]), unref(activeType) === "products" ? (openBlock(), createBlock(_component_BaseSelect, {
							key: 0,
							modelValue: unref(sort),
							"onUpdate:modelValue": ($event) => isRef(sort) ? sort.value = $event : null,
							items: searchSortOptions,
							"item-title": "label",
							"item-value": "value",
							variant: "outlined",
							density: "compact",
							"hide-details": "",
							style: { maxWidth: "220px" }
						}, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true)]),
						unref(activeItems).length ? (openBlock(), createBlock(VRow, {
							key: 0,
							class: "ga-4"
						}, {
							default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(activeItems), (item, index) => {
								return openBlock(), createBlock(VCol, {
									key: item.id,
									cols: "12",
									sm: "6",
									md: "4",
									lg: "3",
									"data-aos": "fade-up",
									"data-aos-delay": index % 12 * 100
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, {
										hoverable: "",
										class: "h-100"
									}, {
										default: withCtx(() => [createVNode(_component_NuxtLink, {
											to: targetFor(unref(activeType), item),
											class: "d-block text-decoration-none h-100"
										}, {
											default: withCtx(() => [createVNode("div", { class: "result-card-body" }, [
												createVNode("div", { class: ["result-icon", `result-icon--${unref(activeType)}`] }, [createVNode(VIcon, {
													icon: iconFor(unref(activeType)),
													size: "22"
												}, null, 8, ["icon"])], 2),
												createVNode("div", { class: "result-meta" }, [
													createVNode("div", { class: "result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate" }, toDisplayString(item.name), 1),
													createVNode("div", { class: "result-sub text-caption text-slate-600 text-truncate" }, toDisplayString(subtitleFor(unref(activeType), item)), 1),
													unref(activeType) === "products" && item.price != null ? (openBlock(), createBlock("div", {
														key: 0,
														class: "result-price"
													}, toDisplayString(unref(displayPrice)(item.price, item.currency ?? "KWD")), 1)) : createCommentVNode("", true)
												]),
												createVNode(VIcon, {
													icon: "mdi-chevron-left",
													size: "18",
													class: "result-arrow"
												})
											])]),
											_: 2
										}, 1032, ["to"])]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1032, ["data-aos-delay"]);
							}), 128))]),
							_: 1
						})) : (openBlock(), createBlock(_component_BaseEmptyState, {
							key: 1,
							icon: "mdi-magnify-close",
							title: "لا توجد نتائج من هذا النوع",
							text: ""
						})),
						unref(paginationMeta) && unref(paginationMeta).last_page > 1 ? (openBlock(), createBlock("div", {
							key: 2,
							class: "d-flex justify-center mt-8"
						}, [createVNode(VPagination, {
							modelValue: unref(page),
							"onUpdate:modelValue": ($event) => isRef(page) ? page.value = $event : null,
							length: unref(paginationMeta).last_page,
							"total-visible": 5,
							color: "accent"
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"length"
						])])) : createCommentVNode("", true)
					], 64))], 64))];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/search.vue
var _sfc_setup = search_vue_vue_type_script_setup_true_lang_default.setup;
search_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/search.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var search_default = /*#__PURE__*/ _plugin_vue_export_helper_default(search_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-166a65df"]]);

export { search_default as default };
//# sourceMappingURL=search-D8TiqlIY.mjs.map
