import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { defineComponent, computed, mergeProps, unref, withCtx, renderSlot, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot, ssrInterpolate } from 'vue/server-renderer';

//#region app/components/base/BaseButton.vue?vue&type=script&setup=true&lang.ts
var BaseButton_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BaseButton",
	__ssrInlineRender: true,
	props: {
		label: { default: "" },
		variant: { default: "solid" },
		color: { default: void 0 },
		rounded: {
			type: [
				String,
				Number,
				Boolean
			],
			default: "lg"
		},
		minHeight: { default: 44 },
		loading: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		block: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const props = __props;
		const vuetifyVariant = computed(() => {
			switch (props.variant) {
				case "outline": return "outlined";
				case "ghost": return "text";
				case "soft": return "tonal";
				case "link": return "text";
				default: return "flat";
			}
		});
		const resolvedColor = computed(() => {
			if (props.color) return props.color;
			if (props.variant === "ghost" || props.variant === "link") return "primary";
			if (props.variant === "soft") return "primary-soft";
			return "primary";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(VBtn, mergeProps(_ctx.$attrs, {
				variant: unref(vuetifyVariant),
				color: unref(resolvedColor),
				rounded: __props.rounded,
				"min-height": __props.minHeight,
				disabled: __props.disabled,
				loading: __props.loading,
				block: __props.block,
				class: ["shk-btn", [`shk-btn--${props.variant}`, { "shk-btn--gold": props.variant === "solid" && unref(resolvedColor) === "accent" }]]
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, () => {
						_push(`${ssrInterpolate(__props.label)}`);
					}, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default", {}, () => [createTextVNode(toDisplayString(__props.label), 1)], true)];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/base/BaseButton.vue
var _sfc_setup = BaseButton_vue_vue_type_script_setup_true_lang_default.setup;
BaseButton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseButton.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var BaseButton_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(BaseButton_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-98b8c4dd"]]), { __name: "BaseButton" });

export { BaseButton_default as B };
//# sourceMappingURL=BaseButton-D2kebudy.mjs.map
