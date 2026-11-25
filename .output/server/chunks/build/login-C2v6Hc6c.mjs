import { u as useHead$1, b as useRouter, a as useRoute, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { A as ADMIN_ROLE_NAMES } from './admin-access-DCHDyI_R.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { u as useAuth } from './useAuth-Bhaa6zdE.mjs';
import { s as safeRedirect } from './safe-redirect-CTWBiSTu.mjs';
import { defineComponent, ref, reactive, mergeProps, unref, withCtx, createTextVNode, createVNode, useSSRContext } from 'vue';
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

//#region app/pages/login.vue?vue&type=script&setup=true&lang.ts
var login_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "login",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "تسجيل الدخول — شبكني" });
		const router = useRouter();
		const route = useRoute();
		const auth = useAuth();
		const store = useAuthStore();
		const submitting = ref(false);
		const showPassword = ref(false);
		const alert = ref("");
		const fields = reactive({
			identifier: [],
			password: []
		});
		const form = reactive({
			identifier: "",
			password: ""
		});
		const trustItems = [
			{
				icon: "mdi-truck-fast-outline",
				text: "شحن سريع ومضمون"
			},
			{
				icon: "mdi-shield-lock-outline",
				text: "دفع آمن 100%"
			},
			{
				icon: "mdi-rotate-left",
				text: "إرجاع سهل"
			},
			{
				icon: "mdi-hand-coin",
				text: "اكسب نقاط مع كل شراء"
			}
		];
		async function submit() {
			alert.value = "";
			Object.keys(fields).forEach((key) => fields[key] = []);
			if (!form.identifier || !form.password) {
				if (!form.identifier) fields.identifier = ["أدخل البريد أو رقم الهاتف"];
				if (!form.password) fields.password = ["أدخل كلمة المرور"];
				return;
			}
			submitting.value = true;
			try {
				await store.login({
					identifier: form.identifier,
					password: form.password
				});
				const redirectQuery = safeRedirect(route.query.redirect);
				const isAdmin = ADMIN_ROLE_NAMES.includes(store.user?.role ?? "");
				const isMerchant = store.user?.role === "store";
				const defaultPath = isAdmin ? "/admin" : isMerchant ? "/account/store" : "/";
				await router.push(redirectQuery ?? defaultPath);
			} catch (error) {
				const mapped = auth.toError(error);
				Object.assign(fields, mapped.details);
				alert.value = mapped.message;
			} finally {
				submitting.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "auth-page" }, _attrs))} data-v-06a8f4df><div class="auth-brand-panel d-none d-md-flex" data-v-06a8f4df><div class="auth-brand-inner" data-aos="fade-right" data-aos-duration="900" data-v-06a8f4df><div class="auth-brand-logo mb-8" data-v-06a8f4df>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-hexagon-multiple",
				size: "48",
				class: "auth-brand-icon mb-3"
			}, null, _parent));
			_push(`<div class="auth-brand-name" data-v-06a8f4df>شبكني</div><div class="auth-brand-latin" data-v-06a8f4df>SHBKNY</div></div><h2 class="auth-brand-headline mb-4" data-v-06a8f4df>تسوّق براحة بال</h2><p class="auth-brand-sub mb-10" data-v-06a8f4df> كل ما تحتاجه من متاجر موثوقة في مكان واحد — وصل، ادفع بأمان، قيّم تجربتك. </p><div class="auth-trust-list" data-v-06a8f4df><!--[-->`);
			ssrRenderList(trustItems, (item) => {
				_push(`<div class="auth-trust-item" data-v-06a8f4df><div class="auth-trust-icon" data-v-06a8f4df>`);
				_push(ssrRenderComponent(VIcon, {
					icon: item.icon,
					size: "18"
				}, null, _parent));
				_push(`</div><span data-v-06a8f4df>${ssrInterpolate(item.text)}</span></div>`);
			});
			_push(`<!--]--></div></div><div class="auth-orb auth-orb-1" data-v-06a8f4df></div><div class="auth-orb auth-orb-2" data-v-06a8f4df></div></div><div class="auth-form-panel" data-v-06a8f4df><div class="auth-form-inner" data-aos="fade-left" data-aos-duration="900" data-v-06a8f4df><div class="d-flex d-md-none align-center ga-2 mb-8" data-v-06a8f4df>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-hexagon-multiple",
				size: "28",
				color: "primary"
			}, null, _parent));
			_push(`<span class="text-h6 font-weight-bold text-primary" data-v-06a8f4df>شبكني</span></div><div class="auth-form-header mb-8" data-v-06a8f4df><h1 class="auth-form-title" data-v-06a8f4df>مرحبًا بعودتك 👋</h1><p class="auth-form-subtitle" data-v-06a8f4df>سجّل دخولك للمتابعة إلى حسابك</p></div>`);
			if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
				"model-value": !!unref(alert),
				type: "error",
				title: "تعذّر تسجيل الدخول",
				text: unref(alert),
				class: "mb-5",
				dismissible: "",
				"onUpdate:modelValue": ($event) => alert.value = ""
			}, null, _parent));
			else _push(`<!---->`);
			_push(ssrRenderComponent(VForm, { onSubmit: submit }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="form-field-group mb-5" data-v-06a8f4df${_scopeId}>`);
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).identifier,
							"onUpdate:modelValue": ($event) => unref(form).identifier = $event,
							label: "البريد الإلكتروني أو رقم الهاتف",
							type: "text",
							"error-messages": unref(fields).identifier,
							autocomplete: "username",
							"prepend-inner-icon": "mdi-account-outline"
						}, null, _parent, _scopeId));
						_push(`</div><div class="form-field-group mb-2" data-v-06a8f4df${_scopeId}>`);
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).password,
							"onUpdate:modelValue": ($event) => unref(form).password = $event,
							label: "كلمة المرور",
							type: unref(showPassword) ? "text" : "password",
							"error-messages": unref(fields).password,
							autocomplete: "current-password",
							"prepend-inner-icon": "mdi-lock-outline",
							"append-inner-icon": unref(showPassword) ? "mdi-eye-off-outline" : "mdi-eye-outline",
							"onClick:appendInner": ($event) => showPassword.value = !unref(showPassword)
						}, null, _parent, _scopeId));
						_push(`</div><div class="d-flex justify-end mb-6" data-v-06a8f4df${_scopeId}>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: "/forgot-password",
							class: "link-muted text-body-2"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` نسيت كلمة المرور؟ `);
								else return [createTextVNode(" نسيت كلمة المرور؟ ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "دخول",
							type: "submit",
							block: "",
							loading: unref(submitting),
							disabled: unref(submitting),
							"min-height": "52",
							class: "mb-4"
						}, null, _parent, _scopeId));
					} else return [
						createVNode("div", { class: "form-field-group mb-5" }, [createVNode(_component_BaseTextField, {
							modelValue: unref(form).identifier,
							"onUpdate:modelValue": ($event) => unref(form).identifier = $event,
							label: "البريد الإلكتروني أو رقم الهاتف",
							type: "text",
							"error-messages": unref(fields).identifier,
							autocomplete: "username",
							"prepend-inner-icon": "mdi-account-outline"
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"error-messages"
						])]),
						createVNode("div", { class: "form-field-group mb-2" }, [createVNode(_component_BaseTextField, {
							modelValue: unref(form).password,
							"onUpdate:modelValue": ($event) => unref(form).password = $event,
							label: "كلمة المرور",
							type: unref(showPassword) ? "text" : "password",
							"error-messages": unref(fields).password,
							autocomplete: "current-password",
							"prepend-inner-icon": "mdi-lock-outline",
							"append-inner-icon": unref(showPassword) ? "mdi-eye-off-outline" : "mdi-eye-outline",
							"onClick:appendInner": ($event) => showPassword.value = !unref(showPassword)
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"type",
							"error-messages",
							"append-inner-icon",
							"onClick:appendInner"
						])]),
						createVNode("div", { class: "d-flex justify-end mb-6" }, [createVNode(_component_NuxtLink, {
							to: "/forgot-password",
							class: "link-muted text-body-2"
						}, {
							default: withCtx(() => [createTextVNode(" نسيت كلمة المرور؟ ")]),
							_: 1
						})]),
						createVNode(_component_BaseButton, {
							label: "دخول",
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
			_push(`<div class="auth-divider mb-4" data-v-06a8f4df><span data-v-06a8f4df>أو</span></div><div class="text-center text-body-2" data-v-06a8f4df><span class="text-slate-600" data-v-06a8f4df>ليس لديك حساب؟ </span>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: {
					path: "/register",
					query: unref(route).query.redirect ? { redirect: unref(route).query.redirect } : {}
				},
				class: "link-primary font-weight-semibold"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`أنشئ حسابًا مجانًا`);
					else return [createTextVNode("أنشئ حسابًا مجانًا")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div></div>`);
		};
	}
});
//#endregion
//#region app/pages/login.vue
var _sfc_setup = login_vue_vue_type_script_setup_true_lang_default.setup;
login_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var login_default = /*#__PURE__*/ _plugin_vue_export_helper_default(login_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-06a8f4df"]]);

export { login_default as default };
//# sourceMappingURL=login-C2v6Hc6c.mjs.map
