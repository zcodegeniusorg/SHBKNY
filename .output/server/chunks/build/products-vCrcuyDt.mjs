import { u as useHead$1, N as NuxtLink } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { defineComponent, ref, reactive, withCtx, createTextVNode, unref, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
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
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './seo-BCZKG3QB.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VCard-DcnrgeKe.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './VSelect-u-UCs2f0.mjs';
import './VList-Cl9exoxr.mjs';
import './VDivider-BADHi5Jd.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/pages/account/store/products/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const assetUrl = useAssetUrl();
		useHead$1({ title: "منتجات متجري — شبكني" });
		const products = ref([]);
		const meta = ref(null);
		const loading = ref(false);
		const error = ref("");
		const alert = ref("");
		const alertType = ref("success");
		const actingKey = ref("");
		const filters = reactive({
			search: "",
			status: ""
		});
		const statusOptions = [
			{
				text: "كل الحالات",
				value: ""
			},
			{
				text: "مسودة",
				value: "draft"
			},
			{
				text: "نشط",
				value: "active"
			},
			{
				text: "مؤقت",
				value: "paused"
			},
			{
				text: "مؤرشف",
				value: "archived"
			},
			{
				text: "المحذوفة",
				value: "trashed"
			}
		];
		function acting(product, action) {
			return actingKey.value === `${product.id}:${action}`;
		}
		function perform(product, action) {
			actingKey.value = `${product.id}:${action}`;
		}
		function done() {
			actingKey.value = "";
		}
		function statusLabel(status) {
			return {
				draft: "مسودة",
				active: "نشط",
				paused: "مؤقت",
				archived: "مؤرشف"
			}[status] ?? status;
		}
		function statusColor(status) {
			return {
				draft: "info",
				active: "success",
				paused: "warning",
				archived: "warning"
			}[status] ?? "info";
		}
		async function load(page = 1) {
			loading.value = true;
			error.value = "";
			try {
				const params = new URLSearchParams({
					page: String(page),
					per_page: "12"
				});
				if (filters.status) params.set("status", filters.status);
				if (filters.search.trim()) params.set("search", filters.search.trim());
				const res = await api(`/api/v1/account/store/products?${params.toString()}`);
				products.value = res.data;
				meta.value = res.meta.pagination;
			} catch (err) {
				error.value = mapFetchError(err).message;
			} finally {
				loading.value = false;
			}
		}
		function caught(err) {
			alertType.value = "error";
			alert.value = mapFetchError(err).message;
		}
		async function mutate(path, label) {
			try {
				const res = await api(path, { method: "POST" });
				alert.value = label;
				alertType.value = "success";
				load();
				return res.data;
			} catch (err) {
				caught(err);
				return null;
			}
		}
		async function publish(product) {
			perform(product, "publish");
			try {
				await mutate(`/api/v1/account/store/products/${product.id}/publish`, `تم نشر «${product.name}».`);
			} finally {
				done();
			}
		}
		async function archive(product) {
			perform(product, "archive");
			try {
				await mutate(`/api/v1/account/store/products/${product.id}/archive`, `تمت أرشفة «${product.name}».`);
			} finally {
				done();
			}
		}
		async function restore(product) {
			perform(product, "restore");
			try {
				await mutate(`/api/v1/account/store/products/${product.id}/restore`, `تمت استعادة «${product.name}».`);
			} finally {
				done();
			}
		}
		async function copy(product) {
			perform(product, "copy");
			try {
				const res = await api(`/api/v1/account/store/products/${product.id}/copy`, { method: "POST" });
				alert.value = `تم إنشاء نسخة «${res.data.name}» كمسودة.`;
				alertType.value = "success";
				load();
			} catch (err) {
				caught(err);
			} finally {
				done();
			}
		}
		async function remove(product) {
			perform(product, "delete");
			try {
				await api(`/api/v1/account/store/products/${product.id}`, { method: "DELETE" });
				alert.value = `تم حذف «${product.name}».`;
				alertType.value = "success";
				load();
			} catch (err) {
				caught(err);
			} finally {
				done();
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseButton = BaseButton_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseSelect = BaseSelect_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseBadge = BaseBadge_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-8e8c31ca><div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800" data-v-8e8c31ca><div class="d-flex align-center ga-3" data-v-8e8c31ca><div class="shk-section-icon" data-v-8e8c31ca>`);
			_push(ssrRenderComponent(VIcon, { size: "22" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`mdi-package-variant-closed`);
					else return [createTextVNode("mdi-package-variant-closed")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div data-v-8e8c31ca><div class="text-h6 font-weight-bold" data-v-8e8c31ca>منتجات متجري</div><p class="text-body-2 text-slate-600 mb-0" data-v-8e8c31ca>إدارة المنتجات والتراكيب والأسعار والمخزون.</p></div></div>`);
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "منتج جديد",
				color: "primary",
				"prepend-icon": "mdi-plus",
				to: "/account/store/products/create",
				"min-height": "44"
			}, null, _parent));
			_push(`</div>`);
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
			_push(`<div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6" data-aos="fade-down" data-v-8e8c31ca>`);
			_push(ssrRenderComponent(_component_BaseTextField, {
				modelValue: unref(filters).search,
				"onUpdate:modelValue": ($event) => unref(filters).search = $event,
				placeholder: "بحث بالاسم أو الرابط أو SKU...",
				clearable: "",
				"prepend-inner-icon": "mdi-magnify",
				"hide-details": "",
				class: "flex-grow-1",
				style: { "max-width": "360px" },
				onKeyup: ($event) => load(1)
			}, null, _parent));
			_push(ssrRenderComponent(_component_BaseSelect, {
				modelValue: unref(filters).status,
				"onUpdate:modelValue": [($event) => unref(filters).status = $event, ($event) => load(1)],
				label: "الحالة",
				items: statusOptions,
				"item-title": "text",
				"item-value": "value",
				"hide-details": "",
				class: "flex-shrink-0",
				style: { "max-width": "180px" }
			}, null, _parent));
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "بحث",
				"prepend-icon": "mdi-magnify",
				onClick: ($event) => load(1)
			}, null, _parent));
			_push(`</div>`);
			if (unref(loading) && !unref(products).length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(error) && !unref(products).length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل المنتجات",
				description: unref(error),
				onRetry: ($event) => load(1)
			}, null, _parent));
			else if (!unref(products).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-package-variant-remove",
				title: "لا توجد منتجات",
				text: "لم يتم العثور على أي منتج يطابق المعايير."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_BaseButton, {
						label: "إضافة منتج",
						color: "primary",
						"prepend-icon": "mdi-plus",
						to: "/account/store/products/create"
					}, null, _parent, _scopeId));
					else return [createVNode(_component_BaseButton, {
						label: "إضافة منتج",
						color: "primary",
						"prepend-icon": "mdi-plus",
						to: "/account/store/products/create"
					})];
				}),
				_: 1
			}, _parent));
			else {
				_push(`<div data-v-8e8c31ca>`);
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "mb-6 overflow-hidden",
					"data-aos": "fade-up"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VTable, { class: "shk-products-table" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<thead data-v-8e8c31ca${_scopeId}><tr data-v-8e8c31ca${_scopeId}><th class="text-center" style="${ssrRenderStyle({ "width": "64px" })}" data-v-8e8c31ca${_scopeId}>الصورة</th><th class="text-right" data-v-8e8c31ca${_scopeId}>المنتج</th><th class="text-right" data-v-8e8c31ca${_scopeId}>السعر</th><th class="text-right" data-v-8e8c31ca${_scopeId}>المخزون</th><th class="text-right" data-v-8e8c31ca${_scopeId}>الحالة</th><th class="text-left text-nowrap" style="${ssrRenderStyle({ "width": "1%" })}" data-v-8e8c31ca${_scopeId}>إجراءات</th></tr></thead><tbody data-v-8e8c31ca${_scopeId}><!--[-->`);
									ssrRenderList(unref(products), (product) => {
										_push(`<tr data-v-8e8c31ca${_scopeId}><td class="text-center" data-v-8e8c31ca${_scopeId}><div class="product-thumb d-flex align-center justify-center" data-v-8e8c31ca${_scopeId}>`);
										if (product.main_image) _push(ssrRenderComponent(VImg, {
											src: unref(assetUrl)(product.main_image),
											cover: ""
										}, null, _parent, _scopeId));
										else _push(ssrRenderComponent(VIcon, {
											size: "22",
											class: "text-slate-600"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`mdi-image-off-outline`);
												else return [createTextVNode("mdi-image-off-outline")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div></td><td data-v-8e8c31ca${_scopeId}><div class="d-flex flex-column align-start min-w-0" data-v-8e8c31ca${_scopeId}>`);
										_push(ssrRenderComponent(_component_NuxtLink, {
											to: `/account/store/products/${product.id}`,
											class: "font-weight-bold text-decoration-none text-ink product-name"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(product.name)}`);
												else return [createTextVNode(toDisplayString(product.name), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`<span class="text-caption text-slate-600 sku" dir="ltr" data-v-8e8c31ca${_scopeId}>${ssrInterpolate(product.sku || "—")}</span></div></td><td class="text-body-1 font-weight-bold text-primary text-nowrap" data-v-8e8c31ca${_scopeId}>${ssrInterpolate(unref(displayPrice)(product.price, product.currency))}</td><td class="text-caption text-slate-600 text-nowrap" data-v-8e8c31ca${_scopeId}>${ssrInterpolate(product.stock)} `);
										if ((product.variants?.length ?? 0) > 0) _push(`<!--[-->/ ${ssrInterpolate(product.variants?.length)} تركيبة<!--]-->`);
										else _push(`<!---->`);
										_push(`</td><td data-v-8e8c31ca${_scopeId}>`);
										_push(ssrRenderComponent(_component_BaseBadge, {
											label: statusLabel(product.status),
											color: statusColor(product.status),
											"text-color": "on-primary",
											size: "small"
										}, null, _parent, _scopeId));
										_push(`</td><td class="text-left" data-v-8e8c31ca${_scopeId}><div class="d-flex align-center justify-end gx-1 text-nowrap" data-v-8e8c31ca${_scopeId}>`);
										_push(ssrRenderComponent(VBtn, {
											to: `/account/store/products/${product.id}`,
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-pencil-outline"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` تعديل `);
												else return [createTextVNode(" تعديل ")];
											}),
											_: 2
										}, _parent, _scopeId));
										if (product.status !== "active") _push(ssrRenderComponent(VBtn, {
											color: "success",
											variant: "tonal",
											size: "small",
											loading: acting(product, "publish"),
											onClick: ($event) => publish(product)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` نشر `);
												else return [createTextVNode(" نشر ")];
											}),
											_: 2
										}, _parent, _scopeId));
										else _push(`<!---->`);
										if (product.status !== "archived") _push(ssrRenderComponent(VBtn, {
											color: "warning",
											variant: "tonal",
											size: "small",
											loading: acting(product, "archive"),
											onClick: ($event) => archive(product)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` أرشفة `);
												else return [createTextVNode(" أرشفة ")];
											}),
											_: 2
										}, _parent, _scopeId));
										else _push(`<!---->`);
										if (product.status === "archived") _push(ssrRenderComponent(VBtn, {
											color: "primary",
											variant: "tonal",
											size: "small",
											loading: acting(product, "restore"),
											onClick: ($event) => restore(product)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` استعادة `);
												else return [createTextVNode(" استعادة ")];
											}),
											_: 2
										}, _parent, _scopeId));
										else _push(`<!---->`);
										_push(ssrRenderComponent(VBtn, {
											variant: "tonal",
											size: "small",
											loading: acting(product, "copy"),
											onClick: ($event) => copy(product)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` نسخ `);
												else return [createTextVNode(" نسخ ")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VBtn, {
											color: "error",
											variant: "tonal",
											size: "small",
											loading: acting(product, "delete"),
											onClick: ($event) => remove(product)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` حذف `);
												else return [createTextVNode(" حذف ")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div></td></tr>`);
									});
									_push(`<!--]--></tbody>`);
								} else return [createVNode("thead", null, [createVNode("tr", null, [
									createVNode("th", {
										class: "text-center",
										style: { "width": "64px" }
									}, "الصورة"),
									createVNode("th", { class: "text-right" }, "المنتج"),
									createVNode("th", { class: "text-right" }, "السعر"),
									createVNode("th", { class: "text-right" }, "المخزون"),
									createVNode("th", { class: "text-right" }, "الحالة"),
									createVNode("th", {
										class: "text-left text-nowrap",
										style: { "width": "1%" }
									}, "إجراءات")
								])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(products), (product) => {
									return openBlock(), createBlock("tr", { key: product.id }, [
										createVNode("td", { class: "text-center" }, [createVNode("div", { class: "product-thumb d-flex align-center justify-center" }, [product.main_image ? (openBlock(), createBlock(VImg, {
											key: 0,
											src: unref(assetUrl)(product.main_image),
											cover: ""
										}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
											key: 1,
											size: "22",
											class: "text-slate-600"
										}, {
											default: withCtx(() => [createTextVNode("mdi-image-off-outline")]),
											_: 1
										}))])]),
										createVNode("td", null, [createVNode("div", { class: "d-flex flex-column align-start min-w-0" }, [createVNode(_component_NuxtLink, {
											to: `/account/store/products/${product.id}`,
											class: "font-weight-bold text-decoration-none text-ink product-name"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(product.name), 1)]),
											_: 2
										}, 1032, ["to"]), createVNode("span", {
											class: "text-caption text-slate-600 sku",
											dir: "ltr"
										}, toDisplayString(product.sku || "—"), 1)])]),
										createVNode("td", { class: "text-body-1 font-weight-bold text-primary text-nowrap" }, toDisplayString(unref(displayPrice)(product.price, product.currency)), 1),
										createVNode("td", { class: "text-caption text-slate-600 text-nowrap" }, [createTextVNode(toDisplayString(product.stock) + " ", 1), (product.variants?.length ?? 0) > 0 ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode("/ " + toDisplayString(product.variants?.length) + " تركيبة", 1)], 64)) : createCommentVNode("", true)]),
										createVNode("td", null, [createVNode(_component_BaseBadge, {
											label: statusLabel(product.status),
											color: statusColor(product.status),
											"text-color": "on-primary",
											size: "small"
										}, null, 8, ["label", "color"])]),
										createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [
											createVNode(VBtn, {
												to: `/account/store/products/${product.id}`,
												variant: "tonal",
												size: "small",
												"prepend-icon": "mdi-pencil-outline"
											}, {
												default: withCtx(() => [createTextVNode(" تعديل ")]),
												_: 1
											}, 8, ["to"]),
											product.status !== "active" ? (openBlock(), createBlock(VBtn, {
												key: 0,
												color: "success",
												variant: "tonal",
												size: "small",
												loading: acting(product, "publish"),
												onClick: ($event) => publish(product)
											}, {
												default: withCtx(() => [createTextVNode(" نشر ")]),
												_: 1
											}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
											product.status !== "archived" ? (openBlock(), createBlock(VBtn, {
												key: 1,
												color: "warning",
												variant: "tonal",
												size: "small",
												loading: acting(product, "archive"),
												onClick: ($event) => archive(product)
											}, {
												default: withCtx(() => [createTextVNode(" أرشفة ")]),
												_: 1
											}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
											product.status === "archived" ? (openBlock(), createBlock(VBtn, {
												key: 2,
												color: "primary",
												variant: "tonal",
												size: "small",
												loading: acting(product, "restore"),
												onClick: ($event) => restore(product)
											}, {
												default: withCtx(() => [createTextVNode(" استعادة ")]),
												_: 1
											}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
											createVNode(VBtn, {
												variant: "tonal",
												size: "small",
												loading: acting(product, "copy"),
												onClick: ($event) => copy(product)
											}, {
												default: withCtx(() => [createTextVNode(" نسخ ")]),
												_: 1
											}, 8, ["loading", "onClick"]),
											createVNode(VBtn, {
												color: "error",
												variant: "tonal",
												size: "small",
												loading: acting(product, "delete"),
												onClick: ($event) => remove(product)
											}, {
												default: withCtx(() => [createTextVNode(" حذف ")]),
												_: 1
											}, 8, ["loading", "onClick"])
										])])
									]);
								}), 128))])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VTable, { class: "shk-products-table" }, {
							default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
								createVNode("th", {
									class: "text-center",
									style: { "width": "64px" }
								}, "الصورة"),
								createVNode("th", { class: "text-right" }, "المنتج"),
								createVNode("th", { class: "text-right" }, "السعر"),
								createVNode("th", { class: "text-right" }, "المخزون"),
								createVNode("th", { class: "text-right" }, "الحالة"),
								createVNode("th", {
									class: "text-left text-nowrap",
									style: { "width": "1%" }
								}, "إجراءات")
							])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(products), (product) => {
								return openBlock(), createBlock("tr", { key: product.id }, [
									createVNode("td", { class: "text-center" }, [createVNode("div", { class: "product-thumb d-flex align-center justify-center" }, [product.main_image ? (openBlock(), createBlock(VImg, {
										key: 0,
										src: unref(assetUrl)(product.main_image),
										cover: ""
									}, null, 8, ["src"])) : (openBlock(), createBlock(VIcon, {
										key: 1,
										size: "22",
										class: "text-slate-600"
									}, {
										default: withCtx(() => [createTextVNode("mdi-image-off-outline")]),
										_: 1
									}))])]),
									createVNode("td", null, [createVNode("div", { class: "d-flex flex-column align-start min-w-0" }, [createVNode(_component_NuxtLink, {
										to: `/account/store/products/${product.id}`,
										class: "font-weight-bold text-decoration-none text-ink product-name"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(product.name), 1)]),
										_: 2
									}, 1032, ["to"]), createVNode("span", {
										class: "text-caption text-slate-600 sku",
										dir: "ltr"
									}, toDisplayString(product.sku || "—"), 1)])]),
									createVNode("td", { class: "text-body-1 font-weight-bold text-primary text-nowrap" }, toDisplayString(unref(displayPrice)(product.price, product.currency)), 1),
									createVNode("td", { class: "text-caption text-slate-600 text-nowrap" }, [createTextVNode(toDisplayString(product.stock) + " ", 1), (product.variants?.length ?? 0) > 0 ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode("/ " + toDisplayString(product.variants?.length) + " تركيبة", 1)], 64)) : createCommentVNode("", true)]),
									createVNode("td", null, [createVNode(_component_BaseBadge, {
										label: statusLabel(product.status),
										color: statusColor(product.status),
										"text-color": "on-primary",
										size: "small"
									}, null, 8, ["label", "color"])]),
									createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex align-center justify-end gx-1 text-nowrap" }, [
										createVNode(VBtn, {
											to: `/account/store/products/${product.id}`,
											variant: "tonal",
											size: "small",
											"prepend-icon": "mdi-pencil-outline"
										}, {
											default: withCtx(() => [createTextVNode(" تعديل ")]),
											_: 1
										}, 8, ["to"]),
										product.status !== "active" ? (openBlock(), createBlock(VBtn, {
											key: 0,
											color: "success",
											variant: "tonal",
											size: "small",
											loading: acting(product, "publish"),
											onClick: ($event) => publish(product)
										}, {
											default: withCtx(() => [createTextVNode(" نشر ")]),
											_: 1
										}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
										product.status !== "archived" ? (openBlock(), createBlock(VBtn, {
											key: 1,
											color: "warning",
											variant: "tonal",
											size: "small",
											loading: acting(product, "archive"),
											onClick: ($event) => archive(product)
										}, {
											default: withCtx(() => [createTextVNode(" أرشفة ")]),
											_: 1
										}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
										product.status === "archived" ? (openBlock(), createBlock(VBtn, {
											key: 2,
											color: "primary",
											variant: "tonal",
											size: "small",
											loading: acting(product, "restore"),
											onClick: ($event) => restore(product)
										}, {
											default: withCtx(() => [createTextVNode(" استعادة ")]),
											_: 1
										}, 8, ["loading", "onClick"])) : createCommentVNode("", true),
										createVNode(VBtn, {
											variant: "tonal",
											size: "small",
											loading: acting(product, "copy"),
											onClick: ($event) => copy(product)
										}, {
											default: withCtx(() => [createTextVNode(" نسخ ")]),
											_: 1
										}, 8, ["loading", "onClick"]),
										createVNode(VBtn, {
											color: "error",
											variant: "tonal",
											size: "small",
											loading: acting(product, "delete"),
											onClick: ($event) => remove(product)
										}, {
											default: withCtx(() => [createTextVNode(" حذف ")]),
											_: 1
										}, 8, ["loading", "onClick"])
									])])
								]);
							}), 128))])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				if (unref(meta) && unref(meta).last_page > 1) {
					_push(`<div class="d-flex justify-center mt-6" data-v-8e8c31ca>`);
					_push(ssrRenderComponent(VPagination, {
						"model-value": unref(meta).current_page,
						length: unref(meta).last_page,
						rounded: "",
						"onUpdate:modelValue": ($event) => load(Number($event))
					}, null, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/store/products/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/products/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var products_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8e8c31ca"]]);

export { products_default as default };
//# sourceMappingURL=products-vCrcuyDt.mjs.map
