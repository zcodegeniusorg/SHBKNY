import { a as useRoute, u as useHead$1, n as navigateTo } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { M as MerchantProductForm_default } from './MerchantProductForm-DO7lnR_R.mjs';
import { defineComponent, ref, withCtx, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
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
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './BaseCard-DVVmWzxZ.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';
import './VRow-DTLvD3IJ.mjs';
import './BaseTextField-BKcQlV4m.mjs';
import './VTextField-XB_xfb4H.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './VAlert-DfwXkw-b.mjs';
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

//#region app/pages/account/store/products/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	setup(__props) {
		const productId = useRoute().params.id;
		useHead$1({ title: "تحرير المنتج — شبكني" });
		const product = ref(null);
		const status = ref("idle");
		const errorMessage = ref("");
		async function load() {
			status.value = "pending";
			errorMessage.value = "";
			try {
				const res = await api(`/api/v1/account/store/products/${productId}`);
				product.value = res.data;
				status.value = "success";
			} catch (err) {
				errorMessage.value = mapFetchError(err).message;
				status.value = "error";
			}
		}
		function onSaved(_updated) {
			navigateTo("/account/store/products");
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_MerchantProductForm = MerchantProductForm_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-7386a806><div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800" data-v-7386a806><div class="d-flex align-center ga-3 min-width-0" data-v-7386a806><div class="shk-section-icon" data-v-7386a806>`);
			_push(ssrRenderComponent(VIcon, { size: "22" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`mdi-file-edit-outline`);
					else return [createTextVNode("mdi-file-edit-outline")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="min-width-0" data-v-7386a806><div class="text-h6 font-weight-bold text-truncate" data-v-7386a806>${ssrInterpolate(unref(product)?.name ?? "تحرير المنتج")}</div><p class="text-body-2 text-slate-600 mb-0" data-v-7386a806>عدّل بيانات المنتج والتراكيب والمخزون، ثم احفظ التغييرات.</p></div></div>`);
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "عودة للقائمة",
				variant: "outline",
				color: "info",
				size: "small",
				"prepend-icon": "mdi-arrow-right",
				to: "/account/store/products"
			}, null, _parent));
			_push(`</div>`);
			if (unref(status) === "pending") _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 8
			}, null, _parent));
			else if (unref(status) === "error" || !unref(product)) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل المنتج",
				description: unref(errorMessage),
				onRetry: load
			}, null, _parent));
			else _push(ssrRenderComponent(_component_MerchantProductForm, {
				product: unref(product),
				"data-aos": "fade-up",
				onSaved,
				onCancel: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))("/account/store/products")
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/store/products/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/products/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = /*#__PURE__*/ _plugin_vue_export_helper_default(_id__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7386a806"]]);

export { _id__default as default };
//# sourceMappingURL=_id_-EbqrViUT.mjs.map
