import { V as VSelect } from './VSelect-u-UCs2f0.mjs';
import { V as VList, a as VListItem } from './VList-Cl9exoxr.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VProgressCircular } from './VProgressCircular-BpY4aHkr.mjs';
import { V as VCard, a as VCardText, b as VCardTitle } from './VCard-DcnrgeKe.mjs';
import { V as VDialog } from './VDialog-DKTNQXq5.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { V as VSnackbar } from './VSnackbar-CZmO4RgC.mjs';
import { u as useMerchantStoreState } from './merchant-DBvshUVU.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { defineComponent, computed, ref, watch, withCtx, createTextVNode, createVNode, openBlock, createBlock, createCommentVNode, unref, toDisplayString, Fragment, renderList, withModifiers, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import '../virtual/entry.mjs';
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
import './forwardRefs-cpBbnYnl.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './VDivider-BADHi5Jd.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VAvatar-BATixjWT.mjs';
import './VBadge-D78xtx_J.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './ssrBoot-D5Sn8-vF.mjs';

//#region app/pages/account/store/campaigns/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const merchantState = useMerchantStoreState();
		const storeId = computed(() => merchantState.store?.id);
		const snackbar = ref({
			show: false,
			text: "",
			color: "success"
		});
		const campaigns = ref([]);
		const pending = ref(false);
		async function loadCampaigns() {
			if (!storeId.value) return;
			pending.value = true;
			try {
				const res = await api(`/api/v1/account/store/${storeId.value}/campaigns`);
				campaigns.value = res.data ?? [];
			} catch (error) {
				snackbar.value = {
					show: true,
					text: `تعذّر تحميل الحملات: ${mapFetchError(error).message}`,
					color: "error"
				};
			} finally {
				pending.value = false;
			}
		}
		watch(storeId, (newId) => {
			if (newId) loadCampaigns();
		}, { immediate: true });
		const isCreateModalOpen = ref(false);
		const saving = ref(false);
		const editingCampaign = ref(null);
		const form = ref({
			name: "",
			commission_type: "percentage",
			commission_value_minor: 1e3,
			starts_at: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
			ends_at: "",
			is_public_to_influencers: true,
			applies_to_all_products: true
		});
		function openCreateModal() {
			editingCampaign.value = null;
			form.value = {
				name: "",
				commission_type: "percentage",
				commission_value_minor: 1e3,
				starts_at: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
				ends_at: "",
				is_public_to_influencers: true,
				applies_to_all_products: true
			};
			isCreateModalOpen.value = true;
		}
		function editCampaign(campaign) {
			editingCampaign.value = campaign;
			form.value = {
				...campaign,
				starts_at: campaign.starts_at?.split("T")[0] || "",
				ends_at: campaign.ends_at?.split("T")[0] || ""
			};
			isCreateModalOpen.value = true;
		}
		async function saveCampaign() {
			try {
				saving.value = true;
				if (editingCampaign.value) {
					await api(`/api/v1/account/store/${storeId.value}/campaigns/${editingCampaign.value.id}`, {
						method: "PUT",
						body: form.value
					});
					snackbar.value = {
						show: true,
						text: "تم التعديل بنجاح",
						color: "success"
					};
				} else {
					await api(`/api/v1/account/store/${storeId.value}/campaigns`, {
						method: "POST",
						body: form.value
					});
					snackbar.value = {
						show: true,
						text: "تمت الإضافة بنجاح",
						color: "success"
					};
				}
				isCreateModalOpen.value = false;
				loadCampaigns();
			} catch (error) {
				snackbar.value = {
					show: true,
					text: error.message || "حدث خطأ",
					color: "error"
				};
			} finally {
				saving.value = false;
			}
		}
		async function publishCampaign(id) {
			try {
				await api(`/api/v1/account/store/${storeId.value}/campaigns/${id}/publish`, { method: "POST" });
				snackbar.value = {
					show: true,
					text: "تم النشر بنجاح",
					color: "success"
				};
				loadCampaigns();
			} catch (error) {
				snackbar.value = {
					show: true,
					text: error.message || "حدث خطأ",
					color: "error"
				};
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="d-flex align-center justify-space-between mb-6" data-aos="fade-down" data-aos-duration="800"><h1 class="text-h5 font-weight-bold">الحملات التسويقية للمشاهير</h1>`);
			_push(ssrRenderComponent(VBtn, {
				color: "primary",
				"prepend-icon": "mdi-plus",
				onClick: openCreateModal
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` حملة جديدة `);
					else return [createTextVNode(" حملة جديدة ")];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(VCard, {
				class: "mb-6",
				"data-aos": "fade-up"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (pending.value) _push(ssrRenderComponent(VCardText, { class: "text-center py-8" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VProgressCircular, {
									indeterminate: "",
									color: "primary"
								}, null, _parent, _scopeId));
								else return [createVNode(VProgressCircular, {
									indeterminate: "",
									color: "primary"
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						else if (campaigns.value.length === 0) {
							_push(`<div class="text-center py-12"${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, {
								icon: "mdi-bullhorn-outline",
								size: "48",
								color: "grey-lighten-1",
								class: "mb-4"
							}, null, _parent, _scopeId));
							_push(`<h3 class="text-h6 font-weight-medium mb-2"${_scopeId}>لا توجد حملات</h3><p class="text-body-2 text-medium-emphasis"${_scopeId}>لم تقم بإنشاء أي حملات تسويقية للمشاهير بعد.</p></div>`);
						} else _push(ssrRenderComponent(VList, { lines: "two" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<!--[-->`);
									ssrRenderList(campaigns.value, (campaign, index) => {
										_push(ssrRenderComponent(VListItem, {
											key: campaign.id,
											class: "border-b",
											"data-aos": "fade-up",
											"data-aos-delay": index % 10 * 100
										}, {
											title: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`<div class="font-weight-medium"${_scopeId}>${ssrInterpolate(campaign.name)}</div>`);
												else return [createVNode("div", { class: "font-weight-medium" }, toDisplayString(campaign.name), 1)];
											}),
											subtitle: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(`<div class="mt-1 d-flex align-center ga-2"${_scopeId}><span${_scopeId}>العمولة: ${ssrInterpolate(campaign.commission_type === "percentage" ? campaign.commission_value_minor / 100 + "%" : unref(displayPrice)(campaign.commission_amount ?? "0", campaign.currency))}</span><span${_scopeId}>•</span>`);
													_push(ssrRenderComponent(VChip, {
														color: campaign.status === "active" ? "success" : "grey",
														size: "small"
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`${ssrInterpolate(campaign.status === "active" ? "نشطة" : "مسودة")}`);
															else return [createTextVNode(toDisplayString(campaign.status === "active" ? "نشطة" : "مسودة"), 1)];
														}),
														_: 2
													}, _parent, _scopeId));
													_push(`</div>`);
												} else return [createVNode("div", { class: "mt-1 d-flex align-center ga-2" }, [
													createVNode("span", null, "العمولة: " + toDisplayString(campaign.commission_type === "percentage" ? campaign.commission_value_minor / 100 + "%" : unref(displayPrice)(campaign.commission_amount ?? "0", campaign.currency)), 1),
													createVNode("span", null, "•"),
													createVNode(VChip, {
														color: campaign.status === "active" ? "success" : "grey",
														size: "small"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(campaign.status === "active" ? "نشطة" : "مسودة"), 1)]),
														_: 2
													}, 1032, ["color"])
												])];
											}),
											append: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(`<div class="d-flex ga-2"${_scopeId}>`);
													_push(ssrRenderComponent(VBtn, {
														icon: "mdi-pencil",
														variant: "text",
														size: "small",
														color: "primary",
														onClick: ($event) => editCampaign(campaign)
													}, null, _parent, _scopeId));
													if (campaign.status === "draft") _push(ssrRenderComponent(VBtn, {
														variant: "flat",
														size: "small",
														color: "success",
														onClick: ($event) => publishCampaign(campaign.id)
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(` نشر `);
															else return [createTextVNode(" نشر ")];
														}),
														_: 2
													}, _parent, _scopeId));
													else _push(`<!---->`);
													_push(`</div>`);
												} else return [createVNode("div", { class: "d-flex ga-2" }, [createVNode(VBtn, {
													icon: "mdi-pencil",
													variant: "text",
													size: "small",
													color: "primary",
													onClick: ($event) => editCampaign(campaign)
												}, null, 8, ["onClick"]), campaign.status === "draft" ? (openBlock(), createBlock(VBtn, {
													key: 0,
													variant: "flat",
													size: "small",
													color: "success",
													onClick: ($event) => publishCampaign(campaign.id)
												}, {
													default: withCtx(() => [createTextVNode(" نشر ")]),
													_: 1
												}, 8, ["onClick"])) : createCommentVNode("", true)])];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]-->`);
								} else return [(openBlock(true), createBlock(Fragment, null, renderList(campaigns.value, (campaign, index) => {
									return openBlock(), createBlock(VListItem, {
										key: campaign.id,
										class: "border-b",
										"data-aos": "fade-up",
										"data-aos-delay": index % 10 * 100
									}, {
										title: withCtx(() => [createVNode("div", { class: "font-weight-medium" }, toDisplayString(campaign.name), 1)]),
										subtitle: withCtx(() => [createVNode("div", { class: "mt-1 d-flex align-center ga-2" }, [
											createVNode("span", null, "العمولة: " + toDisplayString(campaign.commission_type === "percentage" ? campaign.commission_value_minor / 100 + "%" : unref(displayPrice)(campaign.commission_amount ?? "0", campaign.currency)), 1),
											createVNode("span", null, "•"),
											createVNode(VChip, {
												color: campaign.status === "active" ? "success" : "grey",
												size: "small"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(campaign.status === "active" ? "نشطة" : "مسودة"), 1)]),
												_: 2
											}, 1032, ["color"])
										])]),
										append: withCtx(() => [createVNode("div", { class: "d-flex ga-2" }, [createVNode(VBtn, {
											icon: "mdi-pencil",
											variant: "text",
											size: "small",
											color: "primary",
											onClick: ($event) => editCampaign(campaign)
										}, null, 8, ["onClick"]), campaign.status === "draft" ? (openBlock(), createBlock(VBtn, {
											key: 0,
											variant: "flat",
											size: "small",
											color: "success",
											onClick: ($event) => publishCampaign(campaign.id)
										}, {
											default: withCtx(() => [createTextVNode(" نشر ")]),
											_: 1
										}, 8, ["onClick"])) : createCommentVNode("", true)])]),
										_: 2
									}, 1032, ["data-aos-delay"]);
								}), 128))];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [pending.value ? (openBlock(), createBlock(VCardText, {
						key: 0,
						class: "text-center py-8"
					}, {
						default: withCtx(() => [createVNode(VProgressCircular, {
							indeterminate: "",
							color: "primary"
						})]),
						_: 1
					})) : campaigns.value.length === 0 ? (openBlock(), createBlock("div", {
						key: 1,
						class: "text-center py-12"
					}, [
						createVNode(VIcon, {
							icon: "mdi-bullhorn-outline",
							size: "48",
							color: "grey-lighten-1",
							class: "mb-4"
						}),
						createVNode("h3", { class: "text-h6 font-weight-medium mb-2" }, "لا توجد حملات"),
						createVNode("p", { class: "text-body-2 text-medium-emphasis" }, "لم تقم بإنشاء أي حملات تسويقية للمشاهير بعد.")
					])) : (openBlock(), createBlock(VList, {
						key: 2,
						lines: "two"
					}, {
						default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(campaigns.value, (campaign, index) => {
							return openBlock(), createBlock(VListItem, {
								key: campaign.id,
								class: "border-b",
								"data-aos": "fade-up",
								"data-aos-delay": index % 10 * 100
							}, {
								title: withCtx(() => [createVNode("div", { class: "font-weight-medium" }, toDisplayString(campaign.name), 1)]),
								subtitle: withCtx(() => [createVNode("div", { class: "mt-1 d-flex align-center ga-2" }, [
									createVNode("span", null, "العمولة: " + toDisplayString(campaign.commission_type === "percentage" ? campaign.commission_value_minor / 100 + "%" : unref(displayPrice)(campaign.commission_amount ?? "0", campaign.currency)), 1),
									createVNode("span", null, "•"),
									createVNode(VChip, {
										color: campaign.status === "active" ? "success" : "grey",
										size: "small"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(campaign.status === "active" ? "نشطة" : "مسودة"), 1)]),
										_: 2
									}, 1032, ["color"])
								])]),
								append: withCtx(() => [createVNode("div", { class: "d-flex ga-2" }, [createVNode(VBtn, {
									icon: "mdi-pencil",
									variant: "text",
									size: "small",
									color: "primary",
									onClick: ($event) => editCampaign(campaign)
								}, null, 8, ["onClick"]), campaign.status === "draft" ? (openBlock(), createBlock(VBtn, {
									key: 0,
									variant: "flat",
									size: "small",
									color: "success",
									onClick: ($event) => publishCampaign(campaign.id)
								}, {
									default: withCtx(() => [createTextVNode(" نشر ")]),
									_: 1
								}, 8, ["onClick"])) : createCommentVNode("", true)])]),
								_: 2
							}, 1032, ["data-aos-delay"]);
						}), 128))]),
						_: 1
					}))];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(VDialog, {
				modelValue: isCreateModalOpen.value,
				"onUpdate:modelValue": ($event) => isCreateModalOpen.value = $event,
				"max-width": "600px"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VCard, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(VCardTitle, { class: "text-h6 pt-4 px-6" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(editingCampaign.value ? "تعديل حملة" : "إنشاء حملة جديدة")}`);
										else return [createTextVNode(toDisplayString(editingCampaign.value ? "تعديل حملة" : "إنشاء حملة جديدة"), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VCardText, { class: "px-6 pt-4 pb-2" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VForm, {
											onSubmit: saveCampaign,
											ref: "formRef"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(VTextField, {
														modelValue: form.value.name,
														"onUpdate:modelValue": ($event) => form.value.name = $event,
														label: "اسم الحملة",
														placeholder: "مثال: حملة العودة للمدارس",
														variant: "outlined",
														class: "mb-4",
														required: ""
													}, null, _parent, _scopeId));
													_push(ssrRenderComponent(VRow, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(VCol, {
																	cols: "12",
																	sm: "6"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(VSelect, {
																			modelValue: form.value.commission_type,
																			"onUpdate:modelValue": ($event) => form.value.commission_type = $event,
																			items: [{
																				title: "نسبة مئوية",
																				value: "percentage"
																			}, {
																				title: "مبلغ ثابت",
																				value: "fixed"
																			}],
																			label: "نوع العمولة",
																			variant: "outlined"
																		}, null, _parent, _scopeId));
																		else return [createVNode(VSelect, {
																			modelValue: form.value.commission_type,
																			"onUpdate:modelValue": ($event) => form.value.commission_type = $event,
																			items: [{
																				title: "نسبة مئوية",
																				value: "percentage"
																			}, {
																				title: "مبلغ ثابت",
																				value: "fixed"
																			}],
																			label: "نوع العمولة",
																			variant: "outlined"
																		}, null, 8, ["modelValue", "onUpdate:modelValue"])];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(VCol, {
																	cols: "12",
																	sm: "6"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(VTextField, {
																			modelValue: form.value.commission_value_minor,
																			"onUpdate:modelValue": ($event) => form.value.commission_value_minor = $event,
																			type: "number",
																			min: "1",
																			label: "القيمة (المبلغ بأصغر وحدة للعملة، أو النسبة×100)",
																			variant: "outlined",
																			required: ""
																		}, null, _parent, _scopeId));
																		else return [createVNode(VTextField, {
																			modelValue: form.value.commission_value_minor,
																			"onUpdate:modelValue": ($event) => form.value.commission_value_minor = $event,
																			type: "number",
																			min: "1",
																			label: "القيمة (المبلغ بأصغر وحدة للعملة، أو النسبة×100)",
																			variant: "outlined",
																			required: ""
																		}, null, 8, ["modelValue", "onUpdate:modelValue"])];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [createVNode(VCol, {
																cols: "12",
																sm: "6"
															}, {
																default: withCtx(() => [createVNode(VSelect, {
																	modelValue: form.value.commission_type,
																	"onUpdate:modelValue": ($event) => form.value.commission_type = $event,
																	items: [{
																		title: "نسبة مئوية",
																		value: "percentage"
																	}, {
																		title: "مبلغ ثابت",
																		value: "fixed"
																	}],
																	label: "نوع العمولة",
																	variant: "outlined"
																}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																_: 1
															}), createVNode(VCol, {
																cols: "12",
																sm: "6"
															}, {
																default: withCtx(() => [createVNode(VTextField, {
																	modelValue: form.value.commission_value_minor,
																	"onUpdate:modelValue": ($event) => form.value.commission_value_minor = $event,
																	type: "number",
																	min: "1",
																	label: "القيمة (المبلغ بأصغر وحدة للعملة، أو النسبة×100)",
																	variant: "outlined",
																	required: ""
																}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(VRow, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(VCol, {
																	cols: "12",
																	sm: "6"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(VTextField, {
																			modelValue: form.value.starts_at,
																			"onUpdate:modelValue": ($event) => form.value.starts_at = $event,
																			type: "date",
																			label: "تاريخ البدء",
																			variant: "outlined",
																			required: ""
																		}, null, _parent, _scopeId));
																		else return [createVNode(VTextField, {
																			modelValue: form.value.starts_at,
																			"onUpdate:modelValue": ($event) => form.value.starts_at = $event,
																			type: "date",
																			label: "تاريخ البدء",
																			variant: "outlined",
																			required: ""
																		}, null, 8, ["modelValue", "onUpdate:modelValue"])];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(VCol, {
																	cols: "12",
																	sm: "6"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(VTextField, {
																			modelValue: form.value.ends_at,
																			"onUpdate:modelValue": ($event) => form.value.ends_at = $event,
																			type: "date",
																			label: "تاريخ الانتهاء",
																			variant: "outlined"
																		}, null, _parent, _scopeId));
																		else return [createVNode(VTextField, {
																			modelValue: form.value.ends_at,
																			"onUpdate:modelValue": ($event) => form.value.ends_at = $event,
																			type: "date",
																			label: "تاريخ الانتهاء",
																			variant: "outlined"
																		}, null, 8, ["modelValue", "onUpdate:modelValue"])];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [createVNode(VCol, {
																cols: "12",
																sm: "6"
															}, {
																default: withCtx(() => [createVNode(VTextField, {
																	modelValue: form.value.starts_at,
																	"onUpdate:modelValue": ($event) => form.value.starts_at = $event,
																	type: "date",
																	label: "تاريخ البدء",
																	variant: "outlined",
																	required: ""
																}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																_: 1
															}), createVNode(VCol, {
																cols: "12",
																sm: "6"
															}, {
																default: withCtx(() => [createVNode(VTextField, {
																	modelValue: form.value.ends_at,
																	"onUpdate:modelValue": ($event) => form.value.ends_at = $event,
																	type: "date",
																	label: "تاريخ الانتهاء",
																	variant: "outlined"
																}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(VSwitch, {
														modelValue: form.value.is_public_to_influencers,
														"onUpdate:modelValue": ($event) => form.value.is_public_to_influencers = $event,
														label: "متاحة لجميع المشاهير؟",
														color: "primary",
														inset: ""
													}, null, _parent, _scopeId));
													_push(ssrRenderComponent(VSwitch, {
														modelValue: form.value.applies_to_all_products,
														"onUpdate:modelValue": ($event) => form.value.applies_to_all_products = $event,
														label: "تطبق على جميع المنتجات؟",
														color: "primary",
														inset: ""
													}, null, _parent, _scopeId));
													_push(`<div class="d-flex justify-end ga-3 mt-4"${_scopeId}>`);
													_push(ssrRenderComponent(VBtn, {
														variant: "text",
														color: "grey",
														onClick: ($event) => isCreateModalOpen.value = false
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`إلغاء`);
															else return [createTextVNode("إلغاء")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(VBtn, {
														type: "submit",
														color: "primary",
														loading: saving.value
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`حفظ`);
															else return [createTextVNode("حفظ")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`</div>`);
												} else return [
													createVNode(VTextField, {
														modelValue: form.value.name,
														"onUpdate:modelValue": ($event) => form.value.name = $event,
														label: "اسم الحملة",
														placeholder: "مثال: حملة العودة للمدارس",
														variant: "outlined",
														class: "mb-4",
														required: ""
													}, null, 8, ["modelValue", "onUpdate:modelValue"]),
													createVNode(VRow, null, {
														default: withCtx(() => [createVNode(VCol, {
															cols: "12",
															sm: "6"
														}, {
															default: withCtx(() => [createVNode(VSelect, {
																modelValue: form.value.commission_type,
																"onUpdate:modelValue": ($event) => form.value.commission_type = $event,
																items: [{
																	title: "نسبة مئوية",
																	value: "percentage"
																}, {
																	title: "مبلغ ثابت",
																	value: "fixed"
																}],
																label: "نوع العمولة",
																variant: "outlined"
															}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
															_: 1
														}), createVNode(VCol, {
															cols: "12",
															sm: "6"
														}, {
															default: withCtx(() => [createVNode(VTextField, {
																modelValue: form.value.commission_value_minor,
																"onUpdate:modelValue": ($event) => form.value.commission_value_minor = $event,
																type: "number",
																min: "1",
																label: "القيمة (المبلغ بأصغر وحدة للعملة، أو النسبة×100)",
																variant: "outlined",
																required: ""
															}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
															_: 1
														})]),
														_: 1
													}),
													createVNode(VRow, null, {
														default: withCtx(() => [createVNode(VCol, {
															cols: "12",
															sm: "6"
														}, {
															default: withCtx(() => [createVNode(VTextField, {
																modelValue: form.value.starts_at,
																"onUpdate:modelValue": ($event) => form.value.starts_at = $event,
																type: "date",
																label: "تاريخ البدء",
																variant: "outlined",
																required: ""
															}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
															_: 1
														}), createVNode(VCol, {
															cols: "12",
															sm: "6"
														}, {
															default: withCtx(() => [createVNode(VTextField, {
																modelValue: form.value.ends_at,
																"onUpdate:modelValue": ($event) => form.value.ends_at = $event,
																type: "date",
																label: "تاريخ الانتهاء",
																variant: "outlined"
															}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
															_: 1
														})]),
														_: 1
													}),
													createVNode(VSwitch, {
														modelValue: form.value.is_public_to_influencers,
														"onUpdate:modelValue": ($event) => form.value.is_public_to_influencers = $event,
														label: "متاحة لجميع المشاهير؟",
														color: "primary",
														inset: ""
													}, null, 8, ["modelValue", "onUpdate:modelValue"]),
													createVNode(VSwitch, {
														modelValue: form.value.applies_to_all_products,
														"onUpdate:modelValue": ($event) => form.value.applies_to_all_products = $event,
														label: "تطبق على جميع المنتجات؟",
														color: "primary",
														inset: ""
													}, null, 8, ["modelValue", "onUpdate:modelValue"]),
													createVNode("div", { class: "d-flex justify-end ga-3 mt-4" }, [createVNode(VBtn, {
														variant: "text",
														color: "grey",
														onClick: ($event) => isCreateModalOpen.value = false
													}, {
														default: withCtx(() => [createTextVNode("إلغاء")]),
														_: 1
													}, 8, ["onClick"]), createVNode(VBtn, {
														type: "submit",
														color: "primary",
														loading: saving.value
													}, {
														default: withCtx(() => [createTextVNode("حفظ")]),
														_: 1
													}, 8, ["loading"])])
												];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(VForm, {
											onSubmit: withModifiers(saveCampaign, ["prevent"]),
											ref: "formRef"
										}, {
											default: withCtx(() => [
												createVNode(VTextField, {
													modelValue: form.value.name,
													"onUpdate:modelValue": ($event) => form.value.name = $event,
													label: "اسم الحملة",
													placeholder: "مثال: حملة العودة للمدارس",
													variant: "outlined",
													class: "mb-4",
													required: ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"]),
												createVNode(VRow, null, {
													default: withCtx(() => [createVNode(VCol, {
														cols: "12",
														sm: "6"
													}, {
														default: withCtx(() => [createVNode(VSelect, {
															modelValue: form.value.commission_type,
															"onUpdate:modelValue": ($event) => form.value.commission_type = $event,
															items: [{
																title: "نسبة مئوية",
																value: "percentage"
															}, {
																title: "مبلغ ثابت",
																value: "fixed"
															}],
															label: "نوع العمولة",
															variant: "outlined"
														}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
														_: 1
													}), createVNode(VCol, {
														cols: "12",
														sm: "6"
													}, {
														default: withCtx(() => [createVNode(VTextField, {
															modelValue: form.value.commission_value_minor,
															"onUpdate:modelValue": ($event) => form.value.commission_value_minor = $event,
															type: "number",
															min: "1",
															label: "القيمة (المبلغ بأصغر وحدة للعملة، أو النسبة×100)",
															variant: "outlined",
															required: ""
														}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
														_: 1
													})]),
													_: 1
												}),
												createVNode(VRow, null, {
													default: withCtx(() => [createVNode(VCol, {
														cols: "12",
														sm: "6"
													}, {
														default: withCtx(() => [createVNode(VTextField, {
															modelValue: form.value.starts_at,
															"onUpdate:modelValue": ($event) => form.value.starts_at = $event,
															type: "date",
															label: "تاريخ البدء",
															variant: "outlined",
															required: ""
														}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
														_: 1
													}), createVNode(VCol, {
														cols: "12",
														sm: "6"
													}, {
														default: withCtx(() => [createVNode(VTextField, {
															modelValue: form.value.ends_at,
															"onUpdate:modelValue": ($event) => form.value.ends_at = $event,
															type: "date",
															label: "تاريخ الانتهاء",
															variant: "outlined"
														}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
														_: 1
													})]),
													_: 1
												}),
												createVNode(VSwitch, {
													modelValue: form.value.is_public_to_influencers,
													"onUpdate:modelValue": ($event) => form.value.is_public_to_influencers = $event,
													label: "متاحة لجميع المشاهير؟",
													color: "primary",
													inset: ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"]),
												createVNode(VSwitch, {
													modelValue: form.value.applies_to_all_products,
													"onUpdate:modelValue": ($event) => form.value.applies_to_all_products = $event,
													label: "تطبق على جميع المنتجات؟",
													color: "primary",
													inset: ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"]),
												createVNode("div", { class: "d-flex justify-end ga-3 mt-4" }, [createVNode(VBtn, {
													variant: "text",
													color: "grey",
													onClick: ($event) => isCreateModalOpen.value = false
												}, {
													default: withCtx(() => [createTextVNode("إلغاء")]),
													_: 1
												}, 8, ["onClick"]), createVNode(VBtn, {
													type: "submit",
													color: "primary",
													loading: saving.value
												}, {
													default: withCtx(() => [createTextVNode("حفظ")]),
													_: 1
												}, 8, ["loading"])])
											]),
											_: 1
										}, 512)];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [createVNode(VCardTitle, { class: "text-h6 pt-4 px-6" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(editingCampaign.value ? "تعديل حملة" : "إنشاء حملة جديدة"), 1)]),
								_: 1
							}), createVNode(VCardText, { class: "px-6 pt-4 pb-2" }, {
								default: withCtx(() => [createVNode(VForm, {
									onSubmit: withModifiers(saveCampaign, ["prevent"]),
									ref: "formRef"
								}, {
									default: withCtx(() => [
										createVNode(VTextField, {
											modelValue: form.value.name,
											"onUpdate:modelValue": ($event) => form.value.name = $event,
											label: "اسم الحملة",
											placeholder: "مثال: حملة العودة للمدارس",
											variant: "outlined",
											class: "mb-4",
											required: ""
										}, null, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode(VRow, null, {
											default: withCtx(() => [createVNode(VCol, {
												cols: "12",
												sm: "6"
											}, {
												default: withCtx(() => [createVNode(VSelect, {
													modelValue: form.value.commission_type,
													"onUpdate:modelValue": ($event) => form.value.commission_type = $event,
													items: [{
														title: "نسبة مئوية",
														value: "percentage"
													}, {
														title: "مبلغ ثابت",
														value: "fixed"
													}],
													label: "نوع العمولة",
													variant: "outlined"
												}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
												_: 1
											}), createVNode(VCol, {
												cols: "12",
												sm: "6"
											}, {
												default: withCtx(() => [createVNode(VTextField, {
													modelValue: form.value.commission_value_minor,
													"onUpdate:modelValue": ($event) => form.value.commission_value_minor = $event,
													type: "number",
													min: "1",
													label: "القيمة (المبلغ بأصغر وحدة للعملة، أو النسبة×100)",
													variant: "outlined",
													required: ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
												_: 1
											})]),
											_: 1
										}),
										createVNode(VRow, null, {
											default: withCtx(() => [createVNode(VCol, {
												cols: "12",
												sm: "6"
											}, {
												default: withCtx(() => [createVNode(VTextField, {
													modelValue: form.value.starts_at,
													"onUpdate:modelValue": ($event) => form.value.starts_at = $event,
													type: "date",
													label: "تاريخ البدء",
													variant: "outlined",
													required: ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
												_: 1
											}), createVNode(VCol, {
												cols: "12",
												sm: "6"
											}, {
												default: withCtx(() => [createVNode(VTextField, {
													modelValue: form.value.ends_at,
													"onUpdate:modelValue": ($event) => form.value.ends_at = $event,
													type: "date",
													label: "تاريخ الانتهاء",
													variant: "outlined"
												}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
												_: 1
											})]),
											_: 1
										}),
										createVNode(VSwitch, {
											modelValue: form.value.is_public_to_influencers,
											"onUpdate:modelValue": ($event) => form.value.is_public_to_influencers = $event,
											label: "متاحة لجميع المشاهير؟",
											color: "primary",
											inset: ""
										}, null, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode(VSwitch, {
											modelValue: form.value.applies_to_all_products,
											"onUpdate:modelValue": ($event) => form.value.applies_to_all_products = $event,
											label: "تطبق على جميع المنتجات؟",
											color: "primary",
											inset: ""
										}, null, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode("div", { class: "d-flex justify-end ga-3 mt-4" }, [createVNode(VBtn, {
											variant: "text",
											color: "grey",
											onClick: ($event) => isCreateModalOpen.value = false
										}, {
											default: withCtx(() => [createTextVNode("إلغاء")]),
											_: 1
										}, 8, ["onClick"]), createVNode(VBtn, {
											type: "submit",
											color: "primary",
											loading: saving.value
										}, {
											default: withCtx(() => [createTextVNode("حفظ")]),
											_: 1
										}, 8, ["loading"])])
									]),
									_: 1
								}, 512)]),
								_: 1
							})];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VCard, null, {
						default: withCtx(() => [createVNode(VCardTitle, { class: "text-h6 pt-4 px-6" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(editingCampaign.value ? "تعديل حملة" : "إنشاء حملة جديدة"), 1)]),
							_: 1
						}), createVNode(VCardText, { class: "px-6 pt-4 pb-2" }, {
							default: withCtx(() => [createVNode(VForm, {
								onSubmit: withModifiers(saveCampaign, ["prevent"]),
								ref: "formRef"
							}, {
								default: withCtx(() => [
									createVNode(VTextField, {
										modelValue: form.value.name,
										"onUpdate:modelValue": ($event) => form.value.name = $event,
										label: "اسم الحملة",
										placeholder: "مثال: حملة العودة للمدارس",
										variant: "outlined",
										class: "mb-4",
										required: ""
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(VRow, null, {
										default: withCtx(() => [createVNode(VCol, {
											cols: "12",
											sm: "6"
										}, {
											default: withCtx(() => [createVNode(VSelect, {
												modelValue: form.value.commission_type,
												"onUpdate:modelValue": ($event) => form.value.commission_type = $event,
												items: [{
													title: "نسبة مئوية",
													value: "percentage"
												}, {
													title: "مبلغ ثابت",
													value: "fixed"
												}],
												label: "نوع العمولة",
												variant: "outlined"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 1
										}), createVNode(VCol, {
											cols: "12",
											sm: "6"
										}, {
											default: withCtx(() => [createVNode(VTextField, {
												modelValue: form.value.commission_value_minor,
												"onUpdate:modelValue": ($event) => form.value.commission_value_minor = $event,
												type: "number",
												min: "1",
												label: "القيمة (المبلغ بأصغر وحدة للعملة، أو النسبة×100)",
												variant: "outlined",
												required: ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VRow, null, {
										default: withCtx(() => [createVNode(VCol, {
											cols: "12",
											sm: "6"
										}, {
											default: withCtx(() => [createVNode(VTextField, {
												modelValue: form.value.starts_at,
												"onUpdate:modelValue": ($event) => form.value.starts_at = $event,
												type: "date",
												label: "تاريخ البدء",
												variant: "outlined",
												required: ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 1
										}), createVNode(VCol, {
											cols: "12",
											sm: "6"
										}, {
											default: withCtx(() => [createVNode(VTextField, {
												modelValue: form.value.ends_at,
												"onUpdate:modelValue": ($event) => form.value.ends_at = $event,
												type: "date",
												label: "تاريخ الانتهاء",
												variant: "outlined"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VSwitch, {
										modelValue: form.value.is_public_to_influencers,
										"onUpdate:modelValue": ($event) => form.value.is_public_to_influencers = $event,
										label: "متاحة لجميع المشاهير؟",
										color: "primary",
										inset: ""
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(VSwitch, {
										modelValue: form.value.applies_to_all_products,
										"onUpdate:modelValue": ($event) => form.value.applies_to_all_products = $event,
										label: "تطبق على جميع المنتجات؟",
										color: "primary",
										inset: ""
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode("div", { class: "d-flex justify-end ga-3 mt-4" }, [createVNode(VBtn, {
										variant: "text",
										color: "grey",
										onClick: ($event) => isCreateModalOpen.value = false
									}, {
										default: withCtx(() => [createTextVNode("إلغاء")]),
										_: 1
									}, 8, ["onClick"]), createVNode(VBtn, {
										type: "submit",
										color: "primary",
										loading: saving.value
									}, {
										default: withCtx(() => [createTextVNode("حفظ")]),
										_: 1
									}, 8, ["loading"])])
								]),
								_: 1
							}, 512)]),
							_: 1
						})]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(VSnackbar, {
				modelValue: snackbar.value.show,
				"onUpdate:modelValue": ($event) => snackbar.value.show = $event,
				color: snackbar.value.color,
				location: "top"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VBtn, {
						variant: "text",
						icon: "mdi-close",
						onClick: ($event) => snackbar.value.show = false
					}, null, _parent, _scopeId));
					else return [createVNode(VBtn, {
						variant: "text",
						icon: "mdi-close",
						onClick: ($event) => snackbar.value.show = false
					}, null, 8, ["onClick"])];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(snackbar.value.text)} `);
					else return [createTextVNode(toDisplayString(snackbar.value.text) + " ", 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/store/campaigns/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/campaigns/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var campaigns_default = index_vue_vue_type_script_setup_true_lang_default;

export { campaigns_default as default };
//# sourceMappingURL=campaigns-D18PuuaM.mjs.map
