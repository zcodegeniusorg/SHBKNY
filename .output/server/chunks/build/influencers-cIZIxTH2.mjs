import { V as VSelect } from './VSelect-u-UCs2f0.mjs';
import { aF as useSeoMeta$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VTextField } from './VTextField-XB_xfb4H.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VCard } from './VCard-DcnrgeKe.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { V as VSkeletonLoader } from './VSkeletonLoader-Ck-glZch.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { b as INFLUENCER_NICHES } from './influencers-CzrOWd_l.mjs';
import { c as countries } from './countries-Cfq1Dqlu.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { I as InfluencerCard_default } from './InfluencerCard-CgFlYA_5.mjs';
import { V as VAutocomplete } from './VAutocomplete-Dl1nZbrx.mjs';
import { defineComponent, ref, reactive, mergeProps, withCtx, isRef, unref, createVNode, createTextVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './VList-Cl9exoxr.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VDivider-BADHi5Jd.mjs';
import './dimensions-BH5nq_OX.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './VAvatar-BATixjWT.mjs';
import './VBadge-D78xtx_J.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VChip-8qkSIbgE.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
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
import './VProgressCircular-BpY4aHkr.mjs';
import './BaseButton-D2kebudy.mjs';
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './BaseCard-DVVmWzxZ.mjs';
import './useAssetUrl-DW7v3Q9x.mjs';
import './seo-BCZKG3QB.mjs';

//#region app/pages/influencers.vue?vue&type=script&setup=true&lang.ts
var influencers_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "influencers",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta$1({
			title: "سوق المشاهير — شبكني",
			description: "اكتشف المشاهير والمؤثرين على منصة شبكني وتعاون معهم.",
			robots: "index,follow"
		});
		const tierOptions = [
			{
				title: "كل المستويات",
				value: ""
			},
			{
				title: "جديد",
				value: "new"
			},
			{
				title: "نشط",
				value: "active"
			},
			{
				title: "برو",
				value: "pro"
			},
			{
				title: "إليت",
				value: "elite"
			}
		];
		const sortOptions = [
			{
				title: "افتراضي (المنصة)",
				value: "platform"
			},
			{
				title: "الأكثر متابعين",
				value: "followers"
			},
			{
				title: "الأعلى تفاعلاً",
				value: "engagement"
			},
			{
				title: "الأحدث انضماماً",
				value: "joined"
			}
		];
		const search = ref("");
		const filters = reactive({
			niche: "",
			tier: "",
			sort: "platform",
			country_code: ""
		});
		const page = ref(1);
		const influencers = ref([]);
		const pagination = ref(null);
		const loading = ref(true);
		const error = ref(null);
		let searchTimeout = null;
		function onSearchChange() {
			if (searchTimeout) clearTimeout(searchTimeout);
			searchTimeout = setTimeout(() => load(true), 400);
		}
		function onPageChange() {
			load(false);
		}
		async function load(reset = false) {
			if (reset) page.value = 1;
			loading.value = true;
			error.value = null;
			try {
				const params = {
					page: page.value,
					per_page: 24
				};
				if (search.value) params.search = search.value;
				if (filters.niche) params.niche = filters.niche;
				if (filters.tier) params.tier = filters.tier;
				if (filters.sort) params.sort = filters.sort;
				if (filters.country_code) params.country_code = filters.country_code;
				const queryString = Object.entries(params).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
				const res = await api(`/api/v1/influencers?${queryString}`);
				influencers.value = res.data;
				pagination.value = res.meta?.pagination ?? null;
			} catch (e) {
				error.value = mapFetchError(e).message;
			} finally {
				loading.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_InfluencerCard = InfluencerCard_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-page" }, _attrs))}>`);
			_push(ssrRenderComponent(VContainer, {
				"max-width": "var(--shk-container-max-width)",
				class: "py-6"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="d-flex align-center justify-space-between mb-6 flex-wrap ga-3"${_scopeId}><div${_scopeId}><h1 class="text-h4 font-weight-bold text-ink mb-1"${_scopeId}>سوق المشاهير</h1><p class="text-body-2 text-slate-500"${_scopeId}> اكتشف المشاهير وتعاون معهم لتنمية متجرك </p></div></div>`);
						_push(ssrRenderComponent(VCard, {
							class: "mb-6 pa-4",
							"data-aos": "fade-down",
							"data-aos-duration": "800"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VRow, {
									dense: "",
									align: "center"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VCol, {
												cols: "12",
												sm: "4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VTextField, {
														modelValue: unref(search),
														"onUpdate:modelValue": [($event) => isRef(search) ? search.value = $event : null, onSearchChange],
														"prepend-inner-icon": "mdi-magnify",
														placeholder: "بحث باسم المشهور أو المعرّف...",
														variant: "outlined",
														density: "compact",
														"hide-details": "",
														clearable: ""
													}, null, _parent, _scopeId));
													else return [createVNode(VTextField, {
														modelValue: unref(search),
														"onUpdate:modelValue": [($event) => isRef(search) ? search.value = $event : null, onSearchChange],
														"prepend-inner-icon": "mdi-magnify",
														placeholder: "بحث باسم المشهور أو المعرّف...",
														variant: "outlined",
														density: "compact",
														"hide-details": "",
														clearable: ""
													}, null, 8, ["modelValue", "onUpdate:modelValue"])];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VCol, {
												cols: "6",
												sm: "2"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VSelect, {
														modelValue: unref(filters).niche,
														"onUpdate:modelValue": [($event) => unref(filters).niche = $event, ($event) => load(true)],
														items: [{
															title: "كل التخصصات",
															value: ""
														}, ...unref(INFLUENCER_NICHES)],
														"item-title": "title",
														"item-value": "value",
														label: "التخصص",
														variant: "outlined",
														density: "compact",
														"hide-details": ""
													}, null, _parent, _scopeId));
													else return [createVNode(VSelect, {
														modelValue: unref(filters).niche,
														"onUpdate:modelValue": [($event) => unref(filters).niche = $event, ($event) => load(true)],
														items: [{
															title: "كل التخصصات",
															value: ""
														}, ...unref(INFLUENCER_NICHES)],
														"item-title": "title",
														"item-value": "value",
														label: "التخصص",
														variant: "outlined",
														density: "compact",
														"hide-details": ""
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"items"
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VCol, {
												cols: "6",
												sm: "2"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VSelect, {
														modelValue: unref(filters).tier,
														"onUpdate:modelValue": [($event) => unref(filters).tier = $event, ($event) => load(true)],
														items: tierOptions,
														"item-title": "title",
														"item-value": "value",
														label: "المستوى",
														variant: "outlined",
														density: "compact",
														"hide-details": ""
													}, null, _parent, _scopeId));
													else return [createVNode(VSelect, {
														modelValue: unref(filters).tier,
														"onUpdate:modelValue": [($event) => unref(filters).tier = $event, ($event) => load(true)],
														items: tierOptions,
														"item-title": "title",
														"item-value": "value",
														label: "المستوى",
														variant: "outlined",
														density: "compact",
														"hide-details": ""
													}, null, 8, ["modelValue", "onUpdate:modelValue"])];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VCol, {
												cols: "6",
												sm: "2"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VSelect, {
														modelValue: unref(filters).sort,
														"onUpdate:modelValue": [($event) => unref(filters).sort = $event, ($event) => load(true)],
														items: sortOptions,
														"item-title": "title",
														"item-value": "value",
														label: "الترتيب",
														variant: "outlined",
														density: "compact",
														"hide-details": ""
													}, null, _parent, _scopeId));
													else return [createVNode(VSelect, {
														modelValue: unref(filters).sort,
														"onUpdate:modelValue": [($event) => unref(filters).sort = $event, ($event) => load(true)],
														items: sortOptions,
														"item-title": "title",
														"item-value": "value",
														label: "الترتيب",
														variant: "outlined",
														density: "compact",
														"hide-details": ""
													}, null, 8, ["modelValue", "onUpdate:modelValue"])];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VCol, {
												cols: "6",
												sm: "2"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VAutocomplete, {
														modelValue: unref(filters).country_code,
														"onUpdate:modelValue": [($event) => unref(filters).country_code = $event, ($event) => load(true)],
														items: [{
															title: "كل الدول",
															value: ""
														}, ...unref(countries)],
														"item-title": "title",
														"item-value": "value",
														label: "الدولة",
														variant: "outlined",
														density: "compact",
														"hide-details": "",
														clearable: ""
													}, null, _parent, _scopeId));
													else return [createVNode(VAutocomplete, {
														modelValue: unref(filters).country_code,
														"onUpdate:modelValue": [($event) => unref(filters).country_code = $event, ($event) => load(true)],
														items: [{
															title: "كل الدول",
															value: ""
														}, ...unref(countries)],
														"item-title": "title",
														"item-value": "value",
														label: "الدولة",
														variant: "outlined",
														density: "compact",
														"hide-details": "",
														clearable: ""
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"items"
													])];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [
											createVNode(VCol, {
												cols: "12",
												sm: "4"
											}, {
												default: withCtx(() => [createVNode(VTextField, {
													modelValue: unref(search),
													"onUpdate:modelValue": [($event) => isRef(search) ? search.value = $event : null, onSearchChange],
													"prepend-inner-icon": "mdi-magnify",
													placeholder: "بحث باسم المشهور أو المعرّف...",
													variant: "outlined",
													density: "compact",
													"hide-details": "",
													clearable: ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "6",
												sm: "2"
											}, {
												default: withCtx(() => [createVNode(VSelect, {
													modelValue: unref(filters).niche,
													"onUpdate:modelValue": [($event) => unref(filters).niche = $event, ($event) => load(true)],
													items: [{
														title: "كل التخصصات",
														value: ""
													}, ...unref(INFLUENCER_NICHES)],
													"item-title": "title",
													"item-value": "value",
													label: "التخصص",
													variant: "outlined",
													density: "compact",
													"hide-details": ""
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"items"
												])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "6",
												sm: "2"
											}, {
												default: withCtx(() => [createVNode(VSelect, {
													modelValue: unref(filters).tier,
													"onUpdate:modelValue": [($event) => unref(filters).tier = $event, ($event) => load(true)],
													items: tierOptions,
													"item-title": "title",
													"item-value": "value",
													label: "المستوى",
													variant: "outlined",
													density: "compact",
													"hide-details": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "6",
												sm: "2"
											}, {
												default: withCtx(() => [createVNode(VSelect, {
													modelValue: unref(filters).sort,
													"onUpdate:modelValue": [($event) => unref(filters).sort = $event, ($event) => load(true)],
													items: sortOptions,
													"item-title": "title",
													"item-value": "value",
													label: "الترتيب",
													variant: "outlined",
													density: "compact",
													"hide-details": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "6",
												sm: "2"
											}, {
												default: withCtx(() => [createVNode(VAutocomplete, {
													modelValue: unref(filters).country_code,
													"onUpdate:modelValue": [($event) => unref(filters).country_code = $event, ($event) => load(true)],
													items: [{
														title: "كل الدول",
														value: ""
													}, ...unref(countries)],
													"item-title": "title",
													"item-value": "value",
													label: "الدولة",
													variant: "outlined",
													density: "compact",
													"hide-details": "",
													clearable: ""
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"items"
												])]),
												_: 1
											})
										];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(VRow, {
									dense: "",
									align: "center"
								}, {
									default: withCtx(() => [
										createVNode(VCol, {
											cols: "12",
											sm: "4"
										}, {
											default: withCtx(() => [createVNode(VTextField, {
												modelValue: unref(search),
												"onUpdate:modelValue": [($event) => isRef(search) ? search.value = $event : null, onSearchChange],
												"prepend-inner-icon": "mdi-magnify",
												placeholder: "بحث باسم المشهور أو المعرّف...",
												variant: "outlined",
												density: "compact",
												"hide-details": "",
												clearable: ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "6",
											sm: "2"
										}, {
											default: withCtx(() => [createVNode(VSelect, {
												modelValue: unref(filters).niche,
												"onUpdate:modelValue": [($event) => unref(filters).niche = $event, ($event) => load(true)],
												items: [{
													title: "كل التخصصات",
													value: ""
												}, ...unref(INFLUENCER_NICHES)],
												"item-title": "title",
												"item-value": "value",
												label: "التخصص",
												variant: "outlined",
												density: "compact",
												"hide-details": ""
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"items"
											])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "6",
											sm: "2"
										}, {
											default: withCtx(() => [createVNode(VSelect, {
												modelValue: unref(filters).tier,
												"onUpdate:modelValue": [($event) => unref(filters).tier = $event, ($event) => load(true)],
												items: tierOptions,
												"item-title": "title",
												"item-value": "value",
												label: "المستوى",
												variant: "outlined",
												density: "compact",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "6",
											sm: "2"
										}, {
											default: withCtx(() => [createVNode(VSelect, {
												modelValue: unref(filters).sort,
												"onUpdate:modelValue": [($event) => unref(filters).sort = $event, ($event) => load(true)],
												items: sortOptions,
												"item-title": "title",
												"item-value": "value",
												label: "الترتيب",
												variant: "outlined",
												density: "compact",
												"hide-details": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "6",
											sm: "2"
										}, {
											default: withCtx(() => [createVNode(VAutocomplete, {
												modelValue: unref(filters).country_code,
												"onUpdate:modelValue": [($event) => unref(filters).country_code = $event, ($event) => load(true)],
												items: [{
													title: "كل الدول",
													value: ""
												}, ...unref(countries)],
												"item-title": "title",
												"item-value": "value",
												label: "الدولة",
												variant: "outlined",
												density: "compact",
												"hide-details": "",
												clearable: ""
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"items"
											])]),
											_: 1
										})
									]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						if (unref(loading)) {
							_push(`<div class="d-flex flex-wrap ga-4"${_scopeId}><!--[-->`);
							ssrRenderList(12, (i) => {
								_push(ssrRenderComponent(VSkeletonLoader, {
									key: i,
									type: "card",
									width: "220",
									height: "280"
								}, null, _parent, _scopeId));
							});
							_push(`<!--]--></div>`);
						} else if (unref(error)) _push(ssrRenderComponent(_component_BaseErrorState, {
							title: "تعذّر تحميل المشاهير",
							description: unref(error),
							class: "my-12"
						}, {
							actions: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VBtn, {
									color: "primary",
									onClick: ($event) => load(true)
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`إعادة المحاولة`);
										else return [createTextVNode("إعادة المحاولة")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(VBtn, {
									color: "primary",
									onClick: ($event) => load(true)
								}, {
									default: withCtx(() => [createTextVNode("إعادة المحاولة")]),
									_: 1
								}, 8, ["onClick"])];
							}),
							_: 1
						}, _parent, _scopeId));
						else if (unref(influencers).length === 0) _push(ssrRenderComponent(_component_BaseEmptyState, {
							title: "لا توجد نتائج",
							description: "لم نعثر على مشاهير بهذه المعايير. جرّب تغيير الفلاتر.",
							icon: "mdi-account-search-outline",
							class: "my-12"
						}, null, _parent, _scopeId));
						else {
							_push(`<!--[-->`);
							_push(ssrRenderComponent(VRow, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<!--[-->`);
										ssrRenderList(unref(influencers), (influencer, index) => {
											_push(ssrRenderComponent(VCol, {
												key: influencer.public_id,
												cols: "12",
												sm: "6",
												md: "3",
												"data-aos": "fade-up",
												"data-aos-delay": index % 12 * 100
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(_component_InfluencerCard, { influencer }, null, _parent, _scopeId));
													else return [createVNode(_component_InfluencerCard, { influencer }, null, 8, ["influencer"])];
												}),
												_: 2
											}, _parent, _scopeId));
										});
										_push(`<!--]-->`);
									} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(influencers), (influencer, index) => {
										return openBlock(), createBlock(VCol, {
											key: influencer.public_id,
											cols: "12",
											sm: "6",
											md: "3",
											"data-aos": "fade-up",
											"data-aos-delay": index % 12 * 100
										}, {
											default: withCtx(() => [createVNode(_component_InfluencerCard, { influencer }, null, 8, ["influencer"])]),
											_: 2
										}, 1032, ["data-aos-delay"]);
									}), 128))];
								}),
								_: 1
							}, _parent, _scopeId));
							if (unref(pagination) && unref(pagination).last_page > 1) {
								_push(`<div class="d-flex justify-center mt-8"${_scopeId}>`);
								_push(ssrRenderComponent(VPagination, {
									modelValue: unref(page),
									"onUpdate:modelValue": [($event) => isRef(page) ? page.value = $event : null, onPageChange],
									length: unref(pagination).last_page,
									"total-visible": 7
								}, null, _parent, _scopeId));
								_push(`</div>`);
							} else _push(`<!---->`);
							_push(`<div class="text-center text-caption text-slate-400 mt-4"${_scopeId}> عرض ${ssrInterpolate(unref(pagination)?.from ?? 0)}–${ssrInterpolate(unref(pagination)?.to ?? 0)} من ${ssrInterpolate(unref(pagination)?.total ?? 0)} مشهور </div><!--]-->`);
						}
					} else return [
						createVNode("div", { class: "d-flex align-center justify-space-between mb-6 flex-wrap ga-3" }, [createVNode("div", null, [createVNode("h1", { class: "text-h4 font-weight-bold text-ink mb-1" }, "سوق المشاهير"), createVNode("p", { class: "text-body-2 text-slate-500" }, " اكتشف المشاهير وتعاون معهم لتنمية متجرك ")])]),
						createVNode(VCard, {
							class: "mb-6 pa-4",
							"data-aos": "fade-down",
							"data-aos-duration": "800"
						}, {
							default: withCtx(() => [createVNode(VRow, {
								dense: "",
								align: "center"
							}, {
								default: withCtx(() => [
									createVNode(VCol, {
										cols: "12",
										sm: "4"
									}, {
										default: withCtx(() => [createVNode(VTextField, {
											modelValue: unref(search),
											"onUpdate:modelValue": [($event) => isRef(search) ? search.value = $event : null, onSearchChange],
											"prepend-inner-icon": "mdi-magnify",
											placeholder: "بحث باسم المشهور أو المعرّف...",
											variant: "outlined",
											density: "compact",
											"hide-details": "",
											clearable: ""
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "6",
										sm: "2"
									}, {
										default: withCtx(() => [createVNode(VSelect, {
											modelValue: unref(filters).niche,
											"onUpdate:modelValue": [($event) => unref(filters).niche = $event, ($event) => load(true)],
											items: [{
												title: "كل التخصصات",
												value: ""
											}, ...unref(INFLUENCER_NICHES)],
											"item-title": "title",
											"item-value": "value",
											label: "التخصص",
											variant: "outlined",
											density: "compact",
											"hide-details": ""
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"items"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "6",
										sm: "2"
									}, {
										default: withCtx(() => [createVNode(VSelect, {
											modelValue: unref(filters).tier,
											"onUpdate:modelValue": [($event) => unref(filters).tier = $event, ($event) => load(true)],
											items: tierOptions,
											"item-title": "title",
											"item-value": "value",
											label: "المستوى",
											variant: "outlined",
											density: "compact",
											"hide-details": ""
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "6",
										sm: "2"
									}, {
										default: withCtx(() => [createVNode(VSelect, {
											modelValue: unref(filters).sort,
											"onUpdate:modelValue": [($event) => unref(filters).sort = $event, ($event) => load(true)],
											items: sortOptions,
											"item-title": "title",
											"item-value": "value",
											label: "الترتيب",
											variant: "outlined",
											density: "compact",
											"hide-details": ""
										}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "6",
										sm: "2"
									}, {
										default: withCtx(() => [createVNode(VAutocomplete, {
											modelValue: unref(filters).country_code,
											"onUpdate:modelValue": [($event) => unref(filters).country_code = $event, ($event) => load(true)],
											items: [{
												title: "كل الدول",
												value: ""
											}, ...unref(countries)],
											"item-title": "title",
											"item-value": "value",
											label: "الدولة",
											variant: "outlined",
											density: "compact",
											"hide-details": "",
											clearable: ""
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"items"
										])]),
										_: 1
									})
								]),
								_: 1
							})]),
							_: 1
						}),
						unref(loading) ? (openBlock(), createBlock("div", {
							key: 0,
							class: "d-flex flex-wrap ga-4"
						}, [(openBlock(), createBlock(Fragment, null, renderList(12, (i) => {
							return createVNode(VSkeletonLoader, {
								key: i,
								type: "card",
								width: "220",
								height: "280"
							});
						}), 64))])) : unref(error) ? (openBlock(), createBlock(_component_BaseErrorState, {
							key: 1,
							title: "تعذّر تحميل المشاهير",
							description: unref(error),
							class: "my-12"
						}, {
							actions: withCtx(() => [createVNode(VBtn, {
								color: "primary",
								onClick: ($event) => load(true)
							}, {
								default: withCtx(() => [createTextVNode("إعادة المحاولة")]),
								_: 1
							}, 8, ["onClick"])]),
							_: 1
						}, 8, ["description"])) : unref(influencers).length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
							key: 2,
							title: "لا توجد نتائج",
							description: "لم نعثر على مشاهير بهذه المعايير. جرّب تغيير الفلاتر.",
							icon: "mdi-account-search-outline",
							class: "my-12"
						})) : (openBlock(), createBlock(Fragment, { key: 3 }, [
							createVNode(VRow, null, {
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(influencers), (influencer, index) => {
									return openBlock(), createBlock(VCol, {
										key: influencer.public_id,
										cols: "12",
										sm: "6",
										md: "3",
										"data-aos": "fade-up",
										"data-aos-delay": index % 12 * 100
									}, {
										default: withCtx(() => [createVNode(_component_InfluencerCard, { influencer }, null, 8, ["influencer"])]),
										_: 2
									}, 1032, ["data-aos-delay"]);
								}), 128))]),
								_: 1
							}),
							unref(pagination) && unref(pagination).last_page > 1 ? (openBlock(), createBlock("div", {
								key: 0,
								class: "d-flex justify-center mt-8"
							}, [createVNode(VPagination, {
								modelValue: unref(page),
								"onUpdate:modelValue": [($event) => isRef(page) ? page.value = $event : null, onPageChange],
								length: unref(pagination).last_page,
								"total-visible": 7
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"length"
							])])) : createCommentVNode("", true),
							createVNode("div", { class: "text-center text-caption text-slate-400 mt-4" }, " عرض " + toDisplayString(unref(pagination)?.from ?? 0) + "–" + toDisplayString(unref(pagination)?.to ?? 0) + " من " + toDisplayString(unref(pagination)?.total ?? 0) + " مشهور ", 1)
						], 64))
					];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/influencers.vue
var _sfc_setup = influencers_vue_vue_type_script_setup_true_lang_default.setup;
influencers_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/influencers.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var influencers_default = influencers_vue_vue_type_script_setup_true_lang_default;

export { influencers_default as default };
//# sourceMappingURL=influencers-cIZIxTH2.mjs.map
