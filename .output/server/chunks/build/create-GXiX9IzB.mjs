import { u as useHead$1, n as navigateTo } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { u as useMerchantStoreState } from './merchant-DBvshUVU.mjs';
import { M as MerchantProductForm_default } from './MerchantProductForm-DO7lnR_R.mjs';
import { defineComponent, computed, withCtx, createTextVNode, unref, useSSRContext } from 'vue';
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
import './VAlert-DfwXkw-b.mjs';
import './intersect-CAzPcS77.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './http-CY3k4che.mjs';
import './VRow-DTLvD3IJ.mjs';
import './BaseTextField-BKcQlV4m.mjs';
import './VTextField-XB_xfb4H.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './transitions-B-gL5Oud.mjs';
import './BaseButton-D2kebudy.mjs';
import './BaseCard-DVVmWzxZ.mjs';
import './VCard-DcnrgeKe.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './BaseErrorState-JZSLSdsi.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './VChip-8qkSIbgE.mjs';
import './BaseSelect-D0B2YwFA.mjs';
import './VSelect-u-UCs2f0.mjs';
import './VList-Cl9exoxr.mjs';
import './VDivider-BADHi5Jd.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
import './VFileInput-emoouH3v.mjs';

//#region app/pages/account/store/products/create.vue?vue&type=script&setup=true&lang.ts
var create_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "create",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "منتج جديد — شبكني" });
		const merchantState = useMerchantStoreState();
		const hasStore = computed(() => merchantState.store?.status === "active");
		function onSaved(product) {
			navigateTo(`/account/store/products/${product.id}`);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseAlert = BaseAlert_default;
			const _component_MerchantProductForm = MerchantProductForm_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-b588eacf><div class="d-flex align-center ga-3 mb-6" data-aos="fade-down" data-aos-duration="800" data-v-b588eacf><div class="shk-section-icon" data-v-b588eacf>`);
			_push(ssrRenderComponent(VIcon, { size: "22" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`mdi-package-plus-outline`);
					else return [createTextVNode("mdi-package-plus-outline")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div data-v-b588eacf><div class="text-h6 font-weight-bold" data-v-b588eacf>منتج جديد</div><p class="text-body-2 text-slate-600 mb-0" data-v-b588eacf>أضف منتجًا جديدًا لمتجرك مع التصنيفات والتراكيب والأسعار.</p></div></div>`);
			if (!unref(hasStore)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "تحتاج إلى متجر",
				text: "لا يمكن إضافة منتجات قبل إنشاء متجر والموافقة عليه.",
				class: "mb-6"
			}, null, _parent));
			else _push(ssrRenderComponent(_component_MerchantProductForm, {
				"data-aos": "fade-up",
				onSaved,
				onCancel: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))("/account/store/products")
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/store/products/create.vue
var _sfc_setup = create_vue_vue_type_script_setup_true_lang_default.setup;
create_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/products/create.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var create_default = /*#__PURE__*/ _plugin_vue_export_helper_default(create_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b588eacf"]]);

export { create_default as default };
//# sourceMappingURL=create-GXiX9IzB.mjs.map
