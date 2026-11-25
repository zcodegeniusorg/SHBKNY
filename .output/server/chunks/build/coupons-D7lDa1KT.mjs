import { V as VSelect } from './VSelect-u-UCs2f0.mjs';
import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseDialog_default } from './BaseDialog-DC7b0kaz.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { f as formatPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, computed, ref, reactive, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './VList-Cl9exoxr.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VDivider-BADHi5Jd.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './VAvatar-BATixjWT.mjs';
import './VBadge-D78xtx_J.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VTextField-XB_xfb4H.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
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
import './auth-xTqoD1xO.mjs';
import './admin-access-DCHDyI_R.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VCard-DcnrgeKe.mjs';
import './VDialog-DKTNQXq5.mjs';
import './VAlert-DfwXkw-b.mjs';

//#region app/pages/admin/coupons.vue?vue&type=script&setup=true&lang.ts
var moneyCode = "KWD";
var coupons_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "coupons",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "الكوبونات — الإدارة" });
		const { can } = useAdmin();
		const canView = computed(() => can("coupons.view"));
		const canManage = computed(() => can("coupons.manage"));
		const typeLabel = {
			percentage: "نسبة",
			fixed: "مبلغ ثابت",
			free_shipping: "شحن مجاني"
		};
		const typeOptions = [
			{
				label: "نسبة مئوية (٪)",
				value: "percentage"
			},
			{
				label: "مبلغ ثابت",
				value: "fixed"
			},
			{
				label: "شحن مجاني",
				value: "free_shipping"
			}
		];
		const typeFilters = [{
			label: "كل الأنواع",
			value: ""
		}, ...typeOptions];
		const activeFilters = [
			{
				label: "الكل",
				value: ""
			},
			{
				label: "نشِط",
				value: "true"
			},
			{
				label: "موقوف",
				value: "false"
			}
		];
		const coupons = ref([]);
		const meta = ref(null);
		const loading = ref(false);
		const alert = ref("");
		const alertType = ref("success");
		const actingKey = ref("");
		const filters = reactive({
			search: "",
			type: "",
			active: ""
		});
		const dialog = ref(false);
		const editing = ref(false);
		const editingId = ref(null);
		const saving = ref(false);
		const submitError = ref("");
		const fieldErrorsRaw = ref({});
		const form = reactive({
			code: "",
			type: "percentage",
			value: 10,
			min_subtotal: void 0,
			store_id: void 0,
			category_id: void 0,
			product_id: void 0,
			user_id: void 0,
			max_uses: void 0,
			uses_per_user: void 0,
			starts_at: "",
			ends_at: "",
			description: "",
			is_active: true
		});
		function acting(id) {
			return actingKey.value === String(id);
		}
		function formatMoney(minor) {
			return formatPrice(minor / 1e3, moneyCode);
		}
		function statusLabel(coupon) {
			if (!coupon.is_active) return "موقوف";
			if (!coupon.currently_valid) return "خارج النافذة الزمنية";
			return "فعال";
		}
		function fieldErrors(key) {
			return fieldErrorsRaw.value[key];
		}
		/** قيمة النموذج إلى جسم الطلب: نسبة ٪ ← bps؛ مبلغ ← minor. */
		function onTypeChange() {
			if (form.type === "percentage" && (form.value == null || form.value <= 0)) form.value = 10;
			if (form.type === "fixed" && (form.value == null || form.value <= 0)) form.value = 5;
			if (form.type === "free_shipping") form.value = null;
		}
		async function load(page = 1) {
			loading.value = true;
			try {
				const params = new URLSearchParams({
					page: String(page),
					per_page: "12"
				});
				if (filters.search.trim()) params.set("search", filters.search.trim());
				if (filters.type) params.set("type", filters.type);
				if (filters.active) params.set("active", filters.active);
				const res = await api(`/api/v1/admin/coupons?${params.toString()}`);
				coupons.value = res.data;
				meta.value = res.meta?.pagination ?? null;
			} catch (err) {
				alert.value = mapFetchError(err).message;
				alertType.value = "error";
			} finally {
				loading.value = false;
			}
		}
		function openCreate() {
			editing.value = false;
			editingId.value = null;
			submitError.value = "";
			fieldErrorsRaw.value = {};
			Object.assign(form, {
				code: "",
				type: "percentage",
				value: 10,
				min_subtotal: void 0,
				store_id: void 0,
				category_id: void 0,
				product_id: void 0,
				user_id: void 0,
				max_uses: void 0,
				uses_per_user: void 0,
				starts_at: "",
				ends_at: "",
				description: "",
				is_active: true
			});
			dialog.value = true;
		}
		function openEdit(coupon) {
			editing.value = true;
			editingId.value = coupon.id;
			submitError.value = "";
			fieldErrorsRaw.value = {};
			Object.assign(form, {
				code: coupon.code,
				type: coupon.type,
				value: coupon.type === "percentage" ? (coupon.value ?? 0) / 100 : coupon.type === "fixed" ? (coupon.value ?? 0) / 1e3 : null,
				min_subtotal: coupon.min_subtotal_minor > 0 ? coupon.min_subtotal_minor / 1e3 : void 0,
				store_id: coupon.store_id ?? void 0,
				category_id: coupon.category_id ?? void 0,
				product_id: coupon.product_id ?? void 0,
				max_uses: coupon.max_uses ?? void 0,
				uses_per_user: coupon.uses_per_user ?? void 0,
				starts_at: coupon.starts_at ?? "",
				ends_at: coupon.ends_at ?? "",
				description: coupon.description ?? "",
				is_active: coupon.is_active
			});
			dialog.value = true;
		}
		async function submit() {
			saving.value = true;
			submitError.value = "";
			fieldErrorsRaw.value = {};
			const body = {
				code: form.code,
				type: form.type,
				value: form.type === "percentage" ? Math.round((Number(form.value) || 0) * 100) : form.type === "fixed" ? Math.round((Number(form.value) || 0) * 1e3) : 0
			};
			if (form.min_subtotal != null && Number.isFinite(Number(form.min_subtotal))) body.min_subtotal = Math.round((Number(form.min_subtotal) || 0) * 1e3) / 1e3;
			if (form.store_id != null) body.store_id = form.store_id;
			if (form.category_id != null) body.category_id = form.category_id;
			if (form.product_id != null) body.product_id = form.product_id;
			if (form.user_id != null) body.user_id = form.user_id;
			if (form.max_uses != null) body.max_uses = form.max_uses;
			if (form.uses_per_user != null) body.uses_per_user = form.uses_per_user;
			if (form.starts_at) body.starts_at = form.starts_at;
			if (form.ends_at) body.ends_at = form.ends_at;
			if (form.description.trim()) body.description = form.description.trim();
			try {
				if (editing.value && editingId.value != null) {
					await api(`/api/v1/admin/coupons/${editingId.value}`, {
						method: "PUT",
						body
					});
					alert.value = "حُدِّث الكوبون.";
				} else {
					await api("/api/v1/admin/coupons", {
						method: "POST",
						body
					});
					alert.value = "أُنشئ الكوبون.";
				}
				alertType.value = "success";
				dialog.value = false;
				await load(1);
			} catch (err) {
				const mapped = mapFetchError(err);
				if (mapped.code === "validation_error" && Object.keys(mapped.details).length > 0) {
					fieldErrorsRaw.value = mapped.details;
					submitError.value = "تحقق من الحقول المعلَّمة.";
				} else submitError.value = mapped.message;
			} finally {
				saving.value = false;
			}
		}
		async function toggle(coupon) {
			actingKey.value = String(coupon.id);
			try {
				await api(`/api/v1/admin/coupons/${coupon.id}/toggle`, {
					method: "POST",
					body: { is_active: !coupon.is_active }
				});
				alert.value = coupon.is_active ? "أُوقف الكوبون." : "فُعِّل الكوبون.";
				alertType.value = "success";
				await load(meta.value?.current_page ?? 1);
			} catch (err) {
				alert.value = mapFetchError(err).message;
				alertType.value = "error";
			} finally {
				actingKey.value = "";
			}
		}
		async function remove(coupon) {
			if (!confirm(`حذف الكوبون ${coupon.code} نهائيًا؟ ستبقى طلباته السابقة مرصودة بكوده.`)) return;
			actingKey.value = String(coupon.id);
			try {
				await api(`/api/v1/admin/coupons/${coupon.id}`, { method: "DELETE" });
				alert.value = "حُذف الكوبون.";
				alertType.value = "success";
				await load(meta.value?.current_page ?? 1);
			} catch (err) {
				alert.value = mapFetchError(err).message;
				alertType.value = "error";
			} finally {
				actingKey.value = "";
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseDialog = BaseDialog_default;
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-24dc285f>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "الكوبونات",
				subtitle: "كوبونات الخصم للمنصة: نسبة، مبلغ ثابت، أو شحن مجاني — مع نطاقات وحدود استخدام.",
				icon: "mdi-ticket-percent-outline",
				color: "success"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بعرض الكوبونات. تواصل مع مدير النظام.",
				class: "mb-4"
			}, null, _parent));
			else {
				_push(`<!--[-->`);
				if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
					"model-value": !!unref(alert),
					type: unref(alertType),
					title: unref(alertType) === "success" ? "تمت العملية" : "حدث خطأ",
					text: unref(alert),
					class: "mb-4",
					dismissible: "",
					"onUpdate:modelValue": ($event) => alert.value = ""
				}, null, _parent));
				else _push(`<!---->`);
				_push(`<div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6" data-v-24dc285f>`);
				_push(ssrRenderComponent(_component_BaseTextField, {
					modelValue: unref(filters).search,
					"onUpdate:modelValue": [($event) => unref(filters).search = $event, ($event) => load(1)],
					placeholder: "بحث بالكود...",
					class: "flex-grow-1",
					dir: "ltr",
					clearable: "",
					"prepend-inner-icon": "mdi-magnify",
					"hide-details": "",
					style: { "max-width": "280px" }
				}, null, _parent));
				_push(ssrRenderComponent(VSelect, {
					modelValue: unref(filters).type,
					"onUpdate:modelValue": [($event) => unref(filters).type = $event, ($event) => load(1)],
					items: typeFilters,
					"item-title": "label",
					"item-value": "value",
					label: "النوع",
					density: "compact",
					variant: "outlined",
					"hide-details": "",
					class: "coupon-filter"
				}, null, _parent));
				_push(ssrRenderComponent(VSelect, {
					modelValue: unref(filters).active,
					"onUpdate:modelValue": [($event) => unref(filters).active = $event, ($event) => load(1)],
					items: activeFilters,
					"item-title": "label",
					"item-value": "value",
					label: "الحالة",
					density: "compact",
					variant: "outlined",
					"hide-details": "",
					class: "coupon-filter"
				}, null, _parent));
				if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
					color: "primary",
					"prepend-icon": "mdi-plus",
					"text-color": "on-primary",
					size: "small",
					class: "ms-auto",
					onClick: openCreate
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` كوبون جديد `);
						else return [createTextVNode(" كوبون جديد ")];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`</div>`);
				_push(ssrRenderComponent(_component_BaseCard, { class: "pa-2" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							if (unref(loading)) {
								_push(`<div class="pa-8 text-center text-slate-500" data-v-24dc285f${_scopeId}>`);
								_push(ssrRenderComponent(VIcon, {
									size: "26",
									class: "mb-2"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`mdi-loading`);
										else return [createTextVNode("mdi-loading")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="text-body-2" data-v-24dc285f${_scopeId}>جارٍ التحميل...</div></div>`);
							} else if (unref(coupons).length === 0) {
								_push(`<div class="pa-8 text-center text-slate-500" data-v-24dc285f${_scopeId}>`);
								_push(ssrRenderComponent(VIcon, {
									size: "32",
									class: "mb-2"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`mdi-ticket-outline`);
										else return [createTextVNode("mdi-ticket-outline")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="text-body-2" data-v-24dc285f${_scopeId}>لا توجد كوبونات مطابقة.</div></div>`);
							} else _push(ssrRenderComponent(VTable, {
								density: "compact",
								class: "coupon-table"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<thead data-v-24dc285f${_scopeId}><tr data-v-24dc285f${_scopeId}><th class="text-start" data-v-24dc285f${_scopeId}>الكود</th><th class="text-start" data-v-24dc285f${_scopeId}>النوع</th><th class="text-start" data-v-24dc285f${_scopeId}>القيمة</th><th class="text-start" data-v-24dc285f${_scopeId}>الحد الأدنى</th><th class="text-start" data-v-24dc285f${_scopeId}>الاستخدامات</th><th class="text-start" data-v-24dc285f${_scopeId}>النطاق</th><th class="text-start" data-v-24dc285f${_scopeId}>الحالة</th><th class="text-end" data-v-24dc285f${_scopeId}>إجراءات</th></tr></thead><tbody data-v-24dc285f${_scopeId}><!--[-->`);
										ssrRenderList(unref(coupons), (coupon) => {
											_push(`<tr data-v-24dc285f${_scopeId}><td class="text-start font-weight-bold" dir="ltr" data-v-24dc285f${_scopeId}>${ssrInterpolate(coupon.code)}</td><td class="text-start" data-v-24dc285f${_scopeId}>${ssrInterpolate(typeLabel[coupon.type])}</td><td class="text-start" dir="ltr" data-v-24dc285f${_scopeId}>${ssrInterpolate(coupon.value_label)}</td><td class="text-start" data-v-24dc285f${_scopeId}>`);
											if (coupon.min_subtotal_minor > 0) _push(`<span data-v-24dc285f${_scopeId}>${ssrInterpolate(formatMoney(coupon.min_subtotal_minor))}</span>`);
											else _push(`<span class="text-slate-400" data-v-24dc285f${_scopeId}>—</span>`);
											_push(`</td><td class="text-start text-body-2" data-v-24dc285f${_scopeId}>${ssrInterpolate(coupon.used_count)} `);
											if (coupon.max_uses) _push(`<!--[--> / ${ssrInterpolate(coupon.max_uses)}<!--]-->`);
											else _push(`<!---->`);
											_push(`</td><td class="text-start text-body-2" data-v-24dc285f${_scopeId}>`);
											if (coupon.personal) _push(`<span class="text-warning" data-v-24dc285f${_scopeId}>شخصي — ${ssrInterpolate(coupon.owner_name ?? "مستخدم")}</span>`);
											else if (coupon.store_name) _push(`<span data-v-24dc285f${_scopeId}>${ssrInterpolate(coupon.store_name)}</span>`);
											else if (coupon.product_id) _push(`<span data-v-24dc285f${_scopeId}>منتج #${ssrInterpolate(coupon.product_id)}</span>`);
											else if (coupon.category_id) _push(`<span data-v-24dc285f${_scopeId}>فئة #${ssrInterpolate(coupon.category_id)}</span>`);
											else _push(`<span data-v-24dc285f${_scopeId}>الكل</span>`);
											_push(`</td><td class="text-start" data-v-24dc285f${_scopeId}>`);
											_push(ssrRenderComponent(VChip, {
												color: coupon.is_active ? coupon.currently_valid ? "success" : "warning" : "grey",
												size: "x-small",
												variant: "tonal"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(statusLabel(coupon))}`);
													else return [createTextVNode(toDisplayString(statusLabel(coupon)), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
											_push(`</td><td class="text-end" data-v-24dc285f${_scopeId}><div class="d-flex align-center justify-end gx-1 text-nowrap" data-v-24dc285f${_scopeId}>`);
											if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
												variant: "tonal",
												size: "small",
												"prepend-icon": coupon.is_active ? "mdi-pause-circle-outline" : "mdi-play-circle-outline",
												disabled: acting(coupon.id),
												onClick: ($event) => toggle(coupon)
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(coupon.is_active ? "إيقاف" : "تفعيل")}`);
													else return [createTextVNode(toDisplayString(coupon.is_active ? "إيقاف" : "تفعيل"), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(`<!---->`);
											if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-pencil-outline",
												onClick: ($event) => openEdit(coupon)
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` تعديل `);
													else return [createTextVNode(" تعديل ")];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(`<!---->`);
											if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
												color: "error",
												variant: "tonal",
												size: "small",
												loading: acting(coupon.id),
												onClick: ($event) => remove(coupon)
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` حذف `);
													else return [createTextVNode(" حذف ")];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(`<!---->`);
											_push(`</div></td></tr>`);
										});
										_push(`<!--]--></tbody>`);
									} else return [createVNode("thead", null, [createVNode("tr", null, [
										createVNode("th", { class: "text-start" }, "الكود"),
										createVNode("th", { class: "text-start" }, "النوع"),
										createVNode("th", { class: "text-start" }, "القيمة"),
										createVNode("th", { class: "text-start" }, "الحد الأدنى"),
										createVNode("th", { class: "text-start" }, "الاستخدامات"),
										createVNode("th", { class: "text-start" }, "النطاق"),
										createVNode("th", { class: "text-start" }, "الحالة"),
										createVNode("th", { class: "text-end" }, "إجراءات")
									])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(coupons), (coupon) => {
										return openBlock(), createBlock("tr", { key: coupon.id }, [
											createVNode("td", {
												class: "text-start font-weight-bold",
												dir: "ltr"
											}, toDisplayString(coupon.code), 1),
											createVNode("td", { class: "text-start" }, toDisplayString(typeLabel[coupon.type]), 1),
											createVNode("td", {
												class: "text-start",
												dir: "ltr"
											}, toDisplayString(coupon.value_label), 1),
											createVNode("td", { class: "text-start" }, [coupon.min_subtotal_minor > 0 ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(formatMoney(coupon.min_subtotal_minor)), 1)) : (openBlock(), createBlock("span", {
												key: 1,
												class: "text-slate-400"
											}, "—"))]),
											createVNode("td", { class: "text-start text-body-2" }, [createTextVNode(toDisplayString(coupon.used_count) + " ", 1), coupon.max_uses ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode(" / " + toDisplayString(coupon.max_uses), 1)], 64)) : createCommentVNode("", true)]),
											createVNode("td", { class: "text-start text-body-2" }, [coupon.personal ? (openBlock(), createBlock("span", {
												key: 0,
												class: "text-warning"
											}, "شخصي — " + toDisplayString(coupon.owner_name ?? "مستخدم"), 1)) : coupon.store_name ? (openBlock(), createBlock("span", { key: 1 }, toDisplayString(coupon.store_name), 1)) : coupon.product_id ? (openBlock(), createBlock("span", { key: 2 }, "منتج #" + toDisplayString(coupon.product_id), 1)) : coupon.category_id ? (openBlock(), createBlock("span", { key: 3 }, "فئة #" + toDisplayString(coupon.category_id), 1)) : (openBlock(), createBlock("span", { key: 4 }, "الكل"))]),
											createVNode("td", { class: "text-start" }, [createVNode(VChip, {
												color: coupon.is_active ? coupon.currently_valid ? "success" : "warning" : "grey",
												size: "x-small",
												variant: "tonal"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(statusLabel(coupon)), 1)]),
												_: 2
											}, 1032, ["color"])]),
											createVNode("td", { class: "text-end" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [
												unref(canManage) ? (openBlock(), createBlock(VBtn, {
													key: 0,
													variant: "tonal",
													size: "small",
													"prepend-icon": coupon.is_active ? "mdi-pause-circle-outline" : "mdi-play-circle-outline",
													disabled: acting(coupon.id),
													onClick: ($event) => toggle(coupon)
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(coupon.is_active ? "إيقاف" : "تفعيل"), 1)]),
													_: 2
												}, 1032, [
													"prepend-icon",
													"disabled",
													"onClick"
												])) : createCommentVNode("", true),
												unref(canManage) ? (openBlock(), createBlock(VBtn, {
													key: 1,
													variant: "tonal",
													size: "small",
													"prepend-icon": "mdi-pencil-outline",
													onClick: ($event) => openEdit(coupon)
												}, {
													default: withCtx(() => [createTextVNode(" تعديل ")]),
													_: 1
												}, 8, ["onClick"])) : createCommentVNode("", true),
												unref(canManage) ? (openBlock(), createBlock(VBtn, {
													key: 2,
													color: "error",
													variant: "tonal",
													size: "small",
													loading: acting(coupon.id),
													onClick: ($event) => remove(coupon)
												}, {
													default: withCtx(() => [createTextVNode(" حذف ")]),
													_: 1
												}, 8, ["loading", "onClick"])) : createCommentVNode("", true)
											])])
										]);
									}), 128))])];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [unref(loading) ? (openBlock(), createBlock("div", {
							key: 0,
							class: "pa-8 text-center text-slate-500"
						}, [createVNode(VIcon, {
							size: "26",
							class: "mb-2"
						}, {
							default: withCtx(() => [createTextVNode("mdi-loading")]),
							_: 1
						}), createVNode("div", { class: "text-body-2" }, "جارٍ التحميل...")])) : unref(coupons).length === 0 ? (openBlock(), createBlock("div", {
							key: 1,
							class: "pa-8 text-center text-slate-500"
						}, [createVNode(VIcon, {
							size: "32",
							class: "mb-2"
						}, {
							default: withCtx(() => [createTextVNode("mdi-ticket-outline")]),
							_: 1
						}), createVNode("div", { class: "text-body-2" }, "لا توجد كوبونات مطابقة.")])) : (openBlock(), createBlock(VTable, {
							key: 2,
							density: "compact",
							class: "coupon-table"
						}, {
							default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
								createVNode("th", { class: "text-start" }, "الكود"),
								createVNode("th", { class: "text-start" }, "النوع"),
								createVNode("th", { class: "text-start" }, "القيمة"),
								createVNode("th", { class: "text-start" }, "الحد الأدنى"),
								createVNode("th", { class: "text-start" }, "الاستخدامات"),
								createVNode("th", { class: "text-start" }, "النطاق"),
								createVNode("th", { class: "text-start" }, "الحالة"),
								createVNode("th", { class: "text-end" }, "إجراءات")
							])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(coupons), (coupon) => {
								return openBlock(), createBlock("tr", { key: coupon.id }, [
									createVNode("td", {
										class: "text-start font-weight-bold",
										dir: "ltr"
									}, toDisplayString(coupon.code), 1),
									createVNode("td", { class: "text-start" }, toDisplayString(typeLabel[coupon.type]), 1),
									createVNode("td", {
										class: "text-start",
										dir: "ltr"
									}, toDisplayString(coupon.value_label), 1),
									createVNode("td", { class: "text-start" }, [coupon.min_subtotal_minor > 0 ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(formatMoney(coupon.min_subtotal_minor)), 1)) : (openBlock(), createBlock("span", {
										key: 1,
										class: "text-slate-400"
									}, "—"))]),
									createVNode("td", { class: "text-start text-body-2" }, [createTextVNode(toDisplayString(coupon.used_count) + " ", 1), coupon.max_uses ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode(" / " + toDisplayString(coupon.max_uses), 1)], 64)) : createCommentVNode("", true)]),
									createVNode("td", { class: "text-start text-body-2" }, [coupon.personal ? (openBlock(), createBlock("span", {
										key: 0,
										class: "text-warning"
									}, "شخصي — " + toDisplayString(coupon.owner_name ?? "مستخدم"), 1)) : coupon.store_name ? (openBlock(), createBlock("span", { key: 1 }, toDisplayString(coupon.store_name), 1)) : coupon.product_id ? (openBlock(), createBlock("span", { key: 2 }, "منتج #" + toDisplayString(coupon.product_id), 1)) : coupon.category_id ? (openBlock(), createBlock("span", { key: 3 }, "فئة #" + toDisplayString(coupon.category_id), 1)) : (openBlock(), createBlock("span", { key: 4 }, "الكل"))]),
									createVNode("td", { class: "text-start" }, [createVNode(VChip, {
										color: coupon.is_active ? coupon.currently_valid ? "success" : "warning" : "grey",
										size: "x-small",
										variant: "tonal"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(statusLabel(coupon)), 1)]),
										_: 2
									}, 1032, ["color"])]),
									createVNode("td", { class: "text-end" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [
										unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 0,
											variant: "tonal",
											size: "small",
											"prepend-icon": coupon.is_active ? "mdi-pause-circle-outline" : "mdi-play-circle-outline",
											disabled: acting(coupon.id),
											onClick: ($event) => toggle(coupon)
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(coupon.is_active ? "إيقاف" : "تفعيل"), 1)]),
											_: 2
										}, 1032, [
											"prepend-icon",
											"disabled",
											"onClick"
										])) : createCommentVNode("", true),
										unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 1,
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-pencil-outline",
											onClick: ($event) => openEdit(coupon)
										}, {
											default: withCtx(() => [createTextVNode(" تعديل ")]),
											_: 1
										}, 8, ["onClick"])) : createCommentVNode("", true),
										unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 2,
											color: "error",
											variant: "tonal",
											size: "small",
											loading: acting(coupon.id),
											onClick: ($event) => remove(coupon)
										}, {
											default: withCtx(() => [createTextVNode(" حذف ")]),
											_: 1
										}, 8, ["loading", "onClick"])) : createCommentVNode("", true)
									])])
								]);
							}), 128))])]),
							_: 1
						}))];
					}),
					_: 1
				}, _parent));
				if (unref(meta) && unref(meta).last_page > 1) {
					_push(`<div class="d-flex justify-center mt-6" data-v-24dc285f>`);
					_push(ssrRenderComponent(VPagination, {
						"model-value": unref(meta).current_page,
						length: unref(meta).last_page,
						rounded: "",
						"onUpdate:modelValue": ($event) => load(Number($event))
					}, null, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`<!--]-->`);
			}
			_push(ssrRenderComponent(_component_BaseDialog, {
				modelValue: unref(dialog),
				"onUpdate:modelValue": ($event) => isRef(dialog) ? dialog.value = $event : null,
				"max-width": 680,
				title: unref(editing) ? "تعديل كوبون" : "كوبون جديد"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="pa-2" data-v-24dc285f${_scopeId}>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "5"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).code,
												"onUpdate:modelValue": ($event) => unref(form).code = $event,
												label: "الكود *",
												required: "",
												dir: "ltr",
												placeholder: "WELCOME10",
												class: "mb-4",
												"error-messages": fieldErrors("code"),
												disabled: unref(editing)
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).code,
												"onUpdate:modelValue": ($event) => unref(form).code = $event,
												label: "الكود *",
												required: "",
												dir: "ltr",
												placeholder: "WELCOME10",
												class: "mb-4",
												"error-messages": fieldErrors("code"),
												disabled: unref(editing)
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages",
												"disabled"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "7"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VSelect, {
												modelValue: unref(form).type,
												"onUpdate:modelValue": [($event) => unref(form).type = $event, onTypeChange],
												items: typeOptions,
												"item-title": "label",
												"item-value": "value",
												label: "نوع الخصم *",
												density: "comfortable",
												variant: "outlined",
												"hide-details": "",
												class: "mb-4",
												"error-messages": fieldErrors("type")
											}, null, _parent, _scopeId));
											else return [createVNode(VSelect, {
												modelValue: unref(form).type,
												"onUpdate:modelValue": [($event) => unref(form).type = $event, onTypeChange],
												items: typeOptions,
												"item-title": "label",
												"item-value": "value",
												label: "نوع الخصم *",
												density: "comfortable",
												variant: "outlined",
												"hide-details": "",
												class: "mb-4",
												"error-messages": fieldErrors("type")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									md: "5"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).code,
										"onUpdate:modelValue": ($event) => unref(form).code = $event,
										label: "الكود *",
										required: "",
										dir: "ltr",
										placeholder: "WELCOME10",
										class: "mb-4",
										"error-messages": fieldErrors("code"),
										disabled: unref(editing)
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages",
										"disabled"
									])]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "7"
								}, {
									default: withCtx(() => [createVNode(VSelect, {
										modelValue: unref(form).type,
										"onUpdate:modelValue": [($event) => unref(form).type = $event, onTypeChange],
										items: typeOptions,
										"item-title": "label",
										"item-value": "value",
										label: "نوع الخصم *",
										density: "comfortable",
										variant: "outlined",
										"hide-details": "",
										class: "mb-4",
										"error-messages": fieldErrors("type")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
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
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (unref(form).type === "percentage") _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: unref(form).value,
													"onUpdate:modelValue": ($event) => unref(form).value = $event,
													modelModifiers: { number: true },
													label: "النسبة (٪) 0.1 – 50 *",
													type: "number",
													min: "0.1",
													max: "50",
													step: "0.1",
													dir: "ltr",
													class: "mb-4",
													"error-messages": fieldErrors("value")
												}, null, _parent, _scopeId));
												else if (unref(form).type === "fixed") _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: unref(form).value,
													"onUpdate:modelValue": ($event) => unref(form).value = $event,
													modelModifiers: { number: true },
													label: `قيمة الخصم (${moneyCode})`,
													type: "number",
													min: "0.001",
													step: "0.001",
													dir: "ltr",
													class: "mb-4",
													"error-messages": fieldErrors("value")
												}, null, _parent, _scopeId));
												else {
													_push(`<div class="mb-4" data-v-24dc285f${_scopeId}>`);
													_push(ssrRenderComponent(VChip, {
														color: "success",
														variant: "tonal",
														size: "large"
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(VIcon, { size: "16" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`mdi-truck-outline`);
																		else return [createTextVNode("mdi-truck-outline")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(` شحن مجاني (لا قيمة) `);
															} else return [createVNode(VIcon, { size: "16" }, {
																default: withCtx(() => [createTextVNode("mdi-truck-outline")]),
																_: 1
															}), createTextVNode(" شحن مجاني (لا قيمة) ")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`</div>`);
												}
											} else return [unref(form).type === "percentage" ? (openBlock(), createBlock(_component_BaseTextField, {
												key: 0,
												modelValue: unref(form).value,
												"onUpdate:modelValue": ($event) => unref(form).value = $event,
												modelModifiers: { number: true },
												label: "النسبة (٪) 0.1 – 50 *",
												type: "number",
												min: "0.1",
												max: "50",
												step: "0.1",
												dir: "ltr",
												class: "mb-4",
												"error-messages": fieldErrors("value")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])) : unref(form).type === "fixed" ? (openBlock(), createBlock(_component_BaseTextField, {
												key: 1,
												modelValue: unref(form).value,
												"onUpdate:modelValue": ($event) => unref(form).value = $event,
												modelModifiers: { number: true },
												label: `قيمة الخصم (${moneyCode})`,
												type: "number",
												min: "0.001",
												step: "0.001",
												dir: "ltr",
												class: "mb-4",
												"error-messages": fieldErrors("value")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"label",
												"error-messages"
											])) : (openBlock(), createBlock("div", {
												key: 2,
												class: "mb-4"
											}, [createVNode(VChip, {
												color: "success",
												variant: "tonal",
												size: "large"
											}, {
												default: withCtx(() => [createVNode(VIcon, { size: "16" }, {
													default: withCtx(() => [createTextVNode("mdi-truck-outline")]),
													_: 1
												}), createTextVNode(" شحن مجاني (لا قيمة) ")]),
												_: 1
											})]))];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).min_subtotal,
												"onUpdate:modelValue": ($event) => unref(form).min_subtotal = $event,
												modelModifiers: { number: true },
												label: `الحد الأدنى للمجموع (اختياري، ${moneyCode})`,
												type: "number",
												min: "0",
												step: "0.001",
												dir: "ltr",
												class: "mb-4",
												"error-messages": fieldErrors("min_subtotal")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).min_subtotal,
												"onUpdate:modelValue": ($event) => unref(form).min_subtotal = $event,
												modelModifiers: { number: true },
												label: `الحد الأدنى للمجموع (اختياري، ${moneyCode})`,
												type: "number",
												min: "0",
												step: "0.001",
												dir: "ltr",
												class: "mb-4",
												"error-messages": fieldErrors("min_subtotal")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"label",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [unref(form).type === "percentage" ? (openBlock(), createBlock(_component_BaseTextField, {
										key: 0,
										modelValue: unref(form).value,
										"onUpdate:modelValue": ($event) => unref(form).value = $event,
										modelModifiers: { number: true },
										label: "النسبة (٪) 0.1 – 50 *",
										type: "number",
										min: "0.1",
										max: "50",
										step: "0.1",
										dir: "ltr",
										class: "mb-4",
										"error-messages": fieldErrors("value")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])) : unref(form).type === "fixed" ? (openBlock(), createBlock(_component_BaseTextField, {
										key: 1,
										modelValue: unref(form).value,
										"onUpdate:modelValue": ($event) => unref(form).value = $event,
										modelModifiers: { number: true },
										label: `قيمة الخصم (${moneyCode})`,
										type: "number",
										min: "0.001",
										step: "0.001",
										dir: "ltr",
										class: "mb-4",
										"error-messages": fieldErrors("value")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"label",
										"error-messages"
									])) : (openBlock(), createBlock("div", {
										key: 2,
										class: "mb-4"
									}, [createVNode(VChip, {
										color: "success",
										variant: "tonal",
										size: "large"
									}, {
										default: withCtx(() => [createVNode(VIcon, { size: "16" }, {
											default: withCtx(() => [createTextVNode("mdi-truck-outline")]),
											_: 1
										}), createTextVNode(" شحن مجاني (لا قيمة) ")]),
										_: 1
									})]))]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).min_subtotal,
										"onUpdate:modelValue": ($event) => unref(form).min_subtotal = $event,
										modelModifiers: { number: true },
										label: `الحد الأدنى للمجموع (اختياري، ${moneyCode})`,
										type: "number",
										min: "0",
										step: "0.001",
										dir: "ltr",
										class: "mb-4",
										"error-messages": fieldErrors("min_subtotal")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"label",
										"error-messages"
									])]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="text-subtitle-2 font-weight-bold mb-3" data-v-24dc285f${_scopeId}>النطاق (اختياري — الأقرب له الأولوية)</div>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										sm: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).store_id,
												"onUpdate:modelValue": ($event) => unref(form).store_id = $event,
												modelModifiers: { number: true },
												label: "تقييد بمتجر (معرف رقمي)",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("store_id")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).store_id,
												"onUpdate:modelValue": ($event) => unref(form).store_id = $event,
												modelModifiers: { number: true },
												label: "تقييد بمتجر (معرف رقمي)",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("store_id")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, { cols: "6" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).category_id,
												"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
												modelModifiers: { number: true },
												label: "أو فئة (معرف)",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("category_id")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).category_id,
												"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
												modelModifiers: { number: true },
												label: "أو فئة (معرف)",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("category_id")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, { cols: "6" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).product_id,
												"onUpdate:modelValue": ($event) => unref(form).product_id = $event,
												modelModifiers: { number: true },
												label: "أو منتج (معرف)",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("product_id")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).product_id,
												"onUpdate:modelValue": ($event) => unref(form).product_id = $event,
												modelModifiers: { number: true },
												label: "أو منتج (معرف)",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("product_id")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										sm: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).user_id,
												"onUpdate:modelValue": ($event) => unref(form).user_id = $event,
												modelModifiers: { number: true },
												label: "كوبون شخصي لمستخدم (معرف)",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("user_id")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).user_id,
												"onUpdate:modelValue": ($event) => unref(form).user_id = $event,
												modelModifiers: { number: true },
												label: "كوبون شخصي لمستخدم (معرف)",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("user_id")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCol, {
										cols: "12",
										sm: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).store_id,
											"onUpdate:modelValue": ($event) => unref(form).store_id = $event,
											modelModifiers: { number: true },
											label: "تقييد بمتجر (معرف رقمي)",
											type: "number",
											min: "1",
											dir: "ltr",
											class: "mb-3",
											"error-messages": fieldErrors("store_id")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, { cols: "6" }, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).category_id,
											"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
											modelModifiers: { number: true },
											label: "أو فئة (معرف)",
											type: "number",
											min: "1",
											dir: "ltr",
											class: "mb-3",
											"error-messages": fieldErrors("category_id")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, { cols: "6" }, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).product_id,
											"onUpdate:modelValue": ($event) => unref(form).product_id = $event,
											modelModifiers: { number: true },
											label: "أو منتج (معرف)",
											type: "number",
											min: "1",
											dir: "ltr",
											class: "mb-3",
											"error-messages": fieldErrors("product_id")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										sm: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).user_id,
											"onUpdate:modelValue": ($event) => unref(form).user_id = $event,
											modelModifiers: { number: true },
											label: "كوبون شخصي لمستخدم (معرف)",
											type: "number",
											min: "1",
											dir: "ltr",
											class: "mb-3",
											"error-messages": fieldErrors("user_id")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="text-subtitle-2 font-weight-bold mb-3" data-v-24dc285f${_scopeId}>حدود الاستخدام (اختياري)</div>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, { cols: "6" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).max_uses,
												"onUpdate:modelValue": ($event) => unref(form).max_uses = $event,
												modelModifiers: { number: true },
												label: "إجمالي الاستخدامات",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("max_uses")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).max_uses,
												"onUpdate:modelValue": ($event) => unref(form).max_uses = $event,
												modelModifiers: { number: true },
												label: "إجمالي الاستخدامات",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("max_uses")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, { cols: "6" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).uses_per_user,
												"onUpdate:modelValue": ($event) => unref(form).uses_per_user = $event,
												modelModifiers: { number: true },
												label: "للمستخدم الواحد",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("uses_per_user")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).uses_per_user,
												"onUpdate:modelValue": ($event) => unref(form).uses_per_user = $event,
												modelModifiers: { number: true },
												label: "للمستخدم الواحد",
												type: "number",
												min: "1",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("uses_per_user")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, { cols: "6" }, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).max_uses,
										"onUpdate:modelValue": ($event) => unref(form).max_uses = $event,
										modelModifiers: { number: true },
										label: "إجمالي الاستخدامات",
										type: "number",
										min: "1",
										dir: "ltr",
										class: "mb-3",
										"error-messages": fieldErrors("max_uses")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								}), createVNode(VCol, { cols: "6" }, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).uses_per_user,
										"onUpdate:modelValue": ($event) => unref(form).uses_per_user = $event,
										modelModifiers: { number: true },
										label: "للمستخدم الواحد",
										type: "number",
										min: "1",
										dir: "ltr",
										class: "mb-3",
										"error-messages": fieldErrors("uses_per_user")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="text-subtitle-2 font-weight-bold mb-3" data-v-24dc285f${_scopeId}>النافذة الزمنية (اختياري)</div>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, { cols: "6" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).starts_at,
												"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
												label: "تبدأ من",
												type: "date",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("starts_at")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).starts_at,
												"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
												label: "تبدأ من",
												type: "date",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("starts_at")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, { cols: "6" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).ends_at,
												"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
												label: "تنتهي في",
												type: "date",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("ends_at")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).ends_at,
												"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
												label: "تنتهي في",
												type: "date",
												dir: "ltr",
												class: "mb-3",
												"error-messages": fieldErrors("ends_at")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, { cols: "6" }, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).starts_at,
										"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
										label: "تبدأ من",
										type: "date",
										dir: "ltr",
										class: "mb-3",
										"error-messages": fieldErrors("starts_at")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								}), createVNode(VCol, { cols: "6" }, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).ends_at,
										"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
										label: "تنتهي في",
										type: "date",
										dir: "ltr",
										class: "mb-3",
										"error-messages": fieldErrors("ends_at")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).description,
							"onUpdate:modelValue": ($event) => unref(form).description = $event,
							label: "وصف (اختياري)",
							class: "mb-4",
							"error-messages": fieldErrors("description")
						}, null, _parent, _scopeId));
						if (!unref(editing)) _push(ssrRenderComponent(VSwitch, {
							modelValue: unref(form).is_active,
							"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
							color: "success",
							label: "الكوبون نشط فورًا",
							"hide-details": ""
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						if (unref(submitError)) _push(`<p class="text-error text-body-2 mt-3 mb-0" data-v-24dc285f${_scopeId}>${ssrInterpolate(unref(submitError))}</p>`);
						else _push(`<!---->`);
						_push(`</div>`);
					} else return [createVNode("div", { class: "pa-2" }, [
						createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "5"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).code,
									"onUpdate:modelValue": ($event) => unref(form).code = $event,
									label: "الكود *",
									required: "",
									dir: "ltr",
									placeholder: "WELCOME10",
									class: "mb-4",
									"error-messages": fieldErrors("code"),
									disabled: unref(editing)
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages",
									"disabled"
								])]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "7"
							}, {
								default: withCtx(() => [createVNode(VSelect, {
									modelValue: unref(form).type,
									"onUpdate:modelValue": [($event) => unref(form).type = $event, onTypeChange],
									items: typeOptions,
									"item-title": "label",
									"item-value": "value",
									label: "نوع الخصم *",
									density: "comfortable",
									variant: "outlined",
									"hide-details": "",
									class: "mb-4",
									"error-messages": fieldErrors("type")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [unref(form).type === "percentage" ? (openBlock(), createBlock(_component_BaseTextField, {
									key: 0,
									modelValue: unref(form).value,
									"onUpdate:modelValue": ($event) => unref(form).value = $event,
									modelModifiers: { number: true },
									label: "النسبة (٪) 0.1 – 50 *",
									type: "number",
									min: "0.1",
									max: "50",
									step: "0.1",
									dir: "ltr",
									class: "mb-4",
									"error-messages": fieldErrors("value")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])) : unref(form).type === "fixed" ? (openBlock(), createBlock(_component_BaseTextField, {
									key: 1,
									modelValue: unref(form).value,
									"onUpdate:modelValue": ($event) => unref(form).value = $event,
									modelModifiers: { number: true },
									label: `قيمة الخصم (${moneyCode})`,
									type: "number",
									min: "0.001",
									step: "0.001",
									dir: "ltr",
									class: "mb-4",
									"error-messages": fieldErrors("value")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label",
									"error-messages"
								])) : (openBlock(), createBlock("div", {
									key: 2,
									class: "mb-4"
								}, [createVNode(VChip, {
									color: "success",
									variant: "tonal",
									size: "large"
								}, {
									default: withCtx(() => [createVNode(VIcon, { size: "16" }, {
										default: withCtx(() => [createTextVNode("mdi-truck-outline")]),
										_: 1
									}), createTextVNode(" شحن مجاني (لا قيمة) ")]),
									_: 1
								})]))]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).min_subtotal,
									"onUpdate:modelValue": ($event) => unref(form).min_subtotal = $event,
									modelModifiers: { number: true },
									label: `الحد الأدنى للمجموع (اختياري، ${moneyCode})`,
									type: "number",
									min: "0",
									step: "0.001",
									dir: "ltr",
									class: "mb-4",
									"error-messages": fieldErrors("min_subtotal")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label",
									"error-messages"
								])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-3" }, "النطاق (اختياري — الأقرب له الأولوية)"),
						createVNode(VRow, null, {
							default: withCtx(() => [
								createVNode(VCol, {
									cols: "12",
									sm: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).store_id,
										"onUpdate:modelValue": ($event) => unref(form).store_id = $event,
										modelModifiers: { number: true },
										label: "تقييد بمتجر (معرف رقمي)",
										type: "number",
										min: "1",
										dir: "ltr",
										class: "mb-3",
										"error-messages": fieldErrors("store_id")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								}),
								createVNode(VCol, { cols: "6" }, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).category_id,
										"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
										modelModifiers: { number: true },
										label: "أو فئة (معرف)",
										type: "number",
										min: "1",
										dir: "ltr",
										class: "mb-3",
										"error-messages": fieldErrors("category_id")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								}),
								createVNode(VCol, { cols: "6" }, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).product_id,
										"onUpdate:modelValue": ($event) => unref(form).product_id = $event,
										modelModifiers: { number: true },
										label: "أو منتج (معرف)",
										type: "number",
										min: "1",
										dir: "ltr",
										class: "mb-3",
										"error-messages": fieldErrors("product_id")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									sm: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).user_id,
										"onUpdate:modelValue": ($event) => unref(form).user_id = $event,
										modelModifiers: { number: true },
										label: "كوبون شخصي لمستخدم (معرف)",
										type: "number",
										min: "1",
										dir: "ltr",
										class: "mb-3",
										"error-messages": fieldErrors("user_id")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								})
							]),
							_: 1
						}),
						createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-3" }, "حدود الاستخدام (اختياري)"),
						createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, { cols: "6" }, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).max_uses,
									"onUpdate:modelValue": ($event) => unref(form).max_uses = $event,
									modelModifiers: { number: true },
									label: "إجمالي الاستخدامات",
									type: "number",
									min: "1",
									dir: "ltr",
									class: "mb-3",
									"error-messages": fieldErrors("max_uses")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							}), createVNode(VCol, { cols: "6" }, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).uses_per_user,
									"onUpdate:modelValue": ($event) => unref(form).uses_per_user = $event,
									modelModifiers: { number: true },
									label: "للمستخدم الواحد",
									type: "number",
									min: "1",
									dir: "ltr",
									class: "mb-3",
									"error-messages": fieldErrors("uses_per_user")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-3" }, "النافذة الزمنية (اختياري)"),
						createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, { cols: "6" }, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).starts_at,
									"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
									label: "تبدأ من",
									type: "date",
									dir: "ltr",
									class: "mb-3",
									"error-messages": fieldErrors("starts_at")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							}), createVNode(VCol, { cols: "6" }, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).ends_at,
									"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
									label: "تنتهي في",
									type: "date",
									dir: "ltr",
									class: "mb-3",
									"error-messages": fieldErrors("ends_at")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(_component_BaseTextField, {
							modelValue: unref(form).description,
							"onUpdate:modelValue": ($event) => unref(form).description = $event,
							label: "وصف (اختياري)",
							class: "mb-4",
							"error-messages": fieldErrors("description")
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"error-messages"
						]),
						!unref(editing) ? (openBlock(), createBlock(VSwitch, {
							key: 0,
							modelValue: unref(form).is_active,
							"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
							color: "success",
							label: "الكوبون نشط فورًا",
							"hide-details": ""
						}, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
						unref(submitError) ? (openBlock(), createBlock("p", {
							key: 1,
							class: "text-error text-body-2 mt-3 mb-0"
						}, toDisplayString(unref(submitError)), 1)) : createCommentVNode("", true)
					])];
				}),
				actions: withCtx(({ close }, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BaseButton, {
							label: unref(editing) ? "حفظ التغييرات" : "إنشاء الكوبون",
							color: "primary",
							loading: unref(saving),
							onClick: submit
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "إلغاء",
							variant: "outline",
							color: "info",
							onClick: close
						}, null, _parent, _scopeId));
					} else return [createVNode(_component_BaseButton, {
						label: unref(editing) ? "حفظ التغييرات" : "إنشاء الكوبون",
						color: "primary",
						loading: unref(saving),
						onClick: submit
					}, null, 8, ["label", "loading"]), createVNode(_component_BaseButton, {
						label: "إلغاء",
						variant: "outline",
						color: "info",
						onClick: close
					}, null, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/coupons.vue
var _sfc_setup = coupons_vue_vue_type_script_setup_true_lang_default.setup;
coupons_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/coupons.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var coupons_default = /*#__PURE__*/ _plugin_vue_export_helper_default(coupons_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-24dc285f"]]);

export { coupons_default as default };
//# sourceMappingURL=coupons-D7lDa1KT.mjs.map
