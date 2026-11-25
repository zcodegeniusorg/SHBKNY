import { V as VSelect } from './VSelect-u-UCs2f0.mjs';
import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { u as useAdmin, a as useAdminStore } from './useAdmin-BDXPRsQe.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { V as VCard } from './VCard-DcnrgeKe.mjs';
import { V as VDialog } from './VDialog-DKTNQXq5.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { S as StorePromoBannerEditor_default } from './StorePromoBannerEditor-CHt2LYUc.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, ref, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './VList-Cl9exoxr.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './dimensions-BH5nq_OX.mjs';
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
import './admin-access-DCHDyI_R.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './VAlert-DfwXkw-b.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseCard-DVVmWzxZ.mjs';
import './VRow-DTLvD3IJ.mjs';

//#region app/pages/admin/stores.vue?vue&type=script&setup=true&lang.ts
var stores_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "stores",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "إدارة المتاجر — لوحة الإدارة" });
		const { can, toError } = useAdmin();
		const authStore = useAuthStore();
		const canView = can("stores.view");
		const canManage = can("stores.manage");
		const loading = ref(false);
		const error = ref("");
		const stores = ref([]);
		const meta = ref(null);
		const page = ref(1);
		const filters = ref({
			search: "",
			status: ""
		});
		const statusOptions = [
			{
				title: "الكل",
				value: ""
			},
			{
				title: "بانتظار المراجعة (Pending)",
				value: "pending"
			},
			{
				title: "نشط (Active)",
				value: "active"
			},
			{
				title: "معلّق (Suspended)",
				value: "suspended"
			}
		];
		const alert = ref("");
		const alertType = ref("error");
		const actingId = ref(null);
		const actionType = ref("");
		function getStatusColor(status) {
			switch (status) {
				case "active": return "success";
				case "pending": return "warning";
				case "suspended": return "error";
				default: return "info";
			}
		}
		function getStatusLabel(status) {
			switch (status) {
				case "active": return "نشط";
				case "pending": return "بانتظار المراجعة";
				case "suspended": return "معلّق";
				default: return status;
			}
		}
		function formatDate(dateStr) {
			if (!dateStr) return "—";
			return new Date(dateStr).toLocaleDateString("ar-SA");
		}
		async function load(p = page.value) {
			page.value = p;
			loading.value = true;
			error.value = "";
			try {
				const params = new URLSearchParams({
					page: String(p),
					per_page: "15"
				});
				if (filters.value.search) params.set("search", filters.value.search);
				if (filters.value.status) params.set("status", filters.value.status);
				const res = await api(`/api/v1/admin/stores?${params.toString()}`, { headers: { Authorization: `Bearer ${authStore.token}` } });
				stores.value = res.data;
				meta.value = res.meta.pagination;
			} catch (err) {
				error.value = toError(err).message;
			} finally {
				loading.value = false;
			}
		}
		async function updateStatus(id, status) {
			actingId.value = id;
			actionType.value = status;
			alert.value = "";
			try {
				const res = await api(`/api/v1/admin/stores/${id}`, {
					method: "PATCH",
					headers: { Authorization: `Bearer ${authStore.token}` },
					body: { status }
				});
				const idx = stores.value.findIndex((s) => s.id === id);
				if (idx !== -1) stores.value[idx] = res.data;
				alertType.value = "success";
				alert.value = "تم تحديث حالة المتجر بنجاح.";
			} catch (err) {
				alertType.value = "error";
				alert.value = mapFetchError(err).message;
			} finally {
				actingId.value = null;
				actionType.value = "";
			}
		}
		const bannersDialog = ref(false);
		const bannersTarget = ref(null);
		const bannersSaving = ref(false);
		const adminOffersRef = ref(null);
		const adminGiftRef = ref(null);
		const adminBanners = ref({
			offers: {
				title: null,
				subtitle: null,
				file: null,
				removed: false
			},
			gift: {
				title: null,
				subtitle: null,
				file: null,
				removed: false
			}
		});
		const adminStore = useAdminStore();
		function openBanners(store) {
			bannersTarget.value = store;
			adminBanners.value = {
				offers: {
					title: store.offers_banner?.title ?? null,
					subtitle: store.offers_banner?.subtitle ?? null,
					file: null,
					removed: false
				},
				gift: {
					title: store.gift_banner?.title ?? null,
					subtitle: store.gift_banner?.subtitle ?? null,
					file: null,
					removed: false
				}
			};
			bannersDialog.value = true;
		}
		async function saveAdminBanners() {
			if (!bannersTarget.value) return;
			bannersSaving.value = true;
			alert.value = "";
			const payload = {
				offers_banner_title: adminBanners.value.offers.title,
				offers_banner_subtitle: adminBanners.value.offers.subtitle,
				gift_banner_title: adminBanners.value.gift.title,
				gift_banner_subtitle: adminBanners.value.gift.subtitle
			};
			if (adminBanners.value.offers.file) payload.offers_banner_image = adminBanners.value.offers.file;
			if (adminBanners.value.offers.removed) payload.offers_banner_image_remove = true;
			if (adminBanners.value.gift.file) payload.gift_banner_image = adminBanners.value.gift.file;
			if (adminBanners.value.gift.removed) payload.gift_banner_image_remove = true;
			try {
				const res = await adminStore.updateStoreBanners(bannersTarget.value.id, payload);
				const idx = stores.value.findIndex((s) => s.id === bannersTarget.value?.id);
				if (idx !== -1) stores.value[idx] = res.data;
				adminOffersRef.value?.resetFileState();
				adminGiftRef.value?.resetFileState();
				alertType.value = "success";
				alert.value = "تم حفظ بانرات المتجر بنجاح.";
				bannersDialog.value = false;
			} catch (err) {
				alertType.value = "error";
				alert.value = mapFetchError(err).message;
			} finally {
				bannersSaving.value = false;
			}
		}
		async function copyStore(id) {
			actingId.value = id;
			actionType.value = "copy";
			alert.value = "";
			try {
				await api(`/api/v1/admin/stores/${id}/duplicate`, {
					method: "POST",
					headers: { Authorization: `Bearer ${authStore.token}` }
				});
				alertType.value = "success";
				alert.value = "تم نسخ المتجر كمسودة (بانتظار المراجعة).";
				load(page.value);
			} catch (err) {
				alertType.value = "error";
				alert.value = mapFetchError(err).message;
			} finally {
				actingId.value = null;
				actionType.value = "";
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_StorePromoBannerEditor = StorePromoBannerEditor_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "إدارة المتاجر",
				subtitle: "مراجعة واعتماد المتاجر الجديدة، وإدارة المتاجر الحالية.",
				icon: "mdi-store-cog-outline",
				color: "primary"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بعرض المتاجر. تواصل مع مدير النظام.",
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
				_push(`<div class="d-flex flex-wrap gap-4 align-center mb-6">`);
				_push(ssrRenderComponent(_component_BaseTextField, {
					modelValue: unref(filters).search,
					"onUpdate:modelValue": ($event) => unref(filters).search = $event,
					placeholder: "بحث بالاسم أو الرابط...",
					"prepend-inner-icon": "mdi-magnify",
					"hide-details": "",
					class: "flex-grow-1",
					style: { "max-width": "400px" },
					onKeyup: ($event) => load(1)
				}, null, _parent));
				_push(ssrRenderComponent(VSelect, {
					modelValue: unref(filters).status,
					"onUpdate:modelValue": [($event) => unref(filters).status = $event, ($event) => load(1)],
					items: statusOptions,
					label: "تصفية بالحالة",
					"hide-details": "",
					variant: "outlined",
					style: { "max-width": "200px" }
				}, null, _parent));
				_push(ssrRenderComponent(_component_BaseButton, {
					label: "بحث",
					"prepend-icon": "mdi-magnify",
					onClick: ($event) => load(1)
				}, null, _parent));
				_push(`</div>`);
				if (unref(loading) && !unref(stores).length) _push(ssrRenderComponent(_component_BaseSkeleton, {
					type: "card",
					lines: 6
				}, null, _parent));
				else if (unref(error) && !unref(stores).length) _push(ssrRenderComponent(_component_BaseErrorState, {
					title: "تعذّر تحميل المتاجر",
					description: unref(error),
					onRetry: ($event) => load(1)
				}, null, _parent));
				else if (!unref(stores).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
					icon: "mdi-store-off-outline",
					title: "لا توجد متاجر",
					text: "لم يتم العثور على أي متجر يطابق معايير البحث."
				}, null, _parent));
				else {
					_push(`<div>`);
					_push(ssrRenderComponent(VTable, { class: "border rounded-lg mb-6" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<thead${_scopeId}><tr${_scopeId}><th class="text-right"${_scopeId}>المتجر</th><th class="text-right"${_scopeId}>المالك</th><th class="text-right"${_scopeId}>الحالة</th><th class="text-right"${_scopeId}>تاريخ الإنشاء</th><th class="text-left"${_scopeId}>إجراءات</th></tr></thead><tbody${_scopeId}><!--[-->`);
								ssrRenderList(unref(stores), (store) => {
									_push(`<tr${_scopeId}><td${_scopeId}><div class="font-weight-bold"${_scopeId}>${ssrInterpolate(store.name)}</div><div class="text-caption text-slate-500 text-ltr text-right"${_scopeId}>@${ssrInterpolate(store.slug)}</div></td><td${_scopeId}>${ssrInterpolate(store.owner?.name ?? "—")}</td><td${_scopeId}>`);
									_push(ssrRenderComponent(VChip, {
										color: getStatusColor(store.status),
										size: "small",
										class: "font-weight-medium"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(getStatusLabel(store.status))}`);
											else return [createTextVNode(toDisplayString(getStatusLabel(store.status)), 1)];
										}),
										_: 2
									}, _parent, _scopeId));
									_push(`</td><td class="text-caption text-slate-600"${_scopeId}>${ssrInterpolate(formatDate(store.created_at))}</td><td class="text-left"${_scopeId}><div class="d-flex gap-2 justify-end"${_scopeId}>`);
									if (store.status === "pending" && unref(canManage)) _push(ssrRenderComponent(VBtn, {
										color: "success",
										variant: "tonal",
										size: "small",
										loading: unref(actingId) === store.id && unref(actionType) === "active",
										onClick: ($event) => updateStatus(store.id, "active")
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` اعتماد `);
											else return [createTextVNode(" اعتماد ")];
										}),
										_: 2
									}, _parent, _scopeId));
									else _push(`<!---->`);
									if (store.status === "active" && unref(canManage)) _push(ssrRenderComponent(VBtn, {
										color: "error",
										variant: "tonal",
										size: "small",
										loading: unref(actingId) === store.id && unref(actionType) === "suspended",
										onClick: ($event) => updateStatus(store.id, "suspended")
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` تعليق `);
											else return [createTextVNode(" تعليق ")];
										}),
										_: 2
									}, _parent, _scopeId));
									else _push(`<!---->`);
									if (store.status === "suspended" && unref(canManage)) _push(ssrRenderComponent(VBtn, {
										color: "primary",
										variant: "tonal",
										size: "small",
										loading: unref(actingId) === store.id && unref(actionType) === "active",
										onClick: ($event) => updateStatus(store.id, "active")
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` تفعيل `);
											else return [createTextVNode(" تفعيل ")];
										}),
										_: 2
									}, _parent, _scopeId));
									else _push(`<!---->`);
									if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
										variant: "tonal",
										size: "small",
										"prepend-icon": "mdi-content-copy",
										loading: unref(actingId) === store.id && unref(actionType) === "copy",
										onClick: ($event) => copyStore(store.id)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` نسخ `);
											else return [createTextVNode(" نسخ ")];
										}),
										_: 2
									}, _parent, _scopeId));
									else _push(`<!---->`);
									if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
										variant: "tonal",
										size: "small",
										"prepend-icon": "mdi-image-multiple-outline",
										color: "secondary",
										onClick: ($event) => openBanners(store)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` بانرات الصفحة `);
											else return [createTextVNode(" بانرات الصفحة ")];
										}),
										_: 2
									}, _parent, _scopeId));
									else _push(`<!---->`);
									_push(`</div></td></tr>`);
								});
								_push(`<!--]--></tbody>`);
							} else return [createVNode("thead", null, [createVNode("tr", null, [
								createVNode("th", { class: "text-right" }, "المتجر"),
								createVNode("th", { class: "text-right" }, "المالك"),
								createVNode("th", { class: "text-right" }, "الحالة"),
								createVNode("th", { class: "text-right" }, "تاريخ الإنشاء"),
								createVNode("th", { class: "text-left" }, "إجراءات")
							])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(stores), (store) => {
								return openBlock(), createBlock("tr", { key: store.id }, [
									createVNode("td", null, [createVNode("div", { class: "font-weight-bold" }, toDisplayString(store.name), 1), createVNode("div", { class: "text-caption text-slate-500 text-ltr text-right" }, "@" + toDisplayString(store.slug), 1)]),
									createVNode("td", null, toDisplayString(store.owner?.name ?? "—"), 1),
									createVNode("td", null, [createVNode(VChip, {
										color: getStatusColor(store.status),
										size: "small",
										class: "font-weight-medium"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(getStatusLabel(store.status)), 1)]),
										_: 2
									}, 1032, ["color"])]),
									createVNode("td", { class: "text-caption text-slate-600" }, toDisplayString(formatDate(store.created_at)), 1),
									createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex gap-2 justify-end" }, [
										store.status === "pending" && unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 0,
											color: "success",
											variant: "tonal",
											size: "small",
											loading: unref(actingId) === store.id && unref(actionType) === "active",
											onClick: ($event) => updateStatus(store.id, "active")
										}, {
											default: withCtx(() => [createTextVNode(" اعتماد ")]),
											_: 1
										}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
										store.status === "active" && unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 1,
											color: "error",
											variant: "tonal",
											size: "small",
											loading: unref(actingId) === store.id && unref(actionType) === "suspended",
											onClick: ($event) => updateStatus(store.id, "suspended")
										}, {
											default: withCtx(() => [createTextVNode(" تعليق ")]),
											_: 1
										}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
										store.status === "suspended" && unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 2,
											color: "primary",
											variant: "tonal",
											size: "small",
											loading: unref(actingId) === store.id && unref(actionType) === "active",
											onClick: ($event) => updateStatus(store.id, "active")
										}, {
											default: withCtx(() => [createTextVNode(" تفعيل ")]),
											_: 1
										}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
										unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 3,
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-content-copy",
											loading: unref(actingId) === store.id && unref(actionType) === "copy",
											onClick: ($event) => copyStore(store.id)
										}, {
											default: withCtx(() => [createTextVNode(" نسخ ")]),
											_: 1
										}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
										unref(canManage) ? (openBlock(), createBlock(VBtn, {
											key: 4,
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-image-multiple-outline",
											color: "secondary",
											onClick: ($event) => openBanners(store)
										}, {
											default: withCtx(() => [createTextVNode(" بانرات الصفحة ")]),
											_: 1
										}, 8, ["onClick"])) : createCommentVNode("", true)
									])])
								]);
							}), 128))])];
						}),
						_: 1
					}, _parent));
					if (unref(meta) && unref(meta).last_page > 1) _push(ssrRenderComponent(VPagination, {
						modelValue: unref(page),
						"onUpdate:modelValue": [($event) => isRef(page) ? page.value = $event : null, load],
						length: unref(meta).last_page,
						"total-visible": 7,
						"active-color": "primary"
					}, null, _parent));
					else _push(`<!---->`);
					_push(`</div>`);
				}
				_push(ssrRenderComponent(VDialog, {
					modelValue: unref(bannersDialog),
					"onUpdate:modelValue": ($event) => isRef(bannersDialog) ? bannersDialog.value = $event : null,
					"max-width": "860"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VCard, { class: "pa-6 pa-md-8" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									if (unref(bannersTarget)) {
										_push(`<!--[--><div class="text-h6 font-weight-bold mb-1"${_scopeId}> بانرات صفحة متجر «${ssrInterpolate(unref(bannersTarget).name)}» </div><p class="text-body-2 text-slate-600 mb-6"${_scopeId}> التحكم الكامل في عناوين وصور بانري «عروض خاصة» و«هدية فاخرة» في صفحة المتجر. </p>`);
										_push(ssrRenderComponent(_component_StorePromoBannerEditor, {
											ref_key: "adminOffersRef",
											ref: adminOffersRef,
											label: "بانر «عروض خاصة»",
											icon: "mdi-sale-outline",
											title: unref(adminBanners).offers.title,
											subtitle: unref(adminBanners).offers.subtitle,
											"image-url": unref(bannersTarget).offers_banner?.image_url ?? null,
											disabled: unref(bannersSaving),
											onText: (t) => {
												unref(adminBanners).offers.title = t.title;
												unref(adminBanners).offers.subtitle = t.subtitle;
											},
											onImage_change: (v) => {
												unref(adminBanners).offers.file = v.file;
												unref(adminBanners).offers.removed = v.removed;
											}
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(VDivider, { class: "my-5" }, null, _parent, _scopeId));
										_push(ssrRenderComponent(_component_StorePromoBannerEditor, {
											ref_key: "adminGiftRef",
											ref: adminGiftRef,
											label: "بانر «هدية فاخرة»",
											icon: "mdi-gift-outline",
											title: unref(adminBanners).gift.title,
											subtitle: unref(adminBanners).gift.subtitle,
											"image-url": unref(bannersTarget).gift_banner?.image_url ?? null,
											disabled: unref(bannersSaving),
											onText: (t) => {
												unref(adminBanners).gift.title = t.title;
												unref(adminBanners).gift.subtitle = t.subtitle;
											},
											onImage_change: (v) => {
												unref(adminBanners).gift.file = v.file;
												unref(adminBanners).gift.removed = v.removed;
											}
										}, null, _parent, _scopeId));
										_push(`<div class="d-flex justify-end ga-3 mt-6"${_scopeId}>`);
										_push(ssrRenderComponent(VBtn, {
											variant: "text",
											disabled: unref(bannersSaving),
											onClick: ($event) => bannersDialog.value = false
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`إلغاء`);
												else return [createTextVNode("إلغاء")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VBtn, {
											color: "primary",
											loading: unref(bannersSaving),
											onClick: saveAdminBanners
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` حفظ `);
												else return [createTextVNode(" حفظ ")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div><!--]-->`);
									} else _push(`<!---->`);
								} else return [unref(bannersTarget) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
									createVNode("div", { class: "text-h6 font-weight-bold mb-1" }, " بانرات صفحة متجر «" + toDisplayString(unref(bannersTarget).name) + "» ", 1),
									createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, " التحكم الكامل في عناوين وصور بانري «عروض خاصة» و«هدية فاخرة» في صفحة المتجر. "),
									createVNode(_component_StorePromoBannerEditor, {
										ref_key: "adminOffersRef",
										ref: adminOffersRef,
										label: "بانر «عروض خاصة»",
										icon: "mdi-sale-outline",
										title: unref(adminBanners).offers.title,
										subtitle: unref(adminBanners).offers.subtitle,
										"image-url": unref(bannersTarget).offers_banner?.image_url ?? null,
										disabled: unref(bannersSaving),
										onText: (t) => {
											unref(adminBanners).offers.title = t.title;
											unref(adminBanners).offers.subtitle = t.subtitle;
										},
										onImage_change: (v) => {
											unref(adminBanners).offers.file = v.file;
											unref(adminBanners).offers.removed = v.removed;
										}
									}, null, 8, [
										"title",
										"subtitle",
										"image-url",
										"disabled",
										"onText",
										"onImage_change"
									]),
									createVNode(VDivider, { class: "my-5" }),
									createVNode(_component_StorePromoBannerEditor, {
										ref_key: "adminGiftRef",
										ref: adminGiftRef,
										label: "بانر «هدية فاخرة»",
										icon: "mdi-gift-outline",
										title: unref(adminBanners).gift.title,
										subtitle: unref(adminBanners).gift.subtitle,
										"image-url": unref(bannersTarget).gift_banner?.image_url ?? null,
										disabled: unref(bannersSaving),
										onText: (t) => {
											unref(adminBanners).gift.title = t.title;
											unref(adminBanners).gift.subtitle = t.subtitle;
										},
										onImage_change: (v) => {
											unref(adminBanners).gift.file = v.file;
											unref(adminBanners).gift.removed = v.removed;
										}
									}, null, 8, [
										"title",
										"subtitle",
										"image-url",
										"disabled",
										"onText",
										"onImage_change"
									]),
									createVNode("div", { class: "d-flex justify-end ga-3 mt-6" }, [createVNode(VBtn, {
										variant: "text",
										disabled: unref(bannersSaving),
										onClick: ($event) => bannersDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("إلغاء")]),
										_: 1
									}, 8, ["disabled", "onClick"]), createVNode(VBtn, {
										color: "primary",
										loading: unref(bannersSaving),
										onClick: saveAdminBanners
									}, {
										default: withCtx(() => [createTextVNode(" حفظ ")]),
										_: 1
									}, 8, ["loading"])])
								], 64)) : createCommentVNode("", true)];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VCard, { class: "pa-6 pa-md-8" }, {
							default: withCtx(() => [unref(bannersTarget) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
								createVNode("div", { class: "text-h6 font-weight-bold mb-1" }, " بانرات صفحة متجر «" + toDisplayString(unref(bannersTarget).name) + "» ", 1),
								createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, " التحكم الكامل في عناوين وصور بانري «عروض خاصة» و«هدية فاخرة» في صفحة المتجر. "),
								createVNode(_component_StorePromoBannerEditor, {
									ref_key: "adminOffersRef",
									ref: adminOffersRef,
									label: "بانر «عروض خاصة»",
									icon: "mdi-sale-outline",
									title: unref(adminBanners).offers.title,
									subtitle: unref(adminBanners).offers.subtitle,
									"image-url": unref(bannersTarget).offers_banner?.image_url ?? null,
									disabled: unref(bannersSaving),
									onText: (t) => {
										unref(adminBanners).offers.title = t.title;
										unref(adminBanners).offers.subtitle = t.subtitle;
									},
									onImage_change: (v) => {
										unref(adminBanners).offers.file = v.file;
										unref(adminBanners).offers.removed = v.removed;
									}
								}, null, 8, [
									"title",
									"subtitle",
									"image-url",
									"disabled",
									"onText",
									"onImage_change"
								]),
								createVNode(VDivider, { class: "my-5" }),
								createVNode(_component_StorePromoBannerEditor, {
									ref_key: "adminGiftRef",
									ref: adminGiftRef,
									label: "بانر «هدية فاخرة»",
									icon: "mdi-gift-outline",
									title: unref(adminBanners).gift.title,
									subtitle: unref(adminBanners).gift.subtitle,
									"image-url": unref(bannersTarget).gift_banner?.image_url ?? null,
									disabled: unref(bannersSaving),
									onText: (t) => {
										unref(adminBanners).gift.title = t.title;
										unref(adminBanners).gift.subtitle = t.subtitle;
									},
									onImage_change: (v) => {
										unref(adminBanners).gift.file = v.file;
										unref(adminBanners).gift.removed = v.removed;
									}
								}, null, 8, [
									"title",
									"subtitle",
									"image-url",
									"disabled",
									"onText",
									"onImage_change"
								]),
								createVNode("div", { class: "d-flex justify-end ga-3 mt-6" }, [createVNode(VBtn, {
									variant: "text",
									disabled: unref(bannersSaving),
									onClick: ($event) => bannersDialog.value = false
								}, {
									default: withCtx(() => [createTextVNode("إلغاء")]),
									_: 1
								}, 8, ["disabled", "onClick"]), createVNode(VBtn, {
									color: "primary",
									loading: unref(bannersSaving),
									onClick: saveAdminBanners
								}, {
									default: withCtx(() => [createTextVNode(" حفظ ")]),
									_: 1
								}, 8, ["loading"])])
							], 64)) : createCommentVNode("", true)]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/stores.vue
var _sfc_setup = stores_vue_vue_type_script_setup_true_lang_default.setup;
stores_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/stores.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var stores_default = stores_vue_vue_type_script_setup_true_lang_default;

export { stores_default as default };
//# sourceMappingURL=stores-CLByoZ3B.mjs.map
