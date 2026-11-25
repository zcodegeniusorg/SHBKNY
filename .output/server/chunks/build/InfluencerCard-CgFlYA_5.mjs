import { N as NuxtLink } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { I as INFLUENCER_NICHE_LABEL } from './influencers-CzrOWd_l.mjs';
import { defineComponent, computed, mergeProps, withCtx, unref, createTextVNode, openBlock, createBlock, createVNode, createCommentVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';

//#region app/components/feature/InfluencerCard.vue?vue&type=script&setup=true&lang.ts
var InfluencerCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "InfluencerCard",
	__ssrInlineRender: true,
	props: { influencer: {} },
	setup(__props) {
		const props = __props;
		const assetUrl = useAssetUrl();
		const avatarSrc = computed(() => assetUrl(props.influencer.avatar) || "");
		const nicheLabel = computed(() => INFLUENCER_NICHE_LABEL[props.influencer.niche ?? ""] ?? "");
		function formatCount(value) {
			const n = value ?? 0;
			if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
			if (n >= 1e3) return (n / 1e3).toFixed(0) + "K";
			return new Intl.NumberFormat("ar-EG").format(n);
		}
		function formatPercent(value) {
			return `${(value ?? 0).toFixed(1)}%`;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(NuxtLink, mergeProps({
				class: "influencer-card",
				to: `/${__props.influencer.username}`
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="influencer-avatar-wrap" data-v-4a00fd13${_scopeId}>`);
						_push(ssrRenderComponent(VAvatar, {
							size: "58",
							class: "influencer-avatar"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									if (unref(avatarSrc)) _push(ssrRenderComponent(VImg, {
										src: unref(avatarSrc),
										alt: __props.influencer.display_name
									}, null, _parent, _scopeId));
									else _push(ssrRenderComponent(VIcon, {
										size: "30",
										class: "text-slate-400"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`mdi-account-circle-outline`);
											else return [createTextVNode("mdi-account-circle-outline")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [unref(avatarSrc) ? (openBlock(), createBlock(VImg, {
									key: 0,
									src: unref(avatarSrc),
									alt: __props.influencer.display_name
								}, null, 8, ["src", "alt"])) : (openBlock(), createBlock(VIcon, {
									key: 1,
									size: "30",
									class: "text-slate-400"
								}, {
									default: withCtx(() => [createTextVNode("mdi-account-circle-outline")]),
									_: 1
								}))];
							}),
							_: 1
						}, _parent, _scopeId));
						if (__props.influencer.is_verified) _push(ssrRenderComponent(VIcon, {
							icon: "mdi-check-decagram",
							size: "18",
							class: "verified-badge",
							"aria-label": "حساب موثّق"
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(`</div><div class="influencer-name-row" data-v-4a00fd13${_scopeId}><span class="influencer-name" data-v-4a00fd13${_scopeId}>${ssrInterpolate(__props.influencer.display_name)}</span>`);
						if (__props.influencer.is_verified) _push(ssrRenderComponent(VIcon, {
							icon: "mdi-check-circle",
							size: "15",
							class: "verified-icon",
							"aria-label": "موثّق"
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(`</div>`);
						if (unref(nicheLabel)) _push(`<div class="influencer-niche" data-v-4a00fd13${_scopeId}>${ssrInterpolate(unref(nicheLabel))}</div>`);
						else _push(`<!---->`);
						_push(`<div class="influencer-stats" data-v-4a00fd13${_scopeId}><span class="stat-row"${ssrRenderAttr("aria-label", `${formatCount(__props.influencer.followers_count)} متابع`)} data-v-4a00fd13${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-cart-outline",
							size: "14",
							class: "stat-icon-cart"
						}, null, _parent, _scopeId));
						_push(`<span data-v-4a00fd13${_scopeId}>${ssrInterpolate(formatCount(__props.influencer.followers_count))}</span></span><span class="stat-sep" data-v-4a00fd13${_scopeId}>|</span><span class="stat-row"${ssrRenderAttr("aria-label", `نسبة التفاعل ${formatPercent(__props.influencer.engagement_rate)}`)} data-v-4a00fd13${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-eye-outline",
							size: "14",
							class: "stat-icon-eye"
						}, null, _parent, _scopeId));
						_push(`<span data-v-4a00fd13${_scopeId}>${ssrInterpolate(formatPercent(__props.influencer.engagement_rate))}</span></span></div>`);
					} else return [
						createVNode("div", { class: "influencer-avatar-wrap" }, [createVNode(VAvatar, {
							size: "58",
							class: "influencer-avatar"
						}, {
							default: withCtx(() => [unref(avatarSrc) ? (openBlock(), createBlock(VImg, {
								key: 0,
								src: unref(avatarSrc),
								alt: __props.influencer.display_name
							}, null, 8, ["src", "alt"])) : (openBlock(), createBlock(VIcon, {
								key: 1,
								size: "30",
								class: "text-slate-400"
							}, {
								default: withCtx(() => [createTextVNode("mdi-account-circle-outline")]),
								_: 1
							}))]),
							_: 1
						}), __props.influencer.is_verified ? (openBlock(), createBlock(VIcon, {
							key: 0,
							icon: "mdi-check-decagram",
							size: "18",
							class: "verified-badge",
							"aria-label": "حساب موثّق"
						})) : createCommentVNode("", true)]),
						createVNode("div", { class: "influencer-name-row" }, [createVNode("span", { class: "influencer-name" }, toDisplayString(__props.influencer.display_name), 1), __props.influencer.is_verified ? (openBlock(), createBlock(VIcon, {
							key: 0,
							icon: "mdi-check-circle",
							size: "15",
							class: "verified-icon",
							"aria-label": "موثّق"
						})) : createCommentVNode("", true)]),
						unref(nicheLabel) ? (openBlock(), createBlock("div", {
							key: 0,
							class: "influencer-niche"
						}, toDisplayString(unref(nicheLabel)), 1)) : createCommentVNode("", true),
						createVNode("div", { class: "influencer-stats" }, [
							createVNode("span", {
								class: "stat-row",
								"aria-label": `${formatCount(__props.influencer.followers_count)} متابع`
							}, [createVNode(VIcon, {
								icon: "mdi-cart-outline",
								size: "14",
								class: "stat-icon-cart"
							}), createVNode("span", null, toDisplayString(formatCount(__props.influencer.followers_count)), 1)], 8, ["aria-label"]),
							createVNode("span", { class: "stat-sep" }, "|"),
							createVNode("span", {
								class: "stat-row",
								"aria-label": `نسبة التفاعل ${formatPercent(__props.influencer.engagement_rate)}`
							}, [createVNode(VIcon, {
								icon: "mdi-eye-outline",
								size: "14",
								class: "stat-icon-eye"
							}), createVNode("span", null, toDisplayString(formatPercent(__props.influencer.engagement_rate)), 1)], 8, ["aria-label"])
						])
					];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/feature/InfluencerCard.vue
var _sfc_setup = InfluencerCard_vue_vue_type_script_setup_true_lang_default.setup;
InfluencerCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/InfluencerCard.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var InfluencerCard_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(InfluencerCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4a00fd13"]]), { __name: "InfluencerCard" });

export { InfluencerCard_default as I };
//# sourceMappingURL=InfluencerCard-CgFlYA_5.mjs.map
