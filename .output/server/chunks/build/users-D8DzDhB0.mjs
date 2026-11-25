import { a as api } from './http-CY3k4che.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { defineComponent, computed, ref, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, isRef, useSSRContext } from 'vue';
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

//#region app/pages/admin/users.vue?vue&type=script&setup=true&lang.ts
var users_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "users",
	__ssrInlineRender: true,
	setup(__props) {
		const { can } = useAdmin();
		const canView = computed(() => can("users.view"));
		const users = ref([]);
		const loading = ref(false);
		const error = ref("");
		const page = ref(1);
		const lastPage = ref(1);
		async function load() {
			if (!canView.value) return;
			loading.value = true;
			error.value = "";
			try {
				const res = await api(`/api/v1/admin/users?page=${page.value}`);
				users.value = res.data || [];
				lastPage.value = res.meta?.pagination?.last_page || 1;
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
				title: "المستخدمون",
				subtitle: "إدارة حسابات المستخدمين وأدوارهم.",
				icon: "mdi-account-group-outline",
				color: "primary"
			}, null, _parent));
			if (unref(loading) && !unref(users).length) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 6
			}, null, _parent));
			else if (unref(error) && !unref(users).length) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر التحميل",
				description: unref(error),
				onRetry: ($event) => load()
			}, null, _parent));
			else if (!unref(users).length) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-account-off-outline",
				title: "لا يوجد مستخدمون"
			}, null, _parent));
			else {
				_push(`<div>`);
				_push(ssrRenderComponent(_component_BaseCard, { class: "pa-0 overflow-hidden" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VTable, { density: "compact" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<thead${_scopeId}><tr${_scopeId}><th${_scopeId}>#</th><th${_scopeId}>الاسم</th><th${_scopeId}>البريد</th><th${_scopeId}>الدور</th><th${_scopeId}>الحالة</th></tr></thead><tbody${_scopeId}><!--[-->`);
									ssrRenderList(unref(users), (u) => {
										_push(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(u.id)}</td><td${_scopeId}>${ssrInterpolate(u.name)}</td><td dir="ltr"${_scopeId}>${ssrInterpolate(u.email)}</td><td${_scopeId}>${ssrInterpolate((u.roles || []).map((r) => r.name).join(", ") || u.role)}</td><td${_scopeId}>`);
										_push(ssrRenderComponent(VChip, {
											size: "x-small",
											color: u.is_active ? "success" : "error"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(u.is_active ? "نشط" : "موقوف")}`);
												else return [createTextVNode(toDisplayString(u.is_active ? "نشط" : "موقوف"), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</td></tr>`);
									});
									_push(`<!--]--></tbody>`);
								} else return [createVNode("thead", null, [createVNode("tr", null, [
									createVNode("th", null, "#"),
									createVNode("th", null, "الاسم"),
									createVNode("th", null, "البريد"),
									createVNode("th", null, "الدور"),
									createVNode("th", null, "الحالة")
								])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(users), (u) => {
									return openBlock(), createBlock("tr", { key: u.id }, [
										createVNode("td", null, toDisplayString(u.id), 1),
										createVNode("td", null, toDisplayString(u.name), 1),
										createVNode("td", { dir: "ltr" }, toDisplayString(u.email), 1),
										createVNode("td", null, toDisplayString((u.roles || []).map((r) => r.name).join(", ") || u.role), 1),
										createVNode("td", null, [createVNode(VChip, {
											size: "x-small",
											color: u.is_active ? "success" : "error"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(u.is_active ? "نشط" : "موقوف"), 1)]),
											_: 2
										}, 1032, ["color"])])
									]);
								}), 128))])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VTable, { density: "compact" }, {
							default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
								createVNode("th", null, "#"),
								createVNode("th", null, "الاسم"),
								createVNode("th", null, "البريد"),
								createVNode("th", null, "الدور"),
								createVNode("th", null, "الحالة")
							])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(users), (u) => {
								return openBlock(), createBlock("tr", { key: u.id }, [
									createVNode("td", null, toDisplayString(u.id), 1),
									createVNode("td", null, toDisplayString(u.name), 1),
									createVNode("td", { dir: "ltr" }, toDisplayString(u.email), 1),
									createVNode("td", null, toDisplayString((u.roles || []).map((r) => r.name).join(", ") || u.role), 1),
									createVNode("td", null, [createVNode(VChip, {
										size: "x-small",
										color: u.is_active ? "success" : "error"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(u.is_active ? "نشط" : "موقوف"), 1)]),
										_: 2
									}, 1032, ["color"])])
								]);
							}), 128))])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<div class="d-flex justify-center mt-4">`);
				_push(ssrRenderComponent(VPagination, {
					modelValue: unref(page),
					"onUpdate:modelValue": [($event) => isRef(page) ? page.value = $event : null, ($event) => load()],
					length: unref(lastPage)
				}, null, _parent));
				_push(`</div></div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/users.vue
var _sfc_setup = users_vue_vue_type_script_setup_true_lang_default.setup;
users_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/users.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var users_default = users_vue_vue_type_script_setup_true_lang_default;

export { users_default as default };
//# sourceMappingURL=users-D8DzDhB0.mjs.map
