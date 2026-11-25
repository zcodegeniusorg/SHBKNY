import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { defineComponent, mergeProps, withCtx, openBlock, createBlock, createCommentVNode, createVNode, renderSlot, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot, ssrInterpolate } from 'vue/server-renderer';

//#region app/components/base/BaseBadge.vue?vue&type=script&setup=true&lang.ts
var BaseBadge_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BaseBadge",
	__ssrInlineRender: true,
	props: {
		label: { default: "" },
		color: { default: "primary-soft" },
		textColor: { default: "primary" },
		variant: { default: "flat" },
		size: { default: "small" },
		closable: {
			type: Boolean,
			default: false
		},
		closeIcon: { default: "mdi-close" }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(VChip, mergeProps(_ctx.$attrs, {
				color: __props.color ?? "primary-soft",
				"text-color": __props.textColor ?? "primary",
				variant: __props.variant,
				size: __props.size,
				closable: __props.closable,
				"close-icon": __props.closeIcon,
				rounded: "full"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, () => {
						_push(`${ssrInterpolate(__props.label)}`);
					}, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default", {}, () => [createTextVNode(toDisplayString(__props.label), 1)])];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/base/BaseBadge.vue
var _sfc_setup$1 = BaseBadge_vue_vue_type_script_setup_true_lang_default.setup;
BaseBadge_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseBadge.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var BaseBadge_default = Object.assign(BaseBadge_vue_vue_type_script_setup_true_lang_default, { __name: "BaseBadge" });
//#endregion
//#region app/components/base/BaseErrorState.vue?vue&type=script&setup=true&lang.ts
var BaseErrorState_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BaseErrorState",
	__ssrInlineRender: true,
	props: {
		code: { default: "" },
		title: { default: "حدث خطأ ما" },
		description: { default: "تعذّر تحميل البيانات. حاول مرة أخرى لاحقًا." },
		retryText: { default: "إعادة المحاولة" }
	},
	emits: ["retry"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseBadge = BaseBadge_default;
			_push(ssrRenderComponent(_component_BaseCard, mergeProps({ class: "pa-6" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_BaseEmptyState, {
						icon: "mdi-alert-circle-outline",
						title: __props.title,
						text: __props.description,
						"action-text": __props.retryText,
						onAction: ($event) => emit("retry")
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (__props.code) _push(ssrRenderComponent(_component_BaseBadge, {
									label: __props.code,
									color: "error",
									"text-color": "on-primary",
									variant: "tonal",
									class: "mb-2"
								}, null, _parent, _scopeId));
								else _push(`<!---->`);
							} else return [__props.code ? (openBlock(), createBlock(_component_BaseBadge, {
								key: 0,
								label: __props.code,
								color: "error",
								"text-color": "on-primary",
								variant: "tonal",
								class: "mb-2"
							}, null, 8, ["label"])) : createCommentVNode("", true)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(_component_BaseEmptyState, {
						icon: "mdi-alert-circle-outline",
						title: __props.title,
						text: __props.description,
						"action-text": __props.retryText,
						onAction: ($event) => emit("retry")
					}, {
						default: withCtx(() => [__props.code ? (openBlock(), createBlock(_component_BaseBadge, {
							key: 0,
							label: __props.code,
							color: "error",
							"text-color": "on-primary",
							variant: "tonal",
							class: "mb-2"
						}, null, 8, ["label"])) : createCommentVNode("", true)]),
						_: 1
					}, 8, [
						"title",
						"text",
						"action-text",
						"onAction"
					])];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/base/BaseErrorState.vue
var _sfc_setup = BaseErrorState_vue_vue_type_script_setup_true_lang_default.setup;
BaseErrorState_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseErrorState.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var BaseErrorState_default = Object.assign(BaseErrorState_vue_vue_type_script_setup_true_lang_default, { __name: "BaseErrorState" });

export { BaseErrorState_default as B, BaseBadge_default as a };
//# sourceMappingURL=BaseErrorState-JZSLSdsi.mjs.map
