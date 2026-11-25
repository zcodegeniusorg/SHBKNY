import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { t as toDateTimeLocal, f as fromDateTimeLocal } from './promo-strips-CNpJd42L.mjs';
import { defineComponent, reactive, ref, mergeProps, withCtx, unref, createVNode, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';

//#region app/components/account/StorePromoStripForm.vue?vue&type=script&setup=true&lang.ts
var StorePromoStripForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StorePromoStripForm",
	__ssrInlineRender: true,
	props: { strip: {} },
	emits: ["saved", "cancel"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const form = reactive({
			text_ar: "",
			text_en: "",
			icon: "",
			link: "",
			sort_order: 0,
			is_active: true,
			starts_at: "",
			ends_at: ""
		});
		const submitting = ref(false);
		const submitError = ref("");
		const fieldErrorsRaw = ref({});
		function fieldErrors(key) {
			return fieldErrorsRaw.value[key];
		}
		function seed(strip) {
			form.text_ar = strip.text_ar;
			form.text_en = strip.text_en ?? "";
			form.icon = strip.icon ?? "";
			form.link = strip.link ?? "";
			form.sort_order = strip.sort_order;
			form.is_active = strip.is_active;
			form.starts_at = toDateTimeLocal(strip.starts_at);
			form.ends_at = toDateTimeLocal(strip.ends_at);
		}
		function buildPayload() {
			return {
				text_ar: form.text_ar.trim(),
				text_en: form.text_en.trim() || null,
				icon: form.icon.trim() || null,
				link: form.link.trim() || null,
				is_active: form.is_active,
				sort_order: Number(form.sort_order),
				starts_at: fromDateTimeLocal(form.starts_at),
				ends_at: fromDateTimeLocal(form.ends_at)
			};
		}
		async function submit() {
			submitError.value = "";
			fieldErrorsRaw.value = {};
			if (!form.text_ar.trim()) {
				submitError.value = "نص الرسالة بالعربية مطلوب.";
				return;
			}
			submitting.value = true;
			try {
				const path = props.strip ? `/api/v1/account/store/promo-strips/${props.strip.id}` : "/api/v1/account/store/promo-strips";
				const method = props.strip ? "PUT" : "POST";
				const res = await api(path, {
					method,
					body: buildPayload()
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
		if (props.strip) seed(props.strip);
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
							title: "تعذّر حفظ الشريط",
							text: unref(submitError),
							class: "mb-4",
							dismissible: "",
							"onUpdate:modelValue": ($event) => submitError.value = ""
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).text_ar,
							"onUpdate:modelValue": ($event) => unref(form).text_ar = $event,
							label: "نص الرسالة بالعربية *",
							placeholder: "مثال: توصيل مجاني للطلبات فوق 500 د.ك",
							required: "",
							class: "mb-4",
							"error-messages": fieldErrors("text_ar")
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).text_en,
							"onUpdate:modelValue": ($event) => unref(form).text_en = $event,
							label: "نص الرسالة بالإنجليزية (اختياري)",
							placeholder: "Free shipping over 500",
							dir: "ltr",
							class: "mb-4",
							"error-messages": fieldErrors("text_en")
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).icon,
												"onUpdate:modelValue": ($event) => unref(form).icon = $event,
												label: "الأيقونة (اختياري)",
												placeholder: "mdi-sale-outline",
												dir: "ltr",
												class: "mb-4",
												"error-messages": fieldErrors("icon")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).icon,
												"onUpdate:modelValue": ($event) => unref(form).icon = $event,
												label: "الأيقونة (اختياري)",
												placeholder: "mdi-sale-outline",
												dir: "ltr",
												class: "mb-4",
												"error-messages": fieldErrors("icon")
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
												modelValue: unref(form).link,
												"onUpdate:modelValue": ($event) => unref(form).link = $event,
												label: "الرابط عند الضغط (اختياري)",
												placeholder: "/products",
												dir: "ltr",
												class: "mb-4",
												"error-messages": fieldErrors("link")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).link,
												"onUpdate:modelValue": ($event) => unref(form).link = $event,
												label: "الرابط عند الضغط (اختياري)",
												placeholder: "/products",
												dir: "ltr",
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
								} else return [createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseTextField, {
										modelValue: unref(form).icon,
										"onUpdate:modelValue": ($event) => unref(form).icon = $event,
										label: "الأيقونة (اختياري)",
										placeholder: "mdi-sale-outline",
										dir: "ltr",
										class: "mb-4",
										"error-messages": fieldErrors("icon")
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
										modelValue: unref(form).link,
										"onUpdate:modelValue": ($event) => unref(form).link = $event,
										label: "الرابط عند الضغط (اختياري)",
										placeholder: "/products",
										dir: "ltr",
										class: "mb-4",
										"error-messages": fieldErrors("link")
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
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).sort_order,
							"onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
							label: "ترتيب العرض (رقم، أصغر أولًا)",
							type: "number",
							min: "0",
							class: "mb-4",
							"error-messages": fieldErrors("sort_order")
						}, null, _parent, _scopeId));
						_push(`<div class="text-subtitle-2 font-weight-bold mb-2"${_scopeId}>النافذة الزمنية (اختياري)</div><p class="text-caption text-slate-600 mb-3"${_scopeId}> اترك الحقلين فارغين لعرض الشريط دائمًا، أو حدّد وقت بداية ونهاية لتظهر الرسالة خلال تلك الفترة فقط. </p>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).starts_at,
												"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
												label: "يبدأ العرض",
												type: "datetime-local",
												dir: "ltr",
												class: "mb-4",
												"error-messages": fieldErrors("starts_at")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).starts_at,
												"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
												label: "يبدأ العرض",
												type: "datetime-local",
												dir: "ltr",
												class: "mb-4",
												"error-messages": fieldErrors("starts_at")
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
												modelValue: unref(form).ends_at,
												"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
												label: "ينتهي العرض",
												type: "datetime-local",
												dir: "ltr",
												class: "mb-4",
												"error-messages": fieldErrors("ends_at")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).ends_at,
												"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
												label: "ينتهي العرض",
												type: "datetime-local",
												dir: "ltr",
												class: "mb-4",
												"error-messages": fieldErrors("ends_at")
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
										modelValue: unref(form).starts_at,
										"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
										label: "يبدأ العرض",
										type: "datetime-local",
										dir: "ltr",
										class: "mb-4",
										"error-messages": fieldErrors("starts_at")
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
										modelValue: unref(form).ends_at,
										"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
										label: "ينتهي العرض",
										type: "datetime-local",
										dir: "ltr",
										class: "mb-4",
										"error-messages": fieldErrors("ends_at")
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
							label: "إظهار الشريط في صفحة المتجر",
							"hide-details": "",
							class: "mb-6"
						}, null, _parent, _scopeId));
						_push(`<div class="d-flex gap-3"${_scopeId}>`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "حفظ الشريط",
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
							title: "تعذّر حفظ الشريط",
							text: unref(submitError),
							class: "mb-4",
							dismissible: "",
							"onUpdate:modelValue": ($event) => submitError.value = ""
						}, null, 8, [
							"model-value",
							"text",
							"onUpdate:modelValue"
						])) : createCommentVNode("", true),
						createVNode(_component_BaseTextField, {
							modelValue: unref(form).text_ar,
							"onUpdate:modelValue": ($event) => unref(form).text_ar = $event,
							label: "نص الرسالة بالعربية *",
							placeholder: "مثال: توصيل مجاني للطلبات فوق 500 د.ك",
							required: "",
							class: "mb-4",
							"error-messages": fieldErrors("text_ar")
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"error-messages"
						]),
						createVNode(_component_BaseTextField, {
							modelValue: unref(form).text_en,
							"onUpdate:modelValue": ($event) => unref(form).text_en = $event,
							label: "نص الرسالة بالإنجليزية (اختياري)",
							placeholder: "Free shipping over 500",
							dir: "ltr",
							class: "mb-4",
							"error-messages": fieldErrors("text_en")
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"error-messages"
						]),
						createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).icon,
									"onUpdate:modelValue": ($event) => unref(form).icon = $event,
									label: "الأيقونة (اختياري)",
									placeholder: "mdi-sale-outline",
									dir: "ltr",
									class: "mb-4",
									"error-messages": fieldErrors("icon")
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
									modelValue: unref(form).link,
									"onUpdate:modelValue": ($event) => unref(form).link = $event,
									label: "الرابط عند الضغط (اختياري)",
									placeholder: "/products",
									dir: "ltr",
									class: "mb-4",
									"error-messages": fieldErrors("link")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(_component_BaseTextField, {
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
						]),
						createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "النافذة الزمنية (اختياري)"),
						createVNode("p", { class: "text-caption text-slate-600 mb-3" }, " اترك الحقلين فارغين لعرض الشريط دائمًا، أو حدّد وقت بداية ونهاية لتظهر الرسالة خلال تلك الفترة فقط. "),
						createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).starts_at,
									"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
									label: "يبدأ العرض",
									type: "datetime-local",
									dir: "ltr",
									class: "mb-4",
									"error-messages": fieldErrors("starts_at")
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
									modelValue: unref(form).ends_at,
									"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
									label: "ينتهي العرض",
									type: "datetime-local",
									dir: "ltr",
									class: "mb-4",
									"error-messages": fieldErrors("ends_at")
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
							label: "إظهار الشريط في صفحة المتجر",
							"hide-details": "",
							class: "mb-6"
						}, null, 8, ["modelValue", "onUpdate:modelValue"]),
						createVNode("div", { class: "d-flex gap-3" }, [createVNode(_component_BaseButton, {
							label: "حفظ الشريط",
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
//#region app/components/account/StorePromoStripForm.vue
var _sfc_setup = StorePromoStripForm_vue_vue_type_script_setup_true_lang_default.setup;
StorePromoStripForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/account/StorePromoStripForm.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StorePromoStripForm_default = Object.assign(StorePromoStripForm_vue_vue_type_script_setup_true_lang_default, { __name: "StorePromoStripForm" });

export { StorePromoStripForm_default as S };
//# sourceMappingURL=StorePromoStripForm-jY5TwH1k.mjs.map
