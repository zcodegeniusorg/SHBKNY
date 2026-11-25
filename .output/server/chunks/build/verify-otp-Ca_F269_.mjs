import { u as useHead$1, b as useRouter, a as useRoute } from '../virtual/entry.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { u as useAuth } from './useAuth-Bhaa6zdE.mjs';
import { s as setInterval } from './interval-CHhETa5I.mjs';
import { defineComponent, ref, reactive, computed, mergeProps, withCtx, unref, isRef, createVNode, openBlock, createBlock, Fragment, createTextVNode, toDisplayString, createCommentVNode, withModifiers, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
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
import './dimensions-BH5nq_OX.mjs';
import './density-DwNrJ-q5.mjs';
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './transitions-B-gL5Oud.mjs';
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VCard-DcnrgeKe.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSelect-u-UCs2f0.mjs';
import './VList-Cl9exoxr.mjs';
import './VDivider-BADHi5Jd.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VChip-8qkSIbgE.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/pages/verify-otp.vue?vue&type=script&setup=true&lang.ts
var otpLength = 6;
var verify_otp_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "verify-otp",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "تحقق من الرمز — شبكني" });
		const router = useRouter();
		const route = useRoute();
		const auth = useAuth();
		const store = useAuthStore();
		const sending = ref(false);
		const submitting = ref(false);
		const alert = ref("");
		const alertType = ref("error");
		const resendCountdown = ref(0);
		const code = ref("");
		const fields = reactive({
			code: [],
			purpose: [],
			contact: []
		});
		const configured = computed(() => Boolean(store.pendingContact && store.pendingPurpose));
		const contact = computed(() => store.pendingContact ?? "");
		const purpose = computed(() => store.pendingPurpose ?? (typeof route.query.purpose === "string" ? route.query.purpose : null));
		const pickPurpose = ref("register");
		const pickContact = ref("");
		const purposeOptions = [
			{
				label: "تسجيل حساب",
				value: "register"
			},
			{
				label: "تسجيل دخول",
				value: "login"
			},
			{
				label: "استعادة كلمة المرور",
				value: "forgot_password"
			}
		];
		async function submit() {
			if (!purpose.value || !contact.value) return;
			alert.value = "";
			fields.code = [];
			if (code.value.length !== otpLength) {
				fields.code = [`أدخل رمز التحقق (${otpLength} أرقام)`];
				return;
			}
			submitting.value = true;
			try {
				if ((await store.verifyOtp({
					purpose: purpose.value,
					contact: contact.value,
					code: code.value
				})).mode === "forgot_password") await router.push("/reset-password");
				else {
					alertType.value = "success";
					alert.value = "تم التحقق بنجاح.";
					const defaultPath = store.user?.role === "store" ? "/account/store" : "/";
					await router.push(defaultPath);
				}
			} catch (error) {
				const mapped = auth.toError(error);
				Object.assign(fields, mapped.details);
				alertType.value = "error";
				alert.value = mapped.message;
			} finally {
				submitting.value = false;
			}
		}
		async function prepare() {
			alert.value = "";
			fields.purpose = [];
			fields.contact = [];
			if (!pickPurpose.value || !pickContact.value.trim()) {
				if (!pickPurpose.value) fields.purpose = ["حدِّد الغرض"];
				if (!pickContact.value.trim()) fields.contact = ["حدِّد جهة التحقق"];
				return;
			}
			await resend(pickPurpose.value, pickContact.value.trim());
		}
		async function resend(overridePurpose, overrideContact) {
			const targetPurpose = overridePurpose ?? purpose.value;
			const targetContact = overrideContact ?? contact.value;
			if (!targetPurpose || !targetContact) return;
			sending.value = true;
			alert.value = "";
			try {
				const otp = await store.resendOtp({
					purpose: targetPurpose,
					contact: targetContact
				});
				resendCountdown.value = otp.expires_in;
				alertType.value = "info";
				alert.value = `أُرسل رمز جديد صالح لـ ${Math.ceil(otp.expires_in / 60)} دقائق.`;
				startCountdown();
			} catch (error) {
				const mapped = auth.toError(error);
				Object.assign(fields, mapped.details);
				if (mapped.code === "rate_limited" && mapped.details.retry_after) {
					resendCountdown.value = Number(mapped.details.retry_after[0]);
					startCountdown();
				}
				alertType.value = "error";
				alert.value = mapped.message;
			} finally {
				sending.value = false;
			}
		}
		let timer = null;
		function startCountdown() {
			if (timer) clearInterval(timer);
			timer = setInterval();
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSelect = BaseSelect_default;
			_push(ssrRenderComponent(VContainer, mergeProps({
				"max-width": "var(--shk-container-max-width)",
				class: "py-10"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VRow, { justify: "center" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(VCol, {
								cols: "12",
								sm: "8",
								md: "6",
								lg: "5"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(_component_BaseCard, {
										class: "pa-6 pa-md-8 shadow-2",
										style: {
											"background": "var(--shk-color-surface-soft)",
											"border": "1px solid var(--shk-color-gray-200)"
										},
										"data-aos": "fade-up",
										"data-aos-duration": "800"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (unref(configured)) {
													_push(`<!--[--><div class="text-h5 font-weight-bold mb-1"${_scopeId}>تحقّق من رمز التحقق</div><p class="text-body-2 text-slate-600 mb-6"${_scopeId}> أرسلنا رمزًا من ${ssrInterpolate(otpLength)} أرقام إلى <span class="font-weight-semibold"${_scopeId}>${ssrInterpolate(unref(contact))}</span> — أدخله بالأسفل. </p>`);
													if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
														"model-value": !!unref(alert),
														type: unref(alertType),
														title: unref(alertType) === "error" ? "تعذّر التحقق" : "تم",
														text: unref(alert),
														class: "mb-4",
														dismissible: ""
													}, null, _parent, _scopeId));
													else _push(`<!---->`);
													if (unref(resendCountdown) > 0) _push(ssrRenderComponent(_component_BaseAlert, {
														"model-value": true,
														type: "info",
														text: "يمكنك طلب رمز جديد بعد انتهاء المهلة.",
														class: "mb-4"
													}, null, _parent, _scopeId));
													else _push(`<!---->`);
													_push(ssrRenderComponent(VForm, { onSubmit: submit }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(_component_BaseTextField, {
																	modelValue: unref(code),
																	"onUpdate:modelValue": ($event) => isRef(code) ? code.value = $event : null,
																	label: "رمز التحقق",
																	inputmode: "numeric",
																	dir: "ltr",
																	"error-messages": unref(fields).code,
																	maxlength: otpLength,
																	autocomplete: "one-time-code",
																	class: "mb-6"
																}, null, _parent, _scopeId));
																_push(ssrRenderComponent(_component_BaseButton, {
																	label: "تحقّق وتابع",
																	type: "submit",
																	block: "",
																	loading: unref(submitting),
																	disabled: unref(submitting),
																	"min-height": "48"
																}, null, _parent, _scopeId));
															} else return [createVNode(_component_BaseTextField, {
																modelValue: unref(code),
																"onUpdate:modelValue": ($event) => isRef(code) ? code.value = $event : null,
																label: "رمز التحقق",
																inputmode: "numeric",
																dir: "ltr",
																"error-messages": unref(fields).code,
																maxlength: otpLength,
																autocomplete: "one-time-code",
																class: "mb-6"
															}, null, 8, [
																"modelValue",
																"onUpdate:modelValue",
																"error-messages"
															]), createVNode(_component_BaseButton, {
																label: "تحقّق وتابع",
																type: "submit",
																block: "",
																loading: unref(submitting),
																disabled: unref(submitting),
																"min-height": "48"
															}, null, 8, ["loading", "disabled"])];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`<div class="d-flex flex-wrap align-center justify-space-between ga-2 mt-6 text-body-2"${_scopeId}><span class="text-slate-600"${_scopeId}>لم يصلك الرمز؟</span>`);
													_push(ssrRenderComponent(_component_BaseButton, {
														label: "إعادة الإرسال",
														variant: "link",
														disabled: unref(resendCountdown) > 0 || unref(sending),
														"min-height": "32",
														onClick: resend
													}, null, _parent, _scopeId));
													_push(`</div><!--]-->`);
												} else {
													_push(`<!--[--><div class="text-h5 font-weight-bold mb-1"${_scopeId}>رمز التحقق</div><p class="text-body-2 text-slate-600 mb-6"${_scopeId}>حدِّد جهة التحقق لاستلام الرمز.</p>`);
													if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
														"model-value": !!unref(alert),
														type: "error",
														title: "تعذّر التحقق",
														text: unref(alert),
														class: "mb-4",
														dismissible: ""
													}, null, _parent, _scopeId));
													else _push(`<!---->`);
													_push(ssrRenderComponent(VForm, { onSubmit: prepare }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(_component_BaseSelect, {
																	modelValue: unref(pickPurpose),
																	"onUpdate:modelValue": ($event) => isRef(pickPurpose) ? pickPurpose.value = $event : null,
																	label: "الغرض",
																	items: purposeOptions,
																	"item-title": "label",
																	"item-value": "value",
																	"error-messages": unref(fields).purpose,
																	class: "mb-4"
																}, null, _parent, _scopeId));
																_push(ssrRenderComponent(_component_BaseTextField, {
																	modelValue: unref(pickContact),
																	"onUpdate:modelValue": ($event) => isRef(pickContact) ? pickContact.value = $event : null,
																	label: "البريد الإلكتروني أو رقم الهاتف",
																	type: "text",
																	dir: "ltr",
																	"error-messages": unref(fields).contact,
																	class: "mb-6"
																}, null, _parent, _scopeId));
																_push(ssrRenderComponent(_component_BaseButton, {
																	label: "إرسال الرمز",
																	type: "submit",
																	block: "",
																	loading: unref(sending),
																	disabled: unref(sending),
																	"min-height": "48"
																}, null, _parent, _scopeId));
															} else return [
																createVNode(_component_BaseSelect, {
																	modelValue: unref(pickPurpose),
																	"onUpdate:modelValue": ($event) => isRef(pickPurpose) ? pickPurpose.value = $event : null,
																	label: "الغرض",
																	items: purposeOptions,
																	"item-title": "label",
																	"item-value": "value",
																	"error-messages": unref(fields).purpose,
																	class: "mb-4"
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"error-messages"
																]),
																createVNode(_component_BaseTextField, {
																	modelValue: unref(pickContact),
																	"onUpdate:modelValue": ($event) => isRef(pickContact) ? pickContact.value = $event : null,
																	label: "البريد الإلكتروني أو رقم الهاتف",
																	type: "text",
																	dir: "ltr",
																	"error-messages": unref(fields).contact,
																	class: "mb-6"
																}, null, 8, [
																	"modelValue",
																	"onUpdate:modelValue",
																	"error-messages"
																]),
																createVNode(_component_BaseButton, {
																	label: "إرسال الرمز",
																	type: "submit",
																	block: "",
																	loading: unref(sending),
																	disabled: unref(sending),
																	"min-height": "48"
																}, null, 8, ["loading", "disabled"])
															];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`<!--]-->`);
												}
											} else return [unref(configured) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
												createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "تحقّق من رمز التحقق"),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, [
													createTextVNode(" أرسلنا رمزًا من " + toDisplayString(otpLength) + " أرقام إلى "),
													createVNode("span", { class: "font-weight-semibold" }, toDisplayString(unref(contact)), 1),
													createTextVNode(" — أدخله بالأسفل. ")
												]),
												unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
													key: 0,
													"model-value": !!unref(alert),
													type: unref(alertType),
													title: unref(alertType) === "error" ? "تعذّر التحقق" : "تم",
													text: unref(alert),
													class: "mb-4",
													dismissible: ""
												}, null, 8, [
													"model-value",
													"type",
													"title",
													"text"
												])) : createCommentVNode("", true),
												unref(resendCountdown) > 0 ? (openBlock(), createBlock(_component_BaseAlert, {
													key: 1,
													"model-value": true,
													type: "info",
													text: "يمكنك طلب رمز جديد بعد انتهاء المهلة.",
													class: "mb-4"
												})) : createCommentVNode("", true),
												createVNode(VForm, { onSubmit: withModifiers(submit, ["prevent"]) }, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: unref(code),
														"onUpdate:modelValue": ($event) => isRef(code) ? code.value = $event : null,
														label: "رمز التحقق",
														inputmode: "numeric",
														dir: "ltr",
														"error-messages": unref(fields).code,
														maxlength: otpLength,
														autocomplete: "one-time-code",
														class: "mb-6"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													]), createVNode(_component_BaseButton, {
														label: "تحقّق وتابع",
														type: "submit",
														block: "",
														loading: unref(submitting),
														disabled: unref(submitting),
														"min-height": "48"
													}, null, 8, ["loading", "disabled"])]),
													_: 1
												}),
												createVNode("div", { class: "d-flex flex-wrap align-center justify-space-between ga-2 mt-6 text-body-2" }, [createVNode("span", { class: "text-slate-600" }, "لم يصلك الرمز؟"), createVNode(_component_BaseButton, {
													label: "إعادة الإرسال",
													variant: "link",
													disabled: unref(resendCountdown) > 0 || unref(sending),
													"min-height": "32",
													onClick: resend
												}, null, 8, ["disabled"])])
											], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
												createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "رمز التحقق"),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "حدِّد جهة التحقق لاستلام الرمز."),
												unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
													key: 0,
													"model-value": !!unref(alert),
													type: "error",
													title: "تعذّر التحقق",
													text: unref(alert),
													class: "mb-4",
													dismissible: ""
												}, null, 8, ["model-value", "text"])) : createCommentVNode("", true),
												createVNode(VForm, { onSubmit: withModifiers(prepare, ["prevent"]) }, {
													default: withCtx(() => [
														createVNode(_component_BaseSelect, {
															modelValue: unref(pickPurpose),
															"onUpdate:modelValue": ($event) => isRef(pickPurpose) ? pickPurpose.value = $event : null,
															label: "الغرض",
															items: purposeOptions,
															"item-title": "label",
															"item-value": "value",
															"error-messages": unref(fields).purpose,
															class: "mb-4"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														]),
														createVNode(_component_BaseTextField, {
															modelValue: unref(pickContact),
															"onUpdate:modelValue": ($event) => isRef(pickContact) ? pickContact.value = $event : null,
															label: "البريد الإلكتروني أو رقم الهاتف",
															type: "text",
															dir: "ltr",
															"error-messages": unref(fields).contact,
															class: "mb-6"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														]),
														createVNode(_component_BaseButton, {
															label: "إرسال الرمز",
															type: "submit",
															block: "",
															loading: unref(sending),
															disabled: unref(sending),
															"min-height": "48"
														}, null, 8, ["loading", "disabled"])
													]),
													_: 1
												})
											], 64))];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(_component_BaseCard, {
										class: "pa-6 pa-md-8 shadow-2",
										style: {
											"background": "var(--shk-color-surface-soft)",
											"border": "1px solid var(--shk-color-gray-200)"
										},
										"data-aos": "fade-up",
										"data-aos-duration": "800"
									}, {
										default: withCtx(() => [unref(configured) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
											createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "تحقّق من رمز التحقق"),
											createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, [
												createTextVNode(" أرسلنا رمزًا من " + toDisplayString(otpLength) + " أرقام إلى "),
												createVNode("span", { class: "font-weight-semibold" }, toDisplayString(unref(contact)), 1),
												createTextVNode(" — أدخله بالأسفل. ")
											]),
											unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
												key: 0,
												"model-value": !!unref(alert),
												type: unref(alertType),
												title: unref(alertType) === "error" ? "تعذّر التحقق" : "تم",
												text: unref(alert),
												class: "mb-4",
												dismissible: ""
											}, null, 8, [
												"model-value",
												"type",
												"title",
												"text"
											])) : createCommentVNode("", true),
											unref(resendCountdown) > 0 ? (openBlock(), createBlock(_component_BaseAlert, {
												key: 1,
												"model-value": true,
												type: "info",
												text: "يمكنك طلب رمز جديد بعد انتهاء المهلة.",
												class: "mb-4"
											})) : createCommentVNode("", true),
											createVNode(VForm, { onSubmit: withModifiers(submit, ["prevent"]) }, {
												default: withCtx(() => [createVNode(_component_BaseTextField, {
													modelValue: unref(code),
													"onUpdate:modelValue": ($event) => isRef(code) ? code.value = $event : null,
													label: "رمز التحقق",
													inputmode: "numeric",
													dir: "ltr",
													"error-messages": unref(fields).code,
													maxlength: otpLength,
													autocomplete: "one-time-code",
													class: "mb-6"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												]), createVNode(_component_BaseButton, {
													label: "تحقّق وتابع",
													type: "submit",
													block: "",
													loading: unref(submitting),
													disabled: unref(submitting),
													"min-height": "48"
												}, null, 8, ["loading", "disabled"])]),
												_: 1
											}),
											createVNode("div", { class: "d-flex flex-wrap align-center justify-space-between ga-2 mt-6 text-body-2" }, [createVNode("span", { class: "text-slate-600" }, "لم يصلك الرمز؟"), createVNode(_component_BaseButton, {
												label: "إعادة الإرسال",
												variant: "link",
												disabled: unref(resendCountdown) > 0 || unref(sending),
												"min-height": "32",
												onClick: resend
											}, null, 8, ["disabled"])])
										], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
											createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "رمز التحقق"),
											createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "حدِّد جهة التحقق لاستلام الرمز."),
											unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
												key: 0,
												"model-value": !!unref(alert),
												type: "error",
												title: "تعذّر التحقق",
												text: unref(alert),
												class: "mb-4",
												dismissible: ""
											}, null, 8, ["model-value", "text"])) : createCommentVNode("", true),
											createVNode(VForm, { onSubmit: withModifiers(prepare, ["prevent"]) }, {
												default: withCtx(() => [
													createVNode(_component_BaseSelect, {
														modelValue: unref(pickPurpose),
														"onUpdate:modelValue": ($event) => isRef(pickPurpose) ? pickPurpose.value = $event : null,
														label: "الغرض",
														items: purposeOptions,
														"item-title": "label",
														"item-value": "value",
														"error-messages": unref(fields).purpose,
														class: "mb-4"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													]),
													createVNode(_component_BaseTextField, {
														modelValue: unref(pickContact),
														"onUpdate:modelValue": ($event) => isRef(pickContact) ? pickContact.value = $event : null,
														label: "البريد الإلكتروني أو رقم الهاتف",
														type: "text",
														dir: "ltr",
														"error-messages": unref(fields).contact,
														class: "mb-6"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													]),
													createVNode(_component_BaseButton, {
														label: "إرسال الرمز",
														type: "submit",
														block: "",
														loading: unref(sending),
														disabled: unref(sending),
														"min-height": "48"
													}, null, 8, ["loading", "disabled"])
												]),
												_: 1
											})
										], 64))]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(VCol, {
								cols: "12",
								sm: "8",
								md: "6",
								lg: "5"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, {
									class: "pa-6 pa-md-8 shadow-2",
									style: {
										"background": "var(--shk-color-surface-soft)",
										"border": "1px solid var(--shk-color-gray-200)"
									},
									"data-aos": "fade-up",
									"data-aos-duration": "800"
								}, {
									default: withCtx(() => [unref(configured) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
										createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "تحقّق من رمز التحقق"),
										createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, [
											createTextVNode(" أرسلنا رمزًا من " + toDisplayString(otpLength) + " أرقام إلى "),
											createVNode("span", { class: "font-weight-semibold" }, toDisplayString(unref(contact)), 1),
											createTextVNode(" — أدخله بالأسفل. ")
										]),
										unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
											key: 0,
											"model-value": !!unref(alert),
											type: unref(alertType),
											title: unref(alertType) === "error" ? "تعذّر التحقق" : "تم",
											text: unref(alert),
											class: "mb-4",
											dismissible: ""
										}, null, 8, [
											"model-value",
											"type",
											"title",
											"text"
										])) : createCommentVNode("", true),
										unref(resendCountdown) > 0 ? (openBlock(), createBlock(_component_BaseAlert, {
											key: 1,
											"model-value": true,
											type: "info",
											text: "يمكنك طلب رمز جديد بعد انتهاء المهلة.",
											class: "mb-4"
										})) : createCommentVNode("", true),
										createVNode(VForm, { onSubmit: withModifiers(submit, ["prevent"]) }, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: unref(code),
												"onUpdate:modelValue": ($event) => isRef(code) ? code.value = $event : null,
												label: "رمز التحقق",
												inputmode: "numeric",
												dir: "ltr",
												"error-messages": unref(fields).code,
												maxlength: otpLength,
												autocomplete: "one-time-code",
												class: "mb-6"
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											]), createVNode(_component_BaseButton, {
												label: "تحقّق وتابع",
												type: "submit",
												block: "",
												loading: unref(submitting),
												disabled: unref(submitting),
												"min-height": "48"
											}, null, 8, ["loading", "disabled"])]),
											_: 1
										}),
										createVNode("div", { class: "d-flex flex-wrap align-center justify-space-between ga-2 mt-6 text-body-2" }, [createVNode("span", { class: "text-slate-600" }, "لم يصلك الرمز؟"), createVNode(_component_BaseButton, {
											label: "إعادة الإرسال",
											variant: "link",
											disabled: unref(resendCountdown) > 0 || unref(sending),
											"min-height": "32",
											onClick: resend
										}, null, 8, ["disabled"])])
									], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
										createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "رمز التحقق"),
										createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "حدِّد جهة التحقق لاستلام الرمز."),
										unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
											key: 0,
											"model-value": !!unref(alert),
											type: "error",
											title: "تعذّر التحقق",
											text: unref(alert),
											class: "mb-4",
											dismissible: ""
										}, null, 8, ["model-value", "text"])) : createCommentVNode("", true),
										createVNode(VForm, { onSubmit: withModifiers(prepare, ["prevent"]) }, {
											default: withCtx(() => [
												createVNode(_component_BaseSelect, {
													modelValue: unref(pickPurpose),
													"onUpdate:modelValue": ($event) => isRef(pickPurpose) ? pickPurpose.value = $event : null,
													label: "الغرض",
													items: purposeOptions,
													"item-title": "label",
													"item-value": "value",
													"error-messages": unref(fields).purpose,
													class: "mb-4"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												]),
												createVNode(_component_BaseTextField, {
													modelValue: unref(pickContact),
													"onUpdate:modelValue": ($event) => isRef(pickContact) ? pickContact.value = $event : null,
													label: "البريد الإلكتروني أو رقم الهاتف",
													type: "text",
													dir: "ltr",
													"error-messages": unref(fields).contact,
													class: "mb-6"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												]),
												createVNode(_component_BaseButton, {
													label: "إرسال الرمز",
													type: "submit",
													block: "",
													loading: unref(sending),
													disabled: unref(sending),
													"min-height": "48"
												}, null, 8, ["loading", "disabled"])
											]),
											_: 1
										})
									], 64))]),
									_: 1
								})]),
								_: 1
							})];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VRow, { justify: "center" }, {
						default: withCtx(() => [createVNode(VCol, {
							cols: "12",
							sm: "8",
							md: "6",
							lg: "5"
						}, {
							default: withCtx(() => [createVNode(_component_BaseCard, {
								class: "pa-6 pa-md-8 shadow-2",
								style: {
									"background": "var(--shk-color-surface-soft)",
									"border": "1px solid var(--shk-color-gray-200)"
								},
								"data-aos": "fade-up",
								"data-aos-duration": "800"
							}, {
								default: withCtx(() => [unref(configured) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
									createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "تحقّق من رمز التحقق"),
									createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, [
										createTextVNode(" أرسلنا رمزًا من " + toDisplayString(otpLength) + " أرقام إلى "),
										createVNode("span", { class: "font-weight-semibold" }, toDisplayString(unref(contact)), 1),
										createTextVNode(" — أدخله بالأسفل. ")
									]),
									unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
										key: 0,
										"model-value": !!unref(alert),
										type: unref(alertType),
										title: unref(alertType) === "error" ? "تعذّر التحقق" : "تم",
										text: unref(alert),
										class: "mb-4",
										dismissible: ""
									}, null, 8, [
										"model-value",
										"type",
										"title",
										"text"
									])) : createCommentVNode("", true),
									unref(resendCountdown) > 0 ? (openBlock(), createBlock(_component_BaseAlert, {
										key: 1,
										"model-value": true,
										type: "info",
										text: "يمكنك طلب رمز جديد بعد انتهاء المهلة.",
										class: "mb-4"
									})) : createCommentVNode("", true),
									createVNode(VForm, { onSubmit: withModifiers(submit, ["prevent"]) }, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(code),
											"onUpdate:modelValue": ($event) => isRef(code) ? code.value = $event : null,
											label: "رمز التحقق",
											inputmode: "numeric",
											dir: "ltr",
											"error-messages": unref(fields).code,
											maxlength: otpLength,
											autocomplete: "one-time-code",
											class: "mb-6"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										]), createVNode(_component_BaseButton, {
											label: "تحقّق وتابع",
											type: "submit",
											block: "",
											loading: unref(submitting),
											disabled: unref(submitting),
											"min-height": "48"
										}, null, 8, ["loading", "disabled"])]),
										_: 1
									}),
									createVNode("div", { class: "d-flex flex-wrap align-center justify-space-between ga-2 mt-6 text-body-2" }, [createVNode("span", { class: "text-slate-600" }, "لم يصلك الرمز؟"), createVNode(_component_BaseButton, {
										label: "إعادة الإرسال",
										variant: "link",
										disabled: unref(resendCountdown) > 0 || unref(sending),
										"min-height": "32",
										onClick: resend
									}, null, 8, ["disabled"])])
								], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
									createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "رمز التحقق"),
									createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "حدِّد جهة التحقق لاستلام الرمز."),
									unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
										key: 0,
										"model-value": !!unref(alert),
										type: "error",
										title: "تعذّر التحقق",
										text: unref(alert),
										class: "mb-4",
										dismissible: ""
									}, null, 8, ["model-value", "text"])) : createCommentVNode("", true),
									createVNode(VForm, { onSubmit: withModifiers(prepare, ["prevent"]) }, {
										default: withCtx(() => [
											createVNode(_component_BaseSelect, {
												modelValue: unref(pickPurpose),
												"onUpdate:modelValue": ($event) => isRef(pickPurpose) ? pickPurpose.value = $event : null,
												label: "الغرض",
												items: purposeOptions,
												"item-title": "label",
												"item-value": "value",
												"error-messages": unref(fields).purpose,
												class: "mb-4"
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											]),
											createVNode(_component_BaseTextField, {
												modelValue: unref(pickContact),
												"onUpdate:modelValue": ($event) => isRef(pickContact) ? pickContact.value = $event : null,
												label: "البريد الإلكتروني أو رقم الهاتف",
												type: "text",
												dir: "ltr",
												"error-messages": unref(fields).contact,
												class: "mb-6"
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											]),
											createVNode(_component_BaseButton, {
												label: "إرسال الرمز",
												type: "submit",
												block: "",
												loading: unref(sending),
												disabled: unref(sending),
												"min-height": "48"
											}, null, 8, ["loading", "disabled"])
										]),
										_: 1
									})
								], 64))]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/pages/verify-otp.vue
var _sfc_setup = verify_otp_vue_vue_type_script_setup_true_lang_default.setup;
verify_otp_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/verify-otp.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var verify_otp_default = verify_otp_vue_vue_type_script_setup_true_lang_default;

export { verify_otp_default as default };
//# sourceMappingURL=verify-otp-Ca_F269_.mjs.map
