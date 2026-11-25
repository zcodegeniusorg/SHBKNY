import { u as useHead$1 } from '../virtual/entry.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { S as StorePromoBannerEditor_default } from './StorePromoBannerEditor-CHt2LYUc.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, ref, unref, withCtx, createTextVNode, createVNode, computed, mergeProps, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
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
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './transitions-B-gL5Oud.mjs';
import './http-CY3k4che.mjs';
import './auth-xTqoD1xO.mjs';
import './admin-access-DCHDyI_R.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VCard-DcnrgeKe.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './VChip-8qkSIbgE.mjs';

//#region app/components/admin/BrandingImageField.vue?vue&type=script&setup=true&lang.ts
var BrandingImageField_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BrandingImageField",
	__ssrInlineRender: true,
	props: {
		label: {},
		icon: { default: "mdi-image-outline" },
		imageUrl: { default: null },
		accept: { default: "image/jpeg,image/png,image/webp" },
		disabled: {
			type: Boolean,
			default: false
		}
	},
	emits: ["image_change"],
	setup(__props, { expose: __expose, emit: __emit }) {
		/**
		* حقل رفع صورة واحد لهوية المنصة (شعار/خلفية/بطاقات) — نفس نمط
		* `StorePromoBannerEditor` لكن بدون حقول نصية، ويصدر حالة معلقة
		* (file/removed) تُدمج في الـpayload عند الحفظ.
		*/
		const props = __props;
		const emit = __emit;
		const inputRef = ref(null);
		const previewUrl = ref(null);
		const removed = ref(false);
		const hasFile = computed(() => !!previewUrl.value);
		const effectiveImageUrl = computed(() => removed.value ? null : previewUrl.value ?? props.imageUrl ?? null);
		function onRemove() {
			if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
			previewUrl.value = null;
			removed.value = true;
			emit("image_change", {
				file: null,
				removed: true
			});
		}
		/** إعادة تهيئة الحالة بعد الحفظ. */
		function resetFileState() {
			if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
			previewUrl.value = null;
			removed.value = false;
		}
		__expose({ resetFileState });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-branding-image-field" }, _attrs))} data-v-a14347d8><div class="d-flex align-center ga-2 mb-2" data-v-a14347d8>`);
			_push(ssrRenderComponent(VIcon, {
				icon: __props.icon,
				size: "20",
				color: "accent"
			}, null, _parent));
			_push(`<span class="font-weight-bold text-body-1" data-v-a14347d8>${ssrInterpolate(__props.label)}</span></div><div class="d-flex align-center ga-4" data-v-a14347d8><div class="shk-branding-preview" data-v-a14347d8>`);
			if (unref(effectiveImageUrl)) _push(ssrRenderComponent(VImg, {
				src: unref(effectiveImageUrl),
				alt: __props.label,
				class: "preview-img",
				"max-height": "72"
			}, null, _parent));
			else {
				_push(`<div class="preview-empty d-flex flex-column align-center justify-center ga-1" data-v-a14347d8>`);
				_push(ssrRenderComponent(VIcon, {
					icon: __props.icon,
					size: "26",
					color: "grey-lighten-3"
				}, null, _parent));
				_push(`<span class="text-caption text-slate-400" data-v-a14347d8>لا توجد صورة</span></div>`);
			}
			_push(`</div><div class="d-flex column ga-2" data-v-a14347d8>`);
			_push(ssrRenderComponent(_component_BaseButton, {
				size: "small",
				variant: "soft",
				"prepend-icon": "mdi-image-plus-outline",
				disabled: __props.disabled,
				onClick: ($event) => unref(inputRef)?.click()
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(hasFile) ? "استبدال الصورة" : "رفع صورة")}`);
					else return [createTextVNode(toDisplayString(unref(hasFile) ? "استبدال الصورة" : "رفع صورة"), 1)];
				}),
				_: 1
			}, _parent));
			if (__props.imageUrl || unref(hasFile)) _push(ssrRenderComponent(_component_BaseButton, {
				size: "small",
				variant: "ghost",
				color: "error",
				"prepend-icon": "mdi-trash-can-outline",
				disabled: __props.disabled,
				onClick: onRemove
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` إزالة (عودة للصورة الافتراضية) `);
					else return [createTextVNode(" إزالة (عودة للصورة الافتراضية) ")];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div></div><input type="file"${ssrRenderAttr("accept", __props.accept)} class="d-none"${ssrRenderAttr("aria-label", "اختيار صورة " + __props.label)} data-v-a14347d8></div>`);
		};
	}
});
//#endregion
//#region app/components/admin/BrandingImageField.vue
var _sfc_setup$1 = BrandingImageField_vue_vue_type_script_setup_true_lang_default.setup;
BrandingImageField_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/BrandingImageField.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var BrandingImageField_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(BrandingImageField_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a14347d8"]]), { __name: "BrandingImageField" });
//#endregion
//#region app/pages/admin/branding.vue?vue&type=script&setup=true&lang.ts
var branding_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "branding",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "الصور والهوية — لوحة الإدارة" });
		const { store, can, toError } = useAdmin();
		const canView = can("settings.view");
		const canManage = can("settings.manage");
		const loading = ref(false);
		const saving = ref(false);
		const alert = ref("");
		const alertType = ref("error");
		const blankImage = () => ({
			file: null,
			removed: false
		});
		const images = ref({
			logo: blankImage(),
			hero_background_image: blankImage(),
			deals_banner_image: blankImage(),
			cta_store_image: blankImage(),
			cta_marketer_image: blankImage()
		});
		const texts = ref({
			deals_title: null,
			deals_subtitle: null,
			cta_store_title: null,
			cta_store_subtitle: null,
			cta_store_action: null,
			cta_marketer_title: null,
			cta_marketer_subtitle: null,
			cta_marketer_action: null
		});
		function onText(key, value) {
			texts.value[key] = String(value ?? "").trim() || null;
		}
		const logoRef = ref(null);
		const heroRef = ref(null);
		const dealsRef = ref(null);
		const ctaStoreRef = ref(null);
		const ctaMarketerRef = ref(null);
		function resetAll() {
			Object.assign(images.value, {
				logo: blankImage(),
				hero_background_image: blankImage(),
				deals_banner_image: blankImage(),
				cta_store_image: blankImage(),
				cta_marketer_image: blankImage()
			});
			logoRef.value?.resetFileState();
			heroRef.value?.resetFileState();
			dealsRef.value?.resetFileState();
			ctaStoreRef.value?.resetFileState();
			ctaMarketerRef.value?.resetFileState();
		}
		async function load() {
			loading.value = true;
			try {
				const data = await store.fetchBranding();
				Object.assign(texts.value, {
					deals_title: data.deals_title,
					deals_subtitle: data.deals_subtitle,
					cta_store_title: data.cta_store_title,
					cta_store_subtitle: data.cta_store_subtitle,
					cta_store_action: data.cta_store_action,
					cta_marketer_title: data.cta_marketer_title,
					cta_marketer_subtitle: data.cta_marketer_subtitle,
					cta_marketer_action: data.cta_marketer_action
				});
			} catch {} finally {
				loading.value = false;
			}
		}
		async function save() {
			alert.value = "";
			saving.value = true;
			try {
				const payload = {};
				for (const [field, change] of Object.entries(images.value)) {
					if (change.file) payload[field] = change.file;
					if (change.removed) payload[`${field}_remove`] = true;
				}
				for (const [key, value] of Object.entries(texts.value)) payload[key] = value ?? null;
				await store.updateSiteBranding(payload);
				resetAll();
				alertType.value = "success";
				alert.value = "تم حفظ هوية المنصة — تظهر للعملاء فورًا.";
			} catch (error) {
				alertType.value = "error";
				alert.value = toError(error).message;
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BrandingImageField = BrandingImageField_default;
			const _component_StorePromoBannerEditor = StorePromoBannerEditor_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "الصور والهوية",
				subtitle: "شعار المنصة، خلفية الصفحة الرئيسية، وبانر العروض وبطاقتا الدعوة — تظهر للعملاء فور الحفظ.",
				icon: "mdi-palette-swatch-outline",
				color: "secondary"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بعرض هوية المنصة. تواصل مع مدير النظام.",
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
				if (unref(loading) && !unref(store).branding) _push(ssrRenderComponent(_component_BaseSkeleton, {
					type: "card",
					lines: 6
				}, null, _parent));
				else if (unref(store).brandingError && !unref(store).branding) _push(ssrRenderComponent(_component_BaseErrorState, {
					title: "تعذّر تحميل هوية المنصة",
					description: unref(store).brandingError,
					onRetry: load
				}, null, _parent));
				else if (unref(store).branding) {
					_push(`<!--[-->`);
					if (!unref(canManage)) _push(`<div class="text-body-2 text-slate-600 bg-slate-50 rounded-lg pa-4 mb-4"> صلاحياتك لا تسمح بتعديل الهوية — العرض فقط. </div>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6 mb-4" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between mb-4"${_scopeId}><div${_scopeId}><div class="text-h6 font-weight-bold"${_scopeId}>هوية عامة</div><p class="text-body-2 text-slate-600 mb-0"${_scopeId}>الشعار وخلفية الصفحة الرئيسية. الحذف يُرجع للقيمة الافتراضية.</p></div>`);
								_push(ssrRenderComponent(VIcon, {
									size: "26",
									color: "accent"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`mdi-account-voice-outline`);
										else return [createTextVNode("mdi-account-voice-outline")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div>`);
								_push(ssrRenderComponent(_component_BrandingImageField, {
									ref_key: "logoRef",
									ref: logoRef,
									label: "شعار المنصة",
									icon: "mdi-crown-outline",
									accept: "image/png,image/jpeg,image/webp,image/gif",
									"image-url": unref(store).branding?.logo_url ?? null,
									disabled: !unref(canManage) || unref(saving),
									onImage_change: ($event) => unref(images).logo = $event
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(VDivider, { class: "my-4" }, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_BrandingImageField, {
									ref_key: "heroRef",
									ref: heroRef,
									label: "خلفية الصفحة الرئيسية (Hero)",
									icon: "mdi-format-image-align-left",
									"image-url": unref(store).branding?.hero_background_url,
									disabled: !unref(canManage) || unref(saving),
									onImage_change: ($event) => unref(images).hero_background_image = $event
								}, null, _parent, _scopeId));
							} else return [
								createVNode("div", { class: "d-flex align-center justify-space-between mb-4" }, [createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold" }, "هوية عامة"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, "الشعار وخلفية الصفحة الرئيسية. الحذف يُرجع للقيمة الافتراضية.")]), createVNode(VIcon, {
									size: "26",
									color: "accent"
								}, {
									default: withCtx(() => [createTextVNode("mdi-account-voice-outline")]),
									_: 1
								})]),
								createVNode(_component_BrandingImageField, {
									ref_key: "logoRef",
									ref: logoRef,
									label: "شعار المنصة",
									icon: "mdi-crown-outline",
									accept: "image/png,image/jpeg,image/webp,image/gif",
									"image-url": unref(store).branding?.logo_url ?? null,
									disabled: !unref(canManage) || unref(saving),
									onImage_change: ($event) => unref(images).logo = $event
								}, null, 8, [
									"image-url",
									"disabled",
									"onImage_change"
								]),
								createVNode(VDivider, { class: "my-4" }),
								createVNode(_component_BrandingImageField, {
									ref_key: "heroRef",
									ref: heroRef,
									label: "خلفية الصفحة الرئيسية (Hero)",
									icon: "mdi-format-image-align-left",
									"image-url": unref(store).branding?.hero_background_url,
									disabled: !unref(canManage) || unref(saving),
									onImage_change: ($event) => unref(images).hero_background_image = $event
								}, null, 8, [
									"image-url",
									"disabled",
									"onImage_change"
								])
							];
						}),
						_: 1
					}, _parent));
					_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6 mb-4" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between mb-4"${_scopeId}><div${_scopeId}><div class="text-h6 font-weight-bold"${_scopeId}>بانر «عروض اليوم»</div><p class="text-body-2 text-slate-600 mb-0"${_scopeId}>العنوان والوصف وصورة البانر في الصفحة الرئيسية.</p></div>`);
								_push(ssrRenderComponent(VIcon, {
									size: "26",
									color: "accent"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`mdi-sale-outline`);
										else return [createTextVNode("mdi-sale-outline")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div>`);
								_push(ssrRenderComponent(_component_StorePromoBannerEditor, {
									ref_key: "dealsRef",
									ref: dealsRef,
									label: "بانر «عروض اليوم»",
									icon: "mdi-sale-outline",
									title: unref(texts).deals_title,
									subtitle: unref(texts).deals_subtitle,
									"image-url": unref(store).branding?.deals_banner_url,
									disabled: !unref(canManage) || unref(saving),
									onText: ($event) => texts.value = {
										...unref(texts),
										deals_title: $event.title,
										deals_subtitle: $event.subtitle
									},
									onImage_change: ($event) => unref(images).deals_banner_image = $event
								}, null, _parent, _scopeId));
							} else return [createVNode("div", { class: "d-flex align-center justify-space-between mb-4" }, [createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold" }, "بانر «عروض اليوم»"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, "العنوان والوصف وصورة البانر في الصفحة الرئيسية.")]), createVNode(VIcon, {
								size: "26",
								color: "accent"
							}, {
								default: withCtx(() => [createTextVNode("mdi-sale-outline")]),
								_: 1
							})]), createVNode(_component_StorePromoBannerEditor, {
								ref_key: "dealsRef",
								ref: dealsRef,
								label: "بانر «عروض اليوم»",
								icon: "mdi-sale-outline",
								title: unref(texts).deals_title,
								subtitle: unref(texts).deals_subtitle,
								"image-url": unref(store).branding?.deals_banner_url,
								disabled: !unref(canManage) || unref(saving),
								onText: ($event) => texts.value = {
									...unref(texts),
									deals_title: $event.title,
									deals_subtitle: $event.subtitle
								},
								onImage_change: ($event) => unref(images).deals_banner_image = $event
							}, null, 8, [
								"title",
								"subtitle",
								"image-url",
								"disabled",
								"onText",
								"onImage_change"
							])];
						}),
						_: 1
					}, _parent));
					_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6 mb-4" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between mb-4"${_scopeId}><div${_scopeId}><div class="text-h6 font-weight-bold"${_scopeId}>بطاقة «أنشئ متجرك»</div><p class="text-body-2 text-slate-600 mb-0"${_scopeId}>العنوان والوصف ونص الزر وصورة البطاقة في الصفحة الرئيسية.</p></div>`);
								_push(ssrRenderComponent(VIcon, {
									size: "26",
									color: "accent"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`mdi-store-plus-outline`);
										else return [createTextVNode("mdi-store-plus-outline")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div>`);
								_push(ssrRenderComponent(_component_BrandingImageField, {
									ref_key: "ctaStoreRef",
									ref: ctaStoreRef,
									label: "صورة بطاقة المتجر",
									icon: "mdi-store-outline",
									"image-url": unref(store).branding?.cta_store_image_url,
									disabled: !unref(canManage) || unref(saving),
									onImage_change: ($event) => unref(images).cta_store_image = $event
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(VDivider, { class: "my-4" }, null, _parent, _scopeId));
								_push(ssrRenderComponent(VRow, { dense: "" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
														"model-value": unref(texts).cta_store_title ?? "",
														label: "العنوان",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_store_title", $event)
													}, null, _parent, _scopeId));
													else return [createVNode(_component_BaseTextField, {
														"model-value": unref(texts).cta_store_title ?? "",
														label: "العنوان",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_store_title", $event)
													}, null, 8, [
														"model-value",
														"disabled",
														"onUpdate:modelValue"
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
														"model-value": unref(texts).cta_store_subtitle ?? "",
														label: "الوصف (اختياري)",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_store_subtitle", $event)
													}, null, _parent, _scopeId));
													else return [createVNode(_component_BaseTextField, {
														"model-value": unref(texts).cta_store_subtitle ?? "",
														label: "الوصف (اختياري)",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_store_subtitle", $event)
													}, null, 8, [
														"model-value",
														"disabled",
														"onUpdate:modelValue"
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
														"model-value": unref(texts).cta_store_action ?? "",
														label: "نص الزر (اختياري)",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_store_action", $event)
													}, null, _parent, _scopeId));
													else return [createVNode(_component_BaseTextField, {
														"model-value": unref(texts).cta_store_action ?? "",
														label: "نص الزر (اختياري)",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_store_action", $event)
													}, null, 8, [
														"model-value",
														"disabled",
														"onUpdate:modelValue"
													])];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [
											createVNode(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx(() => [createVNode(_component_BaseTextField, {
													"model-value": unref(texts).cta_store_title ?? "",
													label: "العنوان",
													maxlength: "255",
													"persistent-hint": "",
													disabled: !unref(canManage) || unref(saving),
													"onUpdate:modelValue": ($event) => onText("cta_store_title", $event)
												}, null, 8, [
													"model-value",
													"disabled",
													"onUpdate:modelValue"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx(() => [createVNode(_component_BaseTextField, {
													"model-value": unref(texts).cta_store_subtitle ?? "",
													label: "الوصف (اختياري)",
													maxlength: "255",
													"persistent-hint": "",
													disabled: !unref(canManage) || unref(saving),
													"onUpdate:modelValue": ($event) => onText("cta_store_subtitle", $event)
												}, null, 8, [
													"model-value",
													"disabled",
													"onUpdate:modelValue"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx(() => [createVNode(_component_BaseTextField, {
													"model-value": unref(texts).cta_store_action ?? "",
													label: "نص الزر (اختياري)",
													maxlength: "255",
													"persistent-hint": "",
													disabled: !unref(canManage) || unref(saving),
													"onUpdate:modelValue": ($event) => onText("cta_store_action", $event)
												}, null, 8, [
													"model-value",
													"disabled",
													"onUpdate:modelValue"
												])]),
												_: 1
											})
										];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode("div", { class: "d-flex align-center justify-space-between mb-4" }, [createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold" }, "بطاقة «أنشئ متجرك»"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, "العنوان والوصف ونص الزر وصورة البطاقة في الصفحة الرئيسية.")]), createVNode(VIcon, {
									size: "26",
									color: "accent"
								}, {
									default: withCtx(() => [createTextVNode("mdi-store-plus-outline")]),
									_: 1
								})]),
								createVNode(_component_BrandingImageField, {
									ref_key: "ctaStoreRef",
									ref: ctaStoreRef,
									label: "صورة بطاقة المتجر",
									icon: "mdi-store-outline",
									"image-url": unref(store).branding?.cta_store_image_url,
									disabled: !unref(canManage) || unref(saving),
									onImage_change: ($event) => unref(images).cta_store_image = $event
								}, null, 8, [
									"image-url",
									"disabled",
									"onImage_change"
								]),
								createVNode(VDivider, { class: "my-4" }),
								createVNode(VRow, { dense: "" }, {
									default: withCtx(() => [
										createVNode(VCol, {
											cols: "12",
											md: "4"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												"model-value": unref(texts).cta_store_title ?? "",
												label: "العنوان",
												maxlength: "255",
												"persistent-hint": "",
												disabled: !unref(canManage) || unref(saving),
												"onUpdate:modelValue": ($event) => onText("cta_store_title", $event)
											}, null, 8, [
												"model-value",
												"disabled",
												"onUpdate:modelValue"
											])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "12",
											md: "4"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												"model-value": unref(texts).cta_store_subtitle ?? "",
												label: "الوصف (اختياري)",
												maxlength: "255",
												"persistent-hint": "",
												disabled: !unref(canManage) || unref(saving),
												"onUpdate:modelValue": ($event) => onText("cta_store_subtitle", $event)
											}, null, 8, [
												"model-value",
												"disabled",
												"onUpdate:modelValue"
											])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "12",
											md: "4"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												"model-value": unref(texts).cta_store_action ?? "",
												label: "نص الزر (اختياري)",
												maxlength: "255",
												"persistent-hint": "",
												disabled: !unref(canManage) || unref(saving),
												"onUpdate:modelValue": ($event) => onText("cta_store_action", $event)
											}, null, 8, [
												"model-value",
												"disabled",
												"onUpdate:modelValue"
											])]),
											_: 1
										})
									]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent));
					_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6 mb-6" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between mb-4"${_scopeId}><div${_scopeId}><div class="text-h6 font-weight-bold"${_scopeId}>بطاقة «انضم كمسوّق»</div><p class="text-body-2 text-slate-600 mb-0"${_scopeId}>العنوان والوصف ونص الزر وصورة البطاقة في الصفحة الرئيسية.</p></div>`);
								_push(ssrRenderComponent(VIcon, {
									size: "26",
									color: "accent"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`mdi-bullhorn-outline`);
										else return [createTextVNode("mdi-bullhorn-outline")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div>`);
								_push(ssrRenderComponent(_component_BrandingImageField, {
									ref_key: "ctaMarketerRef",
									ref: ctaMarketerRef,
									label: "صورة بطاقة المسوّق",
									icon: "mdi-bullhorn-outline",
									"image-url": unref(store).branding?.cta_marketer_image_url,
									disabled: !unref(canManage) || unref(saving),
									onImage_change: ($event) => unref(images).cta_marketer_image = $event
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(VDivider, { class: "my-4" }, null, _parent, _scopeId));
								_push(ssrRenderComponent(VRow, { dense: "" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
														"model-value": unref(texts).cta_marketer_title ?? "",
														label: "العنوان",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_marketer_title", $event)
													}, null, _parent, _scopeId));
													else return [createVNode(_component_BaseTextField, {
														"model-value": unref(texts).cta_marketer_title ?? "",
														label: "العنوان",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_marketer_title", $event)
													}, null, 8, [
														"model-value",
														"disabled",
														"onUpdate:modelValue"
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
														"model-value": unref(texts).cta_marketer_subtitle ?? "",
														label: "الوصف (اختياري)",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_marketer_subtitle", $event)
													}, null, _parent, _scopeId));
													else return [createVNode(_component_BaseTextField, {
														"model-value": unref(texts).cta_marketer_subtitle ?? "",
														label: "الوصف (اختياري)",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_marketer_subtitle", $event)
													}, null, 8, [
														"model-value",
														"disabled",
														"onUpdate:modelValue"
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
														"model-value": unref(texts).cta_marketer_action ?? "",
														label: "نص الزر (اختياري)",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_marketer_action", $event)
													}, null, _parent, _scopeId));
													else return [createVNode(_component_BaseTextField, {
														"model-value": unref(texts).cta_marketer_action ?? "",
														label: "نص الزر (اختياري)",
														maxlength: "255",
														"persistent-hint": "",
														disabled: !unref(canManage) || unref(saving),
														"onUpdate:modelValue": ($event) => onText("cta_marketer_action", $event)
													}, null, 8, [
														"model-value",
														"disabled",
														"onUpdate:modelValue"
													])];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [
											createVNode(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx(() => [createVNode(_component_BaseTextField, {
													"model-value": unref(texts).cta_marketer_title ?? "",
													label: "العنوان",
													maxlength: "255",
													"persistent-hint": "",
													disabled: !unref(canManage) || unref(saving),
													"onUpdate:modelValue": ($event) => onText("cta_marketer_title", $event)
												}, null, 8, [
													"model-value",
													"disabled",
													"onUpdate:modelValue"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx(() => [createVNode(_component_BaseTextField, {
													"model-value": unref(texts).cta_marketer_subtitle ?? "",
													label: "الوصف (اختياري)",
													maxlength: "255",
													"persistent-hint": "",
													disabled: !unref(canManage) || unref(saving),
													"onUpdate:modelValue": ($event) => onText("cta_marketer_subtitle", $event)
												}, null, 8, [
													"model-value",
													"disabled",
													"onUpdate:modelValue"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												md: "4"
											}, {
												default: withCtx(() => [createVNode(_component_BaseTextField, {
													"model-value": unref(texts).cta_marketer_action ?? "",
													label: "نص الزر (اختياري)",
													maxlength: "255",
													"persistent-hint": "",
													disabled: !unref(canManage) || unref(saving),
													"onUpdate:modelValue": ($event) => onText("cta_marketer_action", $event)
												}, null, 8, [
													"model-value",
													"disabled",
													"onUpdate:modelValue"
												])]),
												_: 1
											})
										];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode("div", { class: "d-flex align-center justify-space-between mb-4" }, [createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold" }, "بطاقة «انضم كمسوّق»"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, "العنوان والوصف ونص الزر وصورة البطاقة في الصفحة الرئيسية.")]), createVNode(VIcon, {
									size: "26",
									color: "accent"
								}, {
									default: withCtx(() => [createTextVNode("mdi-bullhorn-outline")]),
									_: 1
								})]),
								createVNode(_component_BrandingImageField, {
									ref_key: "ctaMarketerRef",
									ref: ctaMarketerRef,
									label: "صورة بطاقة المسوّق",
									icon: "mdi-bullhorn-outline",
									"image-url": unref(store).branding?.cta_marketer_image_url,
									disabled: !unref(canManage) || unref(saving),
									onImage_change: ($event) => unref(images).cta_marketer_image = $event
								}, null, 8, [
									"image-url",
									"disabled",
									"onImage_change"
								]),
								createVNode(VDivider, { class: "my-4" }),
								createVNode(VRow, { dense: "" }, {
									default: withCtx(() => [
										createVNode(VCol, {
											cols: "12",
											md: "4"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												"model-value": unref(texts).cta_marketer_title ?? "",
												label: "العنوان",
												maxlength: "255",
												"persistent-hint": "",
												disabled: !unref(canManage) || unref(saving),
												"onUpdate:modelValue": ($event) => onText("cta_marketer_title", $event)
											}, null, 8, [
												"model-value",
												"disabled",
												"onUpdate:modelValue"
											])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "12",
											md: "4"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												"model-value": unref(texts).cta_marketer_subtitle ?? "",
												label: "الوصف (اختياري)",
												maxlength: "255",
												"persistent-hint": "",
												disabled: !unref(canManage) || unref(saving),
												"onUpdate:modelValue": ($event) => onText("cta_marketer_subtitle", $event)
											}, null, 8, [
												"model-value",
												"disabled",
												"onUpdate:modelValue"
											])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "12",
											md: "4"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												"model-value": unref(texts).cta_marketer_action ?? "",
												label: "نص الزر (اختياري)",
												maxlength: "255",
												"persistent-hint": "",
												disabled: !unref(canManage) || unref(saving),
												"onUpdate:modelValue": ($event) => onText("cta_marketer_action", $event)
											}, null, 8, [
												"model-value",
												"disabled",
												"onUpdate:modelValue"
											])]),
											_: 1
										})
									]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent));
					if (unref(canManage)) {
						_push(`<div class="d-flex justify-end">`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "حفظ الهوية",
							loading: unref(saving),
							onClick: save
						}, null, _parent));
						_push(`</div>`);
					} else _push(`<!---->`);
					_push(`<!--]-->`);
				} else _push(`<!---->`);
				_push(`<!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/branding.vue
var _sfc_setup = branding_vue_vue_type_script_setup_true_lang_default.setup;
branding_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/branding.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var branding_default = branding_vue_vue_type_script_setup_true_lang_default;

export { branding_default as default };
//# sourceMappingURL=branding-CJHkex3u.mjs.map
