import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VProgressCircular } from './VProgressCircular-BpY4aHkr.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { u as useMerchantStoreState } from './merchant-DBvshUVU.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { I as InfluencerCard_default } from './InfluencerCard-CgFlYA_5.mjs';
import { defineComponent, computed, ref, watch, withCtx, createTextVNode, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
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
import './reveal-CFjm-CMq.mjs';
import './ripple-CvOu6p4v.mjs';
import './intersect-CAzPcS77.mjs';
import './VBadge-D78xtx_J.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './BaseButton-D2kebudy.mjs';
import './BaseCard-DVVmWzxZ.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';
import './useAssetUrl-DW7v3Q9x.mjs';
import './seo-BCZKG3QB.mjs';
import './influencers-CzrOWd_l.mjs';

//#region app/pages/account/store/influencers/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "المشاهير المروّجون — شبكني" });
		const merchantState = useMerchantStoreState();
		const storeId = computed(() => merchantState.store?.id);
		const promoters = ref([]);
		const loading = ref(false);
		const error = ref("");
		async function load() {
			if (!storeId.value) return;
			loading.value = true;
			error.value = "";
			try {
				const res = await api(`/api/v1/account/store/${storeId.value}/influencers`);
				promoters.value = res.data;
			} catch (err) {
				error.value = mapFetchError(err).message;
			} finally {
				loading.value = false;
			}
		}
		watch(storeId, (id) => {
			if (id) load();
		}, { immediate: true });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_InfluencerCard = InfluencerCard_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-4a7ff5ba><div class="d-flex align-center ga-3 mb-6" data-aos="fade-down" data-aos-duration="800" data-v-4a7ff5ba><div class="shk-section-icon" data-v-4a7ff5ba>`);
			_push(ssrRenderComponent(VIcon, { size: "22" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`mdi-account-star-outline`);
					else return [createTextVNode("mdi-account-star-outline")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div data-v-4a7ff5ba><div class="text-h6 font-weight-bold" data-v-4a7ff5ba>المشاهير المروّجون</div><p class="text-body-2 text-slate-600 mb-0" data-v-4a7ff5ba> المشاهير الذين روّجوا لمتجرك أو منتجاته — يظهرون تلقائياً في بطاقة المتجر وبطاقات المنتجات. </p></div></div>`);
			if (loading.value) {
				_push(`<div class="d-flex justify-center py-12" data-v-4a7ff5ba>`);
				_push(ssrRenderComponent(VProgressCircular, {
					indeterminate: "",
					color: "primary",
					size: "40"
				}, null, _parent));
				_push(`</div>`);
			} else if (error.value) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل المشاهير",
				description: error.value,
				onRetry: ($event) => load()
			}, null, _parent));
			else if (!promoters.value.length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-account-off-outline",
				title: "لا يوجد مشاهير مروّجون بعد",
				text: "عندما يُنشئ مشهور رابط تتبع لمتجرك أو أحد منتجاته، سيظهر هنا تلقائياً."
			}, null, _parent));
			else {
				_push(`<div data-v-4a7ff5ba><p class="text-body-2 text-slate-500 mb-4" data-v-4a7ff5ba>${ssrInterpolate(promoters.value.length)} مشهور${ssrInterpolate(promoters.value.length === 1 ? "" : "ون")} يروّجون لمتجرك </p>`);
				_push(ssrRenderComponent(VRow, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<!--[-->`);
							ssrRenderList(promoters.value, (promoter, index) => {
								_push(ssrRenderComponent(VCol, {
									key: promoter.username,
									cols: "12",
									sm: "6",
									md: "4",
									lg: "3",
									"data-aos": "fade-up",
									"data-aos-delay": index % 12 * 100
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(_component_InfluencerCard, { influencer: promoter }, null, _parent, _scopeId));
										else return [createVNode(_component_InfluencerCard, { influencer: promoter }, null, 8, ["influencer"])];
									}),
									_: 2
								}, _parent, _scopeId));
							});
							_push(`<!--]-->`);
						} else return [(openBlock(true), createBlock(Fragment, null, renderList(promoters.value, (promoter, index) => {
							return openBlock(), createBlock(VCol, {
								key: promoter.username,
								cols: "12",
								sm: "6",
								md: "4",
								lg: "3",
								"data-aos": "fade-up",
								"data-aos-delay": index % 12 * 100
							}, {
								default: withCtx(() => [createVNode(_component_InfluencerCard, { influencer: promoter }, null, 8, ["influencer"])]),
								_: 2
							}, 1032, ["data-aos-delay"]);
						}), 128))];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/store/influencers/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/influencers/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var influencers_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4a7ff5ba"]]);

export { influencers_default as default };
//# sourceMappingURL=influencers-DKN2Gry-.mjs.map
