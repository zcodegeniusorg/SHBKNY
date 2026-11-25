import { V as VSelect } from './VSelect-u-UCs2f0.mjs';
import { defineComponent, useModel, mergeProps, mergeModels, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';

//#region app/components/base/BaseSelect.vue?vue&type=script&setup=true&lang.ts
var BaseSelect_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BaseSelect",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		items: { default: () => [] },
		label: { default: void 0 },
		itemTitle: { default: "title" },
		itemValue: { default: "value" },
		variant: { default: "outlined" },
		density: { default: "comfortable" },
		multiple: {
			type: Boolean,
			default: false
		},
		clearable: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		returnObject: {
			type: Boolean,
			default: false
		}
	}, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const model = useModel(__props, "modelValue");
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(VSelect, mergeProps({
				modelValue: model.value,
				"onUpdate:modelValue": ($event) => model.value = $event
			}, _ctx.$attrs, {
				items: __props.items,
				label: __props.label ?? "",
				"item-title": __props.itemTitle,
				"item-value": __props.itemValue,
				variant: __props.variant,
				density: __props.density,
				multiple: __props.multiple,
				clearable: __props.clearable,
				disabled: __props.disabled,
				"return-object": __props.returnObject
			}, _attrs), null, _parent));
		};
	}
});
//#endregion
//#region app/components/base/BaseSelect.vue
var _sfc_setup = BaseSelect_vue_vue_type_script_setup_true_lang_default.setup;
BaseSelect_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseSelect.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var BaseSelect_default = Object.assign(BaseSelect_vue_vue_type_script_setup_true_lang_default, { __name: "BaseSelect" });

export { BaseSelect_default as B };
//# sourceMappingURL=BaseSelect-D0B2YwFA.mjs.map
