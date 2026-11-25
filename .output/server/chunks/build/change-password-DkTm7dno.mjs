import { u as useHead$1 } from '../virtual/entry.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { u as useAuth } from './useAuth-Bhaa6zdE.mjs';
import { defineComponent, ref, reactive, withCtx, createTextVNode, unref, createVNode, openBlock, createBlock, createCommentVNode, withModifiers, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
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
import './VCard-DcnrgeKe.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';

//#region app/pages/account/change-password.vue?vue&type=script&setup=true&lang.ts
var change_password_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "change-password",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "تغيير كلمة المرور — شبكني" });
		const auth = useAuth();
		const store = useAuthStore();
		const submitting = ref(false);
		const alert = ref("");
		const alertType = ref("error");
		const fields = reactive({
			current_password: [],
			password: [],
			password_confirmation: []
		});
		const form = reactive({
			current_password: "",
			password: "",
			password_confirmation: ""
		});
		async function submit() {
			alert.value = "";
			Object.keys(fields).forEach((key) => fields[key] = []);
			if (!form.current_password) {
				fields.current_password = ["أدخل كلمة المرور الحالية"];
				return;
			}
			if (form.password.length < 8) {
				fields.password = ["كلمة المرور 8 أحرف على الأقل"];
				return;
			}
			if (form.password !== form.password_confirmation) {
				fields.password_confirmation = ["كلمتا المرور غير متطابقتين"];
				return;
			}
			submitting.value = true;
			try {
				await store.changePassword(form.current_password, form.password, form.password_confirmation);
				form.current_password = "";
				form.password = "";
				form.password_confirmation = "";
				alertType.value = "success";
				alert.value = "تغيّرت كلمة المرور بنجاح.";
			} catch (error) {
				const mapped = auth.toError(error);
				Object.assign(fields, mapped.details);
				alertType.value = "error";
				alert.value = mapped.message;
			} finally {
				submitting.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-f9a54e09>`);
			_push(ssrRenderComponent(_component_BaseCard, {
				class: "pa-6 pa-md-8",
				"data-aos": "fade-up",
				"data-aos-duration": "800"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="d-flex align-center ga-3 mb-1" data-v-f9a54e09${_scopeId}><div class="shk-section-icon" data-v-f9a54e09${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, { size: "20" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-form-textbox-password`);
								else return [createTextVNode("mdi-form-textbox-password")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div><div class="text-h6 font-weight-bold mb-0" data-v-f9a54e09${_scopeId}>تغيير كلمة المرور</div></div><p class="text-body-2 text-slate-600 mb-6" data-v-f9a54e09${_scopeId}>سيُسجَّل خروجك من باقي الأجهزة ويبقى هذا الجهاز فقط.</p>`);
						if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
							"model-value": !!unref(alert),
							type: unref(alertType),
							title: unref(alertType) === "success" ? "تم التغيير" : "تعذّر التغيير",
							text: unref(alert),
							class: "mb-4",
							dismissible: "",
							"onUpdate:modelValue": ($event) => alert.value = ""
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(ssrRenderComponent(VForm, { onSubmit: submit }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(_component_BaseTextField, {
										modelValue: unref(form).current_password,
										"onUpdate:modelValue": ($event) => unref(form).current_password = $event,
										label: "كلمة المرور الحالية",
										type: "password",
										"error-messages": unref(fields).current_password,
										autocomplete: "current-password",
										class: "mb-4"
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(_component_BaseTextField, {
										modelValue: unref(form).password,
										"onUpdate:modelValue": ($event) => unref(form).password = $event,
										label: "كلمة المرور الجديدة",
										type: "password",
										"error-messages": unref(fields).password,
										autocomplete: "new-password",
										class: "mb-4"
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(_component_BaseTextField, {
										modelValue: unref(form).password_confirmation,
										"onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
										label: "تأكيد كلمة المرور الجديدة",
										type: "password",
										"error-messages": unref(fields).password_confirmation,
										autocomplete: "new-password",
										class: "mb-6"
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(_component_BaseButton, {
										label: "حفظ كلمة المرور",
										type: "submit",
										block: "",
										loading: unref(submitting),
										disabled: unref(submitting),
										"min-height": "48"
									}, null, _parent, _scopeId));
								} else return [
									createVNode(_component_BaseTextField, {
										modelValue: unref(form).current_password,
										"onUpdate:modelValue": ($event) => unref(form).current_password = $event,
										label: "كلمة المرور الحالية",
										type: "password",
										"error-messages": unref(fields).current_password,
										autocomplete: "current-password",
										class: "mb-4"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									]),
									createVNode(_component_BaseTextField, {
										modelValue: unref(form).password,
										"onUpdate:modelValue": ($event) => unref(form).password = $event,
										label: "كلمة المرور الجديدة",
										type: "password",
										"error-messages": unref(fields).password,
										autocomplete: "new-password",
										class: "mb-4"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									]),
									createVNode(_component_BaseTextField, {
										modelValue: unref(form).password_confirmation,
										"onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
										label: "تأكيد كلمة المرور الجديدة",
										type: "password",
										"error-messages": unref(fields).password_confirmation,
										autocomplete: "new-password",
										class: "mb-6"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									]),
									createVNode(_component_BaseButton, {
										label: "حفظ كلمة المرور",
										type: "submit",
										block: "",
										loading: unref(submitting),
										disabled: unref(submitting),
										"min-height": "48"
									}, null, 8, ["loading", "disabled"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode("div", { class: "d-flex align-center ga-3 mb-1" }, [createVNode("div", { class: "shk-section-icon" }, [createVNode(VIcon, { size: "20" }, {
							default: withCtx(() => [createTextVNode("mdi-form-textbox-password")]),
							_: 1
						})]), createVNode("div", { class: "text-h6 font-weight-bold mb-0" }, "تغيير كلمة المرور")]),
						createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "سيُسجَّل خروجك من باقي الأجهزة ويبقى هذا الجهاز فقط."),
						unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
							key: 0,
							"model-value": !!unref(alert),
							type: unref(alertType),
							title: unref(alertType) === "success" ? "تم التغيير" : "تعذّر التغيير",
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
						createVNode(VForm, { onSubmit: withModifiers(submit, ["prevent"]) }, {
							default: withCtx(() => [
								createVNode(_component_BaseTextField, {
									modelValue: unref(form).current_password,
									"onUpdate:modelValue": ($event) => unref(form).current_password = $event,
									label: "كلمة المرور الحالية",
									type: "password",
									"error-messages": unref(fields).current_password,
									autocomplete: "current-password",
									class: "mb-4"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								]),
								createVNode(_component_BaseTextField, {
									modelValue: unref(form).password,
									"onUpdate:modelValue": ($event) => unref(form).password = $event,
									label: "كلمة المرور الجديدة",
									type: "password",
									"error-messages": unref(fields).password,
									autocomplete: "new-password",
									class: "mb-4"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								]),
								createVNode(_component_BaseTextField, {
									modelValue: unref(form).password_confirmation,
									"onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
									label: "تأكيد كلمة المرور الجديدة",
									type: "password",
									"error-messages": unref(fields).password_confirmation,
									autocomplete: "new-password",
									class: "mb-6"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								]),
								createVNode(_component_BaseButton, {
									label: "حفظ كلمة المرور",
									type: "submit",
									block: "",
									loading: unref(submitting),
									disabled: unref(submitting),
									"min-height": "48"
								}, null, 8, ["loading", "disabled"])
							]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/change-password.vue
var _sfc_setup = change_password_vue_vue_type_script_setup_true_lang_default.setup;
change_password_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/change-password.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var change_password_default = /*#__PURE__*/ _plugin_vue_export_helper_default(change_password_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f9a54e09"]]);

export { change_password_default as default };
//# sourceMappingURL=change-password-DkTm7dno.mjs.map
