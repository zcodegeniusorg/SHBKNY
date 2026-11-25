import { a as api } from './http-CY3k4che.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, computed, ref, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import '../virtual/entry.mjs';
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
import './auth-xTqoD1xO.mjs';
import './admin-access-DCHDyI_R.mjs';
import './ripple-CvOu6p4v.mjs';
import './intersect-CAzPcS77.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './dimensions-BH5nq_OX.mjs';
import './VBadge-D78xtx_J.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './density-DwNrJ-q5.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './BaseButton-D2kebudy.mjs';
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './transitions-B-gL5Oud.mjs';

//#region app/pages/admin/reports.vue?vue&type=script&setup=true&lang.ts
var reports_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "reports",
	__ssrInlineRender: true,
	setup(__props) {
		const { can } = useAdmin();
		const canView = computed(() => can("reports.manage"));
		const reports = ref([]);
		const loading = ref(false);
		const error = ref("");
		async function load() {
			if (!canView.value) return;
			loading.value = true;
			error.value = "";
			try {
				const res = await api("/api/v1/admin/reports");
				reports.value = res.data || [];
			} catch (e) {
				error.value = e?.message || "تعذّر التحميل";
			} finally {
				loading.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "البلاغات",
				subtitle: "بلاغات المستخدمين عن محتوى.",
				icon: "mdi-flag-outline",
				color: "error"
			}, null, _parent));
			if (unref(loading) && !unref(reports).length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 6
			}, null, _parent));
			else if (unref(error) && !unref(reports).length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر التحميل",
				description: unref(error),
				onRetry: ($event) => load()
			}, null, _parent));
			else if (!unref(reports).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-flag-off-outline",
				title: "لا توجد بلاغات"
			}, null, _parent));
			else {
				_push(`<div><!--[-->`);
				ssrRenderList(unref(reports), (r) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: r.id,
						class: "pa-4 mb-3"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between flex-wrap gap-2"${_scopeId}><div${_scopeId}><div class="font-weight-bold text-ink"${_scopeId}>${ssrInterpolate(r.reason || r.type || "بلاغ")}</div><div class="text-caption text-slate-500"${_scopeId}>${ssrInterpolate(r.created_at)}</div></div>`);
								_push(ssrRenderComponent(VChip, {
									size: "x-small",
									color: r.status === "resolved" ? "success" : "warning"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(r.status || "pending")}`);
										else return [createTextVNode(toDisplayString(r.status || "pending"), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</div>`);
								if (r.description) _push(`<div class="text-body-2 mt-2"${_scopeId}>${ssrInterpolate(r.description)}</div>`);
								else _push(`<!---->`);
							} else return [createVNode("div", { class: "d-flex align-center justify-space-between flex-wrap gap-2" }, [createVNode("div", null, [createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(r.reason || r.type || "بلاغ"), 1), createVNode("div", { class: "text-caption text-slate-500" }, toDisplayString(r.created_at), 1)]), createVNode(VChip, {
								size: "x-small",
								color: r.status === "resolved" ? "success" : "warning"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(r.status || "pending"), 1)]),
								_: 2
							}, 1032, ["color"])]), r.description ? (openBlock(), createBlock("div", {
								key: 0,
								class: "text-body-2 mt-2"
							}, toDisplayString(r.description), 1)) : createCommentVNode("", true)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/reports.vue
var _sfc_setup = reports_vue_vue_type_script_setup_true_lang_default.setup;
reports_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/reports.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var reports_default = reports_vue_vue_type_script_setup_true_lang_default;

export { reports_default as default };
//# sourceMappingURL=reports-BQn9tQJo.mjs.map
