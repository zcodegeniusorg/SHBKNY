import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { defineComponent, useModel, mergeProps, mergeModels, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';

//#region app/components/base/BaseTextField.vue?vue&type=script&setup=true&lang.ts
var BaseTextField_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BaseTextField",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		label: { default: void 0 },
		type: { default: "text" },
		variant: { default: "outlined" },
		density: { default: "comfortable" },
		required: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		readonly: {
			type: Boolean,
			default: false
		},
		clearable: {
			type: Boolean,
			default: false
		},
		persistentHint: {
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
			_push(ssrRenderComponent(VTextField, mergeProps({
				modelValue: model.value,
				"onUpdate:modelValue": ($event) => model.value = $event
			}, _ctx.$attrs, {
				label: __props.label ?? "",
				type: __props.type ?? "text",
				variant: __props.variant,
				density: __props.density,
				required: __props.required,
				disabled: __props.disabled,
				readonly: __props.readonly,
				clearable: __props.clearable,
				"persistent-hint": __props.persistentHint
			}, _attrs), null, _parent));
		};
	}
});
//#endregion
//#region app/components/base/BaseTextField.vue
var _sfc_setup = BaseTextField_vue_vue_type_script_setup_true_lang_default.setup;
BaseTextField_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseTextField.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var BaseTextField_default = Object.assign(BaseTextField_vue_vue_type_script_setup_true_lang_default, { __name: "BaseTextField" });

export { BaseTextField_default as B };
//# sourceMappingURL=BaseTextField-BKcQlV4m.mjs.map
