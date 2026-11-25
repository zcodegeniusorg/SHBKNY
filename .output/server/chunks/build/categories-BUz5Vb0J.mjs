import { aG as useAsyncData, A as useRuntimeConfig, aF as useSeoMeta$1, u as useHead$1, N as NuxtLink } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { c as absoluteUrl } from './seo-BCZKG3QB.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { defineComponent, withAsyncContext, computed, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, toDisplayString, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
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
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';

//#region app/pages/categories/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { data: tree, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("catalog-tree", async () => {
			return (await api("/api/v1/categories")).data;
		}, { lazy: true })), __temp = await __temp, __restore(), __temp);
		const errorCode = computed(() => mapFetchError(error.value).code);
		const errorMessage = computed(() => mapFetchError(error.value).message);
		const safeTree = computed(() => tree.value ?? []);
		const groupedTree = computed(() => safeTree.value.map((category) => ({
			category,
			children: category.children ?? []
		})));
		const topCount = computed(() => safeTree.value.length);
		const childCount = computed(() => safeTree.value.reduce((acc, category) => acc + (category.children?.length ?? 0), 0));
		const siteUrl = useRuntimeConfig().public.siteUrl;
		useSeoMeta$1({
			title: "تصنيفات التسوّق — شبكني",
			description: "تصفّح كل تصنيفات التسوّق المتوفرة على منصة شبكني.",
			ogTitle: "تصنيفات التسوّق — شبكني",
			ogDescription: "تصفّح كل تصنيفات التسوّق المتوفرة على منصة شبكني.",
			ogType: "website"
		});
		useHead$1({ link: () => [{
			rel: "canonical",
			href: absoluteUrl("/categories", siteUrl)
		}] });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseButton = BaseButton_default;
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-categories" }, _attrs))} data-v-718288fe><section class="categories-hero shk-hero" data-v-718288fe><div class="categories-hero-inner shk-hero-inner" data-v-718288fe><div class="categories-hero-content" data-aos="fade-down" data-aos-duration="800" data-v-718288fe><div class="categories-hero-badge mb-4" data-v-718288fe>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-shape-outline",
				size: "15",
				class: "me-1"
			}, null, _parent));
			_push(` كل التصنيفات </div><h1 class="categories-hero-title mb-3" data-v-718288fe>تصنيفات التسوّق</h1><p class="categories-hero-sub mb-0" data-v-718288fe> تصفّح كل التصنيفات والفرعية في شبكني — من الأشمل إلى الأكثر تخصصًا، بضغطة واحدة. </p></div><div class="categories-hero-stats d-none d-md-flex" data-aos="fade-down" data-aos-delay="150" data-aos-duration="800" data-v-718288fe><div class="category-hero-stat" data-v-718288fe><div class="stat-value" data-v-718288fe>${ssrInterpolate(unref(topCount))}</div><div class="stat-label" data-v-718288fe>تصنيف رئيسي</div></div><div class="category-hero-stat" data-v-718288fe><div class="stat-value" data-v-718288fe>${ssrInterpolate(unref(childCount))}</div><div class="stat-label" data-v-718288fe>تصنيف فرعي</div></div></div></div></section>`);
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
							title: "تعذّر تحميل التصنيفات",
							description: unref(errorMessage),
							onRetry: unref(refresh)
						}, null, _parent, _scopeId));
						else if (!unref(safeTree).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
							icon: "mdi-shape-outline",
							title: "لا توجد تصنيفات بعد",
							text: "ستظهر التصنيفات هنا بمجرد إعدادها من لوحة الإدارة."
						}, null, _parent, _scopeId));
						else {
							_push(`<div class="d-flex flex-column ga-6" data-v-718288fe${_scopeId}><!--[-->`);
							ssrRenderList(unref(groupedTree), (group, groupIndex) => {
								_push(`<section data-aos="fade-up"${ssrRenderAttr("data-aos-delay", groupIndex % 6 * 100)} data-v-718288fe${_scopeId}>`);
								_push(ssrRenderComponent(_component_BaseCard, {
									border: "",
									class: "category-group"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<div class="category-group-header pa-4" data-v-718288fe${_scopeId}><div class="d-flex align-center ga-3" data-v-718288fe${_scopeId}><div class="category-group-icon" data-v-718288fe${_scopeId}>`);
											if (group.category.image_url) _push(`<img${ssrRenderAttr("src", group.category.image_url)} alt="" class="category-thumb" loading="lazy" data-v-718288fe${_scopeId}>`);
											else _push(ssrRenderComponent(VIcon, {
												icon: group.category.icon ?? "mdi-shape-outline",
												size: "26"
											}, null, _parent, _scopeId));
											_push(`</div><div data-v-718288fe${_scopeId}><h2 class="text-h6 font-weight-bold text-on-surface mb-0" data-v-718288fe${_scopeId}>${ssrInterpolate(group.category.name)}</h2><div class="text-caption text-slate-600" data-v-718288fe${_scopeId}>${ssrInterpolate(group.children.length)} تصنيف فرعي</div></div></div>`);
											_push(ssrRenderComponent(_component_BaseButton, {
												label: "عرض الكل",
												variant: "soft",
												size: "small",
												color: "accent",
												to: `/categories/${group.category.slug}`
											}, null, _parent, _scopeId));
											_push(`</div>`);
											_push(ssrRenderComponent(VDivider, null, null, _parent, _scopeId));
											_push(`<div class="category-group-body pa-4" data-v-718288fe${_scopeId}>`);
											if (group.children.length) _push(ssrRenderComponent(VRow, { class: "gy-3" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<!--[-->`);
														ssrRenderList(group.children, (child, index) => {
															_push(ssrRenderComponent(VCol, {
																key: child.id,
																cols: "6",
																sm: "4",
																md: "3",
																lg: "2",
																"data-aos": "fade-up",
																"data-aos-delay": index % 10 * 60
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(_component_NuxtLink, {
																		to: `/categories/${child.slug}`,
																		class: "text-decoration-none"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				_push(`<div class="child-card h-100" data-v-718288fe${_scopeId}><div class="child-icon d-flex align-center justify-center mx-auto mb-2" data-v-718288fe${_scopeId}>`);
																				if (child.image_url) _push(`<img${ssrRenderAttr("src", child.image_url)} alt="" class="category-thumb" loading="lazy" data-v-718288fe${_scopeId}>`);
																				else _push(ssrRenderComponent(VIcon, {
																					icon: child.icon ?? group.category.icon ?? "mdi-shape-outline",
																					size: "20"
																				}, null, _parent, _scopeId));
																				_push(`</div><div class="text-caption font-weight-semibold text-center text-on-surface" data-v-718288fe${_scopeId}>${ssrInterpolate(child.name)}</div></div>`);
																			} else return [createVNode("div", { class: "child-card h-100" }, [createVNode("div", { class: "child-icon d-flex align-center justify-center mx-auto mb-2" }, [child.image_url ? (openBlock(), createBlock("img", {
																				key: 0,
																				src: child.image_url,
																				alt: "",
																				class: "category-thumb",
																				loading: "lazy"
																			}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
																				key: 1,
																				icon: child.icon ?? group.category.icon ?? "mdi-shape-outline",
																				size: "20"
																			}, null, 8, ["icon"]))]), createVNode("div", { class: "text-caption font-weight-semibold text-center text-on-surface" }, toDisplayString(child.name), 1)])];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else return [createVNode(_component_NuxtLink, {
																		to: `/categories/${child.slug}`,
																		class: "text-decoration-none"
																	}, {
																		default: withCtx(() => [createVNode("div", { class: "child-card h-100" }, [createVNode("div", { class: "child-icon d-flex align-center justify-center mx-auto mb-2" }, [child.image_url ? (openBlock(), createBlock("img", {
																			key: 0,
																			src: child.image_url,
																			alt: "",
																			class: "category-thumb",
																			loading: "lazy"
																		}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
																			key: 1,
																			icon: child.icon ?? group.category.icon ?? "mdi-shape-outline",
																			size: "20"
																		}, null, 8, ["icon"]))]), createVNode("div", { class: "text-caption font-weight-semibold text-center text-on-surface" }, toDisplayString(child.name), 1)])]),
																		_: 2
																	}, 1032, ["to"])];
																}),
																_: 2
															}, _parent, _scopeId));
														});
														_push(`<!--]-->`);
													} else return [(openBlock(true), createBlock(Fragment, null, renderList(group.children, (child, index) => {
														return openBlock(), createBlock(VCol, {
															key: child.id,
															cols: "6",
															sm: "4",
															md: "3",
															lg: "2",
															"data-aos": "fade-up",
															"data-aos-delay": index % 10 * 60
														}, {
															default: withCtx(() => [createVNode(_component_NuxtLink, {
																to: `/categories/${child.slug}`,
																class: "text-decoration-none"
															}, {
																default: withCtx(() => [createVNode("div", { class: "child-card h-100" }, [createVNode("div", { class: "child-icon d-flex align-center justify-center mx-auto mb-2" }, [child.image_url ? (openBlock(), createBlock("img", {
																	key: 0,
																	src: child.image_url,
																	alt: "",
																	class: "category-thumb",
																	loading: "lazy"
																}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
																	key: 1,
																	icon: child.icon ?? group.category.icon ?? "mdi-shape-outline",
																	size: "20"
																}, null, 8, ["icon"]))]), createVNode("div", { class: "text-caption font-weight-semibold text-center text-on-surface" }, toDisplayString(child.name), 1)])]),
																_: 2
															}, 1032, ["to"])]),
															_: 2
														}, 1032, ["data-aos-delay"]);
													}), 128))];
												}),
												_: 2
											}, _parent, _scopeId));
											else {
												_push(`<div class="child-self" data-v-718288fe${_scopeId}>`);
												_push(ssrRenderComponent(_component_NuxtLink, {
													to: `/categories/${group.category.slug}`,
													class: "text-decoration-none"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<div class="child-card h-100" data-v-718288fe${_scopeId}><div class="child-icon d-flex align-center justify-center mx-auto mb-2" data-v-718288fe${_scopeId}>`);
															if (group.category.image_url) _push(`<img${ssrRenderAttr("src", group.category.image_url)} alt="" class="category-thumb" loading="lazy" data-v-718288fe${_scopeId}>`);
															else _push(ssrRenderComponent(VIcon, {
																icon: group.category.icon ?? "mdi-shape-outline",
																size: "20"
															}, null, _parent, _scopeId));
															_push(`</div><div class="text-caption font-weight-semibold text-center text-on-surface" data-v-718288fe${_scopeId}>${ssrInterpolate(group.category.name)}</div></div>`);
														} else return [createVNode("div", { class: "child-card h-100" }, [createVNode("div", { class: "child-icon d-flex align-center justify-center mx-auto mb-2" }, [group.category.image_url ? (openBlock(), createBlock("img", {
															key: 0,
															src: group.category.image_url,
															alt: "",
															class: "category-thumb",
															loading: "lazy"
														}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
															key: 1,
															icon: group.category.icon ?? "mdi-shape-outline",
															size: "20"
														}, null, 8, ["icon"]))]), createVNode("div", { class: "text-caption font-weight-semibold text-center text-on-surface" }, toDisplayString(group.category.name), 1)])];
													}),
													_: 2
												}, _parent, _scopeId));
												_push(`</div>`);
											}
											_push(`</div>`);
										} else return [
											createVNode("div", { class: "category-group-header pa-4" }, [createVNode("div", { class: "d-flex align-center ga-3" }, [createVNode("div", { class: "category-group-icon" }, [group.category.image_url ? (openBlock(), createBlock("img", {
												key: 0,
												src: group.category.image_url,
												alt: "",
												class: "category-thumb",
												loading: "lazy"
											}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
												key: 1,
												icon: group.category.icon ?? "mdi-shape-outline",
												size: "26"
											}, null, 8, ["icon"]))]), createVNode("div", null, [createVNode("h2", { class: "text-h6 font-weight-bold text-on-surface mb-0" }, toDisplayString(group.category.name), 1), createVNode("div", { class: "text-caption text-slate-600" }, toDisplayString(group.children.length) + " تصنيف فرعي", 1)])]), createVNode(_component_BaseButton, {
												label: "عرض الكل",
												variant: "soft",
												size: "small",
												color: "accent",
												to: `/categories/${group.category.slug}`
											}, null, 8, ["to"])]),
											createVNode(VDivider),
											createVNode("div", { class: "category-group-body pa-4" }, [group.children.length ? (openBlock(), createBlock(VRow, {
												key: 0,
												class: "gy-3"
											}, {
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(group.children, (child, index) => {
													return openBlock(), createBlock(VCol, {
														key: child.id,
														cols: "6",
														sm: "4",
														md: "3",
														lg: "2",
														"data-aos": "fade-up",
														"data-aos-delay": index % 10 * 60
													}, {
														default: withCtx(() => [createVNode(_component_NuxtLink, {
															to: `/categories/${child.slug}`,
															class: "text-decoration-none"
														}, {
															default: withCtx(() => [createVNode("div", { class: "child-card h-100" }, [createVNode("div", { class: "child-icon d-flex align-center justify-center mx-auto mb-2" }, [child.image_url ? (openBlock(), createBlock("img", {
																key: 0,
																src: child.image_url,
																alt: "",
																class: "category-thumb",
																loading: "lazy"
															}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
																key: 1,
																icon: child.icon ?? group.category.icon ?? "mdi-shape-outline",
																size: "20"
															}, null, 8, ["icon"]))]), createVNode("div", { class: "text-caption font-weight-semibold text-center text-on-surface" }, toDisplayString(child.name), 1)])]),
															_: 2
														}, 1032, ["to"])]),
														_: 2
													}, 1032, ["data-aos-delay"]);
												}), 128))]),
												_: 2
											}, 1024)) : (openBlock(), createBlock("div", {
												key: 1,
												class: "child-self"
											}, [createVNode(_component_NuxtLink, {
												to: `/categories/${group.category.slug}`,
												class: "text-decoration-none"
											}, {
												default: withCtx(() => [createVNode("div", { class: "child-card h-100" }, [createVNode("div", { class: "child-icon d-flex align-center justify-center mx-auto mb-2" }, [group.category.image_url ? (openBlock(), createBlock("img", {
													key: 0,
													src: group.category.image_url,
													alt: "",
													class: "category-thumb",
													loading: "lazy"
												}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
													key: 1,
													icon: group.category.icon ?? "mdi-shape-outline",
													size: "20"
												}, null, 8, ["icon"]))]), createVNode("div", { class: "text-caption font-weight-semibold text-center text-on-surface" }, toDisplayString(group.category.name), 1)])]),
												_: 2
											}, 1032, ["to"])]))])
										];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</section>`);
							});
							_push(`<!--]--></div>`);
						}
					} else return [unref(pending) ? (openBlock(), createBlock(_component_BaseSkeleton, {
						key: 0,
						type: "article",
						lines: 6
					})) : unref(error) ? (openBlock(), createBlock(_component_BaseErrorState, {
						key: 1,
						code: unref(errorCode),
						title: "تعذّر تحميل التصنيفات",
						description: unref(errorMessage),
						onRetry: unref(refresh)
					}, null, 8, [
						"code",
						"description",
						"onRetry"
					])) : !unref(safeTree).length ? (openBlock(), createBlock(_component_BaseEmptyState, {
						key: 2,
						icon: "mdi-shape-outline",
						title: "لا توجد تصنيفات بعد",
						text: "ستظهر التصنيفات هنا بمجرد إعدادها من لوحة الإدارة."
					})) : (openBlock(), createBlock("div", {
						key: 3,
						class: "d-flex flex-column ga-6"
					}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(groupedTree), (group, groupIndex) => {
						return openBlock(), createBlock("section", {
							key: group.category.id,
							"data-aos": "fade-up",
							"data-aos-delay": groupIndex % 6 * 100
						}, [createVNode(_component_BaseCard, {
							border: "",
							class: "category-group"
						}, {
							default: withCtx(() => [
								createVNode("div", { class: "category-group-header pa-4" }, [createVNode("div", { class: "d-flex align-center ga-3" }, [createVNode("div", { class: "category-group-icon" }, [group.category.image_url ? (openBlock(), createBlock("img", {
									key: 0,
									src: group.category.image_url,
									alt: "",
									class: "category-thumb",
									loading: "lazy"
								}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
									key: 1,
									icon: group.category.icon ?? "mdi-shape-outline",
									size: "26"
								}, null, 8, ["icon"]))]), createVNode("div", null, [createVNode("h2", { class: "text-h6 font-weight-bold text-on-surface mb-0" }, toDisplayString(group.category.name), 1), createVNode("div", { class: "text-caption text-slate-600" }, toDisplayString(group.children.length) + " تصنيف فرعي", 1)])]), createVNode(_component_BaseButton, {
									label: "عرض الكل",
									variant: "soft",
									size: "small",
									color: "accent",
									to: `/categories/${group.category.slug}`
								}, null, 8, ["to"])]),
								createVNode(VDivider),
								createVNode("div", { class: "category-group-body pa-4" }, [group.children.length ? (openBlock(), createBlock(VRow, {
									key: 0,
									class: "gy-3"
								}, {
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(group.children, (child, index) => {
										return openBlock(), createBlock(VCol, {
											key: child.id,
											cols: "6",
											sm: "4",
											md: "3",
											lg: "2",
											"data-aos": "fade-up",
											"data-aos-delay": index % 10 * 60
										}, {
											default: withCtx(() => [createVNode(_component_NuxtLink, {
												to: `/categories/${child.slug}`,
												class: "text-decoration-none"
											}, {
												default: withCtx(() => [createVNode("div", { class: "child-card h-100" }, [createVNode("div", { class: "child-icon d-flex align-center justify-center mx-auto mb-2" }, [child.image_url ? (openBlock(), createBlock("img", {
													key: 0,
													src: child.image_url,
													alt: "",
													class: "category-thumb",
													loading: "lazy"
												}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
													key: 1,
													icon: child.icon ?? group.category.icon ?? "mdi-shape-outline",
													size: "20"
												}, null, 8, ["icon"]))]), createVNode("div", { class: "text-caption font-weight-semibold text-center text-on-surface" }, toDisplayString(child.name), 1)])]),
												_: 2
											}, 1032, ["to"])]),
											_: 2
										}, 1032, ["data-aos-delay"]);
									}), 128))]),
									_: 2
								}, 1024)) : (openBlock(), createBlock("div", {
									key: 1,
									class: "child-self"
								}, [createVNode(_component_NuxtLink, {
									to: `/categories/${group.category.slug}`,
									class: "text-decoration-none"
								}, {
									default: withCtx(() => [createVNode("div", { class: "child-card h-100" }, [createVNode("div", { class: "child-icon d-flex align-center justify-center mx-auto mb-2" }, [group.category.image_url ? (openBlock(), createBlock("img", {
										key: 0,
										src: group.category.image_url,
										alt: "",
										class: "category-thumb",
										loading: "lazy"
									}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
										key: 1,
										icon: group.category.icon ?? "mdi-shape-outline",
										size: "20"
									}, null, 8, ["icon"]))]), createVNode("div", { class: "text-caption font-weight-semibold text-center text-on-surface" }, toDisplayString(group.category.name), 1)])]),
									_: 2
								}, 1032, ["to"])]))])
							]),
							_: 2
						}, 1024)], 8, ["data-aos-delay"]);
					}), 128))]))];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/categories/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/categories/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var categories_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-718288fe"]]);

export { categories_default as default };
//# sourceMappingURL=categories-BUz5Vb0J.mjs.map
