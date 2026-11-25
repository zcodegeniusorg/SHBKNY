import { u as useHead$1, b as useRouter, a as useRoute, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { V as VCheckbox } from './VCheckbox-BTrl3qNH.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { u as useAuth } from './useAuth-Bhaa6zdE.mjs';
import { s as safeRedirect } from './safe-redirect-CTWBiSTu.mjs';
import { defineComponent, ref, reactive, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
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
import './http-CY3k4che.mjs';
import './tag-1e3wh9iN.mjs';
import './VTextField-XB_xfb4H.mjs';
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
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/pages/register.vue?vue&type=script&setup=true&lang.ts
var register_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "register",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "إنشاء حساب — شبكني" });
		const router = useRouter();
		const route = useRoute();
		const auth = useAuth();
		const store = useAuthStore();
		const submitting = ref(false);
		const showPassword = ref(false);
		const alert = ref("");
		const fields = reactive({
			name: [],
			email: [],
			phone: [],
			password: [],
			password_confirmation: [],
			consents: []
		});
		const form = reactive({
			name: "",
			email: "",
			phone: "",
			password: "",
			password_confirmation: ""
		});
		const steps = [
			"أنشئ حسابك في ثوانٍ",
			"تصفّح آلاف المنتجات",
			"ادفع بأمان تام",
			"اكسب نقاط مع كل طلب"
		];
		const legalPages = ref([]);
		const agreements = reactive({});
		const mandatoryPages = computed(() => legalPages.value.filter((p) => p.is_mandatory));
		async function submit() {
			alert.value = "";
			Object.keys(fields).forEach((key) => fields[key] = []);
			const hasContact = Boolean(form.email.trim() || form.phone.trim());
			if (!form.name.trim() || !hasContact || form.password.length < 8) {
				if (!form.name.trim()) fields.name = ["أدخل اسمك"];
				if (!hasContact) fields.email = ["أدخل البريد الإلكتروني أو رقم الهاتف"];
				if (form.password.length < 8) fields.password = ["كلمة المرور 8 أحرف على الأقل"];
				return;
			}
			if (form.password !== form.password_confirmation) {
				fields.password_confirmation = ["كلمتا المرور غير متطابقتين"];
				return;
			}
			if (mandatoryPages.value.filter((p) => !agreements[p.key]).length) {
				fields.consents = ["الموافقة على السياسات الإلزامية مطلوبة"];
				return;
			}
			submitting.value = true;
			try {
				if (await store.register({
					name: form.name.trim(),
					email: form.email.trim() || void 0,
					phone: form.phone.trim() || void 0,
					password: form.password,
					password_confirmation: form.password_confirmation,
					consents: mandatoryPages.value.map((p) => ({
						policy_key: p.key,
						policy_version: String(p.version),
						consent_type: agreements[p.key] === false ? "rejection" : "agreement"
					}))
				}) === null) {
					await router.push(safeRedirect(route.query.redirect) ?? "/");
					return;
				}
				await router.push("/verify-otp");
			} catch (error) {
				const mapped = auth.toError(error);
				Object.assign(fields, mapped.details);
				alert.value = mapped.details.consents ? "تعذّر حفظ الموافقات على السياسات الإلزامية." : mapped.message;
			} finally {
				submitting.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "auth-page" }, _attrs))} data-v-25549cf2><div class="auth-brand-panel d-none d-md-flex" data-v-25549cf2><div class="auth-brand-inner" data-aos="fade-right" data-aos-duration="900" data-v-25549cf2><div class="auth-brand-logo mb-8" data-v-25549cf2>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-hexagon-multiple",
				size: "48",
				class: "auth-brand-icon mb-3"
			}, null, _parent));
			_push(`<div class="auth-brand-name" data-v-25549cf2>شبكني</div><div class="auth-brand-latin" data-v-25549cf2>SHBKNY</div></div><h2 class="auth-brand-headline mb-4" data-v-25549cf2>انضم إلى مجتمع التسوّق الذكي</h2><p class="auth-brand-sub mb-10" data-v-25549cf2> سجّل في دقيقة واحدة، وابدأ التسوّق من آلاف المنتجات من متاجر موثوقة. </p><div class="auth-steps" data-v-25549cf2><!--[-->`);
			ssrRenderList(steps, (step, i) => {
				_push(`<div class="auth-step" data-v-25549cf2><div class="auth-step-num" data-v-25549cf2>${ssrInterpolate(i + 1)}</div><span data-v-25549cf2>${ssrInterpolate(step)}</span></div>`);
			});
			_push(`<!--]--></div></div><div class="auth-orb auth-orb-1" data-v-25549cf2></div><div class="auth-orb auth-orb-2" data-v-25549cf2></div></div><div class="auth-form-panel" data-v-25549cf2><div class="auth-form-inner" data-aos="fade-left" data-aos-duration="900" data-v-25549cf2><div class="d-flex d-md-none align-center ga-2 mb-8" data-v-25549cf2>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-hexagon-multiple",
				size: "28",
				color: "primary"
			}, null, _parent));
			_push(`<span class="text-h6 font-weight-bold text-primary" data-v-25549cf2>شبكني</span></div><div class="auth-form-header mb-7" data-v-25549cf2><h1 class="auth-form-title" data-v-25549cf2>إنشاء حساب جديد ✨</h1><p class="auth-form-subtitle" data-v-25549cf2>سجّل الآن لتتسوّق من متاجر شبكني</p></div>`);
			if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
				"model-value": !!unref(alert),
				type: "error",
				title: "تعذّر إنشاء الحساب",
				text: unref(alert),
				class: "mb-5",
				dismissible: "",
				"onUpdate:modelValue": ($event) => alert.value = ""
			}, null, _parent));
			else _push(`<!---->`);
			_push(ssrRenderComponent(VForm, { onSubmit: submit }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).name,
							"onUpdate:modelValue": ($event) => unref(form).name = $event,
							label: "الاسم الكامل",
							"error-messages": unref(fields).name,
							autocomplete: "name",
							"prepend-inner-icon": "mdi-account-outline",
							class: "mb-4"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).email,
							"onUpdate:modelValue": ($event) => unref(form).email = $event,
							label: "البريد الإلكتروني",
							type: "email",
							"error-messages": unref(fields).email,
							autocomplete: "email",
							"prepend-inner-icon": "mdi-email-outline",
							class: "mb-4"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).phone,
							"onUpdate:modelValue": ($event) => unref(form).phone = $event,
							label: "رقم الهاتف (اختياري)",
							type: "tel",
							inputmode: "tel",
							dir: "ltr",
							"error-messages": unref(fields).phone,
							autocomplete: "tel",
							"prepend-inner-icon": "mdi-phone-outline",
							class: "mb-4"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).password,
							"onUpdate:modelValue": ($event) => unref(form).password = $event,
							label: "كلمة المرور",
							type: unref(showPassword) ? "text" : "password",
							"error-messages": unref(fields).password,
							autocomplete: "new-password",
							"prepend-inner-icon": "mdi-lock-outline",
							"append-inner-icon": unref(showPassword) ? "mdi-eye-off-outline" : "mdi-eye-outline",
							class: "mb-4",
							"onClick:appendInner": ($event) => showPassword.value = !unref(showPassword)
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).password_confirmation,
							"onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
							label: "تأكيد كلمة المرور",
							type: unref(showPassword) ? "text" : "password",
							"error-messages": unref(fields).password_confirmation,
							autocomplete: "new-password",
							"prepend-inner-icon": "mdi-lock-check-outline",
							class: "mb-5"
						}, null, _parent, _scopeId));
						if (unref(mandatoryPages).length) {
							_push(`<div class="policies-block mb-5" data-v-25549cf2${_scopeId}>`);
							_push(ssrRenderComponent(VDivider, { class: "mb-4" }, null, _parent, _scopeId));
							_push(`<div class="text-body-2 text-slate-600 mb-3" data-v-25549cf2${_scopeId}> الموافقة على السياسات الإلزامية: </div><!--[-->`);
							ssrRenderList(unref(mandatoryPages), (page) => {
								_push(`<div class="consent-row mb-2" data-v-25549cf2${_scopeId}>`);
								_push(ssrRenderComponent(VCheckbox, {
									"model-value": Boolean(unref(agreements)[page.key]),
									disabled: unref(submitting),
									color: "accent",
									"hide-details": "",
									density: "compact",
									"onUpdate:modelValue": ($event) => unref(agreements)[page.key] = !!$event
								}, null, _parent, _scopeId));
								_push(`<span class="consent-label" data-v-25549cf2${_scopeId}> أوافق على `);
								_push(ssrRenderComponent(_component_NuxtLink, {
									to: `/legal/${page.key}`,
									class: "link-primary font-weight-semibold",
									target: "_blank"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(page.title)}`);
										else return [createTextVNode(toDisplayString(page.title), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</span></div>`);
							});
							_push(`<!--]-->`);
							if (unref(fields).consents?.length) _push(`<p class="text-caption text-error mt-1 mb-0" data-v-25549cf2${_scopeId}>${ssrInterpolate(unref(fields).consents[0])}</p>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else _push(`<!---->`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "إنشاء الحساب",
							type: "submit",
							block: "",
							loading: unref(submitting),
							disabled: unref(submitting),
							"min-height": "52",
							class: "mb-4"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BaseTextField, {
							modelValue: unref(form).name,
							"onUpdate:modelValue": ($event) => unref(form).name = $event,
							label: "الاسم الكامل",
							"error-messages": unref(fields).name,
							autocomplete: "name",
							"prepend-inner-icon": "mdi-account-outline",
							class: "mb-4"
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"error-messages"
						]),
						createVNode(_component_BaseTextField, {
							modelValue: unref(form).email,
							"onUpdate:modelValue": ($event) => unref(form).email = $event,
							label: "البريد الإلكتروني",
							type: "email",
							"error-messages": unref(fields).email,
							autocomplete: "email",
							"prepend-inner-icon": "mdi-email-outline",
							class: "mb-4"
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"error-messages"
						]),
						createVNode(_component_BaseTextField, {
							modelValue: unref(form).phone,
							"onUpdate:modelValue": ($event) => unref(form).phone = $event,
							label: "رقم الهاتف (اختياري)",
							type: "tel",
							inputmode: "tel",
							dir: "ltr",
							"error-messages": unref(fields).phone,
							autocomplete: "tel",
							"prepend-inner-icon": "mdi-phone-outline",
							class: "mb-4"
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"error-messages"
						]),
						createVNode(_component_BaseTextField, {
							modelValue: unref(form).password,
							"onUpdate:modelValue": ($event) => unref(form).password = $event,
							label: "كلمة المرور",
							type: unref(showPassword) ? "text" : "password",
							"error-messages": unref(fields).password,
							autocomplete: "new-password",
							"prepend-inner-icon": "mdi-lock-outline",
							"append-inner-icon": unref(showPassword) ? "mdi-eye-off-outline" : "mdi-eye-outline",
							class: "mb-4",
							"onClick:appendInner": ($event) => showPassword.value = !unref(showPassword)
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"type",
							"error-messages",
							"append-inner-icon",
							"onClick:appendInner"
						]),
						createVNode(_component_BaseTextField, {
							modelValue: unref(form).password_confirmation,
							"onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
							label: "تأكيد كلمة المرور",
							type: unref(showPassword) ? "text" : "password",
							"error-messages": unref(fields).password_confirmation,
							autocomplete: "new-password",
							"prepend-inner-icon": "mdi-lock-check-outline",
							class: "mb-5"
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"type",
							"error-messages"
						]),
						unref(mandatoryPages).length ? (openBlock(), createBlock("div", {
							key: 0,
							class: "policies-block mb-5"
						}, [
							createVNode(VDivider, { class: "mb-4" }),
							createVNode("div", { class: "text-body-2 text-slate-600 mb-3" }, " الموافقة على السياسات الإلزامية: "),
							(openBlock(true), createBlock(Fragment, null, renderList(unref(mandatoryPages), (page) => {
								return openBlock(), createBlock("div", {
									key: page.key,
									class: "consent-row mb-2"
								}, [createVNode(VCheckbox, {
									"model-value": Boolean(unref(agreements)[page.key]),
									disabled: unref(submitting),
									color: "accent",
									"hide-details": "",
									density: "compact",
									"onUpdate:modelValue": ($event) => unref(agreements)[page.key] = !!$event
								}, null, 8, [
									"model-value",
									"disabled",
									"onUpdate:modelValue"
								]), createVNode("span", { class: "consent-label" }, [createTextVNode(" أوافق على "), createVNode(_component_NuxtLink, {
									to: `/legal/${page.key}`,
									class: "link-primary font-weight-semibold",
									target: "_blank"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(page.title), 1)]),
									_: 2
								}, 1032, ["to"])])]);
							}), 128)),
							unref(fields).consents?.length ? (openBlock(), createBlock("p", {
								key: 0,
								class: "text-caption text-error mt-1 mb-0"
							}, toDisplayString(unref(fields).consents[0]), 1)) : createCommentVNode("", true)
						])) : createCommentVNode("", true),
						createVNode(_component_BaseButton, {
							label: "إنشاء الحساب",
							type: "submit",
							block: "",
							loading: unref(submitting),
							disabled: unref(submitting),
							"min-height": "52",
							class: "mb-4"
						}, null, 8, ["loading", "disabled"])
					];
				}),
				_: 1
			}, _parent));
			_push(`<div class="text-center text-body-2" data-v-25549cf2><span class="text-slate-600" data-v-25549cf2>لديك حساب بالفعل؟ </span>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/login",
				class: "link-primary font-weight-semibold"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`سجّل دخولك`);
					else return [createTextVNode("سجّل دخولك")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div></div>`);
		};
	}
});
//#endregion
//#region app/pages/register.vue
var _sfc_setup = register_vue_vue_type_script_setup_true_lang_default.setup;
register_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/register.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var register_default = /*#__PURE__*/ _plugin_vue_export_helper_default(register_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-25549cf2"]]);

export { register_default as default };
//# sourceMappingURL=register-C3mqjxbt.mjs.map
