import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, unref, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';

//#region app/components/merchant/StorePromoBannerEditor.vue?vue&type=script&setup=true&lang.ts
var StorePromoBannerEditor_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StorePromoBannerEditor",
	__ssrInlineRender: true,
	props: {
		label: {},
		icon: { default: "mdi-image-outline" },
		title: { default: null },
		subtitle: { default: null },
		imageUrl: { default: null },
		disabled: {
			type: Boolean,
			default: false
		}
	},
	emits: ["text", "image_change"],
	setup(__props, { expose: __expose, emit: __emit }) {
		/**
		* محرر بانر واحد (عنوان + وصف + صورة) — يتشاركه التاجر والأدمن لإدارة
		* بانرات صفحة المتجر (عروض خاصة / هدية فاخرة) بعد إزالتها من الكود الثابت.
		*
		* صورة الرفع تُدار كحالة معلقة (file/removed) وتُدمج في `image_change`
		* حتى لا يُطلب رفع الصورة مع كل ضغطة نص في الحقول (نمط `AvatarUploader`).
		*/
		const props = __props;
		const emit = __emit;
		const inputRef = ref(null);
		const previewUrl = ref(null);
		const fileError = ref("");
		const titleModel = computed({
			get: () => props.title ?? "",
			set: (v) => emit("text", {
				title: v.trim() || null,
				subtitle: props.subtitle ?? null
			})
		});
		const subtitleModel = computed({
			get: () => props.subtitle ?? "",
			set: (v) => emit("text", {
				title: props.title ?? null,
				subtitle: v.trim() || null
			})
		});
		const hasFile = computed(() => !!previewUrl.value);
		const removed = ref(false);
		const effectiveImageUrl = computed(() => removed.value ? null : previewUrl.value ?? props.imageUrl ?? null);
		function onFileChange(event) {
			const input = event.target;
			const selected = input.files?.[0];
			if (!selected) return;
			if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
			previewUrl.value = URL.createObjectURL(selected);
			removed.value = false;
			fileError.value = "";
			emit("image_change", {
				file: selected,
				removed: false
			});
			input.value = "";
		}
		function onRemove() {
			if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
			previewUrl.value = null;
			removed.value = true;
			fileError.value = "";
			emit("image_change", {
				file: null,
				removed: true
			});
		}
		/** إعادة تهيئة الحالة عند تغيّر المتجر المعروض. */
		function resetFileState() {
			if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
			previewUrl.value = null;
			removed.value = false;
			fileError.value = "";
		}
		__expose({ resetFileState });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseTextField = BaseTextField_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-banner-editor" }, _attrs))} data-v-5dec6336><div class="d-flex align-center ga-2 mb-3" data-v-5dec6336>`);
			_push(ssrRenderComponent(VIcon, {
				icon: __props.icon,
				size: "20",
				color: "accent"
			}, null, _parent));
			_push(`<span class="font-weight-bold text-body-1" data-v-5dec6336>${ssrInterpolate(__props.label)}</span></div>`);
			_push(ssrRenderComponent(VRow, { align: "start" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							md: "7"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="shk-banner-preview position-relative rounded-lg overflow-hidden" data-v-5dec6336${_scopeId}>`);
									if (unref(effectiveImageUrl)) _push(ssrRenderComponent(VImg, {
										src: unref(effectiveImageUrl),
										class: "banner-preview-img",
										alt: __props.label,
										"min-height": "120"
									}, null, _parent, _scopeId));
									else {
										_push(`<div class="banner-preview-empty d-flex flex-column align-center justify-center ga-2" data-v-5dec6336${_scopeId}>`);
										_push(ssrRenderComponent(VIcon, {
											icon: __props.icon,
											size: "34",
											color: "grey-lighten-4"
										}, null, _parent, _scopeId));
										_push(`<span class="text-caption text-slate-400" data-v-5dec6336${_scopeId}>لا توجد صورة بعد — ارفع صورة عريضة (1200×400 تقريبًا)</span></div>`);
									}
									_push(ssrRenderComponent(VBtn, {
										class: "banner-preview-btn",
										size: "small",
										color: "surface",
										variant: "flat",
										"prepend-icon": "mdi-image-plus-outline",
										loading: __props.disabled,
										disabled: __props.disabled,
										onClick: ($event) => unref(inputRef)?.click()
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(unref(hasFile) ? "استبدال" : "رفع صورة")}`);
											else return [createTextVNode(toDisplayString(unref(hasFile) ? "استبدال" : "رفع صورة"), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									if (__props.imageUrl || unref(hasFile)) _push(ssrRenderComponent(VBtn, {
										icon: "",
										size: "small",
										color: "error",
										class: "banner-preview-remove",
										title: "حذف الصورة",
										"aria-label": "حذف صورة " + __props.label,
										disabled: __props.disabled,
										onClick: onRemove
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VIcon, {
												icon: "mdi-trash-can-outline",
												size: "18"
											}, null, _parent, _scopeId));
											else return [createVNode(VIcon, {
												icon: "mdi-trash-can-outline",
												size: "18"
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(`<!---->`);
									_push(`</div>`);
									if (unref(fileError)) _push(`<div class="text-caption text-error mt-1" data-v-5dec6336${_scopeId}>${ssrInterpolate(unref(fileError))}</div>`);
									else _push(`<!---->`);
									_push(`<input type="file" accept="image/jpeg,image/png,image/webp" class="d-none"${ssrRenderAttr("aria-label", "اختيار صورة " + __props.label)} data-v-5dec6336${_scopeId}>`);
								} else return [
									createVNode("div", { class: "shk-banner-preview position-relative rounded-lg overflow-hidden" }, [
										unref(effectiveImageUrl) ? (openBlock(), createBlock(VImg, {
											key: 0,
											src: unref(effectiveImageUrl),
											class: "banner-preview-img",
											alt: __props.label,
											"min-height": "120"
										}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
											key: 1,
											class: "banner-preview-empty d-flex flex-column align-center justify-center ga-2"
										}, [createVNode(VIcon, {
											icon: __props.icon,
											size: "34",
											color: "grey-lighten-4"
										}, null, 8, ["icon"]), createVNode("span", { class: "text-caption text-slate-400" }, "لا توجد صورة بعد — ارفع صورة عريضة (1200×400 تقريبًا)")])),
										createVNode(VBtn, {
											class: "banner-preview-btn",
											size: "small",
											color: "surface",
											variant: "flat",
											"prepend-icon": "mdi-image-plus-outline",
											loading: __props.disabled,
											disabled: __props.disabled,
											onClick: ($event) => unref(inputRef)?.click()
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(hasFile) ? "استبدال" : "رفع صورة"), 1)]),
											_: 1
										}, 8, [
											"loading",
											"disabled",
											"onClick"
										]),
										__props.imageUrl || unref(hasFile) ? (openBlock(), createBlock(VBtn, {
											key: 2,
											icon: "",
											size: "small",
											color: "error",
											class: "banner-preview-remove",
											title: "حذف الصورة",
											"aria-label": "حذف صورة " + __props.label,
											disabled: __props.disabled,
											onClick: onRemove
										}, {
											default: withCtx(() => [createVNode(VIcon, {
												icon: "mdi-trash-can-outline",
												size: "18"
											})]),
											_: 1
										}, 8, ["aria-label", "disabled"])) : createCommentVNode("", true)
									]),
									unref(fileError) ? (openBlock(), createBlock("div", {
										key: 0,
										class: "text-caption text-error mt-1"
									}, toDisplayString(unref(fileError)), 1)) : createCommentVNode("", true),
									createVNode("input", {
										ref_key: "inputRef",
										ref: inputRef,
										type: "file",
										accept: "image/jpeg,image/png,image/webp",
										class: "d-none",
										"aria-label": "اختيار صورة " + __props.label,
										onChange: onFileChange
									}, null, 40, ["aria-label"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(VCol, {
							cols: "12",
							md: "5"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(_component_BaseTextField, {
										modelValue: unref(titleModel),
										"onUpdate:modelValue": ($event) => isRef(titleModel) ? titleModel.value = $event : null,
										label: "العنوان",
										placeholder: "مثال: عروض خاصة",
										maxlength: "255",
										class: "mb-3"
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(_component_BaseTextField, {
										modelValue: unref(subtitleModel),
										"onUpdate:modelValue": ($event) => isRef(subtitleModel) ? subtitleModel.value = $event : null,
										label: "الوصف (اختياري)",
										placeholder: "مثال: على تشكيلة مختارة من منتجات المتجر",
										maxlength: "255"
									}, null, _parent, _scopeId));
								} else return [createVNode(_component_BaseTextField, {
									modelValue: unref(titleModel),
									"onUpdate:modelValue": ($event) => isRef(titleModel) ? titleModel.value = $event : null,
									label: "العنوان",
									placeholder: "مثال: عروض خاصة",
									maxlength: "255",
									class: "mb-3"
								}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(_component_BaseTextField, {
									modelValue: unref(subtitleModel),
									"onUpdate:modelValue": ($event) => isRef(subtitleModel) ? subtitleModel.value = $event : null,
									label: "الوصف (اختياري)",
									placeholder: "مثال: على تشكيلة مختارة من منتجات المتجر",
									maxlength: "255"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(VCol, {
						cols: "12",
						md: "7"
					}, {
						default: withCtx(() => [
							createVNode("div", { class: "shk-banner-preview position-relative rounded-lg overflow-hidden" }, [
								unref(effectiveImageUrl) ? (openBlock(), createBlock(VImg, {
									key: 0,
									src: unref(effectiveImageUrl),
									class: "banner-preview-img",
									alt: __props.label,
									"min-height": "120"
								}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
									key: 1,
									class: "banner-preview-empty d-flex flex-column align-center justify-center ga-2"
								}, [createVNode(VIcon, {
									icon: __props.icon,
									size: "34",
									color: "grey-lighten-4"
								}, null, 8, ["icon"]), createVNode("span", { class: "text-caption text-slate-400" }, "لا توجد صورة بعد — ارفع صورة عريضة (1200×400 تقريبًا)")])),
								createVNode(VBtn, {
									class: "banner-preview-btn",
									size: "small",
									color: "surface",
									variant: "flat",
									"prepend-icon": "mdi-image-plus-outline",
									loading: __props.disabled,
									disabled: __props.disabled,
									onClick: ($event) => unref(inputRef)?.click()
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(hasFile) ? "استبدال" : "رفع صورة"), 1)]),
									_: 1
								}, 8, [
									"loading",
									"disabled",
									"onClick"
								]),
								__props.imageUrl || unref(hasFile) ? (openBlock(), createBlock(VBtn, {
									key: 2,
									icon: "",
									size: "small",
									color: "error",
									class: "banner-preview-remove",
									title: "حذف الصورة",
									"aria-label": "حذف صورة " + __props.label,
									disabled: __props.disabled,
									onClick: onRemove
								}, {
									default: withCtx(() => [createVNode(VIcon, {
										icon: "mdi-trash-can-outline",
										size: "18"
									})]),
									_: 1
								}, 8, ["aria-label", "disabled"])) : createCommentVNode("", true)
							]),
							unref(fileError) ? (openBlock(), createBlock("div", {
								key: 0,
								class: "text-caption text-error mt-1"
							}, toDisplayString(unref(fileError)), 1)) : createCommentVNode("", true),
							createVNode("input", {
								ref_key: "inputRef",
								ref: inputRef,
								type: "file",
								accept: "image/jpeg,image/png,image/webp",
								class: "d-none",
								"aria-label": "اختيار صورة " + __props.label,
								onChange: onFileChange
							}, null, 40, ["aria-label"])
						]),
						_: 1
					}), createVNode(VCol, {
						cols: "12",
						md: "5"
					}, {
						default: withCtx(() => [createVNode(_component_BaseTextField, {
							modelValue: unref(titleModel),
							"onUpdate:modelValue": ($event) => isRef(titleModel) ? titleModel.value = $event : null,
							label: "العنوان",
							placeholder: "مثال: عروض خاصة",
							maxlength: "255",
							class: "mb-3"
						}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(_component_BaseTextField, {
							modelValue: unref(subtitleModel),
							"onUpdate:modelValue": ($event) => isRef(subtitleModel) ? subtitleModel.value = $event : null,
							label: "الوصف (اختياري)",
							placeholder: "مثال: على تشكيلة مختارة من منتجات المتجر",
							maxlength: "255"
						}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/merchant/StorePromoBannerEditor.vue
var _sfc_setup = StorePromoBannerEditor_vue_vue_type_script_setup_true_lang_default.setup;
StorePromoBannerEditor_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/merchant/StorePromoBannerEditor.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StorePromoBannerEditor_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(StorePromoBannerEditor_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5dec6336"]]), { __name: "StorePromoBannerEditor" });

export { StorePromoBannerEditor_default as S };
//# sourceMappingURL=StorePromoBannerEditor-CHt2LYUc.mjs.map
