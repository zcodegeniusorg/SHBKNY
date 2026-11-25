import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VCard } from './VCard-DcnrgeKe.mjs';
import { defineComponent, mergeProps, withCtx, renderSlot, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/base/BaseCard.vue?vue&type=script&setup=true&lang.ts
var BaseCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BaseCard",
	__ssrInlineRender: true,
	props: {
		rounded: {
			type: [String, Boolean],
			default: "xl"
		},
		border: {
			type: Boolean,
			default: true
		},
		to: { default: void 0 },
		hoverable: {
			type: Boolean,
			default: false
		},
		hover: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(VCard, mergeProps({
				rounded: __props.rounded,
				border: __props.border,
				elevation: 0,
				to: __props.to,
				class: ["shk-card", [(__props.hoverable || __props.hover) && "shk-card--hoverable"]]
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default", {}, void 0, true)];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/base/BaseCard.vue
var _sfc_setup = BaseCard_vue_vue_type_script_setup_true_lang_default.setup;
BaseCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseCard.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var BaseCard_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(BaseCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-cac1292d"]]), { __name: "BaseCard" });

export { BaseCard_default as B };
//# sourceMappingURL=BaseCard-DVVmWzxZ.mjs.map
