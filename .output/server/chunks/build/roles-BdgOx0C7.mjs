import { a as api } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VSpacer } from './VSpacer-BH1aQJW2.mjs';
import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { V as VCard, b as VCardTitle, a as VCardText, c as VCardActions } from './VCard-DcnrgeKe.mjs';
import { V as VDialog } from './VDialog-DKTNQXq5.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VCheckbox } from './VCheckbox-BTrl3qNH.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { V as VExpansionPanels, a as VExpansionPanel, b as VExpansionPanelTitle, c as VExpansionPanelText } from './VExpansionPanels-CbuBNDUx.mjs';
import { defineComponent, computed, ref, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, isRef, useSSRContext } from 'vue';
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
import './tag-1e3wh9iN.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './auth-xTqoD1xO.mjs';
import './admin-access-DCHDyI_R.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/pages/admin/roles.vue?vue&type=script&setup=true&lang.ts
var roles_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "roles",
	__ssrInlineRender: true,
	setup(__props) {
		const { can } = useAdmin();
		const canManage = computed(() => can("roles.manage"));
		const canView = computed(() => can("roles.view"));
		const PERM_LABELS = {
			"users.view": "عرض المستخدمين",
			"users.manage": "إدارة المستخدمين",
			"roles.view": "عرض الأدوار",
			"roles.manage": "إدارة الأدوار",
			"permissions.view": "عرض الصلاحيات",
			"permissions.manage": "إدارة الصلاحيات",
			"settings.view": "عرض الإعدادات",
			"settings.manage": "إدارة الإعدادات",
			"feature_flags.view": "عرض مفاتيح الميزات",
			"feature_flags.manage": "إدارة مفاتيح الميزات",
			"legal_pages.view": "عرض الصفحات القانونية",
			"legal_pages.manage": "إدارة الصفحات القانونية",
			"home_sections.view": "عرض أقسام الصفحة الرئيسية",
			"home_sections.manage": "إدارة أقسام الصفحة الرئيسية",
			"audit.view": "عرض سجل التدقيق",
			"moderation.manage": "إدارة الإشراف",
			"reports.manage": "إدارة البلاغات",
			"stores.view": "عرض المتاجر",
			"stores.manage": "إدارة المتاجر",
			"catalog.view": "عرض الكتالوج",
			"catalog.manage": "إدارة الكتالوج",
			"influencers.view": "عرض المشاهير",
			"influencers.manage": "إدارة المشاهير",
			"dev_plans.view": "عرض خطة التطوير",
			"dev_plans.manage": "إدارة خطة التطوير",
			"finance.view": "عرض المالية",
			"finance.manage": "إدارة المالية",
			"coupons.view": "عرض الكوبونات",
			"coupons.manage": "إدارة الكوبونات",
			"invoices.view": "عرض الفواتير",
			"invoices.manage": "إدارة الفواتير",
			"returns.view": "عرض المرتجعات",
			"returns.manage": "إدارة المرتجعات",
			"packages.view": "عرض الباقات",
			"packages.manage": "إدارة الباقات",
			"subscriptions.view": "عرض الاشتراكات",
			"subscriptions.manage": "إدارة الاشتراكات"
		};
		function permLabel(p) {
			return PERM_LABELS[p] || p;
		}
		const roles = ref([]);
		const allPerms = ref([]);
		const loading = ref(false);
		const error = ref("");
		const dialog = ref(false);
		const saving = ref(false);
		const editing = ref(null);
		const form = ref({
			name: "",
			permissions: []
		});
		async function load() {
			if (!canView.value) return;
			loading.value = true;
			error.value = "";
			try {
				const [rolesRes, permsRes] = await Promise.all([api("/api/v1/admin/roles"), api("/api/v1/admin/permissions")]);
				roles.value = rolesRes.data || [];
				allPerms.value = (permsRes.data || []).map((p) => p.name).sort();
			} catch (e) {
				error.value = e?.message || "تعذّر التحميل";
			} finally {
				loading.value = false;
			}
		}
		function openCreate() {
			editing.value = null;
			form.value = {
				name: "",
				permissions: []
			};
			dialog.value = true;
		}
		function openEdit(r) {
			editing.value = r;
			form.value = {
				name: r.name,
				permissions: [...r.permissions || []]
			};
			dialog.value = true;
		}
		async function save() {
			saving.value = true;
			try {
				if (editing.value) await api(`/api/v1/admin/roles/${editing.value.id}`, {
					method: "PUT",
					body: {
						name: form.value.name,
						permissions: form.value.permissions
					}
				});
				else await api("/api/v1/admin/roles", {
					method: "POST",
					body: {
						name: form.value.name,
						permissions: form.value.permissions
					}
				});
				dialog.value = false;
				await load();
			} catch (e) {
				alert(e?.message || "تعذّر الحفظ");
			} finally {
				saving.value = false;
			}
		}
		async function remove(r) {
			if (!confirm(`حذف الدور «${r.name}»؟`)) return;
			try {
				await api(`/api/v1/admin/roles/${r.id}`, { method: "DELETE" });
				await load();
			} catch (e) {
				alert(e?.message || "تعذّر الحذف");
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-bb77a616>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "الأدوار",
				subtitle: "إدارة أدوار النظام وصلاحياتها. دور «admin» نظامي غير قابل للتعديل/الحذف.",
				icon: "mdi-shield-account-outline",
				color: "info"
			}, null, _parent));
			_push(`<div class="d-flex justify-end mb-4" data-v-bb77a616>`);
			if (unref(canManage)) _push(ssrRenderComponent(_component_BaseButton, {
				label: "دور جديد",
				color: "primary",
				"prepend-icon": "mdi-plus",
				onClick: openCreate
			}, null, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
			if (unref(loading) && !unref(roles).length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(error) && !unref(roles).length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر التحميل",
				description: unref(error),
				onRetry: ($event) => load()
			}, null, _parent));
			else if (!unref(roles).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-shield-off-outline",
				title: "لا توجد أدوار"
			}, null, _parent));
			else {
				_push(`<div data-v-bb77a616><!--[-->`);
				ssrRenderList(unref(roles), (r) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: r.id,
						class: "pa-4 mb-3"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between flex-wrap gap-2 mb-3" data-v-bb77a616${_scopeId}><div class="d-flex align-center gap-2" data-v-bb77a616${_scopeId}>`);
								_push(ssrRenderComponent(VIcon, {
									icon: "mdi-shield-crown-outline",
									color: "primary"
								}, null, _parent, _scopeId));
								_push(`<span class="font-weight-bold text-ink text-h6" data-v-bb77a616${_scopeId}>${ssrInterpolate(r.name)}</span>`);
								if (r.name === "admin") _push(ssrRenderComponent(VChip, {
									size: "x-small",
									color: "error"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`نظامي`);
										else return [createTextVNode("نظامي")];
									}),
									_: 2
								}, _parent, _scopeId));
								else _push(`<!---->`);
								_push(`</div>`);
								if (unref(canManage) && r.name !== "admin") {
									_push(`<div class="d-flex gap-2" data-v-bb77a616${_scopeId}>`);
									_push(ssrRenderComponent(_component_BaseButton, {
										label: "تعديل",
										size: "small",
										variant: "outline",
										"prepend-icon": "mdi-pencil-outline",
										onClick: ($event) => openEdit(r)
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(_component_BaseButton, {
										label: "حذف",
										size: "small",
										variant: "outline",
										color: "error",
										"prepend-icon": "mdi-delete-outline",
										onClick: ($event) => remove(r)
									}, null, _parent, _scopeId));
									_push(`</div>`);
								} else _push(`<!---->`);
								_push(`</div><div class="text-caption text-slate-500 mb-2" data-v-bb77a616${_scopeId}>الصلاحيات (${ssrInterpolate((r.permissions || []).length)}):</div><div class="d-flex flex-wrap gap-1" data-v-bb77a616${_scopeId}><!--[-->`);
								ssrRenderList(r.permissions || [], (p) => {
									_push(ssrRenderComponent(VChip, {
										key: p,
										size: "x-small",
										color: "primary",
										variant: "tonal"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(permLabel(p))}`);
											else return [createTextVNode(toDisplayString(permLabel(p)), 1)];
										}),
										_: 2
									}, _parent, _scopeId));
								});
								_push(`<!--]-->`);
								if (!(r.permissions || []).length) _push(`<span class="text-caption text-slate-400" data-v-bb77a616${_scopeId}>لا توجد صلاحيات</span>`);
								else _push(`<!---->`);
								_push(`</div>`);
							} else return [
								createVNode("div", { class: "d-flex align-center justify-space-between flex-wrap gap-2 mb-3" }, [createVNode("div", { class: "d-flex align-center gap-2" }, [
									createVNode(VIcon, {
										icon: "mdi-shield-crown-outline",
										color: "primary"
									}),
									createVNode("span", { class: "font-weight-bold text-ink text-h6" }, toDisplayString(r.name), 1),
									r.name === "admin" ? (openBlock(), createBlock(VChip, {
										key: 0,
										size: "x-small",
										color: "error"
									}, {
										default: withCtx(() => [createTextVNode("نظامي")]),
										_: 1
									})) : createCommentVNode("", true)
								]), unref(canManage) && r.name !== "admin" ? (openBlock(), createBlock("div", {
									key: 0,
									class: "d-flex gap-2"
								}, [createVNode(_component_BaseButton, {
									label: "تعديل",
									size: "small",
									variant: "outline",
									"prepend-icon": "mdi-pencil-outline",
									onClick: ($event) => openEdit(r)
								}, null, 8, ["onClick"]), createVNode(_component_BaseButton, {
									label: "حذف",
									size: "small",
									variant: "outline",
									color: "error",
									"prepend-icon": "mdi-delete-outline",
									onClick: ($event) => remove(r)
								}, null, 8, ["onClick"])])) : createCommentVNode("", true)]),
								createVNode("div", { class: "text-caption text-slate-500 mb-2" }, "الصلاحيات (" + toDisplayString((r.permissions || []).length) + "):", 1),
								createVNode("div", { class: "d-flex flex-wrap gap-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(r.permissions || [], (p) => {
									return openBlock(), createBlock(VChip, {
										key: p,
										size: "x-small",
										color: "primary",
										variant: "tonal"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(permLabel(p)), 1)]),
										_: 2
									}, 1024);
								}), 128)), !(r.permissions || []).length ? (openBlock(), createBlock("span", {
									key: 0,
									class: "text-caption text-slate-400"
								}, "لا توجد صلاحيات")) : createCommentVNode("", true)])
							];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			}
			_push(ssrRenderComponent(VExpansionPanels, {
				class: "mb-4 mt-6",
				variant: "accordion"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VExpansionPanel, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(VExpansionPanelTitle, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VIcon, {
												icon: "mdi-key-outline",
												class: "me-2"
											}, null, _parent, _scopeId));
											_push(` قائمة جميع صلاحيات النظام (${ssrInterpolate(unref(allPerms).length)}) — للقراءة `);
										} else return [createVNode(VIcon, {
											icon: "mdi-key-outline",
											class: "me-2"
										}), createTextVNode(" قائمة جميع صلاحيات النظام (" + toDisplayString(unref(allPerms).length) + ") — للقراءة ", 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VExpansionPanelText, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<div class="d-flex flex-wrap gap-1" data-v-bb77a616${_scopeId}><!--[-->`);
											ssrRenderList(unref(allPerms), (p) => {
												_push(ssrRenderComponent(VChip, {
													key: p,
													size: "x-small",
													variant: "tonal",
													color: "grey"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`${ssrInterpolate(permLabel(p))} <span class="text-caption ms-1" dir="ltr" data-v-bb77a616${_scopeId}>(${ssrInterpolate(p)})</span>`);
														else return [createTextVNode(toDisplayString(permLabel(p)) + " ", 1), createVNode("span", {
															class: "text-caption ms-1",
															dir: "ltr"
														}, "(" + toDisplayString(p) + ")", 1)];
													}),
													_: 2
												}, _parent, _scopeId));
											});
											_push(`<!--]--></div>`);
										} else return [createVNode("div", { class: "d-flex flex-wrap gap-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(allPerms), (p) => {
											return openBlock(), createBlock(VChip, {
												key: p,
												size: "x-small",
												variant: "tonal",
												color: "grey"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(permLabel(p)) + " ", 1), createVNode("span", {
													class: "text-caption ms-1",
													dir: "ltr"
												}, "(" + toDisplayString(p) + ")", 1)]),
												_: 2
											}, 1024);
										}), 128))])];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [createVNode(VExpansionPanelTitle, null, {
								default: withCtx(() => [createVNode(VIcon, {
									icon: "mdi-key-outline",
									class: "me-2"
								}), createTextVNode(" قائمة جميع صلاحيات النظام (" + toDisplayString(unref(allPerms).length) + ") — للقراءة ", 1)]),
								_: 1
							}), createVNode(VExpansionPanelText, null, {
								default: withCtx(() => [createVNode("div", { class: "d-flex flex-wrap gap-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(allPerms), (p) => {
									return openBlock(), createBlock(VChip, {
										key: p,
										size: "x-small",
										variant: "tonal",
										color: "grey"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(permLabel(p)) + " ", 1), createVNode("span", {
											class: "text-caption ms-1",
											dir: "ltr"
										}, "(" + toDisplayString(p) + ")", 1)]),
										_: 2
									}, 1024);
								}), 128))])]),
								_: 1
							})];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VExpansionPanel, null, {
						default: withCtx(() => [createVNode(VExpansionPanelTitle, null, {
							default: withCtx(() => [createVNode(VIcon, {
								icon: "mdi-key-outline",
								class: "me-2"
							}), createTextVNode(" قائمة جميع صلاحيات النظام (" + toDisplayString(unref(allPerms).length) + ") — للقراءة ", 1)]),
							_: 1
						}), createVNode(VExpansionPanelText, null, {
							default: withCtx(() => [createVNode("div", { class: "d-flex flex-wrap gap-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(allPerms), (p) => {
								return openBlock(), createBlock(VChip, {
									key: p,
									size: "x-small",
									variant: "tonal",
									color: "grey"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(permLabel(p)) + " ", 1), createVNode("span", {
										class: "text-caption ms-1",
										dir: "ltr"
									}, "(" + toDisplayString(p) + ")", 1)]),
									_: 2
								}, 1024);
							}), 128))])]),
							_: 1
						})]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(VDialog, {
				modelValue: unref(dialog),
				"onUpdate:modelValue": ($event) => isRef(dialog) ? dialog.value = $event : null,
				"max-width": "640px",
				scrollable: ""
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VCard, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(VCardTitle, { class: "pt-4 px-6" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(unref(editing) ? "تعديل دور" : "دور جديد")}`);
										else return [createTextVNode(toDisplayString(unref(editing) ? "تعديل دور" : "دور جديد"), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VCardText, { class: "px-6 pt-2" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VTextField, {
												modelValue: unref(form).name,
												"onUpdate:modelValue": ($event) => unref(form).name = $event,
												label: "اسم الدور",
												variant: "outlined",
												density: "comfortable",
												class: "mb-4",
												disabled: unref(editing) && unref(form).name === "admin"
											}, null, _parent, _scopeId));
											_push(`<div class="text-subtitle-2 font-weight-bold mb-2" data-v-bb77a616${_scopeId}>الصلاحيات:</div><div class="perm-grid" data-v-bb77a616${_scopeId}><!--[-->`);
											ssrRenderList(unref(allPerms), (p) => {
												_push(ssrRenderComponent(VCheckbox, {
													key: p,
													modelValue: unref(form).permissions,
													"onUpdate:modelValue": ($event) => unref(form).permissions = $event,
													label: permLabel(p),
													value: p,
													density: "compact",
													"hide-details": ""
												}, null, _parent, _scopeId));
											});
											_push(`<!--]--></div>`);
										} else return [
											createVNode(VTextField, {
												modelValue: unref(form).name,
												"onUpdate:modelValue": ($event) => unref(form).name = $event,
												label: "اسم الدور",
												variant: "outlined",
												density: "comfortable",
												class: "mb-4",
												disabled: unref(editing) && unref(form).name === "admin"
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"disabled"
											]),
											createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "الصلاحيات:"),
											createVNode("div", { class: "perm-grid" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(allPerms), (p) => {
												return openBlock(), createBlock(VCheckbox, {
													key: p,
													modelValue: unref(form).permissions,
													"onUpdate:modelValue": ($event) => unref(form).permissions = $event,
													label: permLabel(p),
													value: p,
													density: "compact",
													"hide-details": ""
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"label",
													"value"
												]);
											}), 128))])
										];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VCardActions, { class: "px-6 pb-4" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VSpacer, null, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_BaseButton, {
												label: "إلغاء",
												variant: "ghost",
												onClick: ($event) => dialog.value = false
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_BaseButton, {
												label: "حفظ",
												color: "primary",
												loading: unref(saving),
												onClick: save
											}, null, _parent, _scopeId));
										} else return [
											createVNode(VSpacer),
											createVNode(_component_BaseButton, {
												label: "إلغاء",
												variant: "ghost",
												onClick: ($event) => dialog.value = false
											}, null, 8, ["onClick"]),
											createVNode(_component_BaseButton, {
												label: "حفظ",
												color: "primary",
												loading: unref(saving),
												onClick: save
											}, null, 8, ["loading"])
										];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(VCardTitle, { class: "pt-4 px-6" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(editing) ? "تعديل دور" : "دور جديد"), 1)]),
									_: 1
								}),
								createVNode(VCardText, { class: "px-6 pt-2" }, {
									default: withCtx(() => [
										createVNode(VTextField, {
											modelValue: unref(form).name,
											"onUpdate:modelValue": ($event) => unref(form).name = $event,
											label: "اسم الدور",
											variant: "outlined",
											density: "comfortable",
											class: "mb-4",
											disabled: unref(editing) && unref(form).name === "admin"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"disabled"
										]),
										createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "الصلاحيات:"),
										createVNode("div", { class: "perm-grid" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(allPerms), (p) => {
											return openBlock(), createBlock(VCheckbox, {
												key: p,
												modelValue: unref(form).permissions,
												"onUpdate:modelValue": ($event) => unref(form).permissions = $event,
												label: permLabel(p),
												value: p,
												density: "compact",
												"hide-details": ""
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"label",
												"value"
											]);
										}), 128))])
									]),
									_: 1
								}),
								createVNode(VCardActions, { class: "px-6 pb-4" }, {
									default: withCtx(() => [
										createVNode(VSpacer),
										createVNode(_component_BaseButton, {
											label: "إلغاء",
											variant: "ghost",
											onClick: ($event) => dialog.value = false
										}, null, 8, ["onClick"]),
										createVNode(_component_BaseButton, {
											label: "حفظ",
											color: "primary",
											loading: unref(saving),
											onClick: save
										}, null, 8, ["loading"])
									]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VCard, null, {
						default: withCtx(() => [
							createVNode(VCardTitle, { class: "pt-4 px-6" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(editing) ? "تعديل دور" : "دور جديد"), 1)]),
								_: 1
							}),
							createVNode(VCardText, { class: "px-6 pt-2" }, {
								default: withCtx(() => [
									createVNode(VTextField, {
										modelValue: unref(form).name,
										"onUpdate:modelValue": ($event) => unref(form).name = $event,
										label: "اسم الدور",
										variant: "outlined",
										density: "comfortable",
										class: "mb-4",
										disabled: unref(editing) && unref(form).name === "admin"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"disabled"
									]),
									createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "الصلاحيات:"),
									createVNode("div", { class: "perm-grid" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(allPerms), (p) => {
										return openBlock(), createBlock(VCheckbox, {
											key: p,
											modelValue: unref(form).permissions,
											"onUpdate:modelValue": ($event) => unref(form).permissions = $event,
											label: permLabel(p),
											value: p,
											density: "compact",
											"hide-details": ""
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"label",
											"value"
										]);
									}), 128))])
								]),
								_: 1
							}),
							createVNode(VCardActions, { class: "px-6 pb-4" }, {
								default: withCtx(() => [
									createVNode(VSpacer),
									createVNode(_component_BaseButton, {
										label: "إلغاء",
										variant: "ghost",
										onClick: ($event) => dialog.value = false
									}, null, 8, ["onClick"]),
									createVNode(_component_BaseButton, {
										label: "حفظ",
										color: "primary",
										loading: unref(saving),
										onClick: save
									}, null, 8, ["loading"])
								]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/roles.vue
var _sfc_setup = roles_vue_vue_type_script_setup_true_lang_default.setup;
roles_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/roles.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var roles_default = /*#__PURE__*/ _plugin_vue_export_helper_default(roles_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-bb77a616"]]);

export { roles_default as default };
//# sourceMappingURL=roles-BdgOx0C7.mjs.map
