import { u as useHead$1, b as useRouter } from '../virtual/entry.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { u as useAuth } from './useAuth-Bhaa6zdE.mjs';
import { defineComponent, ref, reactive, computed, mergeProps, withCtx, unref, createVNode, openBlock, createBlock, Fragment, createCommentVNode, withModifiers, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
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
import './VBadge-D78xtx_J.mjs';
import './VCard-DcnrgeKe.mjs';
import './VAvatar-BATixjWT.mjs';

//#region app/pages/reset-password.vue?vue&type=script&setup=true&lang.ts
var reset_password_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "reset-password",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "كلمة مرور جديدة — شبكني" });
		const router = useRouter();
		const auth = useAuth();
		const store = useAuthStore();
		const submitting = ref(false);
		const alert = ref("");
		const fields = reactive({
			password: [],
			password_confirmation: [],
			ticket: []
		});
		const form = reactive({
			password: "",
			password_confirmation: ""
		});
		const hasTicket = computed(() => Boolean(store.pendingTicket));
		async function submit() {
			alert.value = "";
			fields.password = [];
			fields.password_confirmation = [];
			if (form.password.length < 8) {
				fields.password = ["كلمة المرور 8 أحرف على الأقل"];
				return;
			}
			if (form.password !== form.password_confirmation) {
				fields.password_confirmation = ["كلمتا المرور غير متطابقتين"];
				return;
			}
			if (!hasTicket.value) return;
			submitting.value = true;
			try {
				await store.resetPassword(store.pendingTicket, form.password, form.password_confirmation);
				await router.push("/");
			} catch (error) {
				const mapped = auth.toError(error);
				Object.assign(fields, mapped.details);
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
			const _component_BaseEmptyState = BaseEmptyState_default;
			_push(ssrRenderComponent(VContainer, mergeProps({
				"max-width": "var(--shk-container-max-width)",
				class: "py-10"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VRow, { justify: "center" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(VCol, {
								cols: "12",
								md: "6",
								lg: "5"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(_component_BaseCard, {
										class: "pa-6 pa-md-8",
										"data-aos": "fade-up",
										"data-aos-duration": "800"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (unref(hasTicket)) {
													_push(`<!--[--><div class="text-h5 font-weight-bold mb-1"${_scopeId}>كلمة مرور جديدة</div><p class="text-body-2 text-slate-600 mb-6"${_scopeId}>اختر كلمة مرور قوية جديدة لحسابك.</p>`);
													if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
														"model-value": !!unref(alert),
														type: "error",
														title: "تعذّر إعادة التعيين",
														text: unref(alert),
														class: "mb-4",
														dismissible: ""
													}, null, _parent, _scopeId));
													else _push(`<!---->`);
													_push(ssrRenderComponent(VForm, { onSubmit: submit }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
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
																	label: "تأكيد كلمة المرور",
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
																	label: "تأكيد كلمة المرور",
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
													_push(`<!--]-->`);
												} else _push(ssrRenderComponent(_component_BaseEmptyState, {
													title: "لا توجد جلسة استعادة",
													text: "تحقّق أولًا من رمز التحقق على بريدك ثم عُد إلى هنا لإعادة التعيين.",
													"action-text": "استعادة كلمة المرور",
													onAction: ($event) => unref(router).push("/forgot-password")
												}, null, _parent, _scopeId));
											} else return [unref(hasTicket) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
												createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "كلمة مرور جديدة"),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "اختر كلمة مرور قوية جديدة لحسابك."),
												unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
													key: 0,
													"model-value": !!unref(alert),
													type: "error",
													title: "تعذّر إعادة التعيين",
													text: unref(alert),
													class: "mb-4",
													dismissible: ""
												}, null, 8, ["model-value", "text"])) : createCommentVNode("", true),
												createVNode(VForm, { onSubmit: withModifiers(submit, ["prevent"]) }, {
													default: withCtx(() => [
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
															label: "تأكيد كلمة المرور",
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
											], 64)) : (openBlock(), createBlock(_component_BaseEmptyState, {
												key: 1,
												title: "لا توجد جلسة استعادة",
												text: "تحقّق أولًا من رمز التحقق على بريدك ثم عُد إلى هنا لإعادة التعيين.",
												"action-text": "استعادة كلمة المرور",
												onAction: ($event) => unref(router).push("/forgot-password")
											}, null, 8, ["onAction"]))];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(_component_BaseCard, {
										class: "pa-6 pa-md-8",
										"data-aos": "fade-up",
										"data-aos-duration": "800"
									}, {
										default: withCtx(() => [unref(hasTicket) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
											createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "كلمة مرور جديدة"),
											createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "اختر كلمة مرور قوية جديدة لحسابك."),
											unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
												key: 0,
												"model-value": !!unref(alert),
												type: "error",
												title: "تعذّر إعادة التعيين",
												text: unref(alert),
												class: "mb-4",
												dismissible: ""
											}, null, 8, ["model-value", "text"])) : createCommentVNode("", true),
											createVNode(VForm, { onSubmit: withModifiers(submit, ["prevent"]) }, {
												default: withCtx(() => [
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
														label: "تأكيد كلمة المرور",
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
										], 64)) : (openBlock(), createBlock(_component_BaseEmptyState, {
											key: 1,
											title: "لا توجد جلسة استعادة",
											text: "تحقّق أولًا من رمز التحقق على بريدك ثم عُد إلى هنا لإعادة التعيين.",
											"action-text": "استعادة كلمة المرور",
											onAction: ($event) => unref(router).push("/forgot-password")
										}, null, 8, ["onAction"]))]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(VCol, {
								cols: "12",
								md: "6",
								lg: "5"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, {
									class: "pa-6 pa-md-8",
									"data-aos": "fade-up",
									"data-aos-duration": "800"
								}, {
									default: withCtx(() => [unref(hasTicket) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
										createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "كلمة مرور جديدة"),
										createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "اختر كلمة مرور قوية جديدة لحسابك."),
										unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
											key: 0,
											"model-value": !!unref(alert),
											type: "error",
											title: "تعذّر إعادة التعيين",
											text: unref(alert),
											class: "mb-4",
											dismissible: ""
										}, null, 8, ["model-value", "text"])) : createCommentVNode("", true),
										createVNode(VForm, { onSubmit: withModifiers(submit, ["prevent"]) }, {
											default: withCtx(() => [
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
													label: "تأكيد كلمة المرور",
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
									], 64)) : (openBlock(), createBlock(_component_BaseEmptyState, {
										key: 1,
										title: "لا توجد جلسة استعادة",
										text: "تحقّق أولًا من رمز التحقق على بريدك ثم عُد إلى هنا لإعادة التعيين.",
										"action-text": "استعادة كلمة المرور",
										onAction: ($event) => unref(router).push("/forgot-password")
									}, null, 8, ["onAction"]))]),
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
							md: "6",
							lg: "5"
						}, {
							default: withCtx(() => [createVNode(_component_BaseCard, {
								class: "pa-6 pa-md-8",
								"data-aos": "fade-up",
								"data-aos-duration": "800"
							}, {
								default: withCtx(() => [unref(hasTicket) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
									createVNode("div", { class: "text-h5 font-weight-bold mb-1" }, "كلمة مرور جديدة"),
									createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "اختر كلمة مرور قوية جديدة لحسابك."),
									unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
										key: 0,
										"model-value": !!unref(alert),
										type: "error",
										title: "تعذّر إعادة التعيين",
										text: unref(alert),
										class: "mb-4",
										dismissible: ""
									}, null, 8, ["model-value", "text"])) : createCommentVNode("", true),
									createVNode(VForm, { onSubmit: withModifiers(submit, ["prevent"]) }, {
										default: withCtx(() => [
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
												label: "تأكيد كلمة المرور",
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
								], 64)) : (openBlock(), createBlock(_component_BaseEmptyState, {
									key: 1,
									title: "لا توجد جلسة استعادة",
									text: "تحقّق أولًا من رمز التحقق على بريدك ثم عُد إلى هنا لإعادة التعيين.",
									"action-text": "استعادة كلمة المرور",
									onAction: ($event) => unref(router).push("/forgot-password")
								}, null, 8, ["onAction"]))]),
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
//#region app/pages/reset-password.vue
var _sfc_setup = reset_password_vue_vue_type_script_setup_true_lang_default.setup;
reset_password_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/reset-password.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var reset_password_default = reset_password_vue_vue_type_script_setup_true_lang_default;

export { reset_password_default as default };
//# sourceMappingURL=reset-password-BN-nNX7N.mjs.map
