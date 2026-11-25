import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api } from './http-CY3k4che.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { f as formatOrderDate } from './orders-CdgmGvr8.mjs';
import { defineComponent, ref, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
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
import './VBtn-Bt6xQv9L.mjs';
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './dimensions-BH5nq_OX.mjs';
import './density-DwNrJ-q5.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VBadge-D78xtx_J.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';

//#region app/pages/account/notifications.vue?vue&type=script&setup=true&lang.ts
var notifications_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "notifications",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "إشعاراتي — شبكني" });
		const items = ref([]);
		const loading = ref(false);
		const error = ref("");
		async function load() {
			loading.value = true;
			error.value = "";
			try {
				const res = await api("/api/v1/account/notifications");
				items.value = res.data;
			} catch (e) {
				error.value = e.message;
			} finally {
				loading.value = false;
			}
		}
		async function markRead(id) {
			await api(`/api/v1/account/notifications/${id}/read`, { method: "POST" });
			const it = items.value.find((n) => n.id === id);
			if (it) it.read_at = (/* @__PURE__ */ new Date()).toISOString();
		}
		async function markAll() {
			await api("/api/v1/account/notifications/read-all", { method: "POST" });
			items.value.forEach((n) => n.read_at = n.read_at ?? (/* @__PURE__ */ new Date()).toISOString());
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_BaseCard = BaseCard_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-247d9413><div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down" data-v-247d9413><div data-v-247d9413><h1 class="text-h5 font-weight-bold text-ink mb-1" data-v-247d9413>إشعاراتي</h1><p class="text-body-2 text-slate-600 mb-0" data-v-247d9413>آخر التحديثات والتنبيهات.</p></div>`);
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "تحديد الكل كمقروء",
				variant: "outline",
				size: "small",
				onClick: ($event) => markAll()
			}, null, _parent));
			_push(`</div>`);
			if (unref(loading) && !unref(items).length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 5
			}, null, _parent));
			else if (unref(error) && !unref(items).length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر التحميل",
				description: unref(error),
				onRetry: ($event) => load()
			}, null, _parent));
			else if (!unref(items).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-bell-outline",
				title: "لا توجد إشعارات"
			}, null, _parent));
			else {
				_push(`<div data-v-247d9413><!--[-->`);
				ssrRenderList(unref(items), (n) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: n.id,
						class: ["pa-4 mb-2", n.read_at ? "" : "unread"]
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-start justify-space-between gap-3" data-v-247d9413${_scopeId}><div data-v-247d9413${_scopeId}><div class="font-weight-bold text-ink" data-v-247d9413${_scopeId}>${ssrInterpolate(n.title)}</div><div class="text-body-2 text-slate-600 mt-1" data-v-247d9413${_scopeId}>${ssrInterpolate(n.body)}</div><div class="text-caption text-slate-400 mt-1" data-v-247d9413${_scopeId}>${ssrInterpolate(unref(formatOrderDate)(n.created_at))}</div></div>`);
								if (!n.read_at) _push(ssrRenderComponent(_component_BaseButton, {
									label: "مقروء",
									variant: "ghost",
									size: "small",
									onClick: ($event) => markRead(n.id)
								}, null, _parent, _scopeId));
								else _push(`<!---->`);
								_push(`</div>`);
							} else return [createVNode("div", { class: "d-flex align-start justify-space-between gap-3" }, [createVNode("div", null, [
								createVNode("div", { class: "font-weight-bold text-ink" }, toDisplayString(n.title), 1),
								createVNode("div", { class: "text-body-2 text-slate-600 mt-1" }, toDisplayString(n.body), 1),
								createVNode("div", { class: "text-caption text-slate-400 mt-1" }, toDisplayString(unref(formatOrderDate)(n.created_at)), 1)
							]), !n.read_at ? (openBlock(), createBlock(_component_BaseButton, {
								key: 0,
								label: "مقروء",
								variant: "ghost",
								size: "small",
								onClick: ($event) => markRead(n.id)
							}, null, 8, ["onClick"])) : createCommentVNode("", true)])];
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
//#region app/pages/account/notifications.vue
var _sfc_setup = notifications_vue_vue_type_script_setup_true_lang_default.setup;
notifications_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/notifications.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var notifications_default = /*#__PURE__*/ _plugin_vue_export_helper_default(notifications_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-247d9413"]]);

export { notifications_default as default };
//# sourceMappingURL=notifications-K9gm49iX.mjs.map
