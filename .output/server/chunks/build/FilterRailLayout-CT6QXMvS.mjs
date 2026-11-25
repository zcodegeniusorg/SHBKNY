import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/feature/FilterRailLayout.vue?vue&type=script&setup=true&lang.ts
var FilterRailLayout_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FilterRailLayout",
	__ssrInlineRender: true,
	setup(__props) {
		/**
		* شريط تصفية لاصق بأقصى حافة الشاشة (يمين في العربية، يسار في الإنجليزية)
		* حتى يأخذ المحتوى بقية عرض الشاشة. تحت 960px ينهار الشريط فوق المحتوى
		* كعادي لأن مساحة العرض لا تكفي لجانبين.
		*/
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "filter-rail-layout" }, _attrs))} data-v-eb4f017a><aside class="filter-rail" data-v-eb4f017a>`);
			ssrRenderSlot(_ctx.$slots, "rail", {}, null, _push, _parent);
			_push(`</aside><div class="filter-rail-main" data-v-eb4f017a>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div></div>`);
		};
	}
});
//#endregion
//#region app/components/feature/FilterRailLayout.vue
var _sfc_setup = FilterRailLayout_vue_vue_type_script_setup_true_lang_default.setup;
FilterRailLayout_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/FilterRailLayout.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var FilterRailLayout_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(FilterRailLayout_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-eb4f017a"]]), { __name: "FilterRailLayout" });

export { FilterRailLayout_default as F };
//# sourceMappingURL=FilterRailLayout-CT6QXMvS.mjs.map
