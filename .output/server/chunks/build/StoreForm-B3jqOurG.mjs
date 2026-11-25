import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { c as countries } from './countries-Cfq1Dqlu.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { V as VTextarea } from './VTextarea--gOFALk3.mjs';
import { A as AvatarUploader_default } from './AvatarUploader-BBh3_c3M.mjs';
import { defineComponent, computed, ref, reactive, watch, unref, withCtx, createTextVNode, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';

//#region app/components/feature/StoreForm.vue?vue&type=script&setup=true&lang.ts
var StoreForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreForm",
	__ssrInlineRender: true,
	props: {
		initial: { default: null },
		saving: {
			type: Boolean,
			default: false
		},
		serverErrors: { default: () => ({}) }
	},
	emits: ["submit"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const isEdit = computed(() => !!props.initial);
		const steps = [
			"المعلومات الأساسية",
			"التواصل والموقع",
			"السياسات والمستندات"
		];
		const currentStep = ref(0);
		const assetUrl = useAssetUrl();
		const logoFile = ref(null);
		const logoPreview = ref(null);
		const logoRemoved = ref(false);
		const logoError = ref("");
		const logoSrc = computed(() => {
			if (logoPreview.value) return logoPreview.value;
			if (logoRemoved.value) return null;
			return props.initial?.logo_path ? assetUrl(props.initial.logo_path) : null;
		});
		function onLogoUpload(file) {
			if (logoPreview.value) URL.revokeObjectURL(logoPreview.value);
			logoFile.value = file;
			logoPreview.value = URL.createObjectURL(file);
			logoRemoved.value = false;
			logoError.value = "";
		}
		function onLogoRemove() {
			if (logoPreview.value) URL.revokeObjectURL(logoPreview.value);
			logoFile.value = null;
			logoPreview.value = null;
			logoRemoved.value = true;
			logoError.value = "";
		}
		const alert = ref("");
		const alertType = ref("error");
		const form = reactive({
			name: "",
			slug: "",
			description: "",
			contact_email: "",
			contact_phone: "",
			whatsapp: "",
			country: "",
			region: "",
			shipping_policy: "",
			return_policy: "",
			commercial_registration: ""
		});
		const fields = reactive({
			name: [],
			slug: [],
			description: [],
			contact_email: [],
			contact_phone: [],
			whatsapp: [],
			country: [],
			region: [],
			commercial_registration: []
		});
		watch(() => props.initial, (s) => {
			if (!s) return;
			form.name = s.name ?? "";
			form.slug = s.slug ?? "";
			form.description = s.description ?? "";
			form.contact_email = s.contact_email ?? "";
			form.contact_phone = s.contact_phone ?? "";
			form.whatsapp = s.whatsapp ?? "";
			form.country = s.country ?? "";
			form.region = s.region ?? "";
			form.shipping_policy = s.shipping_policy ?? "";
			form.return_policy = s.return_policy ?? "";
		}, { immediate: true });
		watch(() => props.serverErrors, (errs) => {
			Object.keys(fields).forEach((k) => fields[k] = errs[k] ?? []);
			if (errs.store) {
				alert.value = errs.store[0] ?? "حدث خطأ في المعالجة.";
				alertType.value = "error";
			}
		});
		function autoSlug() {
			if (isEdit.value) return;
			form.slug = form.name.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "").replace(/-+/g, "-").slice(0, 80);
		}
		function validateStep0() {
			fields.name = [];
			fields.slug = [];
			let valid = true;
			if (!form.name.trim()) {
				fields.name = ["أدخل اسم المتجر"];
				valid = false;
			}
			if (!form.slug.trim()) {
				fields.slug = ["أدخل رابط المتجر"];
				valid = false;
			} else if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(form.slug)) {
				fields.slug = ["الرابط يجب أن يحتوي فقط على أحرف لاتينية صغيرة وأرقام وشرطات"];
				valid = false;
			}
			return valid;
		}
		function nextStep() {
			if (currentStep.value === 0 && !validateStep0()) return;
			currentStep.value++;
		}
		function submit() {
			const payload = {
				name: form.name.trim(),
				slug: form.slug.trim(),
				description: form.description.trim() || null,
				country: form.country || null,
				region: form.region.trim() || null,
				contact_email: form.contact_email.trim() || null,
				contact_phone: form.contact_phone.trim() || null,
				whatsapp: form.whatsapp.trim() || null,
				shipping_policy: form.shipping_policy.trim() || null,
				return_policy: form.return_policy.trim() || null,
				commercial_registration: form.commercial_registration.trim() || null
			};
			if (logoFile.value) payload.logo = logoFile.value;
			else if (isEdit.value && logoRemoved.value && props.initial?.logo_path) payload.logo_remove = true;
			emit("submit", payload);
		}
		__expose({
			currentStep,
			alert,
			alertType
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseCard = BaseCard_default;
			const _component_AvatarUploader = AvatarUploader_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSelect = BaseSelect_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-e780e0bd><div class="shk-steps mb-8" data-v-e780e0bd><!--[-->`);
			ssrRenderList(steps, (step, i) => {
				_push(`<div class="${ssrRenderClass([{
					"shk-step--active": unref(currentStep) === i,
					"shk-step--done": unref(currentStep) > i
				}, "shk-step"])}" data-v-e780e0bd><div class="shk-step-circle" data-v-e780e0bd>`);
				if (unref(currentStep) > i) _push(ssrRenderComponent(VIcon, { size: "16" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`mdi-check`);
						else return [createTextVNode("mdi-check")];
					}),
					_: 2
				}, _parent));
				else _push(`<span data-v-e780e0bd>${ssrInterpolate(i + 1)}</span>`);
				_push(`</div><span class="shk-step-label" data-v-e780e0bd>${ssrInterpolate(step)}</span></div>`);
			});
			_push(`<!--]--></div>`);
			if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
				"model-value": !!unref(alert),
				type: unref(alertType),
				title: unref(alertType) === "success" ? "تمت العملية" : "حدث خطأ",
				text: unref(alert),
				class: "mb-6",
				dismissible: "",
				"onUpdate:modelValue": ($event) => alert.value = ""
			}, null, _parent));
			else _push(`<!---->`);
			if (unref(currentStep) === 0) _push(ssrRenderComponent(VForm, { onSubmit: nextStep }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6 pa-md-8 mb-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="text-h6 font-weight-bold mb-1" data-v-e780e0bd${_scopeId}>شعار المتجر</div><p class="text-body-2 text-slate-600 mb-6" data-v-e780e0bd${_scopeId}>أضف شعارًا لمتجرك ليظهر للعملاء في قائمة المتاجر وصفحة متجرك.</p>`);
									_push(ssrRenderComponent(_component_AvatarUploader, {
										src: unref(logoSrc),
										name: "شعار المتجر",
										icon: "mdi-storefront-outline",
										"error-text": unref(logoError),
										onUpload: onLogoUpload,
										onRemove: onLogoRemove
									}, null, _parent, _scopeId));
								} else return [
									createVNode("div", { class: "text-h6 font-weight-bold mb-1" }, "شعار المتجر"),
									createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "أضف شعارًا لمتجرك ليظهر للعملاء في قائمة المتاجر وصفحة متجرك."),
									createVNode(_component_AvatarUploader, {
										src: unref(logoSrc),
										name: "شعار المتجر",
										icon: "mdi-storefront-outline",
										"error-text": unref(logoError),
										onUpload: onLogoUpload,
										onRemove: onLogoRemove
									}, null, 8, ["src", "error-text"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6 pa-md-8 mb-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="text-h6 font-weight-bold mb-1" data-v-e780e0bd${_scopeId}>المعلومات الأساسية</div><p class="text-body-2 text-slate-600 mb-6" data-v-e780e0bd${_scopeId}>الاسم والرابط وصف مختصر عن متجرك.</p>`);
									_push(ssrRenderComponent(_component_BaseTextField, {
										modelValue: unref(form).name,
										"onUpdate:modelValue": ($event) => unref(form).name = $event,
										label: "اسم المتجر *",
										placeholder: "مثال: متجر الإلكترونيات",
										"error-messages": unref(fields).name,
										maxlength: "120",
										class: "mb-4",
										onInput: autoSlug
									}, null, _parent, _scopeId));
									_push(`<div class="mb-4" data-v-e780e0bd${_scopeId}>`);
									_push(ssrRenderComponent(_component_BaseTextField, {
										modelValue: unref(form).slug,
										"onUpdate:modelValue": ($event) => unref(form).slug = $event,
										label: "رابط المتجر (slug) *",
										placeholder: "my-store",
										"error-messages": unref(fields).slug,
										dir: "ltr",
										maxlength: "80",
										hint: "أحرف لاتينية صغيرة وأرقام وشرطات فقط",
										"persistent-hint": ""
									}, null, _parent, _scopeId));
									if (unref(form).slug) _push(`<div class="text-caption text-slate-500 mt-1 me-1" dir="ltr" data-v-e780e0bd${_scopeId}> shbkny.com/stores/${ssrInterpolate(unref(form).slug)}</div>`);
									else _push(`<!---->`);
									_push(`</div>`);
									_push(ssrRenderComponent(VTextarea, {
										modelValue: unref(form).description,
										"onUpdate:modelValue": ($event) => unref(form).description = $event,
										label: "وصف مختصر (اختياري)",
										placeholder: "أكتب وصفًا موجزًا عن متجرك...",
										"error-messages": unref(fields).description,
										maxlength: "500",
										rows: "3",
										variant: "outlined",
										class: "mb-2"
									}, null, _parent, _scopeId));
								} else return [
									createVNode("div", { class: "text-h6 font-weight-bold mb-1" }, "المعلومات الأساسية"),
									createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "الاسم والرابط وصف مختصر عن متجرك."),
									createVNode(_component_BaseTextField, {
										modelValue: unref(form).name,
										"onUpdate:modelValue": ($event) => unref(form).name = $event,
										label: "اسم المتجر *",
										placeholder: "مثال: متجر الإلكترونيات",
										"error-messages": unref(fields).name,
										maxlength: "120",
										class: "mb-4",
										onInput: autoSlug
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									]),
									createVNode("div", { class: "mb-4" }, [createVNode(_component_BaseTextField, {
										modelValue: unref(form).slug,
										"onUpdate:modelValue": ($event) => unref(form).slug = $event,
										label: "رابط المتجر (slug) *",
										placeholder: "my-store",
										"error-messages": unref(fields).slug,
										dir: "ltr",
										maxlength: "80",
										hint: "أحرف لاتينية صغيرة وأرقام وشرطات فقط",
										"persistent-hint": ""
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									]), unref(form).slug ? (openBlock(), createBlock("div", {
										key: 0,
										class: "text-caption text-slate-500 mt-1 me-1",
										dir: "ltr"
									}, " shbkny.com/stores/" + toDisplayString(unref(form).slug), 1)) : createCommentVNode("", true)]),
									createVNode(VTextarea, {
										modelValue: unref(form).description,
										"onUpdate:modelValue": ($event) => unref(form).description = $event,
										label: "وصف مختصر (اختياري)",
										placeholder: "أكتب وصفًا موجزًا عن متجرك...",
										"error-messages": unref(fields).description,
										maxlength: "500",
										rows: "3",
										variant: "outlined",
										class: "mb-2"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="d-flex justify-end gap-3" data-v-e780e0bd${_scopeId}>`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "التالي",
							type: "submit",
							"min-height": "44",
							"append-icon": "mdi-arrow-left"
						}, null, _parent, _scopeId));
						_push(`</div>`);
					} else return [
						createVNode(_component_BaseCard, { class: "pa-6 pa-md-8 mb-4" }, {
							default: withCtx(() => [
								createVNode("div", { class: "text-h6 font-weight-bold mb-1" }, "شعار المتجر"),
								createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "أضف شعارًا لمتجرك ليظهر للعملاء في قائمة المتاجر وصفحة متجرك."),
								createVNode(_component_AvatarUploader, {
									src: unref(logoSrc),
									name: "شعار المتجر",
									icon: "mdi-storefront-outline",
									"error-text": unref(logoError),
									onUpload: onLogoUpload,
									onRemove: onLogoRemove
								}, null, 8, ["src", "error-text"])
							]),
							_: 1
						}),
						createVNode(_component_BaseCard, { class: "pa-6 pa-md-8 mb-4" }, {
							default: withCtx(() => [
								createVNode("div", { class: "text-h6 font-weight-bold mb-1" }, "المعلومات الأساسية"),
								createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "الاسم والرابط وصف مختصر عن متجرك."),
								createVNode(_component_BaseTextField, {
									modelValue: unref(form).name,
									"onUpdate:modelValue": ($event) => unref(form).name = $event,
									label: "اسم المتجر *",
									placeholder: "مثال: متجر الإلكترونيات",
									"error-messages": unref(fields).name,
									maxlength: "120",
									class: "mb-4",
									onInput: autoSlug
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								]),
								createVNode("div", { class: "mb-4" }, [createVNode(_component_BaseTextField, {
									modelValue: unref(form).slug,
									"onUpdate:modelValue": ($event) => unref(form).slug = $event,
									label: "رابط المتجر (slug) *",
									placeholder: "my-store",
									"error-messages": unref(fields).slug,
									dir: "ltr",
									maxlength: "80",
									hint: "أحرف لاتينية صغيرة وأرقام وشرطات فقط",
									"persistent-hint": ""
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								]), unref(form).slug ? (openBlock(), createBlock("div", {
									key: 0,
									class: "text-caption text-slate-500 mt-1 me-1",
									dir: "ltr"
								}, " shbkny.com/stores/" + toDisplayString(unref(form).slug), 1)) : createCommentVNode("", true)]),
								createVNode(VTextarea, {
									modelValue: unref(form).description,
									"onUpdate:modelValue": ($event) => unref(form).description = $event,
									label: "وصف مختصر (اختياري)",
									placeholder: "أكتب وصفًا موجزًا عن متجرك...",
									"error-messages": unref(fields).description,
									maxlength: "500",
									rows: "3",
									variant: "outlined",
									class: "mb-2"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])
							]),
							_: 1
						}),
						createVNode("div", { class: "d-flex justify-end gap-3" }, [createVNode(_component_BaseButton, {
							label: "التالي",
							type: "submit",
							"min-height": "44",
							"append-icon": "mdi-arrow-left"
						})])
					];
				}),
				_: 1
			}, _parent));
			else if (unref(currentStep) === 1) _push(ssrRenderComponent(VForm, { onSubmit: nextStep }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6 pa-md-8 mb-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="text-h6 font-weight-bold mb-1" data-v-e780e0bd${_scopeId}>معلومات التواصل والموقع</div><p class="text-body-2 text-slate-600 mb-6" data-v-e780e0bd${_scopeId}>بيانات التواصل والموقع الجغرافي لمتجرك.</p>`);
									_push(ssrRenderComponent(VRow, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
															modelValue: unref(form).contact_email,
															"onUpdate:modelValue": ($event) => unref(form).contact_email = $event,
															label: "البريد الإلكتروني (اختياري)",
															type: "email",
															"error-messages": unref(fields).contact_email,
															dir: "ltr",
															class: "mb-4"
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseTextField, {
															modelValue: unref(form).contact_email,
															"onUpdate:modelValue": ($event) => unref(form).contact_email = $event,
															label: "البريد الإلكتروني (اختياري)",
															type: "email",
															"error-messages": unref(fields).contact_email,
															dir: "ltr",
															class: "mb-4"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
															modelValue: unref(form).contact_phone,
															"onUpdate:modelValue": ($event) => unref(form).contact_phone = $event,
															label: "رقم الهاتف (اختياري)",
															type: "tel",
															"error-messages": unref(fields).contact_phone,
															dir: "ltr",
															class: "mb-4"
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseTextField, {
															modelValue: unref(form).contact_phone,
															"onUpdate:modelValue": ($event) => unref(form).contact_phone = $event,
															label: "رقم الهاتف (اختياري)",
															type: "tel",
															"error-messages": unref(fields).contact_phone,
															dir: "ltr",
															class: "mb-4"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
															modelValue: unref(form).whatsapp,
															"onUpdate:modelValue": ($event) => unref(form).whatsapp = $event,
															label: "واتساب (اختياري)",
															type: "tel",
															"error-messages": unref(fields).whatsapp,
															dir: "ltr",
															class: "mb-4",
															"prepend-inner-icon": "mdi-whatsapp"
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseTextField, {
															modelValue: unref(form).whatsapp,
															"onUpdate:modelValue": ($event) => unref(form).whatsapp = $event,
															label: "واتساب (اختياري)",
															type: "tel",
															"error-messages": unref(fields).whatsapp,
															dir: "ltr",
															class: "mb-4",
															"prepend-inner-icon": "mdi-whatsapp"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseSelect, {
															modelValue: unref(form).country,
															"onUpdate:modelValue": ($event) => unref(form).country = $event,
															label: "الدولة (اختياري)",
															items: unref(countries),
															"item-title": "title",
															"item-value": "value",
															clearable: "",
															"error-messages": unref(fields).country,
															class: "mb-4"
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseSelect, {
															modelValue: unref(form).country,
															"onUpdate:modelValue": ($event) => unref(form).country = $event,
															label: "الدولة (اختياري)",
															items: unref(countries),
															"item-title": "title",
															"item-value": "value",
															clearable: "",
															"error-messages": unref(fields).country,
															class: "mb-4"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"items",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
															modelValue: unref(form).region,
															"onUpdate:modelValue": ($event) => unref(form).region = $event,
															label: "المدينة / المنطقة (اختياري)",
															"error-messages": unref(fields).region,
															maxlength: "120",
															class: "mb-4"
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseTextField, {
															modelValue: unref(form).region,
															"onUpdate:modelValue": ($event) => unref(form).region = $event,
															label: "المدينة / المنطقة (اختياري)",
															"error-messages": unref(fields).region,
															maxlength: "120",
															class: "mb-4"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [
												createVNode(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: unref(form).contact_email,
														"onUpdate:modelValue": ($event) => unref(form).contact_email = $event,
														label: "البريد الإلكتروني (اختياري)",
														type: "email",
														"error-messages": unref(fields).contact_email,
														dir: "ltr",
														class: "mb-4"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: unref(form).contact_phone,
														"onUpdate:modelValue": ($event) => unref(form).contact_phone = $event,
														label: "رقم الهاتف (اختياري)",
														type: "tel",
														"error-messages": unref(fields).contact_phone,
														dir: "ltr",
														class: "mb-4"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: unref(form).whatsapp,
														"onUpdate:modelValue": ($event) => unref(form).whatsapp = $event,
														label: "واتساب (اختياري)",
														type: "tel",
														"error-messages": unref(fields).whatsapp,
														dir: "ltr",
														class: "mb-4",
														"prepend-inner-icon": "mdi-whatsapp"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx(() => [createVNode(_component_BaseSelect, {
														modelValue: unref(form).country,
														"onUpdate:modelValue": ($event) => unref(form).country = $event,
														label: "الدولة (اختياري)",
														items: unref(countries),
														"item-title": "title",
														"item-value": "value",
														clearable: "",
														"error-messages": unref(fields).country,
														class: "mb-4"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"items",
														"error-messages"
													])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: unref(form).region,
														"onUpdate:modelValue": ($event) => unref(form).region = $event,
														label: "المدينة / المنطقة (اختياري)",
														"error-messages": unref(fields).region,
														maxlength: "120",
														class: "mb-4"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													])]),
													_: 1
												})
											];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode("div", { class: "text-h6 font-weight-bold mb-1" }, "معلومات التواصل والموقع"),
									createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "بيانات التواصل والموقع الجغرافي لمتجرك."),
									createVNode(VRow, null, {
										default: withCtx(() => [
											createVNode(VCol, {
												cols: "12",
												md: "6"
											}, {
												default: withCtx(() => [createVNode(_component_BaseTextField, {
													modelValue: unref(form).contact_email,
													"onUpdate:modelValue": ($event) => unref(form).contact_email = $event,
													label: "البريد الإلكتروني (اختياري)",
													type: "email",
													"error-messages": unref(fields).contact_email,
													dir: "ltr",
													class: "mb-4"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												md: "6"
											}, {
												default: withCtx(() => [createVNode(_component_BaseTextField, {
													modelValue: unref(form).contact_phone,
													"onUpdate:modelValue": ($event) => unref(form).contact_phone = $event,
													label: "رقم الهاتف (اختياري)",
													type: "tel",
													"error-messages": unref(fields).contact_phone,
													dir: "ltr",
													class: "mb-4"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												md: "6"
											}, {
												default: withCtx(() => [createVNode(_component_BaseTextField, {
													modelValue: unref(form).whatsapp,
													"onUpdate:modelValue": ($event) => unref(form).whatsapp = $event,
													label: "واتساب (اختياري)",
													type: "tel",
													"error-messages": unref(fields).whatsapp,
													dir: "ltr",
													class: "mb-4",
													"prepend-inner-icon": "mdi-whatsapp"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												md: "6"
											}, {
												default: withCtx(() => [createVNode(_component_BaseSelect, {
													modelValue: unref(form).country,
													"onUpdate:modelValue": ($event) => unref(form).country = $event,
													label: "الدولة (اختياري)",
													items: unref(countries),
													"item-title": "title",
													"item-value": "value",
													clearable: "",
													"error-messages": unref(fields).country,
													class: "mb-4"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"items",
													"error-messages"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												md: "6"
											}, {
												default: withCtx(() => [createVNode(_component_BaseTextField, {
													modelValue: unref(form).region,
													"onUpdate:modelValue": ($event) => unref(form).region = $event,
													label: "المدينة / المنطقة (اختياري)",
													"error-messages": unref(fields).region,
													maxlength: "120",
													class: "mb-4"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])]),
												_: 1
											})
										]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="d-flex justify-space-between gap-3" data-v-e780e0bd${_scopeId}>`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "السابق",
							variant: "outline",
							"min-height": "44",
							"prepend-icon": "mdi-arrow-right",
							onClick: ($event) => currentStep.value--
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "التالي",
							type: "submit",
							"min-height": "44",
							"append-icon": "mdi-arrow-left"
						}, null, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode(_component_BaseCard, { class: "pa-6 pa-md-8 mb-4" }, {
						default: withCtx(() => [
							createVNode("div", { class: "text-h6 font-weight-bold mb-1" }, "معلومات التواصل والموقع"),
							createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "بيانات التواصل والموقع الجغرافي لمتجرك."),
							createVNode(VRow, null, {
								default: withCtx(() => [
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).contact_email,
											"onUpdate:modelValue": ($event) => unref(form).contact_email = $event,
											label: "البريد الإلكتروني (اختياري)",
											type: "email",
											"error-messages": unref(fields).contact_email,
											dir: "ltr",
											class: "mb-4"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).contact_phone,
											"onUpdate:modelValue": ($event) => unref(form).contact_phone = $event,
											label: "رقم الهاتف (اختياري)",
											type: "tel",
											"error-messages": unref(fields).contact_phone,
											dir: "ltr",
											class: "mb-4"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).whatsapp,
											"onUpdate:modelValue": ($event) => unref(form).whatsapp = $event,
											label: "واتساب (اختياري)",
											type: "tel",
											"error-messages": unref(fields).whatsapp,
											dir: "ltr",
											class: "mb-4",
											"prepend-inner-icon": "mdi-whatsapp"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseSelect, {
											modelValue: unref(form).country,
											"onUpdate:modelValue": ($event) => unref(form).country = $event,
											label: "الدولة (اختياري)",
											items: unref(countries),
											"item-title": "title",
											"item-value": "value",
											clearable: "",
											"error-messages": unref(fields).country,
											class: "mb-4"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"items",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).region,
											"onUpdate:modelValue": ($event) => unref(form).region = $event,
											label: "المدينة / المنطقة (اختياري)",
											"error-messages": unref(fields).region,
											maxlength: "120",
											class: "mb-4"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									})
								]),
								_: 1
							})
						]),
						_: 1
					}), createVNode("div", { class: "d-flex justify-space-between gap-3" }, [createVNode(_component_BaseButton, {
						label: "السابق",
						variant: "outline",
						"min-height": "44",
						"prepend-icon": "mdi-arrow-right",
						onClick: ($event) => currentStep.value--
					}, null, 8, ["onClick"]), createVNode(_component_BaseButton, {
						label: "التالي",
						type: "submit",
						"min-height": "44",
						"append-icon": "mdi-arrow-left"
					})])];
				}),
				_: 1
			}, _parent));
			else if (unref(currentStep) === 2) _push(ssrRenderComponent(VForm, { onSubmit: submit }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6 pa-md-8 mb-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="text-h6 font-weight-bold mb-1" data-v-e780e0bd${_scopeId}>السياسات والمستندات</div><p class="text-body-2 text-slate-600 mb-6" data-v-e780e0bd${_scopeId}> أضف سياسة الشحن والاسترجاع ورقم السجل التجاري لتعزيز ثقة المتسوقين. </p>`);
									_push(ssrRenderComponent(VTextarea, {
										modelValue: unref(form).shipping_policy,
										"onUpdate:modelValue": ($event) => unref(form).shipping_policy = $event,
										label: "سياسة الشحن (اختياري)",
										placeholder: "مثال: شحن مجاني لكل الطلبات فوق 100 ريال...",
										rows: "3",
										variant: "outlined",
										class: "mb-4"
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(VTextarea, {
										modelValue: unref(form).return_policy,
										"onUpdate:modelValue": ($event) => unref(form).return_policy = $event,
										label: "سياسة الاسترجاع (اختياري)",
										placeholder: "مثال: يمكن إرجاع المنتج خلال 7 أيام...",
										rows: "3",
										variant: "outlined",
										class: "mb-4"
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(_component_BaseTextField, {
										modelValue: unref(form).commercial_registration,
										"onUpdate:modelValue": ($event) => unref(form).commercial_registration = $event,
										label: "رقم السجل التجاري (اختياري)",
										"error-messages": unref(fields).commercial_registration,
										maxlength: "100",
										dir: "ltr",
										hint: "يُشفَّر بالكامل ولا يظهر للعملاء",
										"persistent-hint": "",
										class: "mb-4",
										"prepend-inner-icon": "mdi-shield-lock-outline"
									}, null, _parent, _scopeId));
								} else return [
									createVNode("div", { class: "text-h6 font-weight-bold mb-1" }, "السياسات والمستندات"),
									createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, " أضف سياسة الشحن والاسترجاع ورقم السجل التجاري لتعزيز ثقة المتسوقين. "),
									createVNode(VTextarea, {
										modelValue: unref(form).shipping_policy,
										"onUpdate:modelValue": ($event) => unref(form).shipping_policy = $event,
										label: "سياسة الشحن (اختياري)",
										placeholder: "مثال: شحن مجاني لكل الطلبات فوق 100 ريال...",
										rows: "3",
										variant: "outlined",
										class: "mb-4"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(VTextarea, {
										modelValue: unref(form).return_policy,
										"onUpdate:modelValue": ($event) => unref(form).return_policy = $event,
										label: "سياسة الاسترجاع (اختياري)",
										placeholder: "مثال: يمكن إرجاع المنتج خلال 7 أيام...",
										rows: "3",
										variant: "outlined",
										class: "mb-4"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(_component_BaseTextField, {
										modelValue: unref(form).commercial_registration,
										"onUpdate:modelValue": ($event) => unref(form).commercial_registration = $event,
										label: "رقم السجل التجاري (اختياري)",
										"error-messages": unref(fields).commercial_registration,
										maxlength: "100",
										dir: "ltr",
										hint: "يُشفَّر بالكامل ولا يظهر للعملاء",
										"persistent-hint": "",
										class: "mb-4",
										"prepend-inner-icon": "mdi-shield-lock-outline"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="d-flex justify-space-between gap-3" data-v-e780e0bd${_scopeId}>`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "السابق",
							variant: "outline",
							"min-height": "44",
							"prepend-icon": "mdi-arrow-right",
							onClick: ($event) => currentStep.value--
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseButton, {
							label: unref(isEdit) ? "حفظ التغييرات" : "تقديم طلب المتجر",
							type: "submit",
							"min-height": "44",
							loading: __props.saving,
							disabled: __props.saving,
							"prepend-icon": unref(isEdit) ? "mdi-content-save-outline" : "mdi-store-plus-outline"
						}, null, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode(_component_BaseCard, { class: "pa-6 pa-md-8 mb-4" }, {
						default: withCtx(() => [
							createVNode("div", { class: "text-h6 font-weight-bold mb-1" }, "السياسات والمستندات"),
							createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, " أضف سياسة الشحن والاسترجاع ورقم السجل التجاري لتعزيز ثقة المتسوقين. "),
							createVNode(VTextarea, {
								modelValue: unref(form).shipping_policy,
								"onUpdate:modelValue": ($event) => unref(form).shipping_policy = $event,
								label: "سياسة الشحن (اختياري)",
								placeholder: "مثال: شحن مجاني لكل الطلبات فوق 100 ريال...",
								rows: "3",
								variant: "outlined",
								class: "mb-4"
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode(VTextarea, {
								modelValue: unref(form).return_policy,
								"onUpdate:modelValue": ($event) => unref(form).return_policy = $event,
								label: "سياسة الاسترجاع (اختياري)",
								placeholder: "مثال: يمكن إرجاع المنتج خلال 7 أيام...",
								rows: "3",
								variant: "outlined",
								class: "mb-4"
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode(_component_BaseTextField, {
								modelValue: unref(form).commercial_registration,
								"onUpdate:modelValue": ($event) => unref(form).commercial_registration = $event,
								label: "رقم السجل التجاري (اختياري)",
								"error-messages": unref(fields).commercial_registration,
								maxlength: "100",
								dir: "ltr",
								hint: "يُشفَّر بالكامل ولا يظهر للعملاء",
								"persistent-hint": "",
								class: "mb-4",
								"prepend-inner-icon": "mdi-shield-lock-outline"
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							])
						]),
						_: 1
					}), createVNode("div", { class: "d-flex justify-space-between gap-3" }, [createVNode(_component_BaseButton, {
						label: "السابق",
						variant: "outline",
						"min-height": "44",
						"prepend-icon": "mdi-arrow-right",
						onClick: ($event) => currentStep.value--
					}, null, 8, ["onClick"]), createVNode(_component_BaseButton, {
						label: unref(isEdit) ? "حفظ التغييرات" : "تقديم طلب المتجر",
						type: "submit",
						"min-height": "44",
						loading: __props.saving,
						disabled: __props.saving,
						"prepend-icon": unref(isEdit) ? "mdi-content-save-outline" : "mdi-store-plus-outline"
					}, null, 8, [
						"label",
						"loading",
						"disabled",
						"prepend-icon"
					])])];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/feature/StoreForm.vue
var _sfc_setup = StoreForm_vue_vue_type_script_setup_true_lang_default.setup;
StoreForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/StoreForm.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StoreForm_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(StoreForm_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e780e0bd"]]), { __name: "StoreForm" });

export { StoreForm_default as S };
//# sourceMappingURL=StoreForm-B3jqOurG.mjs.map
