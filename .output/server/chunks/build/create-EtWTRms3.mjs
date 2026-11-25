import { u as useHead$1, aF as useSeoMeta$1, b as useRouter } from '../virtual/entry.mjs';
import { m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { u as useMerchantStoreState } from './merchant-DBvshUVU.mjs';
import { S as StoreForm_default } from './StoreForm-B3jqOurG.mjs';
import { defineComponent, ref, withCtx, unref, createVNode, useSSRContext } from 'vue';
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
import './density-DwNrJ-q5.mjs';
import './BaseTextField-BKcQlV4m.mjs';
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './transitions-B-gL5Oud.mjs';
import './useAssetUrl-DW7v3Q9x.mjs';
import './seo-BCZKG3QB.mjs';
import './BaseButton-D2kebudy.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './BaseAlert-DTdRi7AL.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './BaseCard-DVVmWzxZ.mjs';
import './VCard-DcnrgeKe.mjs';
import './VBadge-D78xtx_J.mjs';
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
import './countries-Cfq1Dqlu.mjs';
import './VForm-DY-NBiU2.mjs';
import './VTextarea--gOFALk3.mjs';
import './AvatarUploader-BBh3_c3M.mjs';

//#region app/pages/store/create.vue?vue&type=script&setup=true&lang.ts
var create_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "create",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "إنشاء متجر — شبكني" });
		useSeoMeta$1({
			title: "إنشاء متجر — شبكني",
			description: "قدّم طلبك لإنشاء متجرك على منصة شبكني وابدأ البيع."
		});
		const merchantState = useMerchantStoreState();
		const router = useRouter();
		const saving = ref(false);
		const serverErrors = ref({});
		async function onSubmit(payload) {
			saving.value = true;
			serverErrors.value = {};
			try {
				await merchantState.applyForStore(payload);
				await router.push("/account/store");
			} catch (err) {
				const mapped = mapFetchError(err);
				serverErrors.value = mapped.details;
				if (!Object.keys(mapped.details).length) serverErrors.value = { store: [mapped.message] };
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreForm = StoreForm_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-071ad0f7><section class="store-create-hero mb-8 shk-hero" data-v-071ad0f7><div class="store-create-hero-inner shk-hero-inner d-flex align-center flex-wrap ga-4" data-aos="fade-down" data-aos-duration="800" data-v-071ad0f7><div class="store-create-icon" data-v-071ad0f7>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-store-plus-outline",
				size: "30"
			}, null, _parent));
			_push(`</div><div data-v-071ad0f7><div class="store-create-badge mb-2" data-v-071ad0f7>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-rocket-launch-outline",
				size: "14",
				class: "me-1"
			}, null, _parent));
			_push(` انضم إلى شبكني </div><h1 class="store-create-title mb-1" data-v-071ad0f7>تقديم طلب إنشاء متجر</h1><p class="store-create-sub mb-0" data-v-071ad0f7> أكمل البيانات أدناه وسيراجع فريقنا طلبك خلال 24-48 ساعة. </p></div></div></section>`);
			_push(ssrRenderComponent(VContainer, { "max-width": "var(--shk-container-max-width)" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VRow, { justify: "center" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(VCol, {
								cols: "12",
								md: "8",
								lg: "7",
								"data-aos": "fade-up",
								"data-aos-duration": "800"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(_component_StoreForm, {
										saving: unref(saving),
										"server-errors": unref(serverErrors),
										onSubmit
									}, null, _parent, _scopeId));
									else return [createVNode(_component_StoreForm, {
										saving: unref(saving),
										"server-errors": unref(serverErrors),
										onSubmit
									}, null, 8, ["saving", "server-errors"])];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(VCol, {
								cols: "12",
								md: "8",
								lg: "7",
								"data-aos": "fade-up",
								"data-aos-duration": "800"
							}, {
								default: withCtx(() => [createVNode(_component_StoreForm, {
									saving: unref(saving),
									"server-errors": unref(serverErrors),
									onSubmit
								}, null, 8, ["saving", "server-errors"])]),
								_: 1
							})];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VRow, { justify: "center" }, {
						default: withCtx(() => [createVNode(VCol, {
							cols: "12",
							md: "8",
							lg: "7",
							"data-aos": "fade-up",
							"data-aos-duration": "800"
						}, {
							default: withCtx(() => [createVNode(_component_StoreForm, {
								saving: unref(saving),
								"server-errors": unref(serverErrors),
								onSubmit
							}, null, 8, ["saving", "server-errors"])]),
							_: 1
						})]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/store/create.vue
var _sfc_setup = create_vue_vue_type_script_setup_true_lang_default.setup;
create_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/store/create.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var create_default = /*#__PURE__*/ _plugin_vue_export_helper_default(create_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-071ad0f7"]]);

export { create_default as default };
//# sourceMappingURL=create-EtWTRms3.mjs.map
