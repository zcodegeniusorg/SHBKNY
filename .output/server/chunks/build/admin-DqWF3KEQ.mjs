import { u as useHead$1 } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { a as VCardText } from './VCard-DcnrgeKe.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, ref, computed, unref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, mergeProps, toDisplayString, renderSlot, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderStyle, ssrRenderSlot } from 'vue/server-renderer';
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
import './http-CY3k4che.mjs';
import './auth-xTqoD1xO.mjs';
import './admin-access-DCHDyI_R.mjs';
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './VBadge-D78xtx_J.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './BaseButton-D2kebudy.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';

//#region app/components/admin/AdminStatCard.vue?vue&type=script&setup=true&lang.ts
var AdminStatCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AdminStatCard",
	__ssrInlineRender: true,
	props: {
		title: {},
		value: {},
		icon: { default: "" },
		color: { default: "primary" }
	},
	setup(__props) {
		const props = __props;
		const tones = {
			primary: {
				bg: "var(--shk-color-primary-soft)",
				fg: "var(--shk-color-primary)"
			},
			secondary: {
				bg: "var(--shk-color-accent-soft)",
				fg: "var(--shk-color-accent)"
			},
			warning: {
				bg: "#FBF3E3",
				fg: "var(--shk-color-warning)"
			},
			error: {
				bg: "#FBEAE8",
				fg: "var(--shk-color-error)"
			},
			info: {
				bg: "var(--shk-color-accent-soft)",
				fg: "var(--shk-color-info)"
			},
			success: {
				bg: "var(--shk-color-surface-mint)",
				fg: "var(--shk-color-success)"
			}
		};
		const tone = computed(() => tones[props.color] ?? tones.primary);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(BaseCard_default, mergeProps({ class: "h-100 stat-card" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VCardText, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between mb-2" data-v-4028c6c3${_scopeId}><div data-v-4028c6c3${_scopeId}><div class="text-body-2 stat-title" data-v-4028c6c3${_scopeId}>${ssrInterpolate(__props.title)}</div><div class="text-h3 font-weight-bold stat-value mt-1" data-v-4028c6c3${_scopeId}>${ssrInterpolate(__props.value)}</div></div>`);
								if (__props.icon) _push(ssrRenderComponent(VAvatar, {
									style: { backgroundColor: unref(tone).bg },
									size: "52",
									rounded: "lg"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VIcon, {
											icon: __props.icon,
											color: unref(tone).fg,
											size: "26"
										}, null, _parent, _scopeId));
										else return [createVNode(VIcon, {
											icon: __props.icon,
											color: unref(tone).fg,
											size: "26"
										}, null, 8, ["icon", "color"])];
									}),
									_: 1
								}, _parent, _scopeId));
								else _push(`<!---->`);
								_push(`</div>`);
								if (_ctx.$slots.footer) {
									_push(`<div class="mt-3 pt-2" style="${ssrRenderStyle({ "border-top": "1px solid var(--shk-color-gray-200)" })}" data-v-4028c6c3${_scopeId}>`);
									ssrRenderSlot(_ctx.$slots, "footer", {}, null, _push, _parent, _scopeId);
									_push(`</div>`);
								} else _push(`<!---->`);
							} else return [createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode("div", null, [createVNode("div", { class: "text-body-2 stat-title" }, toDisplayString(__props.title), 1), createVNode("div", { class: "text-h3 font-weight-bold stat-value mt-1" }, toDisplayString(__props.value), 1)]), __props.icon ? (openBlock(), createBlock(VAvatar, {
								key: 0,
								style: { backgroundColor: unref(tone).bg },
								size: "52",
								rounded: "lg"
							}, {
								default: withCtx(() => [createVNode(VIcon, {
									icon: __props.icon,
									color: unref(tone).fg,
									size: "26"
								}, null, 8, ["icon", "color"])]),
								_: 1
							}, 8, ["style"])) : createCommentVNode("", true)]), _ctx.$slots.footer ? (openBlock(), createBlock("div", {
								key: 0,
								class: "mt-3 pt-2",
								style: { "border-top": "1px solid var(--shk-color-gray-200)" }
							}, [renderSlot(_ctx.$slots, "footer", {}, void 0, true)])) : createCommentVNode("", true)];
						}),
						_: 3
					}, _parent, _scopeId));
					else return [createVNode(VCardText, null, {
						default: withCtx(() => [createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode("div", null, [createVNode("div", { class: "text-body-2 stat-title" }, toDisplayString(__props.title), 1), createVNode("div", { class: "text-h3 font-weight-bold stat-value mt-1" }, toDisplayString(__props.value), 1)]), __props.icon ? (openBlock(), createBlock(VAvatar, {
							key: 0,
							style: { backgroundColor: unref(tone).bg },
							size: "52",
							rounded: "lg"
						}, {
							default: withCtx(() => [createVNode(VIcon, {
								icon: __props.icon,
								color: unref(tone).fg,
								size: "26"
							}, null, 8, ["icon", "color"])]),
							_: 1
						}, 8, ["style"])) : createCommentVNode("", true)]), _ctx.$slots.footer ? (openBlock(), createBlock("div", {
							key: 0,
							class: "mt-3 pt-2",
							style: { "border-top": "1px solid var(--shk-color-gray-200)" }
						}, [renderSlot(_ctx.$slots, "footer", {}, void 0, true)])) : createCommentVNode("", true)]),
						_: 3
					})];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/admin/AdminStatCard.vue
