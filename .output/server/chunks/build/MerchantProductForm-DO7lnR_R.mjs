import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { V as VAlert } from './VAlert-DfwXkw-b.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { V as VFileInput } from './VFileInput-emoouH3v.mjs';
import { defineComponent, computed, ref, reactive, mergeProps, unref, withCtx, createTextVNode, createVNode, isRef, openBlock, createBlock, Fragment, renderList, createCommentVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';

//#region app/components/feature/MerchantProductForm.vue?vue&type=script&setup=true&lang.ts
var currencyCode = "KWD";
var MerchantProductForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "MerchantProductForm",
	__ssrInlineRender: true,
	props: { product: { default: null } },
	emits: ["saved", "cancel"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const submitLabel = computed(() => props.product ? "حفظ التعديلات" : "إنشاء المنتج");
		const submitting = ref(false);
		const submitError = ref("");
		const fieldErrorsRaw = ref({});
		const seoJson = ref("");
		const mainImageFiles = ref(null);
		const imageFiles = ref([]);
		const categories = ref([]);
		const brands = ref([]);
		const brandOptions = computed(() => brands.value.map((b) => ({
			id: b.id,
			name: b.name
		})));
		const statusOptions = [
			{
				text: "مسودة",
				value: "draft"
			},
			{
				text: "نشط",
				value: "active"
			},
			{
				text: "مؤقت",
				value: "paused"
			}
		];
		const form = reactive({
			name: "",
			slug: "",
			sku: "",
			barcode: "",
			status: "draft",
			brand_id: null,
			category_id: null,
			price: "",
			price_prev: "",
			stock: 0,
			stock_alert: 0,
			category_ids: [],
			short_description: "",
			full_description: "",
			weight_grams: null,
			length_cm: null,
			width_cm: null,
			height_cm: null,
			warranty: "",
			lead_time_days: 1,
			shipping_info: "",
			videos: [],
			variants: []
		});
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
		function addVariant() {
			form.variants.push({
				id: null,
				attributes: {},
				attributeKeys: [{
					key: "",
					value: ""
				}],
				price: form.price,
				price_prev: form.price_prev,
				stock: form.stock,
				stock_alert: form.stock_alert,
				is_active: true
			});
		}
		function addAttr(vi) {
			const variant = form.variants[vi];
			if (!variant) return;
			variant.attributeKeys.push({
				key: "",
				value: ""
			});
		}
		function removeAttr(vi, ai) {
			const variant = form.variants[vi];
			if (!variant) return;
			variant.attributeKeys.splice(ai, 1);
			updateAttrValue(vi);
		}
		function updateAttrValue(vi, _ai) {
			const variant = form.variants[vi];
			if (!variant) return;
			const attributes = {};
			for (const attr of variant.attributeKeys) if (attr.key.trim() && attr.value.trim()) attributes[attr.key.trim()] = attr.value.trim();
			variant.attributes = attributes;
		}
		function fieldErrors(field) {
			return fieldErrorsRaw.value[field] ?? [];
		}
		function prefixFieldErrors(prefix) {
			return Object.entries(fieldErrorsRaw.value).filter(([key]) => key === prefix || key.startsWith(`${prefix}.`)).flatMap(([, messages]) => messages);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseSelect = BaseSelect_default;
			const _component_BaseBadge = BaseBadge_default;
			const _component_BaseButton = BaseButton_default;
			_push(`<form${ssrRenderAttrs(mergeProps({ novalidate: "" }, _attrs))}>`);
			if (unref(submitError)) _push(ssrRenderComponent(_component_BaseErrorState, {
				class: "mb-6",
				title: "تعذّر حفظ المنتج",
				description: unref(submitError)
			}, null, _parent));
			else _push(`<!---->`);
			_push(`<div class="d-flex flex-column ga-6">`);
			_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2"${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "20",
							color: "primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-information-outline`);
								else return [createTextVNode("mdi-information-outline")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(` المعلومات الأساسية </h3>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).name,
												"onUpdate:modelValue": ($event) => unref(form).name = $event,
												label: "اسم المنتج *",
												required: "",
												"error-messages": fieldErrors("name")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).name,
												"onUpdate:modelValue": ($event) => unref(form).name = $event,
												label: "اسم المنتج *",
												required: "",
												"error-messages": fieldErrors("name")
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
												modelValue: unref(form).slug,
												"onUpdate:modelValue": ($event) => unref(form).slug = $event,
												label: "الرابط (slug) *",
												hint: "أحرف لاتينية وشرطات فقط",
												"error-messages": fieldErrors("slug")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).slug,
												"onUpdate:modelValue": ($event) => unref(form).slug = $event,
												label: "الرابط (slug) *",
												hint: "أحرف لاتينية وشرطات فقط",
												"error-messages": fieldErrors("slug")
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
												modelValue: unref(form).sku,
												"onUpdate:modelValue": ($event) => unref(form).sku = $event,
												label: "SKU",
												"error-messages": fieldErrors("sku")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).sku,
												"onUpdate:modelValue": ($event) => unref(form).sku = $event,
												label: "SKU",
												"error-messages": fieldErrors("sku")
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
												modelValue: unref(form).barcode,
												"onUpdate:modelValue": ($event) => unref(form).barcode = $event,
												label: "Barcode",
												"error-messages": fieldErrors("barcode")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).barcode,
												"onUpdate:modelValue": ($event) => unref(form).barcode = $event,
												label: "Barcode",
												"error-messages": fieldErrors("barcode")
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
												modelValue: unref(form).brand_id,
												"onUpdate:modelValue": ($event) => unref(form).brand_id = $event,
												label: "العلامة التجارية *",
												items: unref(brandOptions),
												"item-title": "name",
												"item-value": "id",
												"error-messages": fieldErrors("brand_id")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseSelect, {
												modelValue: unref(form).brand_id,
												"onUpdate:modelValue": ($event) => unref(form).brand_id = $event,
												label: "العلامة التجارية *",
												items: unref(brandOptions),
												"item-title": "name",
												"item-value": "id",
												"error-messages": fieldErrors("brand_id")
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
											if (_push) _push(ssrRenderComponent(_component_BaseSelect, {
												modelValue: unref(form).status,
												"onUpdate:modelValue": ($event) => unref(form).status = $event,
												label: "الحالة",
												items: statusOptions,
												"item-title": "text",
												"item-value": "value"
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseSelect, {
												modelValue: unref(form).status,
												"onUpdate:modelValue": ($event) => unref(form).status = $event,
												label: "الحالة",
												items: statusOptions,
												"item-title": "text",
												"item-value": "value"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseSelect, {
												modelValue: unref(form).category_id,
												"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
												label: "التصنيف الأساسي *",
												items: unref(categoryOptions),
												"item-title": "label",
												"item-value": "id",
												"error-messages": fieldErrors("category_id")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseSelect, {
												modelValue: unref(form).category_id,
												"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
												label: "التصنيف الأساسي *",
												items: unref(categoryOptions),
												"item-title": "label",
												"item-value": "id",
												"error-messages": fieldErrors("category_id")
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
											if (_push) _push(ssrRenderComponent(_component_BaseSelect, {
												modelValue: unref(form).category_ids,
												"onUpdate:modelValue": ($event) => unref(form).category_ids = $event,
												label: "تصنيفات إضافية",
												items: unref(categoryOptions),
												"item-title": "label",
												"item-value": "id",
												multiple: "",
												clearable: "",
												"error-messages": fieldErrors("category_ids")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseSelect, {
												modelValue: unref(form).category_ids,
												"onUpdate:modelValue": ($event) => unref(form).category_ids = $event,
												label: "تصنيفات إضافية",
												items: unref(categoryOptions),
												"item-title": "label",
												"item-value": "id",
												multiple: "",
												clearable: "",
												"error-messages": fieldErrors("category_ids")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"items",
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
											modelValue: unref(form).name,
											"onUpdate:modelValue": ($event) => unref(form).name = $event,
											label: "اسم المنتج *",
											required: "",
											"error-messages": fieldErrors("name")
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
											modelValue: unref(form).slug,
											"onUpdate:modelValue": ($event) => unref(form).slug = $event,
											label: "الرابط (slug) *",
											hint: "أحرف لاتينية وشرطات فقط",
											"error-messages": fieldErrors("slug")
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
											modelValue: unref(form).sku,
											"onUpdate:modelValue": ($event) => unref(form).sku = $event,
											label: "SKU",
											"error-messages": fieldErrors("sku")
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
											modelValue: unref(form).barcode,
											"onUpdate:modelValue": ($event) => unref(form).barcode = $event,
											label: "Barcode",
											"error-messages": fieldErrors("barcode")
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
											modelValue: unref(form).brand_id,
											"onUpdate:modelValue": ($event) => unref(form).brand_id = $event,
											label: "العلامة التجارية *",
											items: unref(brandOptions),
											"item-title": "name",
											"item-value": "id",
											"error-messages": fieldErrors("brand_id")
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
										default: withCtx(() => [createVNode(_component_BaseSelect, {
											modelValue: unref(form).status,
											"onUpdate:modelValue": ($event) => unref(form).status = $event,
											label: "الحالة",
											items: statusOptions,
											"item-title": "text",
											"item-value": "value"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseSelect, {
											modelValue: unref(form).category_id,
											"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
											label: "التصنيف الأساسي *",
											items: unref(categoryOptions),
											"item-title": "label",
											"item-value": "id",
											"error-messages": fieldErrors("category_id")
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
										default: withCtx(() => [createVNode(_component_BaseSelect, {
											modelValue: unref(form).category_ids,
											"onUpdate:modelValue": ($event) => unref(form).category_ids = $event,
											label: "تصنيفات إضافية",
											items: unref(categoryOptions),
											"item-title": "label",
											"item-value": "id",
											multiple: "",
											clearable: "",
											"error-messages": fieldErrors("category_ids")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"items",
											"error-messages"
										])]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode("h3", { class: "text-h6 font-weight-bold mb-4 d-flex align-center gap-2" }, [createVNode(VIcon, {
						size: "20",
						color: "primary"
					}, {
						default: withCtx(() => [createTextVNode("mdi-information-outline")]),
						_: 1
					}), createTextVNode(" المعلومات الأساسية ")]), createVNode(VRow, null, {
						default: withCtx(() => [
							createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).name,
									"onUpdate:modelValue": ($event) => unref(form).name = $event,
									label: "اسم المنتج *",
									required: "",
									"error-messages": fieldErrors("name")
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
									modelValue: unref(form).slug,
									"onUpdate:modelValue": ($event) => unref(form).slug = $event,
									label: "الرابط (slug) *",
									hint: "أحرف لاتينية وشرطات فقط",
									"error-messages": fieldErrors("slug")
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
									modelValue: unref(form).sku,
									"onUpdate:modelValue": ($event) => unref(form).sku = $event,
									label: "SKU",
									"error-messages": fieldErrors("sku")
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
									modelValue: unref(form).barcode,
									"onUpdate:modelValue": ($event) => unref(form).barcode = $event,
									label: "Barcode",
									"error-messages": fieldErrors("barcode")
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
									modelValue: unref(form).brand_id,
									"onUpdate:modelValue": ($event) => unref(form).brand_id = $event,
									label: "العلامة التجارية *",
									items: unref(brandOptions),
									"item-title": "name",
									"item-value": "id",
									"error-messages": fieldErrors("brand_id")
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
								default: withCtx(() => [createVNode(_component_BaseSelect, {
									modelValue: unref(form).status,
									"onUpdate:modelValue": ($event) => unref(form).status = $event,
									label: "الحالة",
									items: statusOptions,
									"item-title": "text",
									"item-value": "value"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								_: 1
							}),
							createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseSelect, {
									modelValue: unref(form).category_id,
									"onUpdate:modelValue": ($event) => unref(form).category_id = $event,
									label: "التصنيف الأساسي *",
									items: unref(categoryOptions),
									"item-title": "label",
									"item-value": "id",
									"error-messages": fieldErrors("category_id")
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
								default: withCtx(() => [createVNode(_component_BaseSelect, {
									modelValue: unref(form).category_ids,
									"onUpdate:modelValue": ($event) => unref(form).category_ids = $event,
									label: "تصنيفات إضافية",
									items: unref(categoryOptions),
									"item-title": "label",
									"item-value": "id",
									multiple: "",
									clearable: "",
									"error-messages": fieldErrors("category_ids")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"items",
									"error-messages"
								])]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2"${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "20",
							color: "primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-currency-usd`);
								else return [createTextVNode("mdi-currency-usd")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(` التسعير والمخزون </h3>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).price,
												"onUpdate:modelValue": ($event) => unref(form).price = $event,
												label: "السعر *",
												type: "number",
												step: "0.001",
												min: "0",
												"error-messages": fieldErrors("price")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).price,
												"onUpdate:modelValue": ($event) => unref(form).price = $event,
												label: "السعر *",
												type: "number",
												step: "0.001",
												min: "0",
												"error-messages": fieldErrors("price")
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
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).price_prev,
												"onUpdate:modelValue": ($event) => unref(form).price_prev = $event,
												label: "السعر قبل الخصم",
												type: "number",
												step: "0.001",
												min: "0",
												"error-messages": fieldErrors("price_prev")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).price_prev,
												"onUpdate:modelValue": ($event) => unref(form).price_prev = $event,
												label: "السعر قبل الخصم",
												type: "number",
												step: "0.001",
												min: "0",
												"error-messages": fieldErrors("price_prev")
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
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<div class="text-body-2 text-slate-600 d-flex align-center h-100"${_scopeId}>`);
												_push(ssrRenderComponent(_component_BaseBadge, {
													label: `العملة: ${currencyCode}`,
													color: "primary-soft",
													"text-color": "primary"
												}, null, _parent, _scopeId));
												_push(`</div>`);
											} else return [createVNode("div", { class: "text-body-2 text-slate-600 d-flex align-center h-100" }, [createVNode(_component_BaseBadge, {
												label: `العملة: ${currencyCode}`,
												color: "primary-soft",
												"text-color": "primary"
											}, null, 8, ["label"])])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).stock,
												"onUpdate:modelValue": ($event) => unref(form).stock = $event,
												modelModifiers: { number: true },
												label: "المخزون",
												type: "number",
												min: "0",
												"error-messages": fieldErrors("stock")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).stock,
												"onUpdate:modelValue": ($event) => unref(form).stock = $event,
												modelModifiers: { number: true },
												label: "المخزون",
												type: "number",
												min: "0",
												"error-messages": fieldErrors("stock")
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
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).stock_alert,
												"onUpdate:modelValue": ($event) => unref(form).stock_alert = $event,
												modelModifiers: { number: true },
												label: "حد التنبيه بالمخزون",
												type: "number",
												min: "0",
												"error-messages": fieldErrors("stock_alert")
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).stock_alert,
												"onUpdate:modelValue": ($event) => unref(form).stock_alert = $event,
												modelModifiers: { number: true },
												label: "حد التنبيه بالمخزون",
												type: "number",
												min: "0",
												"error-messages": fieldErrors("stock_alert")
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
										md: "4"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).price,
											"onUpdate:modelValue": ($event) => unref(form).price = $event,
											label: "السعر *",
											type: "number",
											step: "0.001",
											min: "0",
											"error-messages": fieldErrors("price")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).price_prev,
											"onUpdate:modelValue": ($event) => unref(form).price_prev = $event,
											label: "السعر قبل الخصم",
											type: "number",
											step: "0.001",
											min: "0",
											"error-messages": fieldErrors("price_prev")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx(() => [createVNode("div", { class: "text-body-2 text-slate-600 d-flex align-center h-100" }, [createVNode(_component_BaseBadge, {
											label: `العملة: ${currencyCode}`,
											color: "primary-soft",
											"text-color": "primary"
										}, null, 8, ["label"])])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).stock,
											"onUpdate:modelValue": ($event) => unref(form).stock = $event,
											modelModifiers: { number: true },
											label: "المخزون",
											type: "number",
											min: "0",
											"error-messages": fieldErrors("stock")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).stock_alert,
											"onUpdate:modelValue": ($event) => unref(form).stock_alert = $event,
											modelModifiers: { number: true },
											label: "حد التنبيه بالمخزون",
											type: "number",
											min: "0",
											"error-messages": fieldErrors("stock_alert")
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
					} else return [createVNode("h3", { class: "text-h6 font-weight-bold mb-4 d-flex align-center gap-2" }, [createVNode(VIcon, {
						size: "20",
						color: "primary"
					}, {
						default: withCtx(() => [createTextVNode("mdi-currency-usd")]),
						_: 1
					}), createTextVNode(" التسعير والمخزون ")]), createVNode(VRow, null, {
						default: withCtx(() => [
							createVNode(VCol, {
								cols: "12",
								md: "4"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).price,
									"onUpdate:modelValue": ($event) => unref(form).price = $event,
									label: "السعر *",
									type: "number",
									step: "0.001",
									min: "0",
									"error-messages": fieldErrors("price")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							}),
							createVNode(VCol, {
								cols: "12",
								md: "4"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).price_prev,
									"onUpdate:modelValue": ($event) => unref(form).price_prev = $event,
									label: "السعر قبل الخصم",
									type: "number",
									step: "0.001",
									min: "0",
									"error-messages": fieldErrors("price_prev")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							}),
							createVNode(VCol, {
								cols: "12",
								md: "4"
							}, {
								default: withCtx(() => [createVNode("div", { class: "text-body-2 text-slate-600 d-flex align-center h-100" }, [createVNode(_component_BaseBadge, {
									label: `العملة: ${currencyCode}`,
									color: "primary-soft",
									"text-color": "primary"
								}, null, 8, ["label"])])]),
								_: 1
							}),
							createVNode(VCol, {
								cols: "12",
								md: "4"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).stock,
									"onUpdate:modelValue": ($event) => unref(form).stock = $event,
									modelModifiers: { number: true },
									label: "المخزون",
									type: "number",
									min: "0",
									"error-messages": fieldErrors("stock")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							}),
							createVNode(VCol, {
								cols: "12",
								md: "4"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).stock_alert,
									"onUpdate:modelValue": ($event) => unref(form).stock_alert = $event,
									modelModifiers: { number: true },
									label: "حد التنبيه بالمخزون",
									type: "number",
									min: "0",
									"error-messages": fieldErrors("stock_alert")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2"${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "20",
							color: "primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-text-box-outline`);
								else return [createTextVNode("mdi-text-box-outline")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(` الوصف </h3>`);
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).short_description,
							"onUpdate:modelValue": ($event) => unref(form).short_description = $event,
							label: "وصف مختصر",
							maxlength: "500",
							"error-messages": fieldErrors("short_description")
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(form).full_description,
							"onUpdate:modelValue": ($event) => unref(form).full_description = $event,
							label: "الوصف الكامل",
							multiline: true,
							maxlength: "20000",
							class: "mt-4",
							"error-messages": fieldErrors("full_description")
						}, null, _parent, _scopeId));
					} else return [
						createVNode("h3", { class: "text-h6 font-weight-bold mb-4 d-flex align-center gap-2" }, [createVNode(VIcon, {
							size: "20",
							color: "primary"
						}, {
							default: withCtx(() => [createTextVNode("mdi-text-box-outline")]),
							_: 1
						}), createTextVNode(" الوصف ")]),
						createVNode(_component_BaseTextField, {
							modelValue: unref(form).short_description,
							"onUpdate:modelValue": ($event) => unref(form).short_description = $event,
							label: "وصف مختصر",
							maxlength: "500",
							"error-messages": fieldErrors("short_description")
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"error-messages"
						]),
						createVNode(_component_BaseTextField, {
							modelValue: unref(form).full_description,
							"onUpdate:modelValue": ($event) => unref(form).full_description = $event,
							label: "الوصف الكامل",
							multiline: true,
							maxlength: "20000",
							class: "mt-4",
							"error-messages": fieldErrors("full_description")
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"error-messages"
						])
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2"${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "20",
							color: "primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-truck-outline`);
								else return [createTextVNode("mdi-truck-outline")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(` الشحن والمواصفات </h3>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "6",
										md: "2"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).weight_grams,
												"onUpdate:modelValue": ($event) => unref(form).weight_grams = $event,
												modelModifiers: { number: true },
												label: "الوزن (غم)",
												type: "number",
												min: "0"
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).weight_grams,
												"onUpdate:modelValue": ($event) => unref(form).weight_grams = $event,
												modelModifiers: { number: true },
												label: "الوزن (غم)",
												type: "number",
												min: "0"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "6",
										md: "3"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).length_cm,
												"onUpdate:modelValue": ($event) => unref(form).length_cm = $event,
												modelModifiers: { number: true },
												label: "الطول (سم)",
												type: "number",
												min: "0"
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).length_cm,
												"onUpdate:modelValue": ($event) => unref(form).length_cm = $event,
												modelModifiers: { number: true },
												label: "الطول (سم)",
												type: "number",
												min: "0"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "6",
										md: "3"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).width_cm,
												"onUpdate:modelValue": ($event) => unref(form).width_cm = $event,
												modelModifiers: { number: true },
												label: "العرض (سم)",
												type: "number",
												min: "0"
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).width_cm,
												"onUpdate:modelValue": ($event) => unref(form).width_cm = $event,
												modelModifiers: { number: true },
												label: "العرض (سم)",
												type: "number",
												min: "0"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "6",
										md: "3"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).height_cm,
												"onUpdate:modelValue": ($event) => unref(form).height_cm = $event,
												modelModifiers: { number: true },
												label: "الارتفاع (سم)",
												type: "number",
												min: "0"
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).height_cm,
												"onUpdate:modelValue": ($event) => unref(form).height_cm = $event,
												modelModifiers: { number: true },
												label: "الارتفاع (سم)",
												type: "number",
												min: "0"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "6",
										md: "3"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).lead_time_days,
												"onUpdate:modelValue": ($event) => unref(form).lead_time_days = $event,
												modelModifiers: { number: true },
												label: "مدة التجهيز (أيام)",
												type: "number",
												min: "0",
												max: "365"
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).lead_time_days,
												"onUpdate:modelValue": ($event) => unref(form).lead_time_days = $event,
												modelModifiers: { number: true },
												label: "مدة التجهيز (أيام)",
												type: "number",
												min: "0",
												max: "365"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "9"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).warranty,
												"onUpdate:modelValue": ($event) => unref(form).warranty = $event,
												label: "الضمان",
												multiline: true
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).warranty,
												"onUpdate:modelValue": ($event) => unref(form).warranty = $event,
												label: "الضمان",
												multiline: true
											}, null, 8, ["modelValue", "onUpdate:modelValue"])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, { cols: "12" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: unref(form).shipping_info,
												"onUpdate:modelValue": ($event) => unref(form).shipping_info = $event,
												label: "معلومات الشحن (JSON اختياري)",
												multiline: true,
												hint: "مثال: {\"free_over\":\"50.000\",\"note\":\"شحن سريع\"}"
											}, null, _parent, _scopeId));
											else return [createVNode(_component_BaseTextField, {
												modelValue: unref(form).shipping_info,
												"onUpdate:modelValue": ($event) => unref(form).shipping_info = $event,
												label: "معلومات الشحن (JSON اختياري)",
												multiline: true,
												hint: "مثال: {\"free_over\":\"50.000\",\"note\":\"شحن سريع\"}"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCol, {
										cols: "6",
										md: "2"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).weight_grams,
											"onUpdate:modelValue": ($event) => unref(form).weight_grams = $event,
											modelModifiers: { number: true },
											label: "الوزن (غم)",
											type: "number",
											min: "0"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "6",
										md: "3"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).length_cm,
											"onUpdate:modelValue": ($event) => unref(form).length_cm = $event,
											modelModifiers: { number: true },
											label: "الطول (سم)",
											type: "number",
											min: "0"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "6",
										md: "3"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).width_cm,
											"onUpdate:modelValue": ($event) => unref(form).width_cm = $event,
											modelModifiers: { number: true },
											label: "العرض (سم)",
											type: "number",
											min: "0"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "6",
										md: "3"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).height_cm,
											"onUpdate:modelValue": ($event) => unref(form).height_cm = $event,
											modelModifiers: { number: true },
											label: "الارتفاع (سم)",
											type: "number",
											min: "0"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "6",
										md: "3"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).lead_time_days,
											"onUpdate:modelValue": ($event) => unref(form).lead_time_days = $event,
											modelModifiers: { number: true },
											label: "مدة التجهيز (أيام)",
											type: "number",
											min: "0",
											max: "365"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "9"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).warranty,
											"onUpdate:modelValue": ($event) => unref(form).warranty = $event,
											label: "الضمان",
											multiline: true
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									}),
									createVNode(VCol, { cols: "12" }, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: unref(form).shipping_info,
											"onUpdate:modelValue": ($event) => unref(form).shipping_info = $event,
											label: "معلومات الشحن (JSON اختياري)",
											multiline: true,
											hint: "مثال: {\"free_over\":\"50.000\",\"note\":\"شحن سريع\"}"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode("h3", { class: "text-h6 font-weight-bold mb-4 d-flex align-center gap-2" }, [createVNode(VIcon, {
						size: "20",
						color: "primary"
					}, {
						default: withCtx(() => [createTextVNode("mdi-truck-outline")]),
						_: 1
					}), createTextVNode(" الشحن والمواصفات ")]), createVNode(VRow, null, {
						default: withCtx(() => [
							createVNode(VCol, {
								cols: "6",
								md: "2"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).weight_grams,
									"onUpdate:modelValue": ($event) => unref(form).weight_grams = $event,
									modelModifiers: { number: true },
									label: "الوزن (غم)",
									type: "number",
									min: "0"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								_: 1
							}),
							createVNode(VCol, {
								cols: "6",
								md: "3"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).length_cm,
									"onUpdate:modelValue": ($event) => unref(form).length_cm = $event,
									modelModifiers: { number: true },
									label: "الطول (سم)",
									type: "number",
									min: "0"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								_: 1
							}),
							createVNode(VCol, {
								cols: "6",
								md: "3"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).width_cm,
									"onUpdate:modelValue": ($event) => unref(form).width_cm = $event,
									modelModifiers: { number: true },
									label: "العرض (سم)",
									type: "number",
									min: "0"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								_: 1
							}),
							createVNode(VCol, {
								cols: "6",
								md: "3"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).height_cm,
									"onUpdate:modelValue": ($event) => unref(form).height_cm = $event,
									modelModifiers: { number: true },
									label: "الارتفاع (سم)",
									type: "number",
									min: "0"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								_: 1
							}),
							createVNode(VCol, {
								cols: "6",
								md: "3"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).lead_time_days,
									"onUpdate:modelValue": ($event) => unref(form).lead_time_days = $event,
									modelModifiers: { number: true },
									label: "مدة التجهيز (أيام)",
									type: "number",
									min: "0",
									max: "365"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								_: 1
							}),
							createVNode(VCol, {
								cols: "12",
								md: "9"
							}, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).warranty,
									"onUpdate:modelValue": ($event) => unref(form).warranty = $event,
									label: "الضمان",
									multiline: true
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								_: 1
							}),
							createVNode(VCol, { cols: "12" }, {
								default: withCtx(() => [createVNode(_component_BaseTextField, {
									modelValue: unref(form).shipping_info,
									"onUpdate:modelValue": ($event) => unref(form).shipping_info = $event,
									label: "معلومات الشحن (JSON اختياري)",
									multiline: true,
									hint: "مثال: {\"free_over\":\"50.000\",\"note\":\"شحن سريع\"}"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2"${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "20",
							color: "primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-magnify-scan`);
								else return [createTextVNode("mdi-magnify-scan")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(` تحسين محركات البحث (SEO) </h3>`);
						_push(ssrRenderComponent(_component_BaseTextField, {
							modelValue: unref(seoJson),
							"onUpdate:modelValue": ($event) => isRef(seoJson) ? seoJson.value = $event : null,
							class: "mb-2",
							label: "بيانات SEO (JSON اختياري)",
							multiline: true,
							hint: "مثال: {\"meta_title\":\"...\",\"meta_description\":\"...\"}"
						}, null, _parent, _scopeId));
						_push(`<p class="text-caption text-slate-500 mb-0"${_scopeId}> يمكنك ترك الحقل فارغًا وسيُشتق العنوان والوصف تلقائيًا من بيانات المنتج. </p>`);
					} else return [
						createVNode("h3", { class: "text-h6 font-weight-bold mb-4 d-flex align-center gap-2" }, [createVNode(VIcon, {
							size: "20",
							color: "primary"
						}, {
							default: withCtx(() => [createTextVNode("mdi-magnify-scan")]),
							_: 1
						}), createTextVNode(" تحسين محركات البحث (SEO) ")]),
						createVNode(_component_BaseTextField, {
							modelValue: unref(seoJson),
							"onUpdate:modelValue": ($event) => isRef(seoJson) ? seoJson.value = $event : null,
							class: "mb-2",
							label: "بيانات SEO (JSON اختياري)",
							multiline: true,
							hint: "مثال: {\"meta_title\":\"...\",\"meta_description\":\"...\"}"
						}, null, 8, ["modelValue", "onUpdate:modelValue"]),
						createVNode("p", { class: "text-caption text-slate-500 mb-0" }, " يمكنك ترك الحقل فارغًا وسيُشتق العنوان والوصف تلقائيًا من بيانات المنتج. ")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2"${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "20",
							color: "primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-image-multiple-outline`);
								else return [createTextVNode("mdi-image-multiple-outline")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(` الصور والفيديو </h3>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<div class="text-subtitle-2 font-weight-bold mb-2"${_scopeId}>الصورة الرئيسية</div>`);
												_push(ssrRenderComponent(VFileInput, {
													modelValue: unref(mainImageFiles),
													"onUpdate:modelValue": ($event) => isRef(mainImageFiles) ? mainImageFiles.value = $event : null,
													accept: "image/*",
													"prepend-icon": "mdi-image-outline",
													label: "اختر صورة رئيسية",
													density: "comfortable",
													variant: "outlined",
													"hide-details": "",
													"error-messages": fieldErrors("main_image")
												}, null, _parent, _scopeId));
											} else return [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "الصورة الرئيسية"), createVNode(VFileInput, {
												modelValue: unref(mainImageFiles),
												"onUpdate:modelValue": ($event) => isRef(mainImageFiles) ? mainImageFiles.value = $event : null,
												accept: "image/*",
												"prepend-icon": "mdi-image-outline",
												label: "اختر صورة رئيسية",
												density: "comfortable",
												variant: "outlined",
												"hide-details": "",
												"error-messages": fieldErrors("main_image")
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
											if (_push) {
												_push(`<div class="text-subtitle-2 font-weight-bold mb-2"${_scopeId}>صور إضافية</div>`);
												_push(ssrRenderComponent(VFileInput, {
													modelValue: unref(imageFiles),
													"onUpdate:modelValue": ($event) => isRef(imageFiles) ? imageFiles.value = $event : null,
													accept: "image/*",
													multiple: "",
													"prepend-icon": "mdi-image-multiple-outline",
													label: "اختر صورًا (بترتيب اختياري)",
													density: "comfortable",
													variant: "outlined",
													"hide-details": "",
													"error-messages": prefixFieldErrors("images")
												}, null, _parent, _scopeId));
											} else return [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "صور إضافية"), createVNode(VFileInput, {
												modelValue: unref(imageFiles),
												"onUpdate:modelValue": ($event) => isRef(imageFiles) ? imageFiles.value = $event : null,
												accept: "image/*",
												multiple: "",
												"prepend-icon": "mdi-image-multiple-outline",
												label: "اختر صورًا (بترتيب اختياري)",
												density: "comfortable",
												variant: "outlined",
												"hide-details": "",
												"error-messages": prefixFieldErrors("images")
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, { cols: "12" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<div class="text-subtitle-2 font-weight-bold mb-2"${_scopeId}>روابط فيديو</div><!--[-->`);
												ssrRenderList(unref(form).videos, (video, i) => {
													_push(`<div class="d-flex align-center gap-2 mb-2"${_scopeId}>`);
													_push(ssrRenderComponent(_component_BaseTextField, {
														modelValue: video.url,
														"onUpdate:modelValue": ($event) => video.url = $event,
														label: "رابط الفيديو (YouTube/MP4)",
														class: "flex-grow-1",
														"hide-details": ""
													}, null, _parent, _scopeId));
													_push(ssrRenderComponent(VBtn, {
														icon: "",
														variant: "text",
														color: "error",
														onClick: ($event) => unref(form).videos.splice(i, 1)
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VIcon, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`mdi-delete-outline`);
																	else return [createTextVNode("mdi-delete-outline")];
																}),
																_: 2
															}, _parent, _scopeId));
															else return [createVNode(VIcon, null, {
																default: withCtx(() => [createTextVNode("mdi-delete-outline")]),
																_: 1
															})];
														}),
														_: 2
													}, _parent, _scopeId));
													_push(`</div>`);
												});
												_push(`<!--]-->`);
												_push(ssrRenderComponent(_component_BaseButton, {
													size: "small",
													variant: "outline",
													color: "primary",
													"prepend-icon": "mdi-plus",
													onClick: ($event) => unref(form).videos.push({ url: "" })
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(` إضافة فيديو `);
														else return [createTextVNode(" إضافة فيديو ")];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [
												createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "روابط فيديو"),
												(openBlock(true), createBlock(Fragment, null, renderList(unref(form).videos, (video, i) => {
													return openBlock(), createBlock("div", {
														key: i,
														class: "d-flex align-center gap-2 mb-2"
													}, [createVNode(_component_BaseTextField, {
														modelValue: video.url,
														"onUpdate:modelValue": ($event) => video.url = $event,
														label: "رابط الفيديو (YouTube/MP4)",
														class: "flex-grow-1",
														"hide-details": ""
													}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(VBtn, {
														icon: "",
														variant: "text",
														color: "error",
														onClick: ($event) => unref(form).videos.splice(i, 1)
													}, {
														default: withCtx(() => [createVNode(VIcon, null, {
															default: withCtx(() => [createTextVNode("mdi-delete-outline")]),
															_: 1
														})]),
														_: 1
													}, 8, ["onClick"])]);
												}), 128)),
												createVNode(_component_BaseButton, {
													size: "small",
													variant: "outline",
													color: "primary",
													"prepend-icon": "mdi-plus",
													onClick: ($event) => unref(form).videos.push({ url: "" })
												}, {
													default: withCtx(() => [createTextVNode(" إضافة فيديو ")]),
													_: 1
												}, 8, ["onClick"])
											];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "الصورة الرئيسية"), createVNode(VFileInput, {
											modelValue: unref(mainImageFiles),
											"onUpdate:modelValue": ($event) => isRef(mainImageFiles) ? mainImageFiles.value = $event : null,
											accept: "image/*",
											"prepend-icon": "mdi-image-outline",
											label: "اختر صورة رئيسية",
											density: "comfortable",
											variant: "outlined",
											"hide-details": "",
											"error-messages": fieldErrors("main_image")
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
										default: withCtx(() => [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "صور إضافية"), createVNode(VFileInput, {
											modelValue: unref(imageFiles),
											"onUpdate:modelValue": ($event) => isRef(imageFiles) ? imageFiles.value = $event : null,
											accept: "image/*",
											multiple: "",
											"prepend-icon": "mdi-image-multiple-outline",
											label: "اختر صورًا (بترتيب اختياري)",
											density: "comfortable",
											variant: "outlined",
											"hide-details": "",
											"error-messages": prefixFieldErrors("images")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, { cols: "12" }, {
										default: withCtx(() => [
											createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "روابط فيديو"),
											(openBlock(true), createBlock(Fragment, null, renderList(unref(form).videos, (video, i) => {
												return openBlock(), createBlock("div", {
													key: i,
													class: "d-flex align-center gap-2 mb-2"
												}, [createVNode(_component_BaseTextField, {
													modelValue: video.url,
													"onUpdate:modelValue": ($event) => video.url = $event,
													label: "رابط الفيديو (YouTube/MP4)",
													class: "flex-grow-1",
													"hide-details": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(VBtn, {
													icon: "",
													variant: "text",
													color: "error",
													onClick: ($event) => unref(form).videos.splice(i, 1)
												}, {
													default: withCtx(() => [createVNode(VIcon, null, {
														default: withCtx(() => [createTextVNode("mdi-delete-outline")]),
														_: 1
													})]),
													_: 1
												}, 8, ["onClick"])]);
											}), 128)),
											createVNode(_component_BaseButton, {
												size: "small",
												variant: "outline",
												color: "primary",
												"prepend-icon": "mdi-plus",
												onClick: ($event) => unref(form).videos.push({ url: "" })
											}, {
												default: withCtx(() => [createTextVNode(" إضافة فيديو ")]),
												_: 1
											}, 8, ["onClick"])
										]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode("h3", { class: "text-h6 font-weight-bold mb-4 d-flex align-center gap-2" }, [createVNode(VIcon, {
						size: "20",
						color: "primary"
					}, {
						default: withCtx(() => [createTextVNode("mdi-image-multiple-outline")]),
						_: 1
					}), createTextVNode(" الصور والفيديو ")]), createVNode(VRow, null, {
						default: withCtx(() => [
							createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "الصورة الرئيسية"), createVNode(VFileInput, {
									modelValue: unref(mainImageFiles),
									"onUpdate:modelValue": ($event) => isRef(mainImageFiles) ? mainImageFiles.value = $event : null,
									accept: "image/*",
									"prepend-icon": "mdi-image-outline",
									label: "اختر صورة رئيسية",
									density: "comfortable",
									variant: "outlined",
									"hide-details": "",
									"error-messages": fieldErrors("main_image")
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
								default: withCtx(() => [createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "صور إضافية"), createVNode(VFileInput, {
									modelValue: unref(imageFiles),
									"onUpdate:modelValue": ($event) => isRef(imageFiles) ? imageFiles.value = $event : null,
									accept: "image/*",
									multiple: "",
									"prepend-icon": "mdi-image-multiple-outline",
									label: "اختر صورًا (بترتيب اختياري)",
									density: "comfortable",
									variant: "outlined",
									"hide-details": "",
									"error-messages": prefixFieldErrors("images")
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								_: 1
							}),
							createVNode(VCol, { cols: "12" }, {
								default: withCtx(() => [
									createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "روابط فيديو"),
									(openBlock(true), createBlock(Fragment, null, renderList(unref(form).videos, (video, i) => {
										return openBlock(), createBlock("div", {
											key: i,
											class: "d-flex align-center gap-2 mb-2"
										}, [createVNode(_component_BaseTextField, {
											modelValue: video.url,
											"onUpdate:modelValue": ($event) => video.url = $event,
											label: "رابط الفيديو (YouTube/MP4)",
											class: "flex-grow-1",
											"hide-details": ""
										}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(VBtn, {
											icon: "",
											variant: "text",
											color: "error",
											onClick: ($event) => unref(form).videos.splice(i, 1)
										}, {
											default: withCtx(() => [createVNode(VIcon, null, {
												default: withCtx(() => [createTextVNode("mdi-delete-outline")]),
												_: 1
											})]),
											_: 1
										}, 8, ["onClick"])]);
									}), 128)),
									createVNode(_component_BaseButton, {
										size: "small",
										variant: "outline",
										color: "primary",
										"prepend-icon": "mdi-plus",
										onClick: ($event) => unref(form).videos.push({ url: "" })
									}, {
										default: withCtx(() => [createTextVNode(" إضافة فيديو ")]),
										_: 1
									}, 8, ["onClick"])
								]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<h3 class="text-h6 font-weight-bold mb-1 d-flex align-center gap-2"${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "20",
							color: "primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-tune-variant`);
								else return [createTextVNode("mdi-tune-variant")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(` التراكيب (Variants) </h3><p class="text-body-2 text-slate-600 mb-4"${_scopeId}>أضف تركيبات خاصة مثل (الحجم/اللون) مع أسعار ومخزون مستقل لكل منها.</p>`);
						if (unref(submitError)) _push(ssrRenderComponent(VAlert, {
							text: `${unref(submitError)}. يمكنك إزالة التراكيب أثناء التحرير ثم إعادة حفظها.`,
							type: "warning",
							variant: "tonal",
							class: "mb-4",
							border: ""
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(`<!--[-->`);
						ssrRenderList(unref(form).variants, (variant, vi) => {
							_push(`<div class="border rounded-lg pa-4 mb-4"${_scopeId}><div class="d-flex align-center justify-space-between mb-3"${_scopeId}><div class="font-weight-bold"${_scopeId}>تركيبة #${ssrInterpolate(vi + 1)}</div>`);
							_push(ssrRenderComponent(VBtn, {
								icon: "",
								variant: "text",
								color: "error",
								size: "small",
								onClick: ($event) => unref(form).variants.splice(vi, 1)
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(VIcon, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`mdi-delete-outline`);
											else return [createTextVNode("mdi-delete-outline")];
										}),
										_: 2
									}, _parent, _scopeId));
									else return [createVNode(VIcon, null, {
										default: withCtx(() => [createTextVNode("mdi-delete-outline")]),
										_: 1
									})];
								}),
								_: 2
							}, _parent, _scopeId));
							_push(`</div><!--[-->`);
							ssrRenderList(variant.attributeKeys, (attr, ai) => {
								_push(`<div class="d-flex align-center gap-2 mb-2"${_scopeId}>`);
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: attr.key,
									"onUpdate:modelValue": ($event) => attr.key = $event,
									label: "الخاصية (مثل: الحجم)",
									class: "flex-grow-1",
									style: { "max-width": "48%" },
									"hide-details": ""
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: attr.value,
									"onUpdate:modelValue": ($event) => attr.value = $event,
									label: "القيمة (مثل: M)",
									class: "flex-grow-1",
									"hide-details": "",
									onBlur: ($event) => updateAttrValue(vi)
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(VBtn, {
									icon: "",
									variant: "text",
									color: "error",
									size: "small",
									onClick: ($event) => removeAttr(vi, ai)
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VIcon, { size: "18" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`mdi-close`);
												else return [createTextVNode("mdi-close")];
											}),
											_: 2
										}, _parent, _scopeId));
										else return [createVNode(VIcon, { size: "18" }, {
											default: withCtx(() => [createTextVNode("mdi-close")]),
											_: 1
										})];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</div>`);
							});
							_push(`<!--]-->`);
							_push(ssrRenderComponent(_component_BaseButton, {
								size: "small",
								variant: "outline",
								color: "primary",
								"prepend-icon": "mdi-plus",
								class: "mb-3",
								onClick: ($event) => addAttr(vi)
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(` إضافة خاصية `);
									else return [createTextVNode(" إضافة خاصية ")];
								}),
								_: 2
							}, _parent, _scopeId));
							_push(ssrRenderComponent(VRow, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: variant.price,
													"onUpdate:modelValue": ($event) => variant.price = $event,
													label: "السعر",
													type: "number",
													step: "0.001",
													min: "0",
													"hide-details": ""
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: variant.price,
													"onUpdate:modelValue": ($event) => variant.price = $event,
													label: "السعر",
													type: "number",
													step: "0.001",
													min: "0",
													"hide-details": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: variant.price_prev,
													"onUpdate:modelValue": ($event) => variant.price_prev = $event,
													label: "السعر قبل الخصم",
													type: "number",
													step: "0.001",
													min: "0",
													"hide-details": ""
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: variant.price_prev,
													"onUpdate:modelValue": ($event) => variant.price_prev = $event,
													label: "السعر قبل الخصم",
													type: "number",
													step: "0.001",
													min: "0",
													"hide-details": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: variant.stock,
													"onUpdate:modelValue": ($event) => variant.stock = $event,
													modelModifiers: { number: true },
													label: "المخزون",
													type: "number",
													min: "0",
													"hide-details": ""
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: variant.stock,
													"onUpdate:modelValue": ($event) => variant.stock = $event,
													modelModifiers: { number: true },
													label: "المخزون",
													type: "number",
													min: "0",
													"hide-details": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: variant.stock_alert,
													"onUpdate:modelValue": ($event) => variant.stock_alert = $event,
													modelModifiers: { number: true },
													label: "حد التنبيه",
													type: "number",
													min: "0",
													"hide-details": ""
												}, null, _parent, _scopeId));
												else return [createVNode(_component_BaseTextField, {
													modelValue: variant.stock_alert,
													"onUpdate:modelValue": ($event) => variant.stock_alert = $event,
													modelModifiers: { number: true },
													label: "حد التنبيه",
													type: "number",
													min: "0",
													"hide-details": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])];
											}),
											_: 2
										}, _parent, _scopeId));
									} else return [
										createVNode(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: variant.price,
												"onUpdate:modelValue": ($event) => variant.price = $event,
												label: "السعر",
												type: "number",
												step: "0.001",
												min: "0",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 2
										}, 1024),
										createVNode(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: variant.price_prev,
												"onUpdate:modelValue": ($event) => variant.price_prev = $event,
												label: "السعر قبل الخصم",
												type: "number",
												step: "0.001",
												min: "0",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 2
										}, 1024),
										createVNode(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: variant.stock,
												"onUpdate:modelValue": ($event) => variant.stock = $event,
												modelModifiers: { number: true },
												label: "المخزون",
												type: "number",
												min: "0",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 2
										}, 1024),
										createVNode(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: variant.stock_alert,
												"onUpdate:modelValue": ($event) => variant.stock_alert = $event,
												modelModifiers: { number: true },
												label: "حد التنبيه",
												type: "number",
												min: "0",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 2
										}, 1024)
									];
								}),
								_: 2
							}, _parent, _scopeId));
							_push(`</div>`);
						});
						_push(`<!--]-->`);
						_push(ssrRenderComponent(_component_BaseButton, {
							variant: "outline",
							color: "primary",
							"prepend-icon": "mdi-plus",
							onClick: addVariant
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` إضافة تركيبة `);
								else return [createTextVNode(" إضافة تركيبة ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode("h3", { class: "text-h6 font-weight-bold mb-1 d-flex align-center gap-2" }, [createVNode(VIcon, {
							size: "20",
							color: "primary"
						}, {
							default: withCtx(() => [createTextVNode("mdi-tune-variant")]),
							_: 1
						}), createTextVNode(" التراكيب (Variants) ")]),
						createVNode("p", { class: "text-body-2 text-slate-600 mb-4" }, "أضف تركيبات خاصة مثل (الحجم/اللون) مع أسعار ومخزون مستقل لكل منها."),
						unref(submitError) ? (openBlock(), createBlock(VAlert, {
							key: 0,
							text: `${unref(submitError)}. يمكنك إزالة التراكيب أثناء التحرير ثم إعادة حفظها.`,
							type: "warning",
							variant: "tonal",
							class: "mb-4",
							border: ""
						}, null, 8, ["text"])) : createCommentVNode("", true),
						(openBlock(true), createBlock(Fragment, null, renderList(unref(form).variants, (variant, vi) => {
							return openBlock(), createBlock("div", {
								key: vi,
								class: "border rounded-lg pa-4 mb-4"
							}, [
								createVNode("div", { class: "d-flex align-center justify-space-between mb-3" }, [createVNode("div", { class: "font-weight-bold" }, "تركيبة #" + toDisplayString(vi + 1), 1), createVNode(VBtn, {
									icon: "",
									variant: "text",
									color: "error",
									size: "small",
									onClick: ($event) => unref(form).variants.splice(vi, 1)
								}, {
									default: withCtx(() => [createVNode(VIcon, null, {
										default: withCtx(() => [createTextVNode("mdi-delete-outline")]),
										_: 1
									})]),
									_: 1
								}, 8, ["onClick"])]),
								(openBlock(true), createBlock(Fragment, null, renderList(variant.attributeKeys, (attr, ai) => {
									return openBlock(), createBlock("div", {
										key: ai,
										class: "d-flex align-center gap-2 mb-2"
									}, [
										createVNode(_component_BaseTextField, {
											modelValue: attr.key,
											"onUpdate:modelValue": ($event) => attr.key = $event,
											label: "الخاصية (مثل: الحجم)",
											class: "flex-grow-1",
											style: { "max-width": "48%" },
											"hide-details": ""
										}, null, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode(_component_BaseTextField, {
											modelValue: attr.value,
											"onUpdate:modelValue": ($event) => attr.value = $event,
											label: "القيمة (مثل: M)",
											class: "flex-grow-1",
											"hide-details": "",
											onBlur: ($event) => updateAttrValue(vi)
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"onBlur"
										]),
										createVNode(VBtn, {
											icon: "",
											variant: "text",
											color: "error",
											size: "small",
											onClick: ($event) => removeAttr(vi, ai)
										}, {
											default: withCtx(() => [createVNode(VIcon, { size: "18" }, {
												default: withCtx(() => [createTextVNode("mdi-close")]),
												_: 1
											})]),
											_: 1
										}, 8, ["onClick"])
									]);
								}), 128)),
								createVNode(_component_BaseButton, {
									size: "small",
									variant: "outline",
									color: "primary",
									"prepend-icon": "mdi-plus",
									class: "mb-3",
									onClick: ($event) => addAttr(vi)
								}, {
									default: withCtx(() => [createTextVNode(" إضافة خاصية ")]),
									_: 1
								}, 8, ["onClick"]),
								createVNode(VRow, null, {
									default: withCtx(() => [
										createVNode(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: variant.price,
												"onUpdate:modelValue": ($event) => variant.price = $event,
												label: "السعر",
												type: "number",
												step: "0.001",
												min: "0",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 2
										}, 1024),
										createVNode(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: variant.price_prev,
												"onUpdate:modelValue": ($event) => variant.price_prev = $event,
												label: "السعر قبل الخصم",
												type: "number",
												step: "0.001",
												min: "0",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 2
										}, 1024),
										createVNode(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: variant.stock,
												"onUpdate:modelValue": ($event) => variant.stock = $event,
												modelModifiers: { number: true },
												label: "المخزون",
												type: "number",
												min: "0",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 2
										}, 1024),
										createVNode(VCol, {
											cols: "6",
											md: "3"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: variant.stock_alert,
												"onUpdate:modelValue": ($event) => variant.stock_alert = $event,
												modelModifiers: { number: true },
												label: "حد التنبيه",
												type: "number",
												min: "0",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 2
										}, 1024)
									]),
									_: 2
								}, 1024)
							]);
						}), 128)),
						createVNode(_component_BaseButton, {
							variant: "outline",
							color: "primary",
							"prepend-icon": "mdi-plus",
							onClick: addVariant
						}, {
							default: withCtx(() => [createTextVNode(" إضافة تركيبة ")]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`<div class="d-flex gap-3 justify-end">`);
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "إلغاء",
				variant: "outline",
				color: "slate",
				onClick: ($event) => _ctx.$emit("cancel")
			}, null, _parent));
			_push(ssrRenderComponent(_component_BaseButton, {
				label: unref(submitLabel),
				color: "primary",
				loading: unref(submitting),
				disabled: unref(submitting),
				type: "submit",
				"prepend-icon": "mdi-content-save-outline",
				"min-height": "44"
			}, null, _parent));
			_push(`</div></div></form>`);
		};
	}
});
//#endregion
//#region app/components/feature/MerchantProductForm.vue
var _sfc_setup = MerchantProductForm_vue_vue_type_script_setup_true_lang_default.setup;
MerchantProductForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/MerchantProductForm.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var MerchantProductForm_default = Object.assign(MerchantProductForm_vue_vue_type_script_setup_true_lang_default, { __name: "MerchantProductForm" });

export { MerchantProductForm_default as M };
//# sourceMappingURL=MerchantProductForm-DO7lnR_R.mjs.map
