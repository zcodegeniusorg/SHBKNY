import { aD as useDirection, N as NuxtLink } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { defineComponent, computed, mergeProps, withCtx, unref, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';

//#region app/composables/useAnalytics.ts
/**
* تتبّع الأحداث من الواجهات (قسم 97). إطلاق النار والنسيان (fire-and-forget):
* لا يُربط بحياة الصفحة ولا يرفع أخطاء — أي فشل في الجمع يُسكَت.
*/
function useAnalytics() {
	function track(type, payload) {}
	return { track };
}
//#endregion
//#region app/components/feature/SectionHeading.vue?vue&type=script&setup=true&lang.ts
var SectionHeading_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SectionHeading",
	__ssrInlineRender: true,
	props: {
		title: {},
		subtitle: { default: void 0 },
		to: { default: void 0 },
		label: { default: "عرض الكل" }
	},
	setup(__props) {
		const { language } = useDirection();
		const chevronIcon = computed(() => language.value === "en" ? "mdi-chevron-right" : "mdi-chevron-left");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "section-heading mb-4" }, _attrs))} data-v-380e4a7b><div class="section-heading-content" data-v-380e4a7b><div class="section-heading-label-row" data-v-380e4a7b>`);
			ssrRenderSlot(_ctx.$slots, "icon", {}, null, _push, _parent);
			_push(`<h2 class="section-heading-title" data-v-380e4a7b>${ssrInterpolate(__props.title)}</h2>`);
			if (__props.to) _push(ssrRenderComponent(_component_NuxtLink, {
				to: __props.to,
				class: "section-heading-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<span data-v-380e4a7b${_scopeId}>${ssrInterpolate(__props.label)}</span>`);
						_push(ssrRenderComponent(VIcon, {
							icon: unref(chevronIcon),
							size: "16"
						}, null, _parent, _scopeId));
					} else return [createVNode("span", null, toDisplayString(__props.label), 1), createVNode(VIcon, {
						icon: unref(chevronIcon),
						size: "16"
					}, null, 8, ["icon"])];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
			if (__props.subtitle) _push(`<p class="section-heading-subtitle" data-v-380e4a7b>${ssrInterpolate(__props.subtitle)}</p>`);
			else _push(`<!---->`);
			_push(`</div></div>`);
		};
	}
});
//#endregion
//#region app/components/feature/SectionHeading.vue
var _sfc_setup = SectionHeading_vue_vue_type_script_setup_true_lang_default.setup;
SectionHeading_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/SectionHeading.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var SectionHeading_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(SectionHeading_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-380e4a7b"]]), { __name: "SectionHeading" });

export { SectionHeading_default as S, useAnalytics as u };
//# sourceMappingURL=SectionHeading-cQueESaT.mjs.map
