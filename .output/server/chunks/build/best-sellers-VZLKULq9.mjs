import { a as useRoute, b as useRouter, aG as useAsyncData } from '../virtual/entry.mjs';
import { a as api } from './http-CY3k4che.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { P as ProductCard_default } from './ProductCard-w1GhFn5U.mjs';
import { defineComponent, ref, withAsyncContext, computed, watch, mergeProps, withCtx, unref, createVNode, openBlock, createBlock, Fragment, renderList, isRef, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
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
import './dimensions-BH5nq_OX.mjs';
import './density-DwNrJ-q5.mjs';
import './ripple-CvOu6p4v.mjs';
import './intersect-CAzPcS77.mjs';
import './reveal-CFjm-CMq.mjs';
import './VBadge-D78xtx_J.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './BaseButton-D2kebudy.mjs';
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './auth-xTqoD1xO.mjs';
import './useAssetUrl-DW7v3Q9x.mjs';
import './seo-BCZKG3QB.mjs';
import './money-CQVfVBzK.mjs';

//#region app/pages/best-sellers.vue?vue&type=script&setup=true&lang.ts
var best_sellers_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "best-sellers",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const router = useRouter();
		const page = ref(Number(route.query.page) || 1);
		const { data, pending, refresh } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("best-sellers", async () => {
			const params = new URLSearchParams({
				sort: "best-sellers",
				page: String(page.value),
				per_page: "12"
			});
			const res = await api(`/api/v1/products?${params.toString()}`);
			return {
				products: res.data,
				total: res.meta?.pagination?.total ?? res.data.length,
				meta: res.meta?.pagination ?? null
			};
		}, { lazy: true })), __temp = await __temp, __restore(), __temp);
		const products = computed(() => data.value?.products ?? []);
		const meta = computed(() => data.value?.meta ?? null);
		watch(page, (value) => {
			router.replace({ query: {
				...route.query,
				page: String(value)
			} });
			refresh();
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_ProductCard = ProductCard_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-page" }, _attrs))}>`);
			_push(ssrRenderComponent(VContainer, {
				"max-width": "var(--shk-container-max-width)",
				class: "py-8"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="d-flex align-center gap-2 mb-6" data-aos="fade-down" data-aos-duration="800"${_scopeId}><div class="store-section-bar"${_scopeId}></div><h1 class="text-h5 font-weight-bold text-ink"${_scopeId}>الأكثر مبيعًا</h1></div>`);
						if (unref(pending)) {
							_push(`<div class="py-8"${_scopeId}>`);
							_push(ssrRenderComponent(VRow, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<!--[-->`);
										ssrRenderList(8, (i) => {
											_push(ssrRenderComponent(VCol, {
												key: i,
												cols: "6",
												sm: "4",
												md: "3",
												lg: "2"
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
									} else return [(openBlock(), createBlock(Fragment, null, renderList(8, (i) => {
										return createVNode(VCol, {
											key: i,
											cols: "6",
											sm: "4",
											md: "3",
											lg: "2"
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
							}, _parent, _scopeId));
							_push(`</div>`);
						} else if (unref(products).length === 0) _push(ssrRenderComponent(_component_BaseEmptyState, {
							icon: "mdi-chart-line-variant",
							title: "لا توجد مبيعات حتى الآن"
						}, null, _parent, _scopeId));
						else {
							_push(`<!--[-->`);
							_push(ssrRenderComponent(VRow, { class: "products-grid" }, {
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
												class: "pa-3",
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
											class: "pa-3",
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
								_push(`<div class="d-flex justify-center mt-8"${_scopeId}>`);
								_push(ssrRenderComponent(VPagination, {
									modelValue: unref(page),
									"onUpdate:modelValue": ($event) => isRef(page) ? page.value = $event : null,
									length: unref(meta).last_page,
									"total-visible": 5,
									color: "accent"
								}, null, _parent, _scopeId));
								_push(`</div>`);
							} else _push(`<!---->`);
							_push(`<!--]-->`);
						}
					} else return [createVNode("div", {
						class: "d-flex align-center gap-2 mb-6",
						"data-aos": "fade-down",
						"data-aos-duration": "800"
					}, [createVNode("div", { class: "store-section-bar" }), createVNode("h1", { class: "text-h5 font-weight-bold text-ink" }, "الأكثر مبيعًا")]), unref(pending) ? (openBlock(), createBlock("div", {
						key: 0,
						class: "py-8"
					}, [createVNode(VRow, null, {
						default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(8, (i) => {
							return createVNode(VCol, {
								key: i,
								cols: "6",
								sm: "4",
								md: "3",
								lg: "2"
							}, {
								default: withCtx(() => [createVNode(_component_BaseSkeleton, {
									type: "card",
									lines: 3
								})]),
								_: 1
							});
						}), 64))]),
						_: 1
					})])) : unref(products).length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
						key: 1,
						icon: "mdi-chart-line-variant",
						title: "لا توجد مبيعات حتى الآن"
					})) : (openBlock(), createBlock(Fragment, { key: 2 }, [createVNode(VRow, { class: "products-grid" }, {
						default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(products), (product, index) => {
							return openBlock(), createBlock(VCol, {
								key: product.public_id,
								cols: "6",
								sm: "6",
								md: "4",
								lg: "3",
								class: "pa-3",
								"data-aos": "fade-up",
								"data-aos-delay": index % 12 * 100
							}, {
								default: withCtx(() => [createVNode(_component_ProductCard, { product }, null, 8, ["product"])]),
								_: 2
							}, 1032, ["data-aos-delay"]);
						}), 128))]),
						_: 1
					}), unref(meta) && unref(meta).last_page > 1 ? (openBlock(), createBlock("div", {
						key: 0,
						class: "d-flex justify-center mt-8"
					}, [createVNode(VPagination, {
						modelValue: unref(page),
						"onUpdate:modelValue": ($event) => isRef(page) ? page.value = $event : null,
						length: unref(meta).last_page,
						"total-visible": 5,
						color: "accent"
					}, null, 8, [
						"modelValue",
						"onUpdate:modelValue",
						"length"
					])])) : createCommentVNode("", true)], 64))];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/best-sellers.vue
var _sfc_setup = best_sellers_vue_vue_type_script_setup_true_lang_default.setup;
best_sellers_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/best-sellers.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var best_sellers_default = best_sellers_vue_vue_type_script_setup_true_lang_default;

export { best_sellers_default as default };
//# sourceMappingURL=best-sellers-VZLKULq9.mjs.map
