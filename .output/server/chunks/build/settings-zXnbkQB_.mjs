import { u as useHead$1 } from '../virtual/entry.mjs';
import { m as mapFetchError, a as api } from './http-CY3k4che.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { u as useMerchantStoreState } from './merchant-DBvshUVU.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { S as StoreForm_default } from './StoreForm-B3jqOurG.mjs';
import { S as StorePromoBannerEditor_default } from './StorePromoBannerEditor-CHt2LYUc.mjs';
import { defineComponent, ref, watch, unref, withCtx, createTextVNode, createVNode, openBlock, createBlock, Fragment, renderList, toDisplayString, useSSRContext } from 'vue';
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
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VCard-DcnrgeKe.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './VChip-8qkSIbgE.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
import './VRow-DTLvD3IJ.mjs';
import './BaseTextField-BKcQlV4m.mjs';
import './useAssetUrl-DW7v3Q9x.mjs';
import './seo-BCZKG3QB.mjs';
import './BaseSelect-D0B2YwFA.mjs';
import './VSelect-u-UCs2f0.mjs';
import './VList-Cl9exoxr.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './countries-Cfq1Dqlu.mjs';
import './VForm-DY-NBiU2.mjs';
import './VTextarea--gOFALk3.mjs';
import './AvatarUploader-BBh3_c3M.mjs';

