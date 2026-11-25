import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { V as VFileInput } from './VFileInput-emoouH3v.mjs';
import { defineComponent, reactive, ref, mergeProps, withCtx, unref, createVNode, isRef, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';

//#region app/components/account/StoreBannerForm.vue?vue&type=script&setup=true&lang.ts
var StoreBannerForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreBannerForm",
	__ssrInlineRender: true,
	props: { banner: {} },
	emits: ["saved", "cancel"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const form = reactive({
			name_ar: "",
			name_en: "",
			link: "",
			sort_order: 0,
			is_active: true
		});
		const desktopFile = ref(null);
		const mobileFile = ref(null);
		const submitting = ref(false);
		const submitError = ref("");
		const fieldErrorsRaw = ref({});
		function fieldErrors(key) {
			return fieldErrorsRaw.value[key];
		}
		function seed(banner) {
			form.name_ar = banner.name_ar;
			form.name_en = banner.name_en ?? "";
			form.link = banner.link ?? "";
			form.sort_order = banner.sort_order;
			form.is_active = banner.is_active;
		}
		function buildPayload() {
			const hasFiles = desktopFile.value instanceof File || mobileFile.value instanceof File;
			const payload = {
				name_ar: form.name_ar.trim(),
				name_en: form.name_en.trim() || null,
				link: form.link.trim() || null,
				sort_order: form.sort_order,
				is_active: form.is_active
			};
			if (!hasFiles) return payload;
			const fd = new FormData();
			const append = (key, value) => {
				if (value === null || value === void 0) return;
				if (value instanceof File) fd.append(key, value);
				else fd.append(key, typeof value === "boolean" ? value ? "1" : "0" : String(value));
			};
			for (const [key, value] of Object.entries(payload)) append(key, value);
			append("image_desktop", desktopFile.value);
			append("image_mobile", mobileFile.value);
			return fd;
		}
		async function submit() {
			submitError.value = "";
			fieldErrorsRaw.value = {};
			if (!form.name_ar.trim()) {
				submitError.value = "اسم البانر بالعربية مطلوب.";
				return;
			}
			const body = buildPayload();
			submitting.value = true;
			try {
				const path = props.banner ? `/api/v1/account/store/banners/${props.banner.id}` : "/api/v1/account/store/banners";
				let method = props.banner ? "PUT" : "POST";
				if (body instanceof FormData && props.banner) {
					body.append("_method", "PUT");
					method = "POST";
				}
				const res = await api(path, {
					method,
					body
				});
				emit("saved", res.data);
			} catch (err) {
				const mapped = mapFetchError(err);
				fieldErrorsRaw.value = mapped.details;
				const keys = Object.keys(mapped.details);
				submitError.value = keys.length ? `تحقق من الحقول المميزة بالأحمر (${keys.join("، ")}).` : mapped.message;
			} finally {
				submitting.value = false;
			}
		}
		if (props.banner) seed(props.banner);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseButton = BaseButton_default;
			_push(ssrRenderComponent(_component_BaseCard, mergeProps({ class: "pa-6" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (unref(submitError)) _push(ssrRenderComponent(_component_BaseAlert, {
							"model-value": !!unref(submitError),
							type: "error",
							title: "تعذّر حفظ البانر",
							text: unref(submitError),
							class: "mb-4",
							dismissible: "",
							"onUpdate:modelValue": ($event) => submitError.value = ""
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).name_ar,
												"onUpdate:modelValue": ($event) => unref(form).name_ar = $event,
												label: "اسم البانر بالعربية *",
												placeholder: "مثال: عرض الشحن المجاني",
												required: "",
												class: "mb-4",
												"error-messages": fieldErrors("name_ar")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).name_ar,
												"onUpdate:modelValue": ($event) => unref(form).name_ar = $event,
												label: "اسم البانر بالعربية *",
												placeholder: "مثال: عرض الشحن المجاني",
												required: "",
												class: "mb-4",
												"error-messages": fieldErrors("name_ar")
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
												modelValue: unref(form).name_en,
												"onUpdate:modelValue": ($event) => unref(form).name_en = $event,
												label: "اسم البانر بالإنجليزية (اختياري)",
												placeholder: "Free Shipping Offer",
												class: "mb-4",
												"error-messages": fieldErrors("name_en")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).name_en,
												"onUpdate:modelValue": ($event) => unref(form).name_en = $event,
												label: "اسم البانر بالإنجليزية (اختياري)",
												placeholder: "Free Shipping Offer",
												class: "mb-4",
												"error-messages": fieldErrors("name_en")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).name_ar,
										"onUpdate:modelValue": ($event) => unref(form).name_ar = $event,
										label: "اسم البانر بالعربية *",
										placeholder: "مثال: عرض الشحن المجاني",
										required: "",
										class: "mb-4",
										"error-messages": fieldErrors("name_ar")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).name_en,
										"onUpdate:modelValue": ($event) => unref(form).name_en = $event,
										label: "اسم البانر بالإنجليزية (اختياري)",
										placeholder: "Free Shipping Offer",
										class: "mb-4",
										"error-messages": fieldErrors("name_en")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<div class="text-subtitle-2 font-weight-bold mb-2"${_scopeId}>صورة الشاشات الكبيرة (ديسكتوب/تابلت)</div>`);
												if (__props.banner?.image_desktop) {
													_push(`<div class="mb-2"${_scopeId}>`);
													_push(ssrRenderComponent(VImg, {
														src: __props.banner.image_desktop,
														height: "120",
														cover: "",
														class: "rounded"
													}, null, _parent, _scopeId));
													_push(`</div>`);
												} else _push(`<!---->`);
												_push(ssrRenderComponent(VFileInput, {
													modelValue: unref(desktopFile),
													"onUpdate:modelValue": ($event) => isRef(desktopFile) ? desktopFile.value = $event : null,
													accept: "image/*",
													"prepend-icon": "mdi-desktop-mac-dashboard",
													label: "اختر صورة (jpeg/png/webp حتى 5MB)",
													density: "comfortable",
													variant: "outlined",
													"hide-details": "",
													"error-messages": fieldErrors("image_desktop")
												}, null, _parent, _scopeId));
											} else return [
												createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "صورة الشاشات الكبيرة (ديسكتوب/تابلت)"),
												__props.banner?.image_desktop ? (openBlock(), createBlock("div", {
													key: 0,
													class: "mb-2"
												}, [createVNode(VImg, {
													src: __props.banner.image_desktop,
													height: "120",
													cover: "",
													class: "rounded"
												}, null, 8, ["src"])])) : createCommentVNode("", true),
												createVNode(VFileInput, {
													modelValue: unref(desktopFile),
													"onUpdate:modelValue": ($event) => isRef(desktopFile) ? desktopFile.value = $event : null,
													accept: "image/*",
													"prepend-icon": "mdi-desktop-mac-dashboard",
													label: "اختر صورة (jpeg/png/webp حتى 5MB)",
													density: "comfortable",
													variant: "outlined",
													"hide-details": "",
													"error-messages": fieldErrors("image_desktop")
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])
											];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<div class="text-subtitle-2 font-weight-bold mb-2"${_scopeId}>صورة الموبايل</div>`);
												if (__props.banner?.image_mobile) {
													_push(`<div class="mb-2"${_scopeId}>`);
													_push(ssrRenderComponent(VImg, {
														src: __props.banner.image_mobile,
														height: "120",
														cover: "",
														class: "rounded"
													}, null, _parent, _scopeId));
													_push(`</div>`);
												} else _push(`<!---->`);
												_push(ssrRenderComponent(VFileInput, {
													modelValue: unref(mobileFile),
													"onUpdate:modelValue": ($event) => isRef(mobileFile) ? mobileFile.value = $event : null,
													accept: "image/*",
													"prepend-icon": "mdi-cellphone",
													label: "اختر صورة (jpeg/png/webp حتى 5MB)",
													density: "comfortable",
													variant: "outlined",
													"hide-details": "",
													"error-messages": fieldErrors("image_mobile")
												}, null, _parent, _scopeId));
											} else return [
												createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "صورة الموبايل"),
												__props.banner?.image_mobile ? (openBlock(), createBlock("div", {
													key: 0,
													class: "mb-2"
												}, [createVNode(VImg, {
													src: __props.banner.image_mobile,
													height: "120",
													cover: "",
													class: "rounded"
												}, null, 8, ["src"])])) : createCommentVNode("", true),
												createVNode(VFileInput, {
													modelValue: unref(mobileFile),
													"onUpdate:modelValue": ($event) => isRef(mobileFile) ? mobileFile.value = $event : null,
													accept: "image/*",
													"prepend-icon": "mdi-cellphone",
													label: "اختر صورة (jpeg/png/webp حتى 5MB)",
													density: "comfortable",
													variant: "outlined",
													"hide-details": "",
													"error-messages": fieldErrors("image_mobile")
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"error-messages"
												])
											];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [
										createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "صورة الشاشات الكبيرة (ديسكتوب/تابلت)"),
										__props.banner?.image_desktop ? (openBlock(), createBlock("div", {
											key: 0,
											class: "mb-2"
										}, [createVNode(VImg, {
											src: __props.banner.image_desktop,
											height: "120",
											cover: "",
											class: "rounded"
										}, null, 8, ["src"])])) : createCommentVNode("", true),
										createVNode(VFileInput, {
											modelValue: unref(desktopFile),
											"onUpdate:modelValue": ($event) => isRef(desktopFile) ? desktopFile.value = $event : null,
											accept: "image/*",
											"prepend-icon": "mdi-desktop-mac-dashboard",
											label: "اختر صورة (jpeg/png/webp حتى 5MB)",
											density: "comfortable",
											variant: "outlined",
											"hide-details": "",
											"error-messages": fieldErrors("image_desktop")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])
									]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [
										createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "صورة الموبايل"),
										__props.banner?.image_mobile ? (openBlock(), createBlock("div", {
											key: 0,
											class: "mb-2"
										}, [createVNode(VImg, {
											src: __props.banner.image_mobile,
											height: "120",
											cover: "",
											class: "rounded"
										}, null, 8, ["src"])])) : createCommentVNode("", true),
										createVNode(VFileInput, {
											modelValue: unref(mobileFile),
											"onUpdate:modelValue": ($event) => isRef(mobileFile) ? mobileFile.value = $event : null,
											accept: "image/*",
											"prepend-icon": "mdi-cellphone",
											label: "اختر صورة (jpeg/png/webp حتى 5MB)",
											density: "comfortable",
											variant: "outlined",
											"hide-details": "",
											"error-messages": fieldErrors("image_mobile")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])
									]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VRow, { class: "mt-2" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).link,
												"onUpdate:modelValue": ($event) => unref(form).link = $event,
												label: "الرابط عند الضغط (اختياري)",
												placeholder: "/products أو https://...",
												class: "mb-4",
												"error-messages": fieldErrors("link")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).link,
												"onUpdate:modelValue": ($event) => unref(form).link = $event,
												label: "الرابط عند الضغط (اختياري)",
												placeholder: "/products أو https://...",
												class: "mb-4",
												"error-messages": fieldErrors("link")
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
												modelValue: unref(form).sort_order,
												"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
												label: "ترتيب العرض (رقم، أصغر أولًا)",
												type: "number",
												min: "0",
												class: "mb-4",
												"error-messages": fieldErrors("sort_order")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).sort_order,
												"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
												label: "ترتيب العرض (رقم، أصغر أولًا)",
												type: "number",
												min: "0",
												class: "mb-4",
												"error-messages": fieldErrors("sort_order")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).link,
										"onUpdate:modelValue": ($event) => unref(form).link = $event,
										label: "الرابط عند الضغط (اختياري)",
										placeholder: "/products أو https://...",
										class: "mb-4",
										"error-messages": fieldErrors("link")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).sort_order,
										"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
										label: "ترتيب العرض (رقم، أصغر أولًا)",
										type: "number",
										min: "0",
										class: "mb-4",
										"error-messages": fieldErrors("sort_order")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VSwitch, {
							modelValue: unref(form).is_active,
							"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
							color: "success",
							label: "إظهار البانر في صفحة المتجر",
							"hide-details": "",
							class: "mb-6"
						}, null, _parent, _scopeId));
						_push(`<div class="d-flex gap-3"${_scopeId}>`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "حفظ البانر",
							color: "primary",
							"prepend-icon": "mdi-content-save-outline",
							loading: unref(submitting),
							"min-height": "44",
							onClick: submit
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "إلغاء",
							variant: "outline",
							color: "info",
							"min-height": "44",
							onClick: ($event) => emit("cancel")
						}, null, _parent, _scopeId));
						_push(`</div>`);
					} else return [
						unref(submitError) ? (openBlock(), createBlock(_component_BaseAlert, {
							key: 0,
							"model-value": !!unref(submitError),
							type: "error",
							title: "تعذّر حفظ البانر",
							text: unref(submitError),
							class: "mb-4",
							dismissible: "",
							"onUpdate:modelValue": ($event) => submitError.value = ""
						}, null, 8, [
							"model-value",
							"text",
							"onUpdate:modelValue"
						])) : createCommentVNode("", true),
						createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).name_ar,
									"onUpdate:modelValue": ($event) => unref(form).name_ar = $event,
									label: "اسم البانر بالعربية *",
									placeholder: "مثال: عرض الشحن المجاني",
									required: "",
									class: "mb-4",
									"error-messages": fieldErrors("name_ar")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).name_en,
									"onUpdate:modelValue": ($event) => unref(form).name_en = $event,
									label: "اسم البانر بالإنجليزية (اختياري)",
									placeholder: "Free Shipping Offer",
									class: "mb-4",
									"error-messages": fieldErrors("name_en")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [
									createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "صورة الشاشات الكبيرة (ديسكتوب/تابلت)"),
									__props.banner?.image_desktop ? (openBlock(), createBlock("div", {
										key: 0,
										class: "mb-2"
									}, [createVNode(VImg, {
										src: __props.banner.image_desktop,
										height: "120",
										cover: "",
										class: "rounded"
									}, null, 8, ["src"])])) : createCommentVNode("", true),
									createVNode(VFileInput, {
										modelValue: unref(desktopFile),
										"onUpdate:modelValue": ($event) => isRef(desktopFile) ? desktopFile.value = $event : null,
										accept: "image/*",
										"prepend-icon": "mdi-desktop-mac-dashboard",
										label: "اختر صورة (jpeg/png/webp حتى 5MB)",
										density: "comfortable",
										variant: "outlined",
										"hide-details": "",
										"error-messages": fieldErrors("image_desktop")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])
								]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [
									createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "صورة الموبايل"),
									__props.banner?.image_mobile ? (openBlock(), createBlock("div", {
										key: 0,
										class: "mb-2"
									}, [createVNode(VImg, {
										src: __props.banner.image_mobile,
										height: "120",
										cover: "",
										class: "rounded"
									}, null, 8, ["src"])])) : createCommentVNode("", true),
									createVNode(VFileInput, {
										modelValue: unref(mobileFile),
										"onUpdate:modelValue": ($event) => isRef(mobileFile) ? mobileFile.value = $event : null,
										accept: "image/*",
										"prepend-icon": "mdi-cellphone",
										label: "اختر صورة (jpeg/png/webp حتى 5MB)",
										density: "comfortable",
										variant: "outlined",
										"hide-details": "",
										"error-messages": fieldErrors("image_mobile")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									])
								]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(VRow, { class: "mt-2" }, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).link,
									"onUpdate:modelValue": ($event) => unref(form).link = $event,
									label: "الرابط عند الضغط (اختياري)",
									placeholder: "/products أو https://...",
									class: "mb-4",
									"error-messages": fieldErrors("link")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).sort_order,
									"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
									label: "ترتيب العرض (رقم، أصغر أولًا)",
									type: "number",
									min: "0",
									class: "mb-4",
									"error-messages": fieldErrors("sort_order")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(VSwitch, {
							modelValue: unref(form).is_active,
							"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
							color: "success",
							label: "إظهار البانر في صفحة المتجر",
							"hide-details": "",
							class: "mb-6"
						}, null, 8, ["modelValue", "onUpdate:modelValue"]),
						createVNode("div", { class: "d-flex gap-3" }, [createVNode(_component_BaseButton, {
							label: "حفظ البانر",
							color: "primary",
							"prepend-icon": "mdi-content-save-outline",
							loading: unref(submitting),
							"min-height": "44",
							onClick: submit
						}, null, 8, ["loading"]), createVNode(_component_BaseButton, {
							label: "إلغاء",
							variant: "outline",
							color: "info",
							"min-height": "44",
							onClick: ($event) => emit("cancel")
						}, null, 8, ["onClick"])])
					];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/account/StoreBannerForm.vue
var _sfc_setup = StoreBannerForm_vue_vue_type_script_setup_true_lang_default.setup;
StoreBannerForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/account/StoreBannerForm.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StoreBannerForm_default = Object.assign(StoreBannerForm_vue_vue_type_script_setup_true_lang_default, { __name: "StoreBannerForm" });

export { StoreBannerForm_default as S };
//# sourceMappingURL=StoreBannerForm-FfImbp8E.mjs.map
