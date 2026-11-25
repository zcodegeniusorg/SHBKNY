import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VCard } from './VCard-DcnrgeKe.mjs';
import { V as VSkeletonLoader } from './VSkeletonLoader-Ck-glZch.mjs';
import { defineComponent, computed, mergeProps, withCtx, unref, createVNode, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';

//#region app/components/base/BaseSkeleton.vue?vue&type=script&setup=true&lang.ts
var BaseSkeleton_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BaseSkeleton",
	__ssrInlineRender: true,
	props: {
		type: { default: "card" },
		lines: { default: 3 },
		rounded: { default: "xl" }
	},
	setup(__props) {
		const props = __props;
		const skeletonType = computed(() => {
			return {
				card: "image, list-item-three-line",
				list: `list-item@${props.lines}`,
				article: "heading, list-item-two-line, divider, list-item, text@6",
				avatar: "avatar, text",
				media: "image@3"
			}[props.type];
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(VCard, mergeProps({
				rounded: __props.rounded,
				border: ""
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VSkeletonLoader, {
						type: unref(skeletonType),
						loading: true,
						class: "ma-4 shk-skeleton"
					}, null, _parent, _scopeId));
					else return [createVNode(VSkeletonLoader, {
						type: unref(skeletonType),
						loading: true,
						class: "ma-4 shk-skeleton"
					}, null, 8, ["type"])];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/base/BaseSkeleton.vue
var _sfc_setup = BaseSkeleton_vue_vue_type_script_setup_true_lang_default.setup;
BaseSkeleton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseSkeleton.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var BaseSkeleton_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(BaseSkeleton_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-598b4c47"]]), { __name: "BaseSkeleton" });

export { BaseSkeleton_default as B };
//# sourceMappingURL=BaseSkeleton-Cg5lzfLJ.mjs.map
