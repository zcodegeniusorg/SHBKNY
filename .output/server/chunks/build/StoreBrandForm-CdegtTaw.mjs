import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { V as VFileInput } from './VFileInput-emoouH3v.mjs';
import { defineComponent, reactive, ref, computed, mergeProps, withCtx, unref, isRef, openBlock, createBlock, createCommentVNode, createVNode, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';

//#region app/components/account/StoreBrandForm.vue?vue&type=script&setup=true&lang.ts
var StoreBrandForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreBrandForm",
	__ssrInlineRender: true,
	props: { brand: {} },
	emits: ["saved", "cancel"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const form = reactive({
			name: "",
			category_id: null,
			is_active: true
		});
		const categories = ref([]);
		const categoryOptions = computed(() => {
			const flat = [];
			const walk = (nodes, prefix) => {
				for (const node of nodes) {
					flat.push({
						id: node.id,
						label: `${prefix}${node.name}`
					});
					if (node.children?.length) walk(node.children, `${prefix}${node.name} / `);
				}
			};
			walk(categories.value, "");
			return flat;
		});
		const logoFile = ref(null);
		const submitting = ref(false);
		const submitError = ref("");
		const fieldErrorsRaw = ref({});
		function fieldErrors(key) {
			return fieldErrorsRaw.value[key];
		}
		function seed(brand) {
			form.name = brand.name;
			form.category_id = brand.category_id;
			form.is_active = brand.is_active;
		}
		function buildPayload() {
			const hasLogo = logoFile.value instanceof File;
			const payload = {
				name: form.name.trim(),
				category_id: form.category_id,
				is_active: form.is_active
			};
			if (!hasLogo) return payload;
			const fd = new FormData();
			fd.append("name", payload.name);
			fd.append("category_id", String(payload.category_id));
			fd.append("is_active", payload.is_active ? "1" : "0");
			if (logoFile.value) fd.append("logo", logoFile.value);
			return fd;
		}
		async function submit() {
			submitError.value = "";
			fieldErrorsRaw.value = {};
			if (!form.name.trim()) {
				submitError.value = "اسم العلامة التجارية مطلوب.";
				return;
			}
			if (!form.category_id) {
				submitError.value = "التصنيف مطلوب.";
				return;
			}
			const body = buildPayload();
			submitting.value = true;
			try {
				const path = props.brand ? `/api/v1/account/store/brands/${props.brand.id}` : "/api/v1/account/store/brands";
				let method = props.brand ? "PUT" : "POST";
				if (body instanceof FormData && props.brand) {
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
		if (props.brand) seed(props.brand);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseSelect = BaseSelect_default;
			const _component_BaseButton = BaseButton_default;
			_push(ssrRenderComponent(_component_BaseCard, mergeProps({ class: "pa-6" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (unref(submitError)) _push(ssrRenderComponent(_component_BaseAlert, {
							"model-value": !!unref(submitError),
							type: "error",
							title: "تعذّر حفظ العلامة التجارية",
							text: unref(submitError),
							class: "mb-4",
							dismissible: "",
							"onUpdate:modelValue": ($event) => submitError.value = ""
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).name,
							"onUpdate:modelValue": ($event) => unref(form).name = $event,
							label: "اسم العلامة التجارية *",
							placeholder: "مثال: أكور، سامسونغ، أو اسم علامتك الخاصة",
							required: "",
							class: "mb-4",
							"error-messages": fieldErrors("name")
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseSelect, {
							modelValue: unref(form).category_id,
							"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
							label: "التصنيف *",
							items: unref(categoryOptions),
							"item-title": "label",
							"item-value": "id",
							required: "",
							class: "mb-4",
							"error-messages": fieldErrors("category_id")
						}, null, _parent, _scopeId));
						_push(`<div class="text-subtitle-2 font-weight-bold mb-2"${_scopeId}>شعار العلامة (اختياري)</div>`);
						if (__props.brand?.logo_url) {
							_push(`<div class="mb-2"${_scopeId}>`);
							_push(ssrRenderComponent(VImg, {
								src: __props.brand.logo_url,
								height: "100",
								contain: "",
								class: "rounded"
							}, null, _parent, _scopeId));
							_push(`</div>`);
						} else _push(`<!---->`);
						_push(ssrRenderComponent(VFileInput, {
							modelValue: unref(logoFile),
							"onUpdate:modelValue": ($event) => isRef(logoFile) ? logoFile.value = $event : null,
							accept: "image/*",
							"prepend-icon": "mdi-image-outline",
							label: "اختر شعارًا (jpeg/png/webp حتى 5MB)",
							density: "comfortable",
							variant: "outlined",
							"hide-details": "",
							class: "mb-6",
							"error-messages": fieldErrors("logo")
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(VSwitch, {
							modelValue: unref(form).is_active,
							"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
							color: "success",
							label: "إظهار العلامة في المنصة وصفحة المتجر",
							"hide-details": "",
							class: "mb-6"
						}, null, _parent, _scopeId));
						_push(`<div class="d-flex gap-3"${_scopeId}>`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "حفظ العلامة التجارية",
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
							title: "تعذّر حفظ العلامة التجارية",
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
							modelValue: unref(form).name,
							"onUpdate:modelValue": ($event) => unref(form).name = $event,
							label: "اسم العلامة التجارية *",
							placeholder: "مثال: أكور، سامسونغ، أو اسم علامتك الخاصة",
							required: "",
							class: "mb-4",
							"error-messages": fieldErrors("name")
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"error-messages"
						]),
						createVNode(_component_BaseSelect, {
							modelValue: unref(form).category_id,
							"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
							label: "التصنيف *",
							items: unref(categoryOptions),
							"item-title": "label",
							"item-value": "id",
							required: "",
							class: "mb-4",
							"error-messages": fieldErrors("category_id")
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"items",
							"error-messages"
						]),
						createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "شعار العلامة (اختياري)"),
						__props.brand?.logo_url ? (openBlock(), createBlock("div", {
							key: 1,
							class: "mb-2"
						}, [createVNode(VImg, {
							src: __props.brand.logo_url,
							height: "100",
							contain: "",
							class: "rounded"
						}, null, 8, ["src"])])) : createCommentVNode("", true),
						createVNode(VFileInput, {
							modelValue: unref(logoFile),
							"onUpdate:modelValue": ($event) => isRef(logoFile) ? logoFile.value = $event : null,
							accept: "image/*",
							"prepend-icon": "mdi-image-outline",
							label: "اختر شعارًا (jpeg/png/webp حتى 5MB)",
							density: "comfortable",
							variant: "outlined",
							"hide-details": "",
							class: "mb-6",
							"error-messages": fieldErrors("logo")
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"error-messages"
						]),
						createVNode(VSwitch, {
							modelValue: unref(form).is_active,
							"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
							color: "success",
							label: "إظهار العلامة في المنصة وصفحة المتجر",
							"hide-details": "",
							class: "mb-6"
						}, null, 8, ["modelValue", "onUpdate:modelValue"]),
						createVNode("div", { class: "d-flex gap-3" }, [createVNode(_component_BaseButton, {
							label: "حفظ العلامة التجارية",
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
//#region app/components/account/StoreBrandForm.vue
var _sfc_setup = StoreBrandForm_vue_vue_type_script_setup_true_lang_default.setup;
StoreBrandForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/account/StoreBrandForm.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StoreBrandForm_default = Object.assign(StoreBrandForm_vue_vue_type_script_setup_true_lang_default, { __name: "StoreBrandForm" });

export { StoreBrandForm_default as S };
//# sourceMappingURL=StoreBrandForm-CdegtTaw.mjs.map
