import { aG as useAsyncData, A as useRuntimeConfig, aF as useSeoMeta$1, u as useHead$1, N as NuxtLink } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { c as absoluteUrl } from './seo-BCZKG3QB.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { defineComponent, withAsyncContext, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from 'vue';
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
import './ripple-CvOu6p4v.mjs';
import './intersect-CAzPcS77.mjs';
import './reveal-CFjm-CMq.mjs';
import './VBadge-D78xtx_J.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './BaseButton-D2kebudy.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';

//#region app/pages/services.vue?vue&type=script&setup=true&lang.ts
var services_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "services",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { data, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("services-page", async () => {
			return (await api("/api/v1/services")).data ?? [];
		}, { lazy: true })), __temp = await __temp, __restore(), __temp);
		const sections = computed(() => (data.value ?? []).filter((s) => s.is_visible));
		const servicesCount = computed(() => sections.value.reduce((acc, s) => acc + groupItems(s).length, 0));
		/** يستخرج العناصر المخصصة (custom) من قسم الخدمات. */
		function groupItems(section) {
			return (section.items ?? []).filter((item) => item.type === "custom" && item.custom).map((item, index) => ({
				icon: item.custom?.icon,
				title: item.custom?.title?.trim() || `خدمة ${index + 1}`,
				text: item.custom?.text?.trim() || void 0,
				ctaLabel: item.custom?.cta_label?.trim() || void 0,
				link: item.custom?.link?.trim() || void 0
			})).filter((service) => Boolean(service.title));
		}
		const errorCode = computed(() => mapFetchError(error.value).code);
		const errorMessage = computed(() => mapFetchError(error.value).message);
		const siteUrl = useRuntimeConfig().public.siteUrl;
		useSeoMeta$1({
			title: "خدماتنا — شبكني",
			description: "خدمات منصة شبكني: افتح متجرك، سوّق واربح، ودفع محمي وتوصيل تتبّعه لحظيًا واسترجاع مرن وتقييمات موثوقة.",
			ogTitle: "خدماتنا — شبكني",
			ogDescription: "خدمات منصة شبكني: البيع، التسوّق، والتسويق في مكان واحد.",
			ogType: "website"
		});
		useHead$1({ link: () => [{
			rel: "canonical",
			href: absoluteUrl("/services", siteUrl)
		}] });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-page" }, _attrs))} data-v-537e7f3f><section class="services-hero shk-hero" data-v-537e7f3f><div class="services-hero-inner shk-hero-inner" data-v-537e7f3f><div class="services-hero-content" data-aos="fade-down" data-aos-duration="800" data-v-537e7f3f><div class="services-hero-badge mb-4" data-v-537e7f3f>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-cog-outline",
				size: "15",
				class: "me-1"
			}, null, _parent));
			_push(` خدماتنا </div><h1 class="services-hero-title mb-3" data-v-537e7f3f>خدمات منصة شبكني</h1><p class="services-hero-sub mb-0" data-v-537e7f3f> كل ما تحتاجه لتبيع، لتسوّق، ولتروّج في مكان واحد — خدمات موثوقة مبنية على الثقة والتتبّع والشفافية. </p></div><div class="services-hero-stats d-none d-md-flex" data-aos="fade-down" data-aos-delay="150" data-aos-duration="800" data-v-537e7f3f><div class="services-hero-stat" data-v-537e7f3f><div class="stat-value" data-v-537e7f3f>${ssrInterpolate(unref(sections).length)}</div><div class="stat-label" data-v-537e7f3f>أقسام الخدمات</div></div><div class="services-hero-stat" data-v-537e7f3f><div class="stat-value" data-v-537e7f3f>${ssrInterpolate(unref(servicesCount))}</div><div class="stat-label" data-v-537e7f3f>خدمة متاحة</div></div></div></div></section>`);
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
							title: "تعذّر تحميل الخدمات",
							description: unref(errorMessage),
							onRetry: unref(refresh)
						}, null, _parent, _scopeId));
						else if (!unref(sections).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
							icon: "mdi-cog-outline",
							title: "لا توجد خدمات بعد",
							text: "ستظهر خدمات المنصة هنا بمجرد إعدادها من لوحة الإدارة."
						}, null, _parent, _scopeId));
						else {
							_push(`<!--[-->`);
							ssrRenderList(unref(sections), (group, groupIndex) => {
								_push(`<section class="mb-10" data-aos="fade-up"${ssrRenderAttr("data-aos-delay", groupIndex % 4 * 100)} data-v-537e7f3f${_scopeId}>`);
								if (group.title.trim()) _push(`<h2 class="services-section-title mb-5" data-v-537e7f3f${_scopeId}>${ssrInterpolate(group.title)}</h2>`);
								else _push(`<!---->`);
								_push(ssrRenderComponent(VRow, { class: "gy-4 gx-3" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<!--[-->`);
											ssrRenderList(groupItems(group), (service, index) => {
												_push(ssrRenderComponent(VCol, {
													key: index,
													cols: "12",
													md: "6",
													lg: "4",
													"data-aos": "fade-up",
													"data-aos-delay": index % 6 * 80
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseCard, {
															border: "",
															class: "service-card h-100 pa-6"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(`<div class="service-icon-wrap mb-4" data-v-537e7f3f${_scopeId}>`);
																	_push(ssrRenderComponent(VIcon, {
																		icon: service.icon ?? "mdi-cog-outline",
																		size: "30"
																	}, null, _parent, _scopeId));
																	_push(`</div><h3 class="service-title text-h6 font-weight-bold text-ink mb-2" data-v-537e7f3f${_scopeId}>${ssrInterpolate(service.title)}</h3>`);
																	if (service.text) _push(`<p class="service-text text-body-2 text-slate-600 mb-0" data-v-537e7f3f${_scopeId}>${ssrInterpolate(service.text)}</p>`);
																	else _push(`<!---->`);
																	if (service.link) _push(ssrRenderComponent(_component_NuxtLink, {
																		to: service.link,
																		class: "service-link text-decoration-none mt-4 d-inline-flex align-center ga-2"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				_push(`${ssrInterpolate(service.ctaLabel ?? "معرفة المزيد")} `);
																				_push(ssrRenderComponent(VIcon, {
																					icon: "mdi-chevron-left",
																					size: "18"
																				}, null, _parent, _scopeId));
																			} else return [createTextVNode(toDisplayString(service.ctaLabel ?? "معرفة المزيد") + " ", 1), createVNode(VIcon, {
																				icon: "mdi-chevron-left",
																				size: "18"
																			})];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else _push(`<!---->`);
																} else return [
																	createVNode("div", { class: "service-icon-wrap mb-4" }, [createVNode(VIcon, {
																		icon: service.icon ?? "mdi-cog-outline",
																		size: "30"
																	}, null, 8, ["icon"])]),
																	createVNode("h3", { class: "service-title text-h6 font-weight-bold text-ink mb-2" }, toDisplayString(service.title), 1),
																	service.text ? (openBlock(), createBlock("p", {
																		key: 0,
																		class: "service-text text-body-2 text-slate-600 mb-0"
																	}, toDisplayString(service.text), 1)) : createCommentVNode("", true),
																	service.link ? (openBlock(), createBlock(_component_NuxtLink, {
																		key: 1,
																		to: service.link,
																		class: "service-link text-decoration-none mt-4 d-inline-flex align-center ga-2"
																	}, {
																		default: withCtx(() => [createTextVNode(toDisplayString(service.ctaLabel ?? "معرفة المزيد") + " ", 1), createVNode(VIcon, {
																			icon: "mdi-chevron-left",
																			size: "18"
																		})]),
																		_: 2
																	}, 1032, ["to"])) : createCommentVNode("", true)
																];
															}),
															_: 2
														}, _parent, _scopeId));
														else return [createVNode(_component_BaseCard, {
															border: "",
															class: "service-card h-100 pa-6"
														}, {
															default: withCtx(() => [
																createVNode("div", { class: "service-icon-wrap mb-4" }, [createVNode(VIcon, {
																	icon: service.icon ?? "mdi-cog-outline",
																	size: "30"
																}, null, 8, ["icon"])]),
																createVNode("h3", { class: "service-title text-h6 font-weight-bold text-ink mb-2" }, toDisplayString(service.title), 1),
																service.text ? (openBlock(), createBlock("p", {
																	key: 0,
																	class: "service-text text-body-2 text-slate-600 mb-0"
																}, toDisplayString(service.text), 1)) : createCommentVNode("", true),
																service.link ? (openBlock(), createBlock(_component_NuxtLink, {
																	key: 1,
																	to: service.link,
																	class: "service-link text-decoration-none mt-4 d-inline-flex align-center ga-2"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(service.ctaLabel ?? "معرفة المزيد") + " ", 1), createVNode(VIcon, {
																		icon: "mdi-chevron-left",
																		size: "18"
																	})]),
																	_: 2
																}, 1032, ["to"])) : createCommentVNode("", true)
															]),
															_: 2
														}, 1024)];
													}),
													_: 2
												}, _parent, _scopeId));
											});
											_push(`<!--]-->`);
										} else return [(openBlock(true), createBlock(Fragment, null, renderList(groupItems(group), (service, index) => {
											return openBlock(), createBlock(VCol, {
												key: index,
												cols: "12",
												md: "6",
												lg: "4",
												"data-aos": "fade-up",
												"data-aos-delay": index % 6 * 80
											}, {
												default: withCtx(() => [createVNode(_component_BaseCard, {
													border: "",
													class: "service-card h-100 pa-6"
												}, {
													default: withCtx(() => [
														createVNode("div", { class: "service-icon-wrap mb-4" }, [createVNode(VIcon, {
															icon: service.icon ?? "mdi-cog-outline",
															size: "30"
														}, null, 8, ["icon"])]),
														createVNode("h3", { class: "service-title text-h6 font-weight-bold text-ink mb-2" }, toDisplayString(service.title), 1),
														service.text ? (openBlock(), createBlock("p", {
															key: 0,
															class: "service-text text-body-2 text-slate-600 mb-0"
														}, toDisplayString(service.text), 1)) : createCommentVNode("", true),
														service.link ? (openBlock(), createBlock(_component_NuxtLink, {
															key: 1,
															to: service.link,
															class: "service-link text-decoration-none mt-4 d-inline-flex align-center ga-2"
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(service.ctaLabel ?? "معرفة المزيد") + " ", 1), createVNode(VIcon, {
																icon: "mdi-chevron-left",
																size: "18"
															})]),
															_: 2
														}, 1032, ["to"])) : createCommentVNode("", true)
													]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1032, ["data-aos-delay"]);
										}), 128))];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</section>`);
							});
							_push(`<!--]-->`);
						}
					} else return [unref(pending) ? (openBlock(), createBlock(_component_BaseSkeleton, {
						key: 0,
						type: "article",
						lines: 6
					})) : unref(error) ? (openBlock(), createBlock(_component_BaseErrorState, {
						key: 1,
						code: unref(errorCode),
						title: "تعذّر تحميل الخدمات",
						description: unref(errorMessage),
						onRetry: unref(refresh)
					}, null, 8, [
						"code",
						"description",
						"onRetry"
					])) : !unref(sections).length ? (openBlock(), createBlock(_component_BaseEmptyState, {
						key: 2,
						icon: "mdi-cog-outline",
						title: "لا توجد خدمات بعد",
						text: "ستظهر خدمات المنصة هنا بمجرد إعدادها من لوحة الإدارة."
					})) : (openBlock(true), createBlock(Fragment, { key: 3 }, renderList(unref(sections), (group, groupIndex) => {
						return openBlock(), createBlock("section", {
							key: group.slug,
							class: "mb-10",
							"data-aos": "fade-up",
							"data-aos-delay": groupIndex % 4 * 100
						}, [group.title.trim() ? (openBlock(), createBlock("h2", {
							key: 0,
							class: "services-section-title mb-5"
						}, toDisplayString(group.title), 1)) : createCommentVNode("", true), createVNode(VRow, { class: "gy-4 gx-3" }, {
							default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(groupItems(group), (service, index) => {
								return openBlock(), createBlock(VCol, {
									key: index,
									cols: "12",
									md: "6",
									lg: "4",
									"data-aos": "fade-up",
									"data-aos-delay": index % 6 * 80
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, {
										border: "",
										class: "service-card h-100 pa-6"
									}, {
										default: withCtx(() => [
											createVNode("div", { class: "service-icon-wrap mb-4" }, [createVNode(VIcon, {
												icon: service.icon ?? "mdi-cog-outline",
												size: "30"
											}, null, 8, ["icon"])]),
											createVNode("h3", { class: "service-title text-h6 font-weight-bold text-ink mb-2" }, toDisplayString(service.title), 1),
											service.text ? (openBlock(), createBlock("p", {
												key: 0,
												class: "service-text text-body-2 text-slate-600 mb-0"
											}, toDisplayString(service.text), 1)) : createCommentVNode("", true),
											service.link ? (openBlock(), createBlock(_component_NuxtLink, {
												key: 1,
												to: service.link,
												class: "service-link text-decoration-none mt-4 d-inline-flex align-center ga-2"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(service.ctaLabel ?? "معرفة المزيد") + " ", 1), createVNode(VIcon, {
													icon: "mdi-chevron-left",
													size: "18"
												})]),
												_: 2
											}, 1032, ["to"])) : createCommentVNode("", true)
										]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1032, ["data-aos-delay"]);
							}), 128))]),
							_: 2
						}, 1024)], 8, ["data-aos-delay"]);
					}), 128))];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/services.vue
var _sfc_setup = services_vue_vue_type_script_setup_true_lang_default.setup;
services_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var services_default = /*#__PURE__*/ _plugin_vue_export_helper_default(services_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-537e7f3f"]]);

export { services_default as default };
//# sourceMappingURL=services-F2SaInZ6.mjs.map