//#region app/pages/account/store/settings.vue?vue&type=script&setup=true&lang.ts
var settings_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "settings",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "إعدادات المتجر — شبكني" });
		const merchantState = useMerchantStoreState();
		const loading = ref(false);
		const loadError = ref("");
		const saving = ref(false);
		const saveAlert = ref("");
		const saveAlertType = ref("error");
		const serverErrors = ref({});
		const sectionsSaving = ref(false);
		const bannersSaving = ref(false);
		const offersText = ref({
			title: null,
			subtitle: null
		});
		const giftText = ref({
			title: null,
			subtitle: null
		});
		const offersImage = ref({
			file: null,
			removed: false
		});
		const giftImage = ref({
			file: null,
			removed: false
		});
		const offersEditorRef = ref(null);
		const giftEditorRef = ref(null);
		watch(() => merchantState.store, () => syncBannerTexts(), { immediate: true });
		function syncBannerTexts() {
			const store = merchantState.store;
			offersText.value = {
				title: store?.offers_banner?.title ?? null,
				subtitle: store?.offers_banner?.subtitle ?? null
			};
			giftText.value = {
				title: store?.gift_banner?.title ?? null,
				subtitle: store?.gift_banner?.subtitle ?? null
			};
			offersImage.value = {
				file: null,
				removed: false
			};
			giftImage.value = {
				file: null,
				removed: false
			};
		}
		async function saveBanners() {
			if (!merchantState.store) return;
			bannersSaving.value = true;
			saveAlert.value = "";
			try {
				const payload = {
					offers_banner_title: offersText.value.title,
					offers_banner_subtitle: offersText.value.subtitle,
					gift_banner_title: giftText.value.title,
					gift_banner_subtitle: giftText.value.subtitle
				};
				if (offersImage.value.file) payload.offers_banner_image = offersImage.value.file;
				if (offersImage.value.removed) payload.offers_banner_image_remove = true;
				if (giftImage.value.file) payload.gift_banner_image = giftImage.value.file;
				if (giftImage.value.removed) payload.gift_banner_image_remove = true;
				await merchantState.updateStore(merchantState.store.id, payload);
				offersEditorRef.value?.resetFileState();
				giftEditorRef.value?.resetFileState();
				saveAlertType.value = "success";
				saveAlert.value = "تم حفظ بانرات المتجر بنجاح.";
			} catch (err) {
				const mapped = mapFetchError(err);
				serverErrors.value = { ...mapped.details };
				saveAlertType.value = "error";
				saveAlert.value = mapped.message;
			} finally {
				bannersSaving.value = false;
			}
		}
		const sectionSettings = ref([
			{
				type: "best_sellers",
				title: "الأكثر مبيعًا",
				description: "المنتجات الأكثر مبيعًا خلال آخر 30 يومًا."
			},
			{
				type: "offers",
				title: "العروض",
				description: "المنتجات المخفّضة السعر."
			},
			{
				type: "new_arrivals",
				title: "وصل حديثًا",
				description: "أحدث منتجات المتجر."
			}
		].map((section, index) => ({
			type: section.type,
			title: section.title,
			description: section.description,
			is_visible: true,
			order: index
		})));
		async function saveSections() {
			if (!merchantState.store) return;
			sectionsSaving.value = true;
			try {
				await api(`/api/v1/account/store/${merchantState.store.id}/sections`, {
					method: "PUT",
					body: { sections: sectionSettings.value.map((section) => ({
						section_type: section.type,
						is_visible: section.is_visible,
						order: section.order
					})) }
				});
				saveAlertType.value = "success";
				saveAlert.value = "تم حفظ إعدادات الأقسام بنجاح.";
			} catch (err) {
				const mapped = mapFetchError(err);
				saveAlertType.value = "error";
				saveAlert.value = mapped.message;
			} finally {
				sectionsSaving.value = false;
			}
		}
		async function load() {
			loading.value = true;
			loadError.value = "";
			try {
				await merchantState.fetchStore();
			} catch (err) {
				loadError.value = err.message;
			} finally {
				loading.value = false;
			}
		}
		async function onSubmit(payload) {
			if (!merchantState.store) return;
			saving.value = true;
			serverErrors.value = {};
			saveAlert.value = "";
			try {
				await merchantState.updateStore(merchantState.store.id, payload);
				saveAlertType.value = "success";
				saveAlert.value = "تم حفظ إعدادات المتجر بنجاح.";
			} catch (err) {
				const mapped = mapFetchError(err);
				serverErrors.value = mapped.details;
				saveAlertType.value = "error";
				saveAlert.value = mapped.message;
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_StoreForm = StoreForm_default;
			const _component_StorePromoBannerEditor = StorePromoBannerEditor_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-97d1453f>`);
			if (unref(loading) && !unref(merchantState).store) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 6,
				class: "mb-4"
			}, null, _parent));
			else if (unref(loadError) && !unref(merchantState).store) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل بيانات المتجر",
				description: unref(loadError),
				onRetry: load
			}, null, _parent));
			else if (!unref(merchantState).store) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-8 text-center" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							size: "64",
							color: "primary",
							class: "mb-4"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-store-outline`);
								else return [createTextVNode("mdi-store-outline")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="text-h6 font-weight-bold mb-2" data-v-97d1453f${_scopeId}>ليس لديك متجر بعد</div><p class="text-body-2 text-slate-600 mb-6" data-v-97d1453f${_scopeId}>يجب أن يكون لديك متجر لتتمكن من الوصول إلى الإعدادات.</p>`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "إنشاء متجر",
							to: "/store/create",
							"prepend-icon": "mdi-store-plus-outline",
							"min-height": "44"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(VIcon, {
							size: "64",
							color: "primary",
							class: "mb-4"
						}, {
							default: withCtx(() => [createTextVNode("mdi-store-outline")]),
							_: 1
						}),
						createVNode("div", { class: "text-h6 font-weight-bold mb-2" }, "ليس لديك متجر بعد"),
						createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "يجب أن يكون لديك متجر لتتمكن من الوصول إلى الإعدادات."),
						createVNode(_component_BaseButton, {
							label: "إنشاء متجر",
							to: "/store/create",
							"prepend-icon": "mdi-store-plus-outline",
							"min-height": "44"
						})
					];
				}),
				_: 1
			}, _parent));
			else {
				_push(`<!--[--><div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800" data-v-97d1453f><div class="d-flex align-center ga-3" data-v-97d1453f><div class="shk-section-icon" data-v-97d1453f>`);
				_push(ssrRenderComponent(VIcon, { size: "22" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`mdi-store-cog-outline`);
						else return [createTextVNode("mdi-store-cog-outline")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div data-v-97d1453f><div class="text-h6 font-weight-bold" data-v-97d1453f>إعدادات المتجر</div><p class="text-body-2 text-slate-600 mb-0" data-v-97d1453f>عدّل بيانات متجرك وسياساته.</p></div></div>`);
				_push(ssrRenderComponent(_component_BaseButton, {
					label: "عودة لمتجري",
					variant: "outline",
					color: "info",
					size: "small",
					"prepend-icon": "mdi-arrow-right",
					to: "/account/store"
				}, null, _parent));
				_push(`</div>`);
				if (unref(saveAlert)) _push(ssrRenderComponent(_component_BaseAlert, {
					"model-value": !!unref(saveAlert),
					type: unref(saveAlertType),
					title: unref(saveAlertType) === "success" ? "تم الحفظ" : "تعذّر الحفظ",
					text: unref(saveAlert),
					class: "mb-6",
					dismissible: "",
					"onUpdate:modelValue": ($event) => saveAlert.value = ""
				}, null, _parent));
				else _push(`<!---->`);
				_push(ssrRenderComponent(_component_StoreForm, {
					initial: unref(merchantState).store,
					saving: unref(saving),
					"server-errors": unref(serverErrors),
					onSubmit
				}, null, _parent));
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "pa-6 mt-6",
					"data-aos": "fade-up"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="d-flex align-center justify-space-between mb-2" data-v-97d1453f${_scopeId}><div data-v-97d1453f${_scopeId}><div class="text-h6 font-weight-bold" data-v-97d1453f${_scopeId}>بانرات صفحة المتجر</div><p class="text-body-2 text-slate-600 mb-0" data-v-97d1453f${_scopeId}>غيّر العنوان والوصف والصورة لكل بانر في صفحة متجرك.</p></div>`);
							_push(ssrRenderComponent(VIcon, {
								size: "26",
								color: "accent"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-image-multiple-outline`);
									else return [createTextVNode("mdi-image-multiple-outline")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div>`);
							_push(ssrRenderComponent(VDivider, { class: "my-4" }, null, _parent, _scopeId));
							_push(ssrRenderComponent(_component_StorePromoBannerEditor, {
								ref_key: "offersEditorRef",
								ref: offersEditorRef,
								label: "بانر «عروض خاصة»",
								icon: "mdi-sale-outline",
								title: unref(offersText).title,
								subtitle: unref(offersText).subtitle,
								"image-url": unref(merchantState).store?.offers_banner?.image_url ?? null,
								disabled: unref(bannersSaving),
								onText: ($event) => offersText.value = $event,
								onImage_change: ($event) => offersImage.value = $event
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(VDivider, { class: "my-4" }, null, _parent, _scopeId));
							_push(ssrRenderComponent(_component_StorePromoBannerEditor, {
								ref_key: "giftEditorRef",
								ref: giftEditorRef,
								label: "بانر «هدية فاخرة»",
								icon: "mdi-gift-outline",
								title: unref(giftText).title,
								subtitle: unref(giftText).subtitle,
								"image-url": unref(merchantState).store?.gift_banner?.image_url ?? null,
								disabled: unref(bannersSaving),
								onText: ($event) => giftText.value = $event,
								onImage_change: ($event) => giftImage.value = $event
							}, null, _parent, _scopeId));
							_push(ssrRenderComponent(VDivider, { class: "my-4" }, null, _parent, _scopeId));
							_push(`<div class="d-flex justify-end" data-v-97d1453f${_scopeId}>`);
							_push(ssrRenderComponent(_component_BaseButton, {
								label: "حفظ البانرات",
								loading: unref(bannersSaving),
								onClick: saveBanners
							}, null, _parent, _scopeId));
							_push(`</div>`);
						} else return [
							createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold" }, "بانرات صفحة المتجر"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, "غيّر العنوان والوصف والصورة لكل بانر في صفحة متجرك.")]), createVNode(VIcon, {
								size: "26",
								color: "accent"
							}, {
								default: withCtx(() => [createTextVNode("mdi-image-multiple-outline")]),
								_: 1
							})]),
							createVNode(VDivider, { class: "my-4" }),
							createVNode(_component_StorePromoBannerEditor, {
								ref_key: "offersEditorRef",
								ref: offersEditorRef,
								label: "بانر «عروض خاصة»",
								icon: "mdi-sale-outline",
								title: unref(offersText).title,
								subtitle: unref(offersText).subtitle,
								"image-url": unref(merchantState).store?.offers_banner?.image_url ?? null,
								disabled: unref(bannersSaving),
								onText: ($event) => offersText.value = $event,
								onImage_change: ($event) => offersImage.value = $event
							}, null, 8, [
								"title",
								"subtitle",
								"image-url",
								"disabled",
								"onText",
								"onImage_change"
							]),
							createVNode(VDivider, { class: "my-4" }),
							createVNode(_component_StorePromoBannerEditor, {
								ref_key: "giftEditorRef",
								ref: giftEditorRef,
								label: "بانر «هدية فاخرة»",
								icon: "mdi-gift-outline",
								title: unref(giftText).title,
								subtitle: unref(giftText).subtitle,
								"image-url": unref(merchantState).store?.gift_banner?.image_url ?? null,
								disabled: unref(bannersSaving),
								onText: ($event) => giftText.value = $event,
								onImage_change: ($event) => giftImage.value = $event
							}, null, 8, [
								"title",
								"subtitle",
								"image-url",
								"disabled",
								"onText",
								"onImage_change"
							]),
							createVNode(VDivider, { class: "my-4" }),
							createVNode("div", { class: "d-flex justify-end" }, [createVNode(_component_BaseButton, {
								label: "حفظ البانرات",
								loading: unref(bannersSaving),
								onClick: saveBanners
							}, null, 8, ["loading"])])
						];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "pa-6 mt-6",
					"data-aos": "fade-up"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="d-flex align-center justify-space-between mb-2" data-v-97d1453f${_scopeId}><div data-v-97d1453f${_scopeId}><div class="text-h6 font-weight-bold" data-v-97d1453f${_scopeId}>أقسام صفحة المتجر</div><p class="text-body-2 text-slate-600 mb-0" data-v-97d1453f${_scopeId}>تحكم في إظهار الأقسام وترتيبها فوق منتجاتك.</p></div>`);
							_push(ssrRenderComponent(VIcon, {
								size: "26",
								color: "accent"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-view-grid-outline`);
									else return [createTextVNode("mdi-view-grid-outline")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div>`);
							_push(ssrRenderComponent(VDivider, { class: "my-4" }, null, _parent, _scopeId));
							_push(`<!--[-->`);
							ssrRenderList(unref(sectionSettings), (section) => {
								_push(`<div class="d-flex align-center justify-space-between py-3" data-v-97d1453f${_scopeId}><div data-v-97d1453f${_scopeId}><div class="font-weight-bold text-body-1" data-v-97d1453f${_scopeId}>${ssrInterpolate(section.title)}</div><div class="text-caption text-slate-600" data-v-97d1453f${_scopeId}>${ssrInterpolate(section.description)}</div></div><div class="d-flex align-center ga-3" data-v-97d1453f${_scopeId}>`);
								_push(ssrRenderComponent(VTextField, {
									modelValue: section.order,
									"onUpdate:modelValue": ($event) => section.order = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									max: "100",
									density: "compact",
									variant: "outlined",
									"hide-details": "",
									style: { "width": "80px" },
									label: "الترتيب",
									"error-messages": section.order === null || section.order === "" || Number.isNaN(section.order) ? "الترتيب مطلوب" : "",
									error: section.order === null || section.order === "" || Number.isNaN(section.order)
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(VSwitch, {
									modelValue: section.is_visible,
									"onUpdate:modelValue": ($event) => section.is_visible = $event,
									color: "accent",
									density: "compact",
									"hide-details": "",
									label: section.is_visible ? "ظاهر" : "مخفي"
								}, null, _parent, _scopeId));
								_push(`</div></div>`);
							});
							_push(`<!--]-->`);
							_push(ssrRenderComponent(VDivider, { class: "my-4" }, null, _parent, _scopeId));
							_push(`<div class="d-flex justify-end" data-v-97d1453f${_scopeId}>`);
							_push(ssrRenderComponent(_component_BaseButton, {
								label: "حفظ الأقسام",
								loading: unref(sectionsSaving),
								onClick: saveSections
							}, null, _parent, _scopeId));
							_push(`</div>`);
						} else return [
							createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold" }, "أقسام صفحة المتجر"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, "تحكم في إظهار الأقسام وترتيبها فوق منتجاتك.")]), createVNode(VIcon, {
								size: "26",
								color: "accent"
							}, {
								default: withCtx(() => [createTextVNode("mdi-view-grid-outline")]),
								_: 1
							})]),
							createVNode(VDivider, { class: "my-4" }),
							(openBlock(true), createBlock(Fragment, null, renderList(unref(sectionSettings), (section) => {
								return openBlock(), createBlock("div", {
									key: section.type,
									class: "d-flex align-center justify-space-between py-3"
								}, [createVNode("div", null, [createVNode("div", { class: "font-weight-bold text-body-1" }, toDisplayString(section.title), 1), createVNode("div", { class: "text-caption text-slate-600" }, toDisplayString(section.description), 1)]), createVNode("div", { class: "d-flex align-center ga-3" }, [createVNode(VTextField, {
									modelValue: section.order,
									"onUpdate:modelValue": ($event) => section.order = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									max: "100",
									density: "compact",
									variant: "outlined",
									"hide-details": "",
									style: { "width": "80px" },
									label: "الترتيب",
									"error-messages": section.order === null || section.order === "" || Number.isNaN(section.order) ? "الترتيب مطلوب" : "",
									error: section.order === null || section.order === "" || Number.isNaN(section.order)
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages",
									"error"
								]), createVNode(VSwitch, {
									modelValue: section.is_visible,
									"onUpdate:modelValue": ($event) => section.is_visible = $event,
									color: "accent",
									density: "compact",
									"hide-details": "",
									label: section.is_visible ? "ظاهر" : "مخفي"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label"
								])])]);
							}), 128)),
							createVNode(VDivider, { class: "my-4" }),
							createVNode("div", { class: "d-flex justify-end" }, [createVNode(_component_BaseButton, {
								label: "حفظ الأقسام",
								loading: unref(sectionsSaving),
								onClick: saveSections
							}, null, 8, ["loading"])])
						];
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
//#region app/pages/account/store/settings.vue
var _sfc_setup = settings_vue_vue_type_script_setup_true_lang_default.setup;
settings_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/settings.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var settings_default = /*#__PURE__*/ _plugin_vue_export_helper_default(settings_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-97d1453f"]]);

export { settings_default as default };
//# sourceMappingURL=settings-zXnbkQB_.mjs.map
