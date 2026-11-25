import { a as useCartStore } from './auth-xTqoD1xO.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { T as TheFooter_default, C as CartDrawer_default } from './CartDrawer-MPM0Xt0r.mjs';
import { V as VSnackbar } from './VSnackbar-CZmO4RgC.mjs';
import { defineComponent, mergeProps, withCtx, unref, createTextVNode, toDisplayString, renderSlot, createVNode, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot, ssrInterpolate } from 'vue/server-renderer';
import './http-CY3k4che.mjs';
import '../virtual/entry.mjs';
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
import './tag-1e3wh9iN.mjs';
import './dimensions-BH5nq_OX.mjs';
import './VDivider-BADHi5Jd.mjs';
import './VBadge-D78xtx_J.mjs';
import './intersect-CAzPcS77.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VNavigationDrawer-DjaRClVh.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './useAssetUrl-DW7v3Q9x.mjs';
import './seo-BCZKG3QB.mjs';
import './usePublicSettings-ChS9r4CJ.mjs';
import './BaseButton-D2kebudy.mjs';
import './BaseAlert-DTdRi7AL.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './BaseSkeleton-Cg5lzfLJ.mjs';
import './VCard-DcnrgeKe.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './money-CQVfVBzK.mjs';

//#region app/layouts/store.vue?vue&type=script&setup=true&lang.ts
var store_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "store",
	__ssrInlineRender: true,
	setup(__props) {
		const cartStore = useCartStore();
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(VContainer, mergeProps({
				fluid: "",
				class: "store-layout"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
						_push(ssrRenderComponent(TheFooter_default, { class: "relative z-10" }, null, _parent, _scopeId));
						_push(ssrRenderComponent(CartDrawer_default, null, null, _parent, _scopeId));
						_push(ssrRenderComponent(VSnackbar, {
							"model-value": unref(cartStore).noticeText !== "",
							color: unref(cartStore).noticeType === "error" ? "error" : "success",
							location: "bottom",
							timeout: 2600,
							"onUpdate:modelValue": ($event) => unref(cartStore).noticeText = ""
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(cartStore).noticeText)}`);
								else return [createTextVNode(toDisplayString(unref(cartStore).noticeText), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						renderSlot(_ctx.$slots, "default", {}, void 0, true),
						createVNode(TheFooter_default, { class: "relative z-10" }),
						createVNode(CartDrawer_default),
						createVNode(VSnackbar, {
							"model-value": unref(cartStore).noticeText !== "",
							color: unref(cartStore).noticeType === "error" ? "error" : "success",
							location: "bottom",
							timeout: 2600,
							"onUpdate:modelValue": ($event) => unref(cartStore).noticeText = ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(cartStore).noticeText), 1)]),
							_: 1
						}, 8, [
							"model-value",
							"color",
							"onUpdate:modelValue"
						])
					];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/layouts/store.vue
var _sfc_setup = store_vue_vue_type_script_setup_true_lang_default.setup;
store_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/store.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var store_default = /*#__PURE__*/ _plugin_vue_export_helper_default(store_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e7a22d86"]]);

export { store_default as default };
//# sourceMappingURL=store-039dMFhP.mjs.map
