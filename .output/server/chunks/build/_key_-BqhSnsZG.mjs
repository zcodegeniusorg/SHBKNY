import { a as useRoute, aG as useAsyncData, aF as useSeoMeta$1, A as useRuntimeConfig, u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { c as absoluteUrl } from './seo-BCZKG3QB.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { defineComponent, computed, withAsyncContext, unref, withCtx, createVNode, useSSRContext } from 'vue';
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
import './VCard-DcnrgeKe.mjs';
import './intersect-CAzPcS77.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './BaseButton-D2kebudy.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';

//#region app/pages/legal/[key].vue?vue&type=script&setup=true&lang.ts
var _key__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[key]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const pageKey = computed(() => String(route.params.key ?? ""));
		const { data, pending, error } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(() => `legal-${pageKey.value}`, async () => {
			return (await api(`/api/v1/legal-pages/${encodeURIComponent(pageKey.value)}`)).data;
		}, { lazy: true })), __temp = await __temp, __restore(), __temp);
		const errorCode = computed(() => mapFetchError(error.value).code);
		const errorMessage = computed(() => {
			if (error.value && mapFetchError(error.value).status === 404) return "لم يتم العثور على هذه الصفحة أو أنها غير منشورة بعد.";
			return mapFetchError(error.value).message;
		});
		const renderedContent = computed(() => {
			return (data.value?.content ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
		});
		useSeoMeta$1({
			title: () => data.value ? `${data.value.title} — شبكني` : "صفحة قانونية — شبكني",
			description: () => data.value ? `اطّلع على ${data.value.title} على منصة شبكني.` : "",
			ogTitle: () => data.value ? `${data.value.title} — شبكني` : "شبكني",
			ogType: () => "article"
		});
		const siteUrl = useRuntimeConfig().public.siteUrl;
		useHead$1({ link: () => [{
			rel: "canonical",
			href: absoluteUrl(`/legal/${pageKey.value}`, siteUrl)
		}] });
		function formatDate(value) {
			if (!value) return "—";
			const date = new Date(value);
			return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("ar-EG", {
				year: "numeric",
				month: "long",
				day: "numeric"
			}).format(date);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseBadge = BaseBadge_default;
			const _component_BaseCard = BaseCard_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-12963391>`);
			if (unref(pending)) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 8
			}, null, _parent));
			else if (!unref(data)) _push(ssrRenderComponent(_component_BaseErrorState, {
				code: unref(errorCode),
				title: "الصفحة غير متاحة",
				description: unref(errorMessage),
				class: "my-12"
			}, null, _parent));
			else {
				_push(`<!--[--><section class="legal-hero mb-8 shk-hero" data-v-12963391><div class="legal-hero-inner shk-hero-inner" data-aos="fade-down" data-aos-duration="800" data-v-12963391><div class="legal-hero-badge mb-3" data-v-12963391>`);
				_push(ssrRenderComponent(VIcon, {
					icon: "mdi-file-document-outline",
					size: "15",
					class: "me-1"
				}, null, _parent));
				_push(` الصفحات القانونية </div><h1 class="legal-hero-title mb-3" data-v-12963391>${ssrInterpolate(unref(data).title)}</h1><div class="d-flex flex-wrap align-center ga-3" data-v-12963391><div class="legal-hero-chip" data-v-12963391>`);
				_push(ssrRenderComponent(VIcon, {
					icon: "mdi-calendar-refresh-outline",
					size: "16",
					class: "me-1"
				}, null, _parent));
				_push(` آخر تحديث: ${ssrInterpolate(formatDate(unref(data).updated_at))}</div>`);
				_push(ssrRenderComponent(_component_BaseBadge, {
					label: `النسخة ${unref(data).version}`,
					color: "info",
					variant: "tonal"
				}, null, _parent));
				_push(`</div></div></section>`);
				_push(ssrRenderComponent(VContainer, {
					"max-width": "var(--shk-container-max-width)",
					class: "pb-12"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(_component_BaseCard, {
							class: "pa-6 pa-md-10 legal-card",
							"data-aos": "fade-up"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<article class="legal-content" data-v-12963391${_scopeId}>${unref(renderedContent) ?? ""}</article>`);
								else return [createVNode("article", {
									class: "legal-content",
									innerHTML: unref(renderedContent)
								}, null, 8, ["innerHTML"])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(_component_BaseCard, {
							class: "pa-6 pa-md-10 legal-card",
							"data-aos": "fade-up"
						}, {
							default: withCtx(() => [createVNode("article", {
								class: "legal-content",
								innerHTML: unref(renderedContent)
							}, null, 8, ["innerHTML"])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/legal/[key].vue
var _sfc_setup = _key__vue_vue_type_script_setup_true_lang_default.setup;
_key__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/legal/[key].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _key__default = /*#__PURE__*/ _plugin_vue_export_helper_default(_key__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-12963391"]]);

export { _key__default as default };
//# sourceMappingURL=_key_-BqhSnsZG.mjs.map
