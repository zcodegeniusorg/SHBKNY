import { u as useHead$1 } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { a as VCardText, V as VCard } from './VCard-DcnrgeKe.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, ref, unref, computed, watch, mergeProps, withCtx, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from 'vue';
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
import './density-DwNrJ-q5.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './transitions-B-gL5Oud.mjs';
import './http-CY3k4che.mjs';
import './auth-xTqoD1xO.mjs';
import './admin-access-DCHDyI_R.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VAlert-DfwXkw-b.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/components/admin/FeatureFlagToggle.vue?vue&type=script&setup=true&lang.ts
var FeatureFlagToggle_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FeatureFlagToggle",
	__ssrInlineRender: true,
	props: {
		flags: {},
		loading: {
			type: Boolean,
			default: false
		},
		saving: {
			type: Boolean,
			default: false
		},
		canManage: {
			type: Boolean,
			default: true
		}
	},
	emits: ["save"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		let idCounter = 0;
		const draft = ref([]);
		const baseline = ref({});
		const dirtyCount = computed(() => draft.value.filter((row) => isDirty(row)).length);
		function sync() {
			draft.value = props.flags.map((flag) => ({
				id: ++idCounter,
				key: flag.key,
				name: flag.name,
				description: flag.description ?? "",
				is_enabled: flag.is_enabled,
				isNew: false
			}));
			baseline.value = Object.fromEntries(props.flags.map((flag) => [flag.key, flag]));
		}
		function addRow() {
			draft.value.push({
				id: ++idCounter,
				key: "",
				name: "",
				description: "",
				is_enabled: false,
				isNew: true
			});
		}
		function removeRow(id) {
			draft.value = draft.value.filter((row) => row.id !== id);
		}
		function isDirty(row) {
			if (row.isNew) return row.key.trim() !== "" || row.name.trim() !== "" || row.description.trim() !== "" || row.is_enabled;
			const base = baseline.value[row.key];
			if (!base) return true;
			return base.name !== row.name || (base.description ?? "") !== row.description || base.is_enabled !== row.is_enabled;
		}
		function submit() {
			const items = draft.value.filter((row) => isDirty(row) && !row.isNew).map(({ key, name, description, is_enabled }) => ({
				key,
				name,
				description: description.trim() === "" ? null : description.trim(),
				is_enabled
			})).concat(draft.value.filter((row) => row.isNew && row.key.trim() !== "").map(({ key, name, description, is_enabled }) => ({
				key: key.trim(),
				name: name.trim(),
				description: description.trim() === "" ? null : description.trim(),
				is_enabled
			})));
			if (items.length > 0) emit("save", items);
		}
		watch(() => props.flags, () => sync(), {
			immediate: true,
			deep: true
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			_push(ssrRenderComponent(_component_BaseCard, mergeProps({ border: "" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VCardText, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex flex-wrap align-center ga-2 mb-4"${_scopeId}><div class="flex-grow-1"${_scopeId}><div class="text-h6 font-weight-bold"${_scopeId}>مفاتيح الميزات</div><p class="text-body-2 text-slate-600 mb-0"${_scopeId}>تشغيل/إيقاف أي قسم في المنصة دون تعديل الكود.</p></div>`);
								if (__props.canManage) _push(ssrRenderComponent(_component_BaseButton, {
									label: "إضافة مفتاح جديد",
									variant: "soft",
									disabled: __props.saving,
									onClick: addRow
								}, null, _parent, _scopeId));
								else _push(`<!---->`);
								if (__props.canManage) _push(ssrRenderComponent(_component_BaseButton, {
									label: "حفظ التغييرات",
									loading: __props.saving,
									disabled: __props.saving || !unref(dirtyCount),
									onClick: submit
								}, null, _parent, _scopeId));
								else _push(`<!---->`);
								_push(`</div>`);
								if (!__props.loading && unref(draft).length === 0) _push(ssrRenderComponent(_component_BaseEmptyState, {
									icon: "mdi-flag-outline",
									title: "لا توجد مفاتيح ميزات",
									text: "أضف أول مفتاح ميزة للتحكم في أقسام المنصة."
								}, null, _parent, _scopeId));
								else _push(ssrRenderComponent(VRow, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<!--[-->`);
											ssrRenderList(unref(draft), (row) => {
												_push(ssrRenderComponent(VCol, {
													key: row.id,
													cols: "12"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(VCard, {
															variant: "flat",
															color: "grey-lighten-4",
															border: false,
															rounded: "lg",
															class: "pa-3 flag-row"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(VRow, {
																		align: "center",
																		class: "flex-grow-1"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				_push(ssrRenderComponent(VCol, {
																					cols: "12",
																					md: "5"
																				}, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) {
																							_push(ssrRenderComponent(VTextField, {
																								modelValue: row.key,
																								"onUpdate:modelValue": ($event) => row.key = $event,
																								label: "المفتاح",
																								readonly: !__props.canManage || !row.isNew,
																								disabled: __props.saving,
																								"hide-details": "",
																								density: "compact",
																								class: "mb-2 mb-md-0"
																							}, null, _parent, _scopeId));
																							if (isDirty(row)) _push(ssrRenderComponent(VIcon, {
																								icon: "mdi-circle",
																								size: "12",
																								color: "warning",
																								class: "mt-1"
																							}, null, _parent, _scopeId));
																							else _push(`<!---->`);
																						} else return [createVNode(VTextField, {
																							modelValue: row.key,
																							"onUpdate:modelValue": ($event) => row.key = $event,
																							label: "المفتاح",
																							readonly: !__props.canManage || !row.isNew,
																							disabled: __props.saving,
																							"hide-details": "",
																							density: "compact",
																							class: "mb-2 mb-md-0"
																						}, null, 8, [
																							"modelValue",
																							"onUpdate:modelValue",
																							"readonly",
																							"disabled"
																						]), isDirty(row) ? (openBlock(), createBlock(VIcon, {
																							key: 0,
																							icon: "mdi-circle",
																							size: "12",
																							color: "warning",
																							class: "mt-1"
																						})) : createCommentVNode("", true)];
																					}),
																					_: 2
																				}, _parent, _scopeId));
																				_push(ssrRenderComponent(VCol, {
																					cols: "12",
																					md: "4"
																				}, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(ssrRenderComponent(VTextField, {
																							modelValue: row.name,
																							"onUpdate:modelValue": ($event) => row.name = $event,
																							label: "الاسم المعروض",
																							readonly: !__props.canManage,
																							disabled: __props.saving,
																							"hide-details": "",
																							density: "compact",
																							class: "mb-2 mb-md-0"
																						}, null, _parent, _scopeId));
																						else return [createVNode(VTextField, {
																							modelValue: row.name,
																							"onUpdate:modelValue": ($event) => row.name = $event,
																							label: "الاسم المعروض",
																							readonly: !__props.canManage,
																							disabled: __props.saving,
																							"hide-details": "",
																							density: "compact",
																							class: "mb-2 mb-md-0"
																						}, null, 8, [
																							"modelValue",
																							"onUpdate:modelValue",
																							"readonly",
																							"disabled"
																						])];
																					}),
																					_: 2
																				}, _parent, _scopeId));
																				_push(ssrRenderComponent(VCol, {
																					cols: "auto",
																					class: "d-flex align-center ga-2"
																				}, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) {
																							_push(ssrRenderComponent(VSwitch, {
																								modelValue: row.is_enabled,
																								"onUpdate:modelValue": ($event) => row.is_enabled = $event,
																								disabled: __props.saving || !__props.canManage,
																								label: row.is_enabled ? "مُفعّل" : "مُعطّل",
																								color: "accent",
																								"hide-details": "",
																								density: "compact"
																							}, null, _parent, _scopeId));
																							if (row.isNew) _push(ssrRenderComponent(VBtn, {
																								icon: "",
																								variant: "text",
																								color: "error",
																								size: "small",
																								disabled: __props.saving,
																								"aria-label": "حذف",
																								title: "حذف",
																								onClick: ($event) => removeRow(row.id)
																							}, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(ssrRenderComponent(VIcon, { icon: "mdi-close" }, null, _parent, _scopeId));
																									else return [createVNode(VIcon, { icon: "mdi-close" })];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else _push(`<!---->`);
																						} else return [createVNode(VSwitch, {
																							modelValue: row.is_enabled,
																							"onUpdate:modelValue": ($event) => row.is_enabled = $event,
																							disabled: __props.saving || !__props.canManage,
																							label: row.is_enabled ? "مُفعّل" : "مُعطّل",
																							color: "accent",
																							"hide-details": "",
																							density: "compact"
																						}, null, 8, [
																							"modelValue",
																							"onUpdate:modelValue",
																							"disabled",
																							"label"
																						]), row.isNew ? (openBlock(), createBlock(VBtn, {
																							key: 0,
																							icon: "",
																							variant: "text",
																							color: "error",
																							size: "small",
																							disabled: __props.saving,
																							"aria-label": "حذف",
																							title: "حذف",
																							onClick: ($event) => removeRow(row.id)
																						}, {
																							default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
																							_: 1
																						}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)];
																					}),
																					_: 2
																				}, _parent, _scopeId));
																			} else return [
																				createVNode(VCol, {
																					cols: "12",
																					md: "5"
																				}, {
																					default: withCtx(() => [createVNode(VTextField, {
																						modelValue: row.key,
																						"onUpdate:modelValue": ($event) => row.key = $event,
																						label: "المفتاح",
																						readonly: !__props.canManage || !row.isNew,
																						disabled: __props.saving,
																						"hide-details": "",
																						density: "compact",
																						class: "mb-2 mb-md-0"
																					}, null, 8, [
																						"modelValue",
																						"onUpdate:modelValue",
																						"readonly",
																						"disabled"
																					]), isDirty(row) ? (openBlock(), createBlock(VIcon, {
																						key: 0,
																						icon: "mdi-circle",
																						size: "12",
																						color: "warning",
																						class: "mt-1"
																					})) : createCommentVNode("", true)]),
																					_: 2
																				}, 1024),
																				createVNode(VCol, {
																					cols: "12",
																					md: "4"
																				}, {
																					default: withCtx(() => [createVNode(VTextField, {
																						modelValue: row.name,
																						"onUpdate:modelValue": ($event) => row.name = $event,
																						label: "الاسم المعروض",
																						readonly: !__props.canManage,
																						disabled: __props.saving,
																						"hide-details": "",
																						density: "compact",
																						class: "mb-2 mb-md-0"
																					}, null, 8, [
																						"modelValue",
																						"onUpdate:modelValue",
																						"readonly",
																						"disabled"
																					])]),
																					_: 2
																				}, 1024),
																				createVNode(VCol, {
																					cols: "auto",
																					class: "d-flex align-center ga-2"
																				}, {
																					default: withCtx(() => [createVNode(VSwitch, {
																						modelValue: row.is_enabled,
																						"onUpdate:modelValue": ($event) => row.is_enabled = $event,
																						disabled: __props.saving || !__props.canManage,
																						label: row.is_enabled ? "مُفعّل" : "مُعطّل",
																						color: "accent",
																						"hide-details": "",
																						density: "compact"
																					}, null, 8, [
																						"modelValue",
																						"onUpdate:modelValue",
																						"disabled",
																						"label"
																					]), row.isNew ? (openBlock(), createBlock(VBtn, {
																						key: 0,
																						icon: "",
																						variant: "text",
																						color: "error",
																						size: "small",
																						disabled: __props.saving,
																						"aria-label": "حذف",
																						title: "حذف",
																						onClick: ($event) => removeRow(row.id)
																					}, {
																						default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
																						_: 1
																					}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)]),
																					_: 2
																				}, 1024)
																			];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(VTextField, {
																		modelValue: row.description,
																		"onUpdate:modelValue": ($event) => row.description = $event,
																		label: "الوصف",
																		readonly: !__props.canManage,
																		disabled: __props.saving,
																		"hide-details": "",
																		density: "compact",
																		class: "mt-2"
																	}, null, _parent, _scopeId));
																} else return [createVNode(VRow, {
																	align: "center",
																	class: "flex-grow-1"
																}, {
																	default: withCtx(() => [
																		createVNode(VCol, {
																			cols: "12",
																			md: "5"
																		}, {
																			default: withCtx(() => [createVNode(VTextField, {
																				modelValue: row.key,
																				"onUpdate:modelValue": ($event) => row.key = $event,
																				label: "المفتاح",
																				readonly: !__props.canManage || !row.isNew,
																				disabled: __props.saving,
																				"hide-details": "",
																				density: "compact",
																				class: "mb-2 mb-md-0"
																			}, null, 8, [
																				"modelValue",
																				"onUpdate:modelValue",
																				"readonly",
																				"disabled"
																			]), isDirty(row) ? (openBlock(), createBlock(VIcon, {
																				key: 0,
																				icon: "mdi-circle",
																				size: "12",
																				color: "warning",
																				class: "mt-1"
																			})) : createCommentVNode("", true)]),
																			_: 2
																		}, 1024),
																		createVNode(VCol, {
																			cols: "12",
																			md: "4"
																		}, {
																			default: withCtx(() => [createVNode(VTextField, {
																				modelValue: row.name,
																				"onUpdate:modelValue": ($event) => row.name = $event,
																				label: "الاسم المعروض",
																				readonly: !__props.canManage,
																				disabled: __props.saving,
																				"hide-details": "",
																				density: "compact",
																				class: "mb-2 mb-md-0"
																			}, null, 8, [
																				"modelValue",
																				"onUpdate:modelValue",
																				"readonly",
																				"disabled"
																			])]),
																			_: 2
																		}, 1024),
																		createVNode(VCol, {
																			cols: "auto",
																			class: "d-flex align-center ga-2"
																		}, {
																			default: withCtx(() => [createVNode(VSwitch, {
																				modelValue: row.is_enabled,
																				"onUpdate:modelValue": ($event) => row.is_enabled = $event,
																				disabled: __props.saving || !__props.canManage,
																				label: row.is_enabled ? "مُفعّل" : "مُعطّل",
																				color: "accent",
																				"hide-details": "",
																				density: "compact"
																			}, null, 8, [
																				"modelValue",
																				"onUpdate:modelValue",
																				"disabled",
																				"label"
																			]), row.isNew ? (openBlock(), createBlock(VBtn, {
																				key: 0,
																				icon: "",
																				variant: "text",
																				color: "error",
																				size: "small",
																				disabled: __props.saving,
																				"aria-label": "حذف",
																				title: "حذف",
																				onClick: ($event) => removeRow(row.id)
																			}, {
																				default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
																				_: 1
																			}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)]),
																			_: 2
																		}, 1024)
																	]),
																	_: 2
																}, 1024), createVNode(VTextField, {
																	modelValue: row.description,
																	"onUpdate:modelValue": ($event) => row.description = $event,
																	label: "الوصف",
																	readonly: !__props.canManage,
																	disabled: __props.saving,
																	"hide-details": "",
																	density: "compact",
																	class: "mt-2"
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"readonly",
																	"disabled"
																])];
															}),
															_: 2
														}, _parent, _scopeId));
														else return [createVNode(VCard, {
															variant: "flat",
															color: "grey-lighten-4",
															border: false,
															rounded: "lg",
															class: "pa-3 flag-row"
														}, {
															default: withCtx(() => [createVNode(VRow, {
																align: "center",
																class: "flex-grow-1"
															}, {
																default: withCtx(() => [
																	createVNode(VCol, {
																		cols: "12",
																		md: "5"
																	}, {
																		default: withCtx(() => [createVNode(VTextField, {
																			modelValue: row.key,
																			"onUpdate:modelValue": ($event) => row.key = $event,
																			label: "المفتاح",
																			readonly: !__props.canManage || !row.isNew,
																			disabled: __props.saving,
																			"hide-details": "",
																			density: "compact",
																			class: "mb-2 mb-md-0"
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"readonly",
																			"disabled"
																		]), isDirty(row) ? (openBlock(), createBlock(VIcon, {
																			key: 0,
																			icon: "mdi-circle",
																			size: "12",
																			color: "warning",
																			class: "mt-1"
																		})) : createCommentVNode("", true)]),
																		_: 2
																	}, 1024),
																	createVNode(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx(() => [createVNode(VTextField, {
																			modelValue: row.name,
																			"onUpdate:modelValue": ($event) => row.name = $event,
																			label: "الاسم المعروض",
																			readonly: !__props.canManage,
																			disabled: __props.saving,
																			"hide-details": "",
																			density: "compact",
																			class: "mb-2 mb-md-0"
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"readonly",
																			"disabled"
																		])]),
																		_: 2
																	}, 1024),
																	createVNode(VCol, {
																		cols: "auto",
																		class: "d-flex align-center ga-2"
																	}, {
																		default: withCtx(() => [createVNode(VSwitch, {
																			modelValue: row.is_enabled,
																			"onUpdate:modelValue": ($event) => row.is_enabled = $event,
																			disabled: __props.saving || !__props.canManage,
																			label: row.is_enabled ? "مُفعّل" : "مُعطّل",
																			color: "accent",
																			"hide-details": "",
																			density: "compact"
																		}, null, 8, [
																			"modelValue",
																			"onUpdate:modelValue",
																			"disabled",
																			"label"
																		]), row.isNew ? (openBlock(), createBlock(VBtn, {
																			key: 0,
																			icon: "",
																			variant: "text",
																			color: "error",
																			size: "small",
																			disabled: __props.saving,
																			"aria-label": "حذف",
																			title: "حذف",
																			onClick: ($event) => removeRow(row.id)
																		}, {
																			default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
																			_: 1
																		}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)]),
																		_: 2
																	}, 1024)
																]),
																_: 2
															}, 1024), createVNode(VTextField, {
																modelValue: row.description,
																"onUpdate:modelValue": ($event) => row.description = $event,
																label: "الوصف",
																readonly: !__props.canManage,
																disabled: __props.saving,
																"hide-details": "",
																density: "compact",
																class: "mt-2"
															}, null, 8, [
																"modelValue",
																"onUpdate:modelValue",
																"readonly",
																"disabled"
															])]),
															_: 2
														}, 1024)];
													}),
													_: 2
												}, _parent, _scopeId));
											});
											_push(`<!--]-->`);
										} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(draft), (row) => {
											return openBlock(), createBlock(VCol, {
												key: row.id,
												cols: "12"
											}, {
												default: withCtx(() => [createVNode(VCard, {
													variant: "flat",
													color: "grey-lighten-4",
													border: false,
													rounded: "lg",
													class: "pa-3 flag-row"
												}, {
													default: withCtx(() => [createVNode(VRow, {
														align: "center",
														class: "flex-grow-1"
													}, {
														default: withCtx(() => [
															createVNode(VCol, {
																cols: "12",
																md: "5"
															}, {
																default: withCtx(() => [createVNode(VTextField, {
																	modelValue: row.key,
																	"onUpdate:modelValue": ($event) => row.key = $event,
																	label: "المفتاح",
																	readonly: !__props.canManage || !row.isNew,
																	disabled: __props.saving,
																	"hide-details": "",
																	density: "compact",
																	class: "mb-2 mb-md-0"
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"readonly",
																	"disabled"
																]), isDirty(row) ? (openBlock(), createBlock(VIcon, {
																	key: 0,
																	icon: "mdi-circle",
																	size: "12",
																	color: "warning",
																	class: "mt-1"
																})) : createCommentVNode("", true)]),
																_: 2
															}, 1024),
															createVNode(VCol, {
																cols: "12",
																md: "4"
															}, {
																default: withCtx(() => [createVNode(VTextField, {
																	modelValue: row.name,
																	"onUpdate:modelValue": ($event) => row.name = $event,
																	label: "الاسم المعروض",
																	readonly: !__props.canManage,
																	disabled: __props.saving,
																	"hide-details": "",
																	density: "compact",
																	class: "mb-2 mb-md-0"
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"readonly",
																	"disabled"
																])]),
																_: 2
															}, 1024),
															createVNode(VCol, {
																cols: "auto",
																class: "d-flex align-center ga-2"
															}, {
																default: withCtx(() => [createVNode(VSwitch, {
																	modelValue: row.is_enabled,
																	"onUpdate:modelValue": ($event) => row.is_enabled = $event,
																	disabled: __props.saving || !__props.canManage,
																	label: row.is_enabled ? "مُفعّل" : "مُعطّل",
																	color: "accent",
																	"hide-details": "",
																	density: "compact"
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"disabled",
																	"label"
																]), row.isNew ? (openBlock(), createBlock(VBtn, {
																	key: 0,
																	icon: "",
																	variant: "text",
																	color: "error",
																	size: "small",
																	disabled: __props.saving,
																	"aria-label": "حذف",
																	title: "حذف",
																	onClick: ($event) => removeRow(row.id)
																}, {
																	default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
																	_: 1
																}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)]),
																_: 2
															}, 1024)
														]),
														_: 2
													}, 1024), createVNode(VTextField, {
														modelValue: row.description,
														"onUpdate:modelValue": ($event) => row.description = $event,
														label: "الوصف",
														readonly: !__props.canManage,
														disabled: __props.saving,
														"hide-details": "",
														density: "compact",
														class: "mt-2"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"readonly",
														"disabled"
													])]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024);
										}), 128))];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [createVNode("div", { class: "d-flex flex-wrap align-center ga-2 mb-4" }, [
								createVNode("div", { class: "flex-grow-1" }, [createVNode("div", { class: "text-h6 font-weight-bold" }, "مفاتيح الميزات"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, "تشغيل/إيقاف أي قسم في المنصة دون تعديل الكود.")]),
								__props.canManage ? (openBlock(), createBlock(_component_BaseButton, {
									key: 0,
									label: "إضافة مفتاح جديد",
									variant: "soft",
									disabled: __props.saving,
									onClick: addRow
								}, null, 8, ["disabled"])) : createCommentVNode("", true),
								__props.canManage ? (openBlock(), createBlock(_component_BaseButton, {
									key: 1,
									label: "حفظ التغييرات",
									loading: __props.saving,
									disabled: __props.saving || !unref(dirtyCount),
									onClick: submit
								}, null, 8, ["loading", "disabled"])) : createCommentVNode("", true)
							]), !__props.loading && unref(draft).length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
								key: 0,
								icon: "mdi-flag-outline",
								title: "لا توجد مفاتيح ميزات",
								text: "أضف أول مفتاح ميزة للتحكم في أقسام المنصة."
							})) : (openBlock(), createBlock(VRow, { key: 1 }, {
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(draft), (row) => {
									return openBlock(), createBlock(VCol, {
										key: row.id,
										cols: "12"
									}, {
										default: withCtx(() => [createVNode(VCard, {
											variant: "flat",
											color: "grey-lighten-4",
											border: false,
											rounded: "lg",
											class: "pa-3 flag-row"
										}, {
											default: withCtx(() => [createVNode(VRow, {
												align: "center",
												class: "flex-grow-1"
											}, {
												default: withCtx(() => [
													createVNode(VCol, {
														cols: "12",
														md: "5"
													}, {
														default: withCtx(() => [createVNode(VTextField, {
															modelValue: row.key,
															"onUpdate:modelValue": ($event) => row.key = $event,
															label: "المفتاح",
															readonly: !__props.canManage || !row.isNew,
															disabled: __props.saving,
															"hide-details": "",
															density: "compact",
															class: "mb-2 mb-md-0"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"readonly",
															"disabled"
														]), isDirty(row) ? (openBlock(), createBlock(VIcon, {
															key: 0,
															icon: "mdi-circle",
															size: "12",
															color: "warning",
															class: "mt-1"
														})) : createCommentVNode("", true)]),
														_: 2
													}, 1024),
													createVNode(VCol, {
														cols: "12",
														md: "4"
													}, {
														default: withCtx(() => [createVNode(VTextField, {
															modelValue: row.name,
															"onUpdate:modelValue": ($event) => row.name = $event,
															label: "الاسم المعروض",
															readonly: !__props.canManage,
															disabled: __props.saving,
															"hide-details": "",
															density: "compact",
															class: "mb-2 mb-md-0"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"readonly",
															"disabled"
														])]),
														_: 2
													}, 1024),
													createVNode(VCol, {
														cols: "auto",
														class: "d-flex align-center ga-2"
													}, {
														default: withCtx(() => [createVNode(VSwitch, {
															modelValue: row.is_enabled,
															"onUpdate:modelValue": ($event) => row.is_enabled = $event,
															disabled: __props.saving || !__props.canManage,
															label: row.is_enabled ? "مُفعّل" : "مُعطّل",
															color: "accent",
															"hide-details": "",
															density: "compact"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"disabled",
															"label"
														]), row.isNew ? (openBlock(), createBlock(VBtn, {
															key: 0,
															icon: "",
															variant: "text",
															color: "error",
															size: "small",
															disabled: __props.saving,
															"aria-label": "حذف",
															title: "حذف",
															onClick: ($event) => removeRow(row.id)
														}, {
															default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
															_: 1
														}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)]),
														_: 2
													}, 1024)
												]),
												_: 2
											}, 1024), createVNode(VTextField, {
												modelValue: row.description,
												"onUpdate:modelValue": ($event) => row.description = $event,
												label: "الوصف",
												readonly: !__props.canManage,
												disabled: __props.saving,
												"hide-details": "",
												density: "compact",
												class: "mt-2"
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"readonly",
												"disabled"
											])]),
											_: 2
										}, 1024)]),
										_: 2
									}, 1024);
								}), 128))]),
								_: 1
							}))];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VCardText, null, {
						default: withCtx(() => [createVNode("div", { class: "d-flex flex-wrap align-center ga-2 mb-4" }, [
							createVNode("div", { class: "flex-grow-1" }, [createVNode("div", { class: "text-h6 font-weight-bold" }, "مفاتيح الميزات"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, "تشغيل/إيقاف أي قسم في المنصة دون تعديل الكود.")]),
							__props.canManage ? (openBlock(), createBlock(_component_BaseButton, {
								key: 0,
								label: "إضافة مفتاح جديد",
								variant: "soft",
								disabled: __props.saving,
								onClick: addRow
							}, null, 8, ["disabled"])) : createCommentVNode("", true),
							__props.canManage ? (openBlock(), createBlock(_component_BaseButton, {
								key: 1,
								label: "حفظ التغييرات",
								loading: __props.saving,
								disabled: __props.saving || !unref(dirtyCount),
								onClick: submit
							}, null, 8, ["loading", "disabled"])) : createCommentVNode("", true)
						]), !__props.loading && unref(draft).length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
							key: 0,
							icon: "mdi-flag-outline",
							title: "لا توجد مفاتيح ميزات",
							text: "أضف أول مفتاح ميزة للتحكم في أقسام المنصة."
						})) : (openBlock(), createBlock(VRow, { key: 1 }, {
							default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(draft), (row) => {
								return openBlock(), createBlock(VCol, {
									key: row.id,
									cols: "12"
								}, {
									default: withCtx(() => [createVNode(VCard, {
										variant: "flat",
										color: "grey-lighten-4",
										border: false,
										rounded: "lg",
										class: "pa-3 flag-row"
									}, {
										default: withCtx(() => [createVNode(VRow, {
											align: "center",
											class: "flex-grow-1"
										}, {
											default: withCtx(() => [
												createVNode(VCol, {
													cols: "12",
													md: "5"
												}, {
													default: withCtx(() => [createVNode(VTextField, {
														modelValue: row.key,
														"onUpdate:modelValue": ($event) => row.key = $event,
														label: "المفتاح",
														readonly: !__props.canManage || !row.isNew,
														disabled: __props.saving,
														"hide-details": "",
														density: "compact",
														class: "mb-2 mb-md-0"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"readonly",
														"disabled"
													]), isDirty(row) ? (openBlock(), createBlock(VIcon, {
														key: 0,
														icon: "mdi-circle",
														size: "12",
														color: "warning",
														class: "mt-1"
													})) : createCommentVNode("", true)]),
													_: 2
												}, 1024),
												createVNode(VCol, {
													cols: "12",
													md: "4"
												}, {
													default: withCtx(() => [createVNode(VTextField, {
														modelValue: row.name,
														"onUpdate:modelValue": ($event) => row.name = $event,
														label: "الاسم المعروض",
														readonly: !__props.canManage,
														disabled: __props.saving,
														"hide-details": "",
														density: "compact",
														class: "mb-2 mb-md-0"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"readonly",
														"disabled"
													])]),
													_: 2
												}, 1024),
												createVNode(VCol, {
													cols: "auto",
													class: "d-flex align-center ga-2"
												}, {
													default: withCtx(() => [createVNode(VSwitch, {
														modelValue: row.is_enabled,
														"onUpdate:modelValue": ($event) => row.is_enabled = $event,
														disabled: __props.saving || !__props.canManage,
														label: row.is_enabled ? "مُفعّل" : "مُعطّل",
														color: "accent",
														"hide-details": "",
														density: "compact"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"disabled",
														"label"
													]), row.isNew ? (openBlock(), createBlock(VBtn, {
														key: 0,
														icon: "",
														variant: "text",
														color: "error",
														size: "small",
														disabled: __props.saving,
														"aria-label": "حذف",
														title: "حذف",
														onClick: ($event) => removeRow(row.id)
													}, {
														default: withCtx(() => [createVNode(VIcon, { icon: "mdi-close" })]),
														_: 1
													}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)]),
													_: 2
												}, 1024)
											]),
											_: 2
										}, 1024), createVNode(VTextField, {
											modelValue: row.description,
											"onUpdate:modelValue": ($event) => row.description = $event,
											label: "الوصف",
											readonly: !__props.canManage,
											disabled: __props.saving,
											"hide-details": "",
											density: "compact",
											class: "mt-2"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"readonly",
											"disabled"
										])]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1024);
							}), 128))]),
							_: 1
						}))]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/admin/FeatureFlagToggle.vue
var _sfc_setup$1 = FeatureFlagToggle_vue_vue_type_script_setup_true_lang_default.setup;
FeatureFlagToggle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/FeatureFlagToggle.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var FeatureFlagToggle_default = Object.assign(FeatureFlagToggle_vue_vue_type_script_setup_true_lang_default, { __name: "FeatureFlagToggle" });
//#endregion
//#region app/pages/admin/feature-flags.vue?vue&type=script&setup=true&lang.ts
var feature_flags_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "feature-flags",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "مفاتيح الميزات — لوحة الإدارة" });
		const { store, can, toError } = useAdmin();
		const canView = can("feature_flags.view");
		const canManage = can("feature_flags.manage");
		const loading = ref(false);
		const alert = ref("");
		const alertType = ref("error");
		async function load() {
			loading.value = true;
			try {
				await store.fetchFlags();
			} catch {} finally {
				loading.value = false;
			}
		}
		async function save(items) {
			alert.value = "";
			try {
				const meta = await store.saveFlags(items);
				alertType.value = "success";
				alert.value = `تم تحديث ${meta.updated} مفتاح ميزة.`;
			} catch (error) {
				alertType.value = "error";
				alert.value = toError(error).message;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_FeatureFlagToggle = FeatureFlagToggle_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "مفاتيح الميزات",
				subtitle: "تشغيل أو إيقاف أقسام المنصة الكبيرة (نقاط، كاش باك، إعلانات…).",
				icon: "mdi-flag-outline",
				color: "secondary"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بعرض مفاتيح الميزات. تواصل مع مدير النظام.",
				class: "mb-4"
			}, null, _parent));
			else {
				_push(`<!--[-->`);
				if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
					"model-value": !!unref(alert),
					type: unref(alertType),
					title: unref(alertType) === "success" ? "تم الحفظ" : "تعذّر الحفظ",
					text: unref(alert),
					class: "mb-4",
					dismissible: "",
					"onUpdate:modelValue": ($event) => alert.value = ""
				}, null, _parent));
				else _push(`<!---->`);
				if (unref(loading) && !unref(store).flags.length) _push(ssrRenderComponent(_component_BaseSkeleton, {
					type: "card",
					lines: 6
				}, null, _parent));
				else if (unref(store).flagsError && !unref(store).flags.length) _push(ssrRenderComponent(_component_BaseErrorState, {
					title: "تعذّر تحميل مفاتيح الميزات",
					description: unref(store).flagsError,
					onRetry: load
				}, null, _parent));
				else if (unref(store).flags.length || !unref(loading)) _push(ssrRenderComponent(_component_FeatureFlagToggle, {
					flags: unref(store).flags,
					loading: unref(loading),
					saving: unref(store).flagsSaving,
					"can-manage": unref(canManage),
					onSave: save
				}, null, _parent));
				else _push(`<!---->`);
				_push(`<!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/feature-flags.vue
var _sfc_setup = feature_flags_vue_vue_type_script_setup_true_lang_default.setup;
feature_flags_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/feature-flags.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var feature_flags_default = feature_flags_vue_vue_type_script_setup_true_lang_default;

export { feature_flags_default as default };
//# sourceMappingURL=feature-flags-XxuqPqD4.mjs.map
