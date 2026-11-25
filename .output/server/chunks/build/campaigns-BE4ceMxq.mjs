import { aF as useSeoMeta$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VCard, a as VCardText, c as VCardActions } from './VCard-DcnrgeKe.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { V as VSkeletonLoader } from './VSkeletonLoader-Ck-glZch.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { V as VSnackbar } from './VSnackbar-CZmO4RgC.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { u as useTrackingLink, T as TrackingLinkDialog_default } from './useTrackingLink-CfgqwUOs.mjs';
import { defineComponent, ref, computed, watch, mergeProps, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, unref, Fragment, renderList, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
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
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './BaseButton-D2kebudy.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './transitions-B-gL5Oud.mjs';
import './BaseCard-DVVmWzxZ.mjs';
import './VSpacer-BH1aQJW2.mjs';
import './VDialog-DKTNQXq5.mjs';
import './dialog-transition-DeHCs_RN.mjs';

//#region app/pages/campaigns.vue?vue&type=script&setup=true&lang.ts
var campaigns_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "campaigns",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta$1({
			title: "الفرص التسويقية للحملات — شبكني",
			description: "اكتشف الحملات الإعلانية وانضم كمشهور للبدء بجني الأرباح مع شبكني.",
			robots: "index,follow"
		});
		const page = ref(1);
		const campaigns = ref([]);
		const pagination = ref(null);
		const loading = ref(true);
		const error = ref(null);
		const snackbar = ref(false);
		const snackbarMsg = ref("");
		const snackbarColor = ref("error");
		const authStore = useAuthStore();
		const { pendingId, createdUrl, dialog, errorMessage, create } = useTrackingLink();
		/** إنشاء رابط التتبع متاح لصاحب ملف مشهور فقط؛ البقية ترى «انضم للبدء». */
		const canCreateTrackingLink = computed(() => authStore.isAuthenticated && authStore.user?.has_influencer_profile === true);
		watch(errorMessage, (message) => {
			if (!message) return;
			snackbarMsg.value = message;
			snackbarColor.value = "error";
			snackbar.value = true;
		});
		async function load(resetPage = false) {
			if (resetPage) page.value = 1;
			loading.value = true;
			error.value = null;
			try {
				const res = await api(`/api/v1/influencer-campaigns?page=${page.value}&per_page=12`);
				campaigns.value = res.data ?? [];
				pagination.value = res.meta?.pagination ?? null;
			} catch (e) {
				error.value = mapFetchError(e).message;
			} finally {
				loading.value = false;
			}
		}
		function onPageChange() {
			load();
			(void 0).scrollTo({
				top: 0,
				behavior: "smooth"
			});
		}
		function formatCommission(campaign) {
			if (campaign.commission_type === "percentage") return `${(campaign.commission_value_minor / 100).toFixed(0)}٪ عمولة`;
			return displayPrice(campaign.commission_amount ?? "0", campaign.currency);
		}
		function formatDate(dateStr) {
			return new Date(dateStr).toLocaleDateString("ar-SA", {
				day: "numeric",
				month: "short"
			});
		}
		function createTrackingLink(campaignId) {
			return create(campaignId);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_TrackingLinkDialog = TrackingLinkDialog_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-page" }, _attrs))} data-v-df03f532>`);
			_push(ssrRenderComponent(VContainer, {
				"max-width": "var(--shk-container-max-width)",
				class: "py-6"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="d-flex align-center justify-space-between mb-6 flex-wrap ga-3" data-aos="fade-down" data-aos-duration="800" data-v-df03f532${_scopeId}><div data-v-df03f532${_scopeId}><h1 class="text-h4 font-weight-bold text-ink mb-1" data-v-df03f532${_scopeId}>الفرص التسويقية</h1><p class="text-body-2 text-slate-500" data-v-df03f532${_scopeId}> تصفح الحملات المتاحة، انضم إليها، وابدأ باكتساب العمولات </p></div></div>`);
						if (loading.value) {
							_push(`<div class="d-flex flex-wrap ga-4" data-v-df03f532${_scopeId}><!--[-->`);
							ssrRenderList(12, (i) => {
								_push(ssrRenderComponent(VSkeletonLoader, {
									key: i,
									type: "card",
									width: "280",
									height: "160"
								}, null, _parent, _scopeId));
							});
							_push(`<!--]--></div>`);
						} else if (error.value) _push(ssrRenderComponent(_component_BaseErrorState, {
							title: "تعذّر تحميل الحملات",
							description: error.value,
							class: "my-12"
						}, {
							actions: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VBtn, {
									color: "primary",
									onClick: ($event) => load(true)
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`إعادة المحاولة`);
										else return [createTextVNode("إعادة المحاولة")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(VBtn, {
									color: "primary",
									onClick: ($event) => load(true)
								}, {
									default: withCtx(() => [createTextVNode("إعادة المحاولة")]),
									_: 1
								}, 8, ["onClick"])];
							}),
							_: 1
						}, _parent, _scopeId));
						else if (campaigns.value.length === 0) _push(ssrRenderComponent(_component_BaseEmptyState, {
							title: "لا توجد حملات متاحة",
							description: "لم نجد أي حملات تسويقية مفتوحة حالياً.",
							icon: "mdi-bullhorn-outline",
							class: "my-12"
						}, null, _parent, _scopeId));
						else {
							_push(`<!--[-->`);
							_push(ssrRenderComponent(VRow, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<!--[-->`);
										ssrRenderList(campaigns.value, (campaign, index) => {
											_push(ssrRenderComponent(VCol, {
												key: campaign.id,
												cols: "12",
												sm: "6",
												md: "4",
												lg: "3",
												"data-aos": "fade-up",
												"data-aos-delay": index % 12 * 100
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VCard, {
														class: "campaign-card h-100 d-flex flex-column",
														hover: "",
														elevation: "0",
														border: ""
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<div class="campaign-card-header" data-v-df03f532${_scopeId}>`);
																_push(ssrRenderComponent(VIcon, {
																	icon: "mdi-bullhorn-outline",
																	size: "28",
																	class: "mb-2 text-white"
																}, null, _parent, _scopeId));
																_push(`<div class="text-subtitle-2 font-weight-bold text-white line-clamp-1" data-v-df03f532${_scopeId}>${ssrInterpolate(campaign.name)}</div><div class="text-caption text-white-60 mt-1 line-clamp-1" data-v-df03f532${_scopeId}>${ssrInterpolate(campaign.store?.name)}</div></div>`);
																_push(ssrRenderComponent(VCardText, { class: "flex-grow-1 pa-4" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) {
																			_push(ssrRenderComponent(VChip, {
																				size: "small",
																				color: "success",
																				variant: "tonal",
																				class: "mb-3",
																				"prepend-icon": "mdi-cash-multiple"
																			}, {
																				default: withCtx((_, _push, _parent, _scopeId) => {
																					if (_push) _push(`${ssrInterpolate(formatCommission(campaign))}`);
																					else return [createTextVNode(toDisplayString(formatCommission(campaign)), 1)];
																				}),
																				_: 2
																			}, _parent, _scopeId));
																			if (campaign.ends_at) {
																				_push(`<div class="text-caption text-slate-500 mt-1 d-flex align-center" data-v-df03f532${_scopeId}>`);
																				_push(ssrRenderComponent(VIcon, {
																					icon: "mdi-calendar-outline",
																					size: "14",
																					class: "me-2"
																				}, null, _parent, _scopeId));
																				_push(` ينتهي في: ${ssrInterpolate(formatDate(campaign.ends_at))}</div>`);
																			} else _push(`<!---->`);
																		} else return [createVNode(VChip, {
																			size: "small",
																			color: "success",
																			variant: "tonal",
																			class: "mb-3",
																			"prepend-icon": "mdi-cash-multiple"
																		}, {
																			default: withCtx(() => [createTextVNode(toDisplayString(formatCommission(campaign)), 1)]),
																			_: 2
																		}, 1024), campaign.ends_at ? (openBlock(), createBlock("div", {
																			key: 0,
																			class: "text-caption text-slate-500 mt-1 d-flex align-center"
																		}, [createVNode(VIcon, {
																			icon: "mdi-calendar-outline",
																			size: "14",
																			class: "me-2"
																		}), createTextVNode(" ينتهي في: " + toDisplayString(formatDate(campaign.ends_at)), 1)])) : createCommentVNode("", true)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																_push(ssrRenderComponent(VCardActions, { class: "pa-4 pt-0 d-flex flex-column ga-2" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) {
																			if (unref(canCreateTrackingLink)) _push(ssrRenderComponent(VBtn, {
																				color: "accent",
																				variant: "flat",
																				block: "",
																				"prepend-icon": "mdi-link-plus",
																				loading: unref(pendingId) === campaign.id,
																				onClick: ($event) => createTrackingLink(campaign.id)
																			}, {
																				default: withCtx((_, _push, _parent, _scopeId) => {
																					if (_push) _push(` إنشاء رابط تتبع `);
																					else return [createTextVNode(" إنشاء رابط تتبع ")];
																				}),
																				_: 2
																			}, _parent, _scopeId));
																			else _push(`<!---->`);
																			_push(ssrRenderComponent(VBtn, {
																				color: "primary",
																				variant: "flat",
																				block: "",
																				to: "/account/influencer"
																			}, {
																				default: withCtx((_, _push, _parent, _scopeId) => {
																					if (_push) _push(` انضم للبدء `);
																					else return [createTextVNode(" انضم للبدء ")];
																				}),
																				_: 2
																			}, _parent, _scopeId));
																		} else return [unref(canCreateTrackingLink) ? (openBlock(), createBlock(VBtn, {
																			key: 0,
																			color: "accent",
																			variant: "flat",
																			block: "",
																			"prepend-icon": "mdi-link-plus",
																			loading: unref(pendingId) === campaign.id,
																			onClick: ($event) => createTrackingLink(campaign.id)
																		}, {
																			default: withCtx(() => [createTextVNode(" إنشاء رابط تتبع ")]),
																			_: 1
																		}, 8, ["loading", "onClick"])) : createCommentVNode("", true), createVNode(VBtn, {
																			color: "primary",
																			variant: "flat",
																			block: "",
																			to: "/account/influencer"
																		}, {
																			default: withCtx(() => [createTextVNode(" انضم للبدء ")]),
																			_: 1
																		})];
																	}),
																	_: 2
																}, _parent, _scopeId));
															} else return [
																createVNode("div", { class: "campaign-card-header" }, [
																	createVNode(VIcon, {
																		icon: "mdi-bullhorn-outline",
																		size: "28",
																		class: "mb-2 text-white"
																	}),
																	createVNode("div", { class: "text-subtitle-2 font-weight-bold text-white line-clamp-1" }, toDisplayString(campaign.name), 1),
																	createVNode("div", { class: "text-caption text-white-60 mt-1 line-clamp-1" }, toDisplayString(campaign.store?.name), 1)
																]),
																createVNode(VCardText, { class: "flex-grow-1 pa-4" }, {
																	default: withCtx(() => [createVNode(VChip, {
																		size: "small",
																		color: "success",
																		variant: "tonal",
																		class: "mb-3",
																		"prepend-icon": "mdi-cash-multiple"
																	}, {
																		default: withCtx(() => [createTextVNode(toDisplayString(formatCommission(campaign)), 1)]),
																		_: 2
																	}, 1024), campaign.ends_at ? (openBlock(), createBlock("div", {
																		key: 0,
																		class: "text-caption text-slate-500 mt-1 d-flex align-center"
																	}, [createVNode(VIcon, {
																		icon: "mdi-calendar-outline",
																		size: "14",
																		class: "me-2"
																	}), createTextVNode(" ينتهي في: " + toDisplayString(formatDate(campaign.ends_at)), 1)])) : createCommentVNode("", true)]),
																	_: 2
																}, 1024),
																createVNode(VCardActions, { class: "pa-4 pt-0 d-flex flex-column ga-2" }, {
																	default: withCtx(() => [unref(canCreateTrackingLink) ? (openBlock(), createBlock(VBtn, {
																		key: 0,
																		color: "accent",
																		variant: "flat",
																		block: "",
																		"prepend-icon": "mdi-link-plus",
																		loading: unref(pendingId) === campaign.id,
																		onClick: ($event) => createTrackingLink(campaign.id)
																	}, {
																		default: withCtx(() => [createTextVNode(" إنشاء رابط تتبع ")]),
																		_: 1
																	}, 8, ["loading", "onClick"])) : createCommentVNode("", true), createVNode(VBtn, {
																		color: "primary",
																		variant: "flat",
																		block: "",
																		to: "/account/influencer"
																	}, {
																		default: withCtx(() => [createTextVNode(" انضم للبدء ")]),
																		_: 1
																	})]),
																	_: 2
																}, 1024)
															];
														}),
														_: 2
													}, _parent, _scopeId));
													else return [createVNode(VCard, {
														class: "campaign-card h-100 d-flex flex-column",
														hover: "",
														elevation: "0",
														border: ""
													}, {
														default: withCtx(() => [
															createVNode("div", { class: "campaign-card-header" }, [
																createVNode(VIcon, {
																	icon: "mdi-bullhorn-outline",
																	size: "28",
																	class: "mb-2 text-white"
																}),
																createVNode("div", { class: "text-subtitle-2 font-weight-bold text-white line-clamp-1" }, toDisplayString(campaign.name), 1),
																createVNode("div", { class: "text-caption text-white-60 mt-1 line-clamp-1" }, toDisplayString(campaign.store?.name), 1)
															]),
															createVNode(VCardText, { class: "flex-grow-1 pa-4" }, {
																default: withCtx(() => [createVNode(VChip, {
																	size: "small",
																	color: "success",
																	variant: "tonal",
																	class: "mb-3",
																	"prepend-icon": "mdi-cash-multiple"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(formatCommission(campaign)), 1)]),
																	_: 2
																}, 1024), campaign.ends_at ? (openBlock(), createBlock("div", {
																	key: 0,
																	class: "text-caption text-slate-500 mt-1 d-flex align-center"
																}, [createVNode(VIcon, {
																	icon: "mdi-calendar-outline",
																	size: "14",
																	class: "me-2"
																}), createTextVNode(" ينتهي في: " + toDisplayString(formatDate(campaign.ends_at)), 1)])) : createCommentVNode("", true)]),
																_: 2
															}, 1024),
															createVNode(VCardActions, { class: "pa-4 pt-0 d-flex flex-column ga-2" }, {
																default: withCtx(() => [unref(canCreateTrackingLink) ? (openBlock(), createBlock(VBtn, {
																	key: 0,
																	color: "accent",
																	variant: "flat",
																	block: "",
																	"prepend-icon": "mdi-link-plus",
																	loading: unref(pendingId) === campaign.id,
																	onClick: ($event) => createTrackingLink(campaign.id)
																}, {
																	default: withCtx(() => [createTextVNode(" إنشاء رابط تتبع ")]),
																	_: 1
																}, 8, ["loading", "onClick"])) : createCommentVNode("", true), createVNode(VBtn, {
																	color: "primary",
																	variant: "flat",
																	block: "",
																	to: "/account/influencer"
																}, {
																	default: withCtx(() => [createTextVNode(" انضم للبدء ")]),
																	_: 1
																})]),
																_: 2
															}, 1024)
														]),
														_: 2
													}, 1024)];
												}),
												_: 2
											}, _parent, _scopeId));
										});
										_push(`<!--]-->`);
									} else return [(openBlock(true), createBlock(Fragment, null, renderList(campaigns.value, (campaign, index) => {
										return openBlock(), createBlock(VCol, {
											key: campaign.id,
											cols: "12",
											sm: "6",
											md: "4",
											lg: "3",
											"data-aos": "fade-up",
											"data-aos-delay": index % 12 * 100
										}, {
											default: withCtx(() => [createVNode(VCard, {
												class: "campaign-card h-100 d-flex flex-column",
												hover: "",
												elevation: "0",
												border: ""
											}, {
												default: withCtx(() => [
													createVNode("div", { class: "campaign-card-header" }, [
														createVNode(VIcon, {
															icon: "mdi-bullhorn-outline",
															size: "28",
															class: "mb-2 text-white"
														}),
														createVNode("div", { class: "text-subtitle-2 font-weight-bold text-white line-clamp-1" }, toDisplayString(campaign.name), 1),
														createVNode("div", { class: "text-caption text-white-60 mt-1 line-clamp-1" }, toDisplayString(campaign.store?.name), 1)
													]),
													createVNode(VCardText, { class: "flex-grow-1 pa-4" }, {
														default: withCtx(() => [createVNode(VChip, {
															size: "small",
															color: "success",
															variant: "tonal",
															class: "mb-3",
															"prepend-icon": "mdi-cash-multiple"
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(formatCommission(campaign)), 1)]),
															_: 2
														}, 1024), campaign.ends_at ? (openBlock(), createBlock("div", {
															key: 0,
															class: "text-caption text-slate-500 mt-1 d-flex align-center"
														}, [createVNode(VIcon, {
															icon: "mdi-calendar-outline",
															size: "14",
															class: "me-2"
														}), createTextVNode(" ينتهي في: " + toDisplayString(formatDate(campaign.ends_at)), 1)])) : createCommentVNode("", true)]),
														_: 2
													}, 1024),
													createVNode(VCardActions, { class: "pa-4 pt-0 d-flex flex-column ga-2" }, {
														default: withCtx(() => [unref(canCreateTrackingLink) ? (openBlock(), createBlock(VBtn, {
															key: 0,
															color: "accent",
															variant: "flat",
															block: "",
															"prepend-icon": "mdi-link-plus",
															loading: unref(pendingId) === campaign.id,
															onClick: ($event) => createTrackingLink(campaign.id)
														}, {
															default: withCtx(() => [createTextVNode(" إنشاء رابط تتبع ")]),
															_: 1
														}, 8, ["loading", "onClick"])) : createCommentVNode("", true), createVNode(VBtn, {
															color: "primary",
															variant: "flat",
															block: "",
															to: "/account/influencer"
														}, {
															default: withCtx(() => [createTextVNode(" انضم للبدء ")]),
															_: 1
														})]),
														_: 2
													}, 1024)
												]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1032, ["data-aos-delay"]);
									}), 128))];
								}),
								_: 1
							}, _parent, _scopeId));
							if (pagination.value && pagination.value.last_page > 1) {
								_push(`<div class="d-flex justify-center mt-8" data-v-df03f532${_scopeId}>`);
								_push(ssrRenderComponent(VPagination, {
									modelValue: page.value,
									"onUpdate:modelValue": [($event) => page.value = $event, onPageChange],
									length: pagination.value.last_page,
									"total-visible": 7
								}, null, _parent, _scopeId));
								_push(`</div>`);
							} else _push(`<!---->`);
							_push(`<div class="text-center text-caption text-slate-400 mt-4" data-v-df03f532${_scopeId}> عرض ${ssrInterpolate(pagination.value?.from ?? 0)}–${ssrInterpolate(pagination.value?.to ?? 0)} من ${ssrInterpolate(pagination.value?.total ?? 0)} فرصة </div><!--]-->`);
						}
					} else return [createVNode("div", {
						class: "d-flex align-center justify-space-between mb-6 flex-wrap ga-3",
						"data-aos": "fade-down",
						"data-aos-duration": "800"
					}, [createVNode("div", null, [createVNode("h1", { class: "text-h4 font-weight-bold text-ink mb-1" }, "الفرص التسويقية"), createVNode("p", { class: "text-body-2 text-slate-500" }, " تصفح الحملات المتاحة، انضم إليها، وابدأ باكتساب العمولات ")])]), loading.value ? (openBlock(), createBlock("div", {
						key: 0,
						class: "d-flex flex-wrap ga-4"
					}, [(openBlock(), createBlock(Fragment, null, renderList(12, (i) => {
						return createVNode(VSkeletonLoader, {
							key: i,
							type: "card",
							width: "280",
							height: "160"
						});
					}), 64))])) : error.value ? (openBlock(), createBlock(_component_BaseErrorState, {
						key: 1,
						title: "تعذّر تحميل الحملات",
						description: error.value,
						class: "my-12"
					}, {
						actions: withCtx(() => [createVNode(VBtn, {
							color: "primary",
							onClick: ($event) => load(true)
						}, {
							default: withCtx(() => [createTextVNode("إعادة المحاولة")]),
							_: 1
						}, 8, ["onClick"])]),
						_: 1
					}, 8, ["description"])) : campaigns.value.length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
						key: 2,
						title: "لا توجد حملات متاحة",
						description: "لم نجد أي حملات تسويقية مفتوحة حالياً.",
						icon: "mdi-bullhorn-outline",
						class: "my-12"
					})) : (openBlock(), createBlock(Fragment, { key: 3 }, [
						createVNode(VRow, null, {
							default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(campaigns.value, (campaign, index) => {
								return openBlock(), createBlock(VCol, {
									key: campaign.id,
									cols: "12",
									sm: "6",
									md: "4",
									lg: "3",
									"data-aos": "fade-up",
									"data-aos-delay": index % 12 * 100
								}, {
									default: withCtx(() => [createVNode(VCard, {
										class: "campaign-card h-100 d-flex flex-column",
										hover: "",
										elevation: "0",
										border: ""
									}, {
										default: withCtx(() => [
											createVNode("div", { class: "campaign-card-header" }, [
												createVNode(VIcon, {
													icon: "mdi-bullhorn-outline",
													size: "28",
													class: "mb-2 text-white"
												}),
												createVNode("div", { class: "text-subtitle-2 font-weight-bold text-white line-clamp-1" }, toDisplayString(campaign.name), 1),
												createVNode("div", { class: "text-caption text-white-60 mt-1 line-clamp-1" }, toDisplayString(campaign.store?.name), 1)
											]),
											createVNode(VCardText, { class: "flex-grow-1 pa-4" }, {
												default: withCtx(() => [createVNode(VChip, {
													size: "small",
													color: "success",
													variant: "tonal",
													class: "mb-3",
													"prepend-icon": "mdi-cash-multiple"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(formatCommission(campaign)), 1)]),
													_: 2
												}, 1024), campaign.ends_at ? (openBlock(), createBlock("div", {
													key: 0,
													class: "text-caption text-slate-500 mt-1 d-flex align-center"
												}, [createVNode(VIcon, {
													icon: "mdi-calendar-outline",
													size: "14",
													class: "me-2"
												}), createTextVNode(" ينتهي في: " + toDisplayString(formatDate(campaign.ends_at)), 1)])) : createCommentVNode("", true)]),
												_: 2
											}, 1024),
											createVNode(VCardActions, { class: "pa-4 pt-0 d-flex flex-column ga-2" }, {
												default: withCtx(() => [unref(canCreateTrackingLink) ? (openBlock(), createBlock(VBtn, {
													key: 0,
													color: "accent",
													variant: "flat",
													block: "",
													"prepend-icon": "mdi-link-plus",
													loading: unref(pendingId) === campaign.id,
													onClick: ($event) => createTrackingLink(campaign.id)
												}, {
													default: withCtx(() => [createTextVNode(" إنشاء رابط تتبع ")]),
													_: 1
												}, 8, ["loading", "onClick"])) : createCommentVNode("", true), createVNode(VBtn, {
													color: "primary",
													variant: "flat",
													block: "",
													to: "/account/influencer"
												}, {
													default: withCtx(() => [createTextVNode(" انضم للبدء ")]),
													_: 1
												})]),
												_: 2
											}, 1024)
										]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1032, ["data-aos-delay"]);
							}), 128))]),
							_: 1
						}),
						pagination.value && pagination.value.last_page > 1 ? (openBlock(), createBlock("div", {
							key: 0,
							class: "d-flex justify-center mt-8"
						}, [createVNode(VPagination, {
							modelValue: page.value,
							"onUpdate:modelValue": [($event) => page.value = $event, onPageChange],
							length: pagination.value.last_page,
							"total-visible": 7
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"length"
						])])) : createCommentVNode("", true),
						createVNode("div", { class: "text-center text-caption text-slate-400 mt-4" }, " عرض " + toDisplayString(pagination.value?.from ?? 0) + "–" + toDisplayString(pagination.value?.to ?? 0) + " من " + toDisplayString(pagination.value?.total ?? 0) + " فرصة ", 1)
					], 64))];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_TrackingLinkDialog, {
				modelValue: unref(dialog),
				"onUpdate:modelValue": ($event) => isRef(dialog) ? dialog.value = $event : null,
				url: unref(createdUrl)
			}, null, _parent));
			_push(ssrRenderComponent(VSnackbar, {
				modelValue: snackbar.value,
				"onUpdate:modelValue": ($event) => snackbar.value = $event,
				color: snackbarColor.value,
				location: "bottom end",
				timeout: 4e3,
				rounded: "lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="d-flex align-center ga-2" data-v-df03f532${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, { icon: snackbarColor.value === "success" ? "mdi-check-circle" : "mdi-alert-circle" }, null, _parent, _scopeId));
						_push(` ${ssrInterpolate(snackbarMsg.value)}</div>`);
					} else return [createVNode("div", { class: "d-flex align-center ga-2" }, [createVNode(VIcon, { icon: snackbarColor.value === "success" ? "mdi-check-circle" : "mdi-alert-circle" }, null, 8, ["icon"]), createTextVNode(" " + toDisplayString(snackbarMsg.value), 1)])];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/campaigns.vue
var _sfc_setup = campaigns_vue_vue_type_script_setup_true_lang_default.setup;
campaigns_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/campaigns.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var campaigns_default = /*#__PURE__*/ _plugin_vue_export_helper_default(campaigns_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-df03f532"]]);

export { campaigns_default as default };
//# sourceMappingURL=campaigns-BE4ceMxq.mjs.map
