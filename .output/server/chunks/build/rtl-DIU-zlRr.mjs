import { aD as useDirection, aJ as nuxt_layout_default } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, withCtx, renderSlot, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';
import 'nostics';
import 'nostics/formatters/ansi';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'vue-router';
import '../routes/renderer.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@vue/shared';
import 'pinia';
import 'fnv1a-64';
import 'object-identity';
import 'unhead/utils';

//#region app/layouts/rtl.vue?vue&type=script&setup=true&lang.ts
var rtl_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "rtl",
	__ssrInlineRender: true,
	setup(__props) {
		useDirection().setLanguage("ar");
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(nuxt_layout_default, mergeProps({ name: "default" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/layouts/rtl.vue
var _sfc_setup = rtl_vue_vue_type_script_setup_true_lang_default.setup;
rtl_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/rtl.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var rtl_default = rtl_vue_vue_type_script_setup_true_lang_default;

export { rtl_default as default };
//# sourceMappingURL=rtl-DIU-zlRr.mjs.map
