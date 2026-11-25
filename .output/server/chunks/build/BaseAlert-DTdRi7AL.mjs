import { V as VAlert, a as VAlertTitle } from './VAlert-DfwXkw-b.mjs';
import { defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, createCommentVNode, renderSlot, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/base/BaseAlert.vue?vue&type=script&setup=true&lang.ts
var BaseAlert_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BaseAlert",
	__ssrInlineRender: true,
	props: {
		modelValue: {
			type: Boolean,
			default: true
		},
		title: { default: "" },
		text: { default: "" },
		type: { default: "info" },
		variant: { default: "tonal" },
		color: { default: void 0 },
		icon: { default: void 0 },
		closable: {
			type: Boolean,
			default: false
		},
		dismissible: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const typeColor = {
			info: "secondary-soft",
			success: "success",
			warning: "warning",
			error: "error"
		};
		computed(() => props.color ?? (props.type === "info" ? "secondary-soft" : typeColor[props.type]));
		const defaultIcon = {
			info: "mdi-information-outline",
			success: "mdi-check-circle-outline",
			warning: "mdi-alert-outline",
			error: "mdi-alert-circle-outline"
		};
		const icon = computed(() => props.icon ?? defaultIcon[props.type ?? "info"]);
		function update(value) {
			emit("update:modelValue", value);
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(VAlert, mergeProps({
				type: __props.type,
				variant: __props.variant,
				color: __props.color,
				closable: __props.closable,
				dismissible: __props.dismissible,
				icon: unref(icon),
				"model-value": __props.modelValue,
				"onUpdate:modelValue": update
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (__props.title || __props.text) {
							_push(`<!--[-->`);
							if (__props.title) _push(ssrRenderComponent(VAlertTitle, { class: "font-weight-semibold" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`${ssrInterpolate(__props.title)}`);
									else return [createTextVNode(toDisplayString(__props.title), 1)];
								}),
								_: 1
							}, _parent, _scopeId));
							else _push(`<!---->`);
							if (__props.text) _push(`<div${_scopeId}>${ssrInterpolate(__props.text)}</div>`);
							else _push(`<!---->`);
							_push(`<!--]-->`);
						} else _push(`<!---->`);
						ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					} else return [__props.title || __props.text ? (openBlock(), createBlock(Fragment, { key: 0 }, [__props.title ? (openBlock(), createBlock(VAlertTitle, {
						key: 0,
						class: "font-weight-semibold"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
						_: 1
					})) : createCommentVNode("", true), __props.text ? (openBlock(), createBlock("div", { key: 1 }, toDisplayString(__props.text), 1)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true), renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/base/BaseAlert.vue
var _sfc_setup = BaseAlert_vue_vue_type_script_setup_true_lang_default.setup;
BaseAlert_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseAlert.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var BaseAlert_default = Object.assign(BaseAlert_vue_vue_type_script_setup_true_lang_default, { __name: "BaseAlert" });

export { BaseAlert_default as B };
//# sourceMappingURL=BaseAlert-DTdRi7AL.mjs.map
