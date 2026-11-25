import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { V as VCard, b as VCardTitle, a as VCardText, c as VCardActions } from './VCard-DcnrgeKe.mjs';
import { V as VDialog } from './VDialog-DKTNQXq5.mjs';
import { defineComponent, mergeProps, withCtx, openBlock, createBlock, toDisplayString, createCommentVNode, renderSlot, createVNode, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/base/BaseDialog.vue?vue&type=script&setup=true&lang.ts
var BaseDialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BaseDialog",
	__ssrInlineRender: true,
	props: {
		modelValue: {
			type: Boolean,
			default: false
		},
		title: { default: "" },
		text: { default: "" },
		persistent: {
			type: Boolean,
			default: false
		},
		hideClose: {
			type: Boolean,
			default: false
		},
		maxWidth: { default: 520 }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		function update(value) {
			emit("update:modelValue", value);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseButton = BaseButton_default;
			_push(ssrRenderComponent(VDialog, mergeProps({
				"model-value": __props.modelValue,
				persistent: __props.persistent,
				"max-width": __props.maxWidth,
				scrollable: "",
				"onUpdate:modelValue": update
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VCard, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (__props.title || !__props.hideClose) _push(ssrRenderComponent(VCardTitle, { class: "d-flex align-center" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (__props.title) _push(`<span class="text-primary" data-v-5e78b845${_scopeId}>${ssrInterpolate(__props.title)}</span>`);
											else _push(`<!---->`);
											if (!__props.hideClose) _push(ssrRenderComponent(_component_BaseButton, {
												"aria-label": "close",
												variant: "ghost",
												icon: "mdi-close",
												color: "info",
												"min-height": "36",
												class: "position-absolute end-1",
												onClick: ($event) => update(false)
											}, null, _parent, _scopeId));
											else _push(`<!---->`);
										} else return [__props.title ? (openBlock(), createBlock("span", {
											key: 0,
											class: "text-primary"
										}, toDisplayString(__props.title), 1)) : createCommentVNode("", true), !__props.hideClose ? (openBlock(), createBlock(_component_BaseButton, {
											key: 1,
											"aria-label": "close",
											variant: "ghost",
											icon: "mdi-close",
											color: "info",
											"min-height": "36",
											class: "position-absolute end-1",
											onClick: ($event) => update(false)
										}, null, 8, ["onClick"])) : createCommentVNode("", true)];
									}),
									_: 1
								}, _parent, _scopeId));
								else _push(`<!---->`);
								_push(ssrRenderComponent(VCardText, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, () => {
											if (__props.text) _push(`<p class="mb-0 text-body-1" data-v-5e78b845${_scopeId}>${ssrInterpolate(__props.text)}</p>`);
											else _push(`<!---->`);
										}, _push, _parent, _scopeId);
										else return [renderSlot(_ctx.$slots, "default", {}, () => [__props.text ? (openBlock(), createBlock("p", {
											key: 0,
											class: "mb-0 text-body-1"
										}, toDisplayString(__props.text), 1)) : createCommentVNode("", true)], true)];
									}),
									_: 3
								}, _parent, _scopeId));
								if (_ctx.$slots.actions) _push(ssrRenderComponent(VCardActions, { class: "pa-4 pt-0" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) ssrRenderSlot(_ctx.$slots, "actions", { close: () => update(false) }, null, _push, _parent, _scopeId);
										else return [renderSlot(_ctx.$slots, "actions", { close: () => update(false) }, void 0, true)];
									}),
									_: 3
								}, _parent, _scopeId));
								else _push(`<!---->`);
							} else return [
								__props.title || !__props.hideClose ? (openBlock(), createBlock(VCardTitle, {
									key: 0,
									class: "d-flex align-center"
								}, {
									default: withCtx(() => [__props.title ? (openBlock(), createBlock("span", {
										key: 0,
										class: "text-primary"
									}, toDisplayString(__props.title), 1)) : createCommentVNode("", true), !__props.hideClose ? (openBlock(), createBlock(_component_BaseButton, {
										key: 1,
										"aria-label": "close",
										variant: "ghost",
										icon: "mdi-close",
										color: "info",
										"min-height": "36",
										class: "position-absolute end-1",
										onClick: ($event) => update(false)
									}, null, 8, ["onClick"])) : createCommentVNode("", true)]),
									_: 1
								})) : createCommentVNode("", true),
								createVNode(VCardText, null, {
									default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, () => [__props.text ? (openBlock(), createBlock("p", {
										key: 0,
										class: "mb-0 text-body-1"
									}, toDisplayString(__props.text), 1)) : createCommentVNode("", true)], true)]),
									_: 3
								}),
								_ctx.$slots.actions ? (openBlock(), createBlock(VCardActions, {
									key: 1,
									class: "pa-4 pt-0"
								}, {
									default: withCtx(() => [renderSlot(_ctx.$slots, "actions", { close: () => update(false) }, void 0, true)]),
									_: 3
								})) : createCommentVNode("", true)
							];
						}),
						_: 3
					}, _parent, _scopeId));
					else return [createVNode(VCard, null, {
						default: withCtx(() => [
							__props.title || !__props.hideClose ? (openBlock(), createBlock(VCardTitle, {
								key: 0,
								class: "d-flex align-center"
							}, {
								default: withCtx(() => [__props.title ? (openBlock(), createBlock("span", {
									key: 0,
									class: "text-primary"
								}, toDisplayString(__props.title), 1)) : createCommentVNode("", true), !__props.hideClose ? (openBlock(), createBlock(_component_BaseButton, {
									key: 1,
									"aria-label": "close",
									variant: "ghost",
									icon: "mdi-close",
									color: "info",
									"min-height": "36",
									class: "position-absolute end-1",
									onClick: ($event) => update(false)
								}, null, 8, ["onClick"])) : createCommentVNode("", true)]),
								_: 1
							})) : createCommentVNode("", true),
							createVNode(VCardText, null, {
								default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, () => [__props.text ? (openBlock(), createBlock("p", {
									key: 0,
									class: "mb-0 text-body-1"
								}, toDisplayString(__props.text), 1)) : createCommentVNode("", true)], true)]),
								_: 3
							}),
							_ctx.$slots.actions ? (openBlock(), createBlock(VCardActions, {
								key: 1,
								class: "pa-4 pt-0"
							}, {
								default: withCtx(() => [renderSlot(_ctx.$slots, "actions", { close: () => update(false) }, void 0, true)]),
								_: 3
							})) : createCommentVNode("", true)
						]),
						_: 3
					})];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/base/BaseDialog.vue
var _sfc_setup = BaseDialog_vue_vue_type_script_setup_true_lang_default.setup;
BaseDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseDialog.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var BaseDialog_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(BaseDialog_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5e78b845"]]), { __name: "BaseDialog" });

export { BaseDialog_default as B };
//# sourceMappingURL=BaseDialog-DC7b0kaz.mjs.map
