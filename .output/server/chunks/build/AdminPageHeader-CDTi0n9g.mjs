import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { defineComponent, computed, mergeProps, unref, withCtx, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/admin/AdminPageHeader.vue?vue&type=script&setup=true&lang.ts
var AdminPageHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AdminPageHeader",
	__ssrInlineRender: true,
	props: {
		title: {},
		subtitle: { default: "" },
		icon: { default: "" },
		color: { default: "primary" }
	},
	setup(__props) {
		const props = __props;
		const tones = {
			primary: {
				bg: "var(--shk-color-primary-soft)",
				fg: "var(--shk-color-primary)"
			},
			secondary: {
				bg: "var(--shk-color-accent-soft)",
				fg: "var(--shk-color-accent)"
			},
			warning: {
				bg: "#FBF3E3",
				fg: "var(--shk-color-warning)"
			},
			error: {
				bg: "#FBEAE8",
				fg: "var(--shk-color-error)"
			},
			info: {
				bg: "var(--shk-color-accent-soft)",
				fg: "var(--shk-color-info)"
			},
			success: {
				bg: "var(--shk-color-surface-mint)",
				fg: "var(--shk-color-success)"
			}
		};
		const tone = computed(() => tones[props.color] ?? tones.primary);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "admin-page-header mb-5 d-flex flex-wrap align-end ga-3" }, _attrs))} data-v-7f004dbc><div class="header-copy flex-grow-1" data-v-7f004dbc><div class="d-flex align-center ga-2 mb-1" data-v-7f004dbc>`);
			if (__props.icon) _push(ssrRenderComponent(VAvatar, {
				color: unref(tone).bg,
				size: "40",
				rounded: "lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VIcon, {
						icon: __props.icon,
						color: unref(tone).fg
					}, null, _parent, _scopeId));
					else return [createVNode(VIcon, {
						icon: __props.icon,
						color: unref(tone).fg
					}, null, 8, ["icon", "color"])];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`<div data-v-7f004dbc><div class="text-h4 font-weight-bold" data-v-7f004dbc>${ssrInterpolate(__props.title)}</div></div></div><p class="text-body-2 text-slate-600 mb-0" data-v-7f004dbc>${ssrInterpolate(__props.subtitle)}</p></div>`);
			if (_ctx.$slots.actions) {
				_push(`<div class="header-actions d-flex flex-wrap align-center ga-2" data-v-7f004dbc>`);
				ssrRenderSlot(_ctx.$slots, "actions", {}, null, _push, _parent);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/admin/AdminPageHeader.vue
var _sfc_setup = AdminPageHeader_vue_vue_type_script_setup_true_lang_default.setup;
AdminPageHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/AdminPageHeader.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var AdminPageHeader_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AdminPageHeader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7f004dbc"]]), { __name: "AdminPageHeader" });

export { AdminPageHeader_default as A };
//# sourceMappingURL=AdminPageHeader-CDTi0n9g.mjs.map