var _sfc_setup$2 = AdminStatCard_vue_vue_type_script_setup_true_lang_default.setup;
AdminStatCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/AdminStatCard.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var AdminStatCard_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AdminStatCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4028c6c3"]]), { __name: "AdminStatCard" });
//#endregion
//#region app/components/admin/AdminChip.vue?vue&type=script&setup=true&lang.ts
var AdminChip_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AdminChip",
	__ssrInlineRender: true,
	props: {
		label: {},
		value: {},
		color: { default: "default" }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<span${ssrRenderAttrs(mergeProps({ class: ["admin-chip", `admin-chip-${__props.color}`] }, _attrs))} data-v-7901f634><span class="admin-chip-label" data-v-7901f634>${ssrInterpolate(__props.label)}</span><strong class="admin-chip-value" data-v-7901f634>${ssrInterpolate(__props.value)}</strong></span>`);
		};
	}
});
//#endregion
//#region app/components/admin/AdminChip.vue
var _sfc_setup$1 = AdminChip_vue_vue_type_script_setup_true_lang_default.setup;
AdminChip_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/AdminChip.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AdminChip_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AdminChip_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7901f634"]]), { __name: "AdminChip" });
//#endregion
//#region app/pages/admin/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "إحصائيات المنصة — لوحة الإدارة" });
		const { store } = useAdmin();
		const loading = ref(false);
		const roleEntries = computed(() => Object.entries(store.summary?.users.by_role ?? {}).sort(([, a], [, b]) => b - a).map(([role, count]) => ({
			role,
			count
		})));
		const roleLabels = {
			admin: "مدير",
			finance: "المالية",
			moderation: "الإشراف",
			marketing: "التسويق",
			support: "الدعم",
			store_management: "إدارة المتاجر",
			customer: "عملاء",
			store: "تجار",
			influencer: "مشاهير"
		};
		function roleLabel(role) {
			return roleLabels[role] ?? role;
		}
		function formatMoney(minor) {
			return displayPrice(minor / 1e3, "KWD");
		}
		async function load() {
			loading.value = true;
			try {
				await store.fetchSummary();
			} catch {} finally {
				loading.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_AdminStatCard = AdminStatCard_default;
			const _component_AdminChip = AdminChip_default;
			const _component_BaseBadge = BaseBadge_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "إحصائيات المنصة",
				subtitle: "مؤشرات شاملة في لمحة واحدة — مستخدمون، متاجر، منتجات، طلبات، إيرادات، مشاهير، كوبونات، مرتجعات، سحوبات، اشتراكات.",
				icon: "mdi-chart-box-outline",
				color: "primary"
			}, null, _parent));
			if (unref(loading)) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 12
			}, null, _parent));
			else if (unref(store).summaryError && !unref(store).summary) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل المؤشرات",
				description: unref(store).summaryError,
				"retry-text": "إعادة المحاولة",
				onRetry: load
			}, null, _parent));
			else if (unref(store).summary) _push(ssrRenderComponent(VRow, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "المستخدمون",
									value: unref(store).summary.users.total,
									icon: "mdi-account-group-outline",
									color: "primary"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "جدد اليوم",
												value: unref(store).summary.users.new_today
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "جدد 7 أيام",
												value: unref(store).summary.users.new_7d
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "نشطون",
												value: unref(store).summary.users.active,
												color: "success"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "موقوفون",
												value: unref(store).summary.users.inactive,
												color: "error"
											}, null, _parent, _scopeId));
										} else return [
											createVNode(_component_AdminChip, {
												label: "جدد اليوم",
												value: unref(store).summary.users.new_today
											}, null, 8, ["value"]),
											createVNode(_component_AdminChip, {
												label: "جدد 7 أيام",
												value: unref(store).summary.users.new_7d
											}, null, 8, ["value"]),
											createVNode(_component_AdminChip, {
												label: "نشطون",
												value: unref(store).summary.users.active,
												color: "success"
											}, null, 8, ["value"]),
											createVNode(_component_AdminChip, {
												label: "موقوفون",
												value: unref(store).summary.users.inactive,
												color: "error"
											}, null, 8, ["value"])
										];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "المستخدمون",
									value: unref(store).summary.users.total,
									icon: "mdi-account-group-outline",
									color: "primary"
								}, {
									footer: withCtx(() => [
										createVNode(_component_AdminChip, {
											label: "جدد اليوم",
											value: unref(store).summary.users.new_today
										}, null, 8, ["value"]),
										createVNode(_component_AdminChip, {
											label: "جدد 7 أيام",
											value: unref(store).summary.users.new_7d
										}, null, 8, ["value"]),
										createVNode(_component_AdminChip, {
											label: "نشطون",
											value: unref(store).summary.users.active,
											color: "success"
										}, null, 8, ["value"]),
										createVNode(_component_AdminChip, {
											label: "موقوفون",
											value: unref(store).summary.users.inactive,
											color: "error"
										}, null, 8, ["value"])
									]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "المتاجر",
									value: unref(store).summary.stores.total,
									icon: "mdi-storefront-outline",
									color: "info"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "نشطة",
												value: unref(store).summary.stores.active,
												color: "success"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "قيد المراجعة",
												value: unref(store).summary.stores.pending,
												color: "warning"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "موقوفة",
												value: unref(store).summary.stores.suspended,
												color: "error"
											}, null, _parent, _scopeId));
										} else return [
											createVNode(_component_AdminChip, {
												label: "نشطة",
												value: unref(store).summary.stores.active,
												color: "success"
											}, null, 8, ["value"]),
											createVNode(_component_AdminChip, {
												label: "قيد المراجعة",
												value: unref(store).summary.stores.pending,
												color: "warning"
											}, null, 8, ["value"]),
											createVNode(_component_AdminChip, {
												label: "موقوفة",
												value: unref(store).summary.stores.suspended,
												color: "error"
											}, null, 8, ["value"])
										];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "المتاجر",
									value: unref(store).summary.stores.total,
									icon: "mdi-storefront-outline",
									color: "info"
								}, {
									footer: withCtx(() => [
										createVNode(_component_AdminChip, {
											label: "نشطة",
											value: unref(store).summary.stores.active,
											color: "success"
										}, null, 8, ["value"]),
										createVNode(_component_AdminChip, {
											label: "قيد المراجعة",
											value: unref(store).summary.stores.pending,
											color: "warning"
										}, null, 8, ["value"]),
										createVNode(_component_AdminChip, {
											label: "موقوفة",
											value: unref(store).summary.stores.suspended,
											color: "error"
										}, null, 8, ["value"])
									]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "المنتجات",
									value: unref(store).summary.products.total,
									icon: "mdi-package-variant-closed",
									color: "secondary"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(_component_AdminChip, {
											label: "نشطة",
											value: unref(store).summary.products.active,
											color: "success"
										}, null, _parent, _scopeId));
										else return [createVNode(_component_AdminChip, {
											label: "نشطة",
											value: unref(store).summary.products.active,
											color: "success"
										}, null, 8, ["value"])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "المنتجات",
									value: unref(store).summary.products.total,
									icon: "mdi-package-variant-closed",
									color: "secondary"
								}, {
									footer: withCtx(() => [createVNode(_component_AdminChip, {
										label: "نشطة",
										value: unref(store).summary.products.active,
										color: "success"
									}, null, 8, ["value"])]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "الطلبات",
									value: unref(store).summary.orders.total,
									icon: "mdi-receipt-text-outline",
									color: "primary"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "اليوم",
												value: unref(store).summary.orders.today
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "مدفوعة",
												value: unref(store).summary.orders.paid,
												color: "success"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "مكتملة",
												value: unref(store).summary.orders.completed,
												color: "default"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "ملغاة/مستردة",
												value: unref(store).summary.orders.cancelled,
												color: "error"
											}, null, _parent, _scopeId));
										} else return [
											createVNode(_component_AdminChip, {
												label: "اليوم",
												value: unref(store).summary.orders.today
											}, null, 8, ["value"]),
											createVNode(_component_AdminChip, {
												label: "مدفوعة",
												value: unref(store).summary.orders.paid,
												color: "success"
											}, null, 8, ["value"]),
											createVNode(_component_AdminChip, {
												label: "مكتملة",
												value: unref(store).summary.orders.completed,
												color: "default"
											}, null, 8, ["value"]),
											createVNode(_component_AdminChip, {
												label: "ملغاة/مستردة",
												value: unref(store).summary.orders.cancelled,
												color: "error"
											}, null, 8, ["value"])
										];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "الطلبات",
									value: unref(store).summary.orders.total,
									icon: "mdi-receipt-text-outline",
									color: "primary"
								}, {
									footer: withCtx(() => [
										createVNode(_component_AdminChip, {
											label: "اليوم",
											value: unref(store).summary.orders.today
										}, null, 8, ["value"]),
										createVNode(_component_AdminChip, {
											label: "مدفوعة",
											value: unref(store).summary.orders.paid,
											color: "success"
										}, null, 8, ["value"]),
										createVNode(_component_AdminChip, {
											label: "مكتملة",
											value: unref(store).summary.orders.completed,
											color: "default"
										}, null, 8, ["value"]),
										createVNode(_component_AdminChip, {
											label: "ملغاة/مستردة",
											value: unref(store).summary.orders.cancelled,
											color: "error"
										}, null, 8, ["value"])
									]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "الإيرادات (مدفوعة)",
									value: formatMoney(unref(store).summary.revenue_minor),
									icon: "mdi-cash-multiple",
									color: "success"
								}, null, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "الإيرادات (مدفوعة)",
									value: formatMoney(unref(store).summary.revenue_minor),
									icon: "mdi-cash-multiple",
									color: "success"
								}, null, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "المشاهير",
									value: unref(store).summary.influencers.total,
									icon: "mdi-account-star-outline",
									color: "warning"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(_component_AdminChip, {
											label: "نشطون",
											value: unref(store).summary.influencers.active,
											color: "success"
										}, null, _parent, _scopeId));
										else return [createVNode(_component_AdminChip, {
											label: "نشطون",
											value: unref(store).summary.influencers.active,
											color: "success"
										}, null, 8, ["value"])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "المشاهير",
									value: unref(store).summary.influencers.total,
									icon: "mdi-account-star-outline",
									color: "warning"
								}, {
									footer: withCtx(() => [createVNode(_component_AdminChip, {
										label: "نشطون",
										value: unref(store).summary.influencers.active,
										color: "success"
									}, null, 8, ["value"])]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "الكوبونات",
									value: unref(store).summary.coupons.total,
									icon: "mdi-ticket-percent-outline",
									color: "info"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(_component_AdminChip, {
											label: "نشطة",
											value: unref(store).summary.coupons.active,
											color: "success"
										}, null, _parent, _scopeId));
										else return [createVNode(_component_AdminChip, {
											label: "نشطة",
											value: unref(store).summary.coupons.active,
											color: "success"
										}, null, 8, ["value"])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "الكوبونات",
									value: unref(store).summary.coupons.total,
									icon: "mdi-ticket-percent-outline",
									color: "info"
								}, {
									footer: withCtx(() => [createVNode(_component_AdminChip, {
										label: "نشطة",
										value: unref(store).summary.coupons.active,
										color: "success"
									}, null, 8, ["value"])]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "المرتجعات",
									value: unref(store).summary.returns.requested + unref(store).summary.returns.completed,
									icon: "mdi-undo-variant",
									color: "error"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "قيد الطلب",
												value: unref(store).summary.returns.requested,
												color: "warning"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "مكتملة",
												value: unref(store).summary.returns.completed,
												color: "success"
											}, null, _parent, _scopeId));
										} else return [createVNode(_component_AdminChip, {
											label: "قيد الطلب",
											value: unref(store).summary.returns.requested,
											color: "warning"
										}, null, 8, ["value"]), createVNode(_component_AdminChip, {
											label: "مكتملة",
											value: unref(store).summary.returns.completed,
											color: "success"
										}, null, 8, ["value"])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "المرتجعات",
									value: unref(store).summary.returns.requested + unref(store).summary.returns.completed,
									icon: "mdi-undo-variant",
									color: "error"
								}, {
									footer: withCtx(() => [createVNode(_component_AdminChip, {
										label: "قيد الطلب",
										value: unref(store).summary.returns.requested,
										color: "warning"
									}, null, 8, ["value"]), createVNode(_component_AdminChip, {
										label: "مكتملة",
										value: unref(store).summary.returns.completed,
										color: "success"
									}, null, 8, ["value"])]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "طلبات السحب",
									value: unref(store).summary.withdrawals.pending + unref(store).summary.withdrawals.paid,
									icon: "mdi-cash-remove",
									color: "warning"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "قيد الانتظار",
												value: unref(store).summary.withdrawals.pending,
												color: "warning"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "مدفوعة",
												value: unref(store).summary.withdrawals.paid,
												color: "success"
											}, null, _parent, _scopeId));
										} else return [createVNode(_component_AdminChip, {
											label: "قيد الانتظار",
											value: unref(store).summary.withdrawals.pending,
											color: "warning"
										}, null, 8, ["value"]), createVNode(_component_AdminChip, {
											label: "مدفوعة",
											value: unref(store).summary.withdrawals.paid,
											color: "success"
										}, null, 8, ["value"])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "طلبات السحب",
									value: unref(store).summary.withdrawals.pending + unref(store).summary.withdrawals.paid,
									icon: "mdi-cash-remove",
									color: "warning"
								}, {
									footer: withCtx(() => [createVNode(_component_AdminChip, {
										label: "قيد الانتظار",
										value: unref(store).summary.withdrawals.pending,
										color: "warning"
									}, null, 8, ["value"]), createVNode(_component_AdminChip, {
										label: "مدفوعة",
										value: unref(store).summary.withdrawals.paid,
										color: "success"
									}, null, 8, ["value"])]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "الاشتراكات",
									value: unref(store).summary.subscriptions.total,
									icon: "mdi-package-variant",
									color: "secondary"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(_component_AdminChip, {
											label: "نشطة",
											value: unref(store).summary.subscriptions.active,
											color: "success"
										}, null, _parent, _scopeId));
										else return [createVNode(_component_AdminChip, {
											label: "نشطة",
											value: unref(store).summary.subscriptions.active,
											color: "success"
										}, null, 8, ["value"])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "الاشتراكات",
									value: unref(store).summary.subscriptions.total,
									icon: "mdi-package-variant",
									color: "secondary"
								}, {
									footer: withCtx(() => [createVNode(_component_AdminChip, {
										label: "نشطة",
										value: unref(store).summary.subscriptions.active,
										color: "success"
									}, null, 8, ["value"])]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "سجل التدقيق",
									value: unref(store).summary.audit.total,
									icon: "mdi-history",
									color: "warning"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(_component_AdminChip, {
											label: "أحداث اليوم",
											value: unref(store).summary.audit.today
										}, null, _parent, _scopeId));
										else return [createVNode(_component_AdminChip, {
											label: "أحداث اليوم",
											value: unref(store).summary.audit.today
										}, null, 8, ["value"])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "سجل التدقيق",
									value: unref(store).summary.audit.total,
									icon: "mdi-history",
									color: "warning"
								}, {
									footer: withCtx(() => [createVNode(_component_AdminChip, {
										label: "أحداث اليوم",
										value: unref(store).summary.audit.today
									}, null, 8, ["value"])]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "البلاغات",
									value: unref(store).summary.moderation.open_reports + unref(store).summary.moderation.resolved,
									icon: "mdi-shield-alert-outline",
									color: "error"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "مفتوحة",
												value: unref(store).summary.moderation.open_reports,
												color: "warning"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_AdminChip, {
												label: "محلولة",
												value: unref(store).summary.moderation.resolved,
												color: "success"
											}, null, _parent, _scopeId));
										} else return [createVNode(_component_AdminChip, {
											label: "مفتوحة",
											value: unref(store).summary.moderation.open_reports,
											color: "warning"
										}, null, 8, ["value"]), createVNode(_component_AdminChip, {
											label: "محلولة",
											value: unref(store).summary.moderation.resolved,
											color: "success"
										}, null, 8, ["value"])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "البلاغات",
									value: unref(store).summary.moderation.open_reports + unref(store).summary.moderation.resolved,
									icon: "mdi-shield-alert-outline",
									color: "error"
								}, {
									footer: withCtx(() => [createVNode(_component_AdminChip, {
										label: "مفتوحة",
										value: unref(store).summary.moderation.open_reports,
										color: "warning"
									}, null, 8, ["value"]), createVNode(_component_AdminChip, {
										label: "محلولة",
										value: unref(store).summary.moderation.resolved,
										color: "success"
									}, null, 8, ["value"])]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "مفاتيح الميزات",
									value: unref(store).summary.feature_flags.total,
									icon: "mdi-flag-outline",
									color: "secondary"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(_component_AdminChip, {
											label: "مفعّلة",
											value: unref(store).summary.feature_flags.enabled,
											color: "success"
										}, null, _parent, _scopeId));
										else return [createVNode(_component_AdminChip, {
											label: "مفعّلة",
											value: unref(store).summary.feature_flags.enabled,
											color: "success"
										}, null, 8, ["value"])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "مفاتيح الميزات",
									value: unref(store).summary.feature_flags.total,
									icon: "mdi-flag-outline",
									color: "secondary"
								}, {
									footer: withCtx(() => [createVNode(_component_AdminChip, {
										label: "مفعّلة",
										value: unref(store).summary.feature_flags.enabled,
										color: "success"
									}, null, 8, ["value"])]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "جلسات الدخول",
									value: unref(store).summary.sessions.total,
									icon: "mdi-lock-outline",
									color: "info"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(_component_AdminChip, {
											label: "جلسات اليوم",
											value: unref(store).summary.sessions.today
										}, null, _parent, _scopeId));
										else return [createVNode(_component_AdminChip, {
											label: "جلسات اليوم",
											value: unref(store).summary.sessions.today
										}, null, 8, ["value"])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "جلسات الدخول",
									value: unref(store).summary.sessions.total,
									icon: "mdi-lock-outline",
									color: "info"
								}, {
									footer: withCtx(() => [createVNode(_component_AdminChip, {
										label: "جلسات اليوم",
										value: unref(store).summary.sessions.today
									}, null, 8, ["value"])]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, { cols: "12" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_AdminStatCard, {
									title: "المستخدمون حسب الدور",
									value: unref(store).summary.users.total,
									icon: "mdi-account-multiple-outline",
									color: "primary"
								}, {
									footer: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (unref(roleEntries).length) {
												_push(`<div class="d-flex flex-wrap ga-2 mt-2"${_scopeId}><!--[-->`);
												ssrRenderList(unref(roleEntries), (item) => {
													_push(ssrRenderComponent(_component_BaseBadge, {
														key: item.role,
														label: `${roleLabel(item.role)}: ${item.count}`,
														color: "secondary-soft",
														"text-color": "primary",
														variant: "tonal"
													}, null, _parent, _scopeId));
												});
												_push(`<!--]--></div>`);
											} else _push(`<!---->`);
										} else return [unref(roleEntries).length ? (openBlock(), createBlock("div", {
											key: 0,
											class: "d-flex flex-wrap ga-2 mt-2"
										}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(roleEntries), (item) => {
											return openBlock(), createBlock(_component_BaseBadge, {
												key: item.role,
												label: `${roleLabel(item.role)}: ${item.count}`,
												color: "secondary-soft",
												"text-color": "primary",
												variant: "tonal"
											}, null, 8, ["label"]);
										}), 128))])) : createCommentVNode("", true)];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(_component_AdminStatCard, {
									title: "المستخدمون حسب الدور",
									value: unref(store).summary.users.total,
									icon: "mdi-account-multiple-outline",
									color: "primary"
								}, {
									footer: withCtx(() => [unref(roleEntries).length ? (openBlock(), createBlock("div", {
										key: 0,
										class: "d-flex flex-wrap ga-2 mt-2"
									}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(roleEntries), (item) => {
										return openBlock(), createBlock(_component_BaseBadge, {
											key: item.role,
											label: `${roleLabel(item.role)}: ${item.count}`,
											color: "secondary-soft",
											"text-color": "primary",
											variant: "tonal"
										}, null, 8, ["label"]);
									}), 128))])) : createCommentVNode("", true)]),
									_: 1
								}, 8, ["value"])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "المستخدمون",
								value: unref(store).summary.users.total,
								icon: "mdi-account-group-outline",
								color: "primary"
							}, {
								footer: withCtx(() => [
									createVNode(_component_AdminChip, {
										label: "جدد اليوم",
										value: unref(store).summary.users.new_today
									}, null, 8, ["value"]),
									createVNode(_component_AdminChip, {
										label: "جدد 7 أيام",
										value: unref(store).summary.users.new_7d
									}, null, 8, ["value"]),
									createVNode(_component_AdminChip, {
										label: "نشطون",
										value: unref(store).summary.users.active,
										color: "success"
									}, null, 8, ["value"]),
									createVNode(_component_AdminChip, {
										label: "موقوفون",
										value: unref(store).summary.users.inactive,
										color: "error"
									}, null, 8, ["value"])
								]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "المتاجر",
								value: unref(store).summary.stores.total,
								icon: "mdi-storefront-outline",
								color: "info"
							}, {
								footer: withCtx(() => [
									createVNode(_component_AdminChip, {
										label: "نشطة",
										value: unref(store).summary.stores.active,
										color: "success"
									}, null, 8, ["value"]),
									createVNode(_component_AdminChip, {
										label: "قيد المراجعة",
										value: unref(store).summary.stores.pending,
										color: "warning"
									}, null, 8, ["value"]),
									createVNode(_component_AdminChip, {
										label: "موقوفة",
										value: unref(store).summary.stores.suspended,
										color: "error"
									}, null, 8, ["value"])
								]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "المنتجات",
								value: unref(store).summary.products.total,
								icon: "mdi-package-variant-closed",
								color: "secondary"
							}, {
								footer: withCtx(() => [createVNode(_component_AdminChip, {
									label: "نشطة",
									value: unref(store).summary.products.active,
									color: "success"
								}, null, 8, ["value"])]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "الطلبات",
								value: unref(store).summary.orders.total,
								icon: "mdi-receipt-text-outline",
								color: "primary"
							}, {
								footer: withCtx(() => [
									createVNode(_component_AdminChip, {
										label: "اليوم",
										value: unref(store).summary.orders.today
									}, null, 8, ["value"]),
									createVNode(_component_AdminChip, {
										label: "مدفوعة",
										value: unref(store).summary.orders.paid,
										color: "success"
									}, null, 8, ["value"]),
									createVNode(_component_AdminChip, {
										label: "مكتملة",
										value: unref(store).summary.orders.completed,
										color: "default"
									}, null, 8, ["value"]),
									createVNode(_component_AdminChip, {
										label: "ملغاة/مستردة",
										value: unref(store).summary.orders.cancelled,
										color: "error"
									}, null, 8, ["value"])
								]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "الإيرادات (مدفوعة)",
								value: formatMoney(unref(store).summary.revenue_minor),
								icon: "mdi-cash-multiple",
								color: "success"
							}, null, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "المشاهير",
								value: unref(store).summary.influencers.total,
								icon: "mdi-account-star-outline",
								color: "warning"
							}, {
								footer: withCtx(() => [createVNode(_component_AdminChip, {
									label: "نشطون",
									value: unref(store).summary.influencers.active,
									color: "success"
								}, null, 8, ["value"])]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "الكوبونات",
								value: unref(store).summary.coupons.total,
								icon: "mdi-ticket-percent-outline",
								color: "info"
							}, {
								footer: withCtx(() => [createVNode(_component_AdminChip, {
									label: "نشطة",
									value: unref(store).summary.coupons.active,
									color: "success"
								}, null, 8, ["value"])]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "المرتجعات",
								value: unref(store).summary.returns.requested + unref(store).summary.returns.completed,
								icon: "mdi-undo-variant",
								color: "error"
							}, {
								footer: withCtx(() => [createVNode(_component_AdminChip, {
									label: "قيد الطلب",
									value: unref(store).summary.returns.requested,
									color: "warning"
								}, null, 8, ["value"]), createVNode(_component_AdminChip, {
									label: "مكتملة",
									value: unref(store).summary.returns.completed,
									color: "success"
								}, null, 8, ["value"])]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "طلبات السحب",
								value: unref(store).summary.withdrawals.pending + unref(store).summary.withdrawals.paid,
								icon: "mdi-cash-remove",
								color: "warning"
							}, {
								footer: withCtx(() => [createVNode(_component_AdminChip, {
									label: "قيد الانتظار",
									value: unref(store).summary.withdrawals.pending,
									color: "warning"
								}, null, 8, ["value"]), createVNode(_component_AdminChip, {
									label: "مدفوعة",
									value: unref(store).summary.withdrawals.paid,
									color: "success"
								}, null, 8, ["value"])]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "الاشتراكات",
								value: unref(store).summary.subscriptions.total,
								icon: "mdi-package-variant",
								color: "secondary"
							}, {
								footer: withCtx(() => [createVNode(_component_AdminChip, {
									label: "نشطة",
									value: unref(store).summary.subscriptions.active,
									color: "success"
								}, null, 8, ["value"])]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "سجل التدقيق",
								value: unref(store).summary.audit.total,
								icon: "mdi-history",
								color: "warning"
							}, {
								footer: withCtx(() => [createVNode(_component_AdminChip, {
									label: "أحداث اليوم",
									value: unref(store).summary.audit.today
								}, null, 8, ["value"])]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "البلاغات",
								value: unref(store).summary.moderation.open_reports + unref(store).summary.moderation.resolved,
								icon: "mdi-shield-alert-outline",
								color: "error"
							}, {
								footer: withCtx(() => [createVNode(_component_AdminChip, {
									label: "مفتوحة",
									value: unref(store).summary.moderation.open_reports,
									color: "warning"
								}, null, 8, ["value"]), createVNode(_component_AdminChip, {
									label: "محلولة",
									value: unref(store).summary.moderation.resolved,
									color: "success"
								}, null, 8, ["value"])]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "مفاتيح الميزات",
								value: unref(store).summary.feature_flags.total,
								icon: "mdi-flag-outline",
								color: "secondary"
							}, {
								footer: withCtx(() => [createVNode(_component_AdminChip, {
									label: "مفعّلة",
									value: unref(store).summary.feature_flags.enabled,
									color: "success"
								}, null, 8, ["value"])]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, {
							cols: "12",
							sm: "6",
							md: "4",
							xl: "3"
						}, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "جلسات الدخول",
								value: unref(store).summary.sessions.total,
								icon: "mdi-lock-outline",
								color: "info"
							}, {
								footer: withCtx(() => [createVNode(_component_AdminChip, {
									label: "جلسات اليوم",
									value: unref(store).summary.sessions.today
								}, null, 8, ["value"])]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						}),
						createVNode(VCol, { cols: "12" }, {
							default: withCtx(() => [createVNode(_component_AdminStatCard, {
								title: "المستخدمون حسب الدور",
								value: unref(store).summary.users.total,
								icon: "mdi-account-multiple-outline",
								color: "primary"
							}, {
								footer: withCtx(() => [unref(roleEntries).length ? (openBlock(), createBlock("div", {
									key: 0,
									class: "d-flex flex-wrap ga-2 mt-2"
								}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(roleEntries), (item) => {
									return openBlock(), createBlock(_component_BaseBadge, {
										key: item.role,
										label: `${roleLabel(item.role)}: ${item.count}`,
										color: "secondary-soft",
										"text-color": "primary",
										variant: "tonal"
									}, null, 8, ["label"]);
								}), 128))])) : createCommentVNode("", true)]),
								_: 1
							}, 8, ["value"])]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var admin_default = index_vue_vue_type_script_setup_true_lang_default;

export { admin_default as default };
//# sourceMappingURL=admin-DqWF3KEQ.mjs.map
