import { u as useHead$1, aD as useDirection } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { u as useAccount } from './useAccount-DcECzNd5.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { defineComponent, ref, reactive, unref, withCtx, createTextVNode, createVNode, openBlock, createBlock, createCommentVNode, withModifiers, Fragment, renderList, useSSRContext } from 'vue';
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
import './VBtn-Bt6xQv9L.mjs';
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VCard-DcnrgeKe.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';
import './VSelect-u-UCs2f0.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './VList-Cl9exoxr.mjs';
import './VDivider-BADHi5Jd.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VTextField-XB_xfb4H.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
import './http-CY3k4che.mjs';
import './account-1sZ5XmU8.mjs';
import './auth-xTqoD1xO.mjs';

//#region app/pages/account/settings.vue?vue&type=script&setup=true&lang.ts
var settings_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "settings",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "الإعدادات والإشعارات — شبكني" });
		const { store, toError } = useAccount();
		const { setLanguage } = useDirection();
		const localeItems = [{
			title: "العربية",
			value: "ar"
		}, {
			title: "English",
			value: "en"
		}];
		const currencyItems = [
			{
				title: "جنيه مصري (EGP)",
				value: "EGP"
			},
			{
				title: "دولار أمريكي (USD)",
				value: "USD"
			},
			{
				title: "ريال سعودي (SAR)",
				value: "SAR"
			}
		];
		const notificationItems = [
			{
				key: "order_updates",
				label: "تحديثات الطلبات",
				hint: "حالات الطلب وأحداث الشحن والتسليم."
			},
			{
				key: "promotions",
				label: "العروض والخصومات",
				hint: "تخفيضات وعروض حصرية على المنتجات والمتاجر."
			},
			{
				key: "marketing",
				label: "أخبار التسويق",
				hint: "محتوى ترويجي وحملات وإعلانات الماركتنج."
			},
			{
				key: "security",
				label: "تنبيهات أمان الحساب",
				hint: "تسجيل دخول جديد وتغييرات بيانات الحساب."
			}
		];
		const loading = ref(false);
		const savingGeneral = ref(false);
		const savingNotifications = ref(false);
		const alert = ref("");
		const alertType = ref("error");
		const fields = reactive({
			locale: [],
			currency: []
		});
		const form = reactive({
			locale: "ar",
			currency: "EGP"
		});
		const notifications = reactive({
			order_updates: false,
			promotions: false,
			marketing: false,
			security: false
		});
		async function load() {
			loading.value = true;
			try {
				await store.fetchProfile();
				syncForm();
			} catch {} finally {
				loading.value = false;
			}
		}
		function syncForm() {
			const profile = store.profile;
			if (!profile) return;
			form.locale = profile.locale === "en" ? "en" : "ar";
			form.currency = (profile.currency ?? "EGP").toUpperCase();
			Object.keys(notifications).forEach((key) => {
				notifications[key] = Boolean(profile.notification_preferences?.[key]);
			});
		}
		function showError(error) {
			const mapped = toError(error);
			Object.assign(fields, mapped.details);
			alertType.value = "error";
			alert.value = mapped.message;
		}
		function showSuccess(message) {
			alertType.value = "success";
			alert.value = message;
		}
		async function submitGeneral() {
			alert.value = "";
			savingGeneral.value = true;
			try {
				await store.updateProfile({
					locale: form.locale,
					currency: form.currency
				});
				setLanguage(form.locale);
				showSuccess("تم حفظ التفضيلات.");
			} catch (error) {
				showError(error);
			} finally {
				savingGeneral.value = false;
			}
		}
		async function submitNotifications() {
			alert.value = "";
			savingNotifications.value = true;
			try {
				const preferences = { ...notifications };
				await store.updateProfile({ notification_preferences: preferences });
				showSuccess("تم حفظ تفضيلات الإشعارات.");
			} catch (error) {
				showError(error);
			} finally {
				savingNotifications.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseSelect = BaseSelect_default;
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-3ca9b85d>`);
			if (unref(loading) && !unref(store).profile) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 6,
				class: "mb-4"
			}, null, _parent));
			else if (unref(loading)) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "list",
				lines: 3
			}, null, _parent));
			else if (unref(store).profileError && !unref(store).profile) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل الإعدادات",
				description: unref(store).profileError,
				onRetry: load
			}, null, _parent));
			else if (unref(store).profile) {
				_push(`<!--[-->`);
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "pa-5 pa-md-7 mb-5",
					"data-aos": "fade-up",
					"data-aos-duration": "800"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="d-flex align-center ga-3 mb-1" data-v-3ca9b85d${_scopeId}><div class="shk-section-icon" data-v-3ca9b85d${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, { size: "20" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-tune-variant`);
									else return [createTextVNode("mdi-tune-variant")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div><div class="text-h6 font-weight-bold mb-0" data-v-3ca9b85d${_scopeId}>تفضيلات عامة</div></div><p class="text-body-2 text-slate-600 mb-6" data-v-3ca9b85d${_scopeId}>اللغة والعملة اللتان تستخدمهما المنصة.</p>`);
							if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
								"model-value": !!unref(alert),
								type: unref(alertType),
								title: unref(alertType) === "success" ? "تم الحفظ" : "تعذّر الحفظ",
								text: unref(alert),
								class: "mb-4",
								dismissible: "",
								"onUpdate:modelValue": ($event) => alert.value = ""
							}, null, _parent, _scopeId));
							else _push(`<!---->`);
							_push(ssrRenderComponent(VForm, { onSubmit: submitGeneral }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(_component_BaseSelect, {
											modelValue: unref(form).locale,
											"onUpdate:modelValue": ($event) => unref(form).locale = $event,
											label: "لغة الواجهة",
											items: localeItems,
											"item-title": "title",
											"item-value": "value",
											"error-messages": unref(fields).locale,
											class: "mb-4"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(_component_BaseSelect, {
											modelValue: unref(form).currency,
											"onUpdate:modelValue": ($event) => unref(form).currency = $event,
											label: "العملة",
											items: currencyItems,
											"item-title": "title",
											"item-value": "value",
											"error-messages": unref(fields).currency,
											class: "mb-6"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(_component_BaseButton, {
											label: "حفظ التفضيلات",
											type: "submit",
											block: "",
											loading: unref(savingGeneral),
											disabled: unref(savingGeneral),
											"min-height": "48"
										}, null, _parent, _scopeId));
									} else return [
										createVNode(_component_BaseSelect, {
											modelValue: unref(form).locale,
											"onUpdate:modelValue": ($event) => unref(form).locale = $event,
											label: "لغة الواجهة",
											items: localeItems,
											"item-title": "title",
											"item-value": "value",
											"error-messages": unref(fields).locale,
											class: "mb-4"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										]),
										createVNode(_component_BaseSelect, {
											modelValue: unref(form).currency,
											"onUpdate:modelValue": ($event) => unref(form).currency = $event,
											label: "العملة",
											items: currencyItems,
											"item-title": "title",
											"item-value": "value",
											"error-messages": unref(fields).currency,
											class: "mb-6"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										]),
										createVNode(_component_BaseButton, {
											label: "حفظ التفضيلات",
											type: "submit",
											block: "",
											loading: unref(savingGeneral),
											disabled: unref(savingGeneral),
											"min-height": "48"
										}, null, 8, ["loading", "disabled"])
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [
							createVNode("div", { class: "d-flex align-center ga-3 mb-1" }, [createVNode("div", { class: "shk-section-icon" }, [createVNode(VIcon, { size: "20" }, {
								default: withCtx(() => [createTextVNode("mdi-tune-variant")]),
								_: 1
							})]), createVNode("div", { class: "text-h6 font-weight-bold mb-0" }, "تفضيلات عامة")]),
							createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "اللغة والعملة اللتان تستخدمهما المنصة."),
							unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
								key: 0,
								"model-value": !!unref(alert),
								type: unref(alertType),
								title: unref(alertType) === "success" ? "تم الحفظ" : "تعذّر الحفظ",
								text: unref(alert),
								class: "mb-4",
								dismissible: "",
								"onUpdate:modelValue": ($event) => alert.value = ""
							}, null, 8, [
								"model-value",
								"type",
								"title",
								"text",
								"onUpdate:modelValue"
							])) : createCommentVNode("", true),
							createVNode(VForm, { onSubmit: withModifiers(submitGeneral, ["prevent"]) }, {
								default: withCtx(() => [
									createVNode(_component_BaseSelect, {
										modelValue: unref(form).locale,
										"onUpdate:modelValue": ($event) => unref(form).locale = $event,
										label: "لغة الواجهة",
										items: localeItems,
										"item-title": "title",
										"item-value": "value",
										"error-messages": unref(fields).locale,
										class: "mb-4"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									]),
									createVNode(_component_BaseSelect, {
										modelValue: unref(form).currency,
										"onUpdate:modelValue": ($event) => unref(form).currency = $event,
										label: "العملة",
										items: currencyItems,
										"item-title": "title",
										"item-value": "value",
										"error-messages": unref(fields).currency,
										class: "mb-6"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									]),
									createVNode(_component_BaseButton, {
										label: "حفظ التفضيلات",
										type: "submit",
										block: "",
										loading: unref(savingGeneral),
										disabled: unref(savingGeneral),
										"min-height": "48"
									}, null, 8, ["loading", "disabled"])
								]),
								_: 1
							})
						];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "pa-5 pa-md-7",
					"data-aos": "fade-up",
					"data-aos-delay": "100"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="d-flex align-center ga-3 mb-1" data-v-3ca9b85d${_scopeId}><div class="shk-section-icon" data-v-3ca9b85d${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, { size: "20" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-bell-outline`);
									else return [createTextVNode("mdi-bell-outline")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div><div class="text-h6 font-weight-bold mb-0" data-v-3ca9b85d${_scopeId}>إشعاراتي</div></div><p class="text-body-2 text-slate-600 mb-4" data-v-3ca9b85d${_scopeId}>اختر ما تريد تلقّيه. الإشعارات الأمنية لا يمكن إيقافها.</p><!--[-->`);
							ssrRenderList(notificationItems, (item) => {
								_push(ssrRenderComponent(VSwitch, {
									key: item.key,
									modelValue: unref(notifications)[item.key],
									"onUpdate:modelValue": ($event) => unref(notifications)[item.key] = $event,
									label: item.label,
									hint: item.hint,
									"persistent-hint": "",
									color: "accent",
									"hide-details": "auto",
									class: "mb-2"
								}, null, _parent, _scopeId));
							});
							_push(`<!--]-->`);
							_push(ssrRenderComponent(_component_BaseButton, {
								label: "حفظ تفضيلات الإشعارات",
								block: "",
								loading: unref(savingNotifications),
								disabled: unref(savingNotifications),
								"min-height": "48",
								class: "mt-4",
								onClick: submitNotifications
							}, null, _parent, _scopeId));
						} else return [
							createVNode("div", { class: "d-flex align-center ga-3 mb-1" }, [createVNode("div", { class: "shk-section-icon" }, [createVNode(VIcon, { size: "20" }, {
								default: withCtx(() => [createTextVNode("mdi-bell-outline")]),
								_: 1
							})]), createVNode("div", { class: "text-h6 font-weight-bold mb-0" }, "إشعاراتي")]),
							createVNode("p", { class: "text-body-2 text-slate-600 mb-4" }, "اختر ما تريد تلقّيه. الإشعارات الأمنية لا يمكن إيقافها."),
							(openBlock(), createBlock(Fragment, null, renderList(notificationItems, (item) => {
								return createVNode(VSwitch, {
									key: item.key,
									modelValue: unref(notifications)[item.key],
									"onUpdate:modelValue": ($event) => unref(notifications)[item.key] = $event,
									label: item.label,
									hint: item.hint,
									"persistent-hint": "",
									color: "accent",
									"hide-details": "auto",
									class: "mb-2"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label",
									"hint"
								]);
							}), 64)),
							createVNode(_component_BaseButton, {
								label: "حفظ تفضيلات الإشعارات",
								block: "",
								loading: unref(savingNotifications),
								disabled: unref(savingNotifications),
								"min-height": "48",
								class: "mt-4",
								onClick: submitNotifications
							}, null, 8, ["loading", "disabled"])
						];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/settings.vue
var _sfc_setup = settings_vue_vue_type_script_setup_true_lang_default.setup;
settings_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/settings.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var settings_default = /*#__PURE__*/ _plugin_vue_export_helper_default(settings_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3ca9b85d"]]);

export { settings_default as default };
//# sourceMappingURL=settings-Mn-SvLiA.mjs.map
