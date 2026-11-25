import { u as useHead$1, n as navigateTo } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { S as StoreBrandForm_default } from './StoreBrandForm-CdegtTaw.mjs';
import { defineComponent, withCtx, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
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
import './VBtn-Bt6xQv9L.mjs';
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './http-CY3k4che.mjs';
import './BaseTextField-BKcQlV4m.mjs';
import './VTextField-XB_xfb4H.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './transitions-B-gL5Oud.mjs';
import './VBadge-D78xtx_J.mjs';
import './BaseAlert-DTdRi7AL.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './BaseCard-DVVmWzxZ.mjs';
import './VCard-DcnrgeKe.mjs';
import './VAvatar-BATixjWT.mjs';
import './BaseSelect-D0B2YwFA.mjs';
import './VSelect-u-UCs2f0.mjs';
import './VList-Cl9exoxr.mjs';
import './VDivider-BADHi5Jd.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VChip-8qkSIbgE.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
import './VSwitch-CEuKGp8u.mjs';
import './VFileInput-emoouH3v.mjs';

//#region app/pages/account/store/brands/new.vue?vue&type=script&setup=true&lang.ts
var new_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "new",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "علامة تجارية جديدة — شبكني" });
		function onSaved() {
			navigateTo("/account/store/brands");
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseButton = BaseButton_default;
			const _component_StoreBrandForm = StoreBrandForm_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-7274a856><div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800" data-v-7274a856><div class="d-flex align-center ga-3 min-width-0" data-v-7274a856><div class="shk-section-icon" data-v-7274a856>`);
			_push(ssrRenderComponent(VIcon, { size: "22" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`mdi-tag-plus-outline`);
					else return [createTextVNode("mdi-tag-plus-outline")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="min-width-0" data-v-7274a856><div class="text-h6 font-weight-bold" data-v-7274a856>علامة تجارية جديدة</div><p class="text-body-2 text-slate-600 mb-0" data-v-7274a856>أضف علامة ستظهر في المنصة وصفحة متجرك.</p></div></div>`);
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "عودة للقائمة",
				variant: "outline",
				color: "info",
				size: "small",
				"prepend-icon": "mdi-arrow-right",
				to: "/account/store/brands"
			}, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_component_StoreBrandForm, {
				"data-aos": "fade-up",
				onSaved,
				onCancel: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))("/account/store/brands")
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/store/brands/new.vue
var _sfc_setup = new_vue_vue_type_script_setup_true_lang_default.setup;
new_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/brands/new.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var new_default = /*#__PURE__*/ _plugin_vue_export_helper_default(new_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7274a856"]]);

export { new_default as default };
//# sourceMappingURL=new-DG-i9KN-.mjs.map
