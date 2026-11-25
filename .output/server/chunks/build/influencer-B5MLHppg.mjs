import { a as useRoute, b as useRouter, g as genericComponent, K as useProxiedModel, z as provideDefaults, f as useRender, j as convertToUnit, H as isObject, p as propsFactory, a8 as pick, a7 as standardEasing, L as omit } from '../virtual/entry.mjs';
import { f as forwardRefs, a as animate } from './forwardRefs-cpBbnYnl.mjs';
import { u as useScopeId } from './VOverlay-o7S2VmWV.mjs';
import { V as VList, a as VListItem } from './VList-Cl9exoxr.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { c as useBackgroundColor, a as useTextColor, m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { u as useDensity, m as makeDensityProps } from './density-DwNrJ-q5.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { V as VBtn, m as makeVBtnProps } from './VBtn-Bt6xQv9L.mjs';
import { V as VProgressCircular } from './VProgressCircular-BpY4aHkr.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { V as VCard, a as VCardText, b as VCardTitle } from './VCard-DcnrgeKe.mjs';
import { V as VDialog } from './VDialog-DKTNQXq5.mjs';
import { V as VAlert } from './VAlert-DfwXkw-b.mjs';
import { d as displayPrice } from './money-CQVfVBzK.mjs';
import { V as VSnackbar } from './VSnackbar-CZmO4RgC.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VChip, a as VSlideGroup, m as makeVSlideGroupProps } from './VChip-8qkSIbgE.mjs';
import { a as INFLUENCER_STATUS_LABEL, U as USERNAME_PATTERN, b as INFLUENCER_NICHES } from './influencers-CzrOWd_l.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { V as VWindow, a as VWindowItem, m as makeVWindowProps, b as makeVWindowItemProps } from './VWindowItem-BNxOn5rp.mjs';
import { defineComponent, ref, watch, computed, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, withDirectives, vModelText, toRef, createElementVNode, mergeProps, normalizeStyle, normalizeClass, reactive, withModifiers, inject, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderClass } from 'vue/server-renderer';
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
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VDivider-BADHi5Jd.mjs';
import './transitions-B-gL5Oud.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './VTextField-XB_xfb4H.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './VBadge-D78xtx_J.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VSelect-u-UCs2f0.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';

//#region app/components/account/InfluencerApplyForm.vue?vue&type=script&setup=true&lang.ts
var InfluencerApplyForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "InfluencerApplyForm",
	__ssrInlineRender: true,
	emits: ["applied"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const formRef = ref(null);
		const submitting = ref(false);
		const checkingUsername = ref(false);
		const errorMessage = ref("");
		const fieldErrors = reactive({});
		const form = reactive({
			username: "",
			display_name: "",
			niche: "",
			country_code: "",
			bio: "",
			followers_count: 0,
			engagement_rate: 0,
			primary_platform: ""
		});
		const isValid = computed(() => form.display_name.trim().length >= 2 && USERNAME_PATTERN.test(form.username) && form.niche !== "");
		watch(form, () => {
			Object.keys(fieldErrors).forEach((key) => delete fieldErrors[key]);
		});
		/**
		* الاسم العربي يُسقِط إلى `{}` في الـslug فيحتاج تبديلاً؛
		* `UsernameService::suggest` يستخدم قاموس الأسماء fallback.
		*/
		async function suggestUsername() {
			checkingUsername.value = true;
			try {
				const suggestion = (await api("/api/v1/account/influencer/suggest-username", { query: { display_name: form.display_name.trim() } })).data?.suggestion;
				if (!suggestion) {
					errorMessage.value = "لم نتمكن من اقتراح اسم — اكتبه يدويًا.";
					return;
				}
				form.username = suggestion;
			} catch (e) {
				errorMessage.value = mapFetchError(e).message;
			} finally {
				checkingUsername.value = false;
			}
		}
		async function submit() {
			if (!isValid.value || submitting.value) return;
			submitting.value = true;
			errorMessage.value = "";
			Object.keys(fieldErrors).forEach((key) => delete fieldErrors[key]);
			try {
				const payload = {
					username: form.username.trim(),
					display_name: form.display_name.trim(),
					niche: form.niche
				};
				if (form.country_code.trim()) payload.country_code = form.country_code.trim();
				if (form.bio.trim()) payload.bio = form.bio.trim();
				if (form.followers_count) payload.followers_count = form.followers_count;
				if (form.engagement_rate) payload.engagement_rate = form.engagement_rate;
				if (form.primary_platform.trim()) payload.primary_platform = form.primary_platform.trim();
				await api("/api/v1/account/influencer", {
					method: "POST",
					body: payload
				});
				emit("applied");
			} catch (e) {
				const fieldErrorsFromServer = e?.errors ?? e?.data?.errors;
				if (fieldErrorsFromServer && typeof fieldErrorsFromServer === "object") Object.entries(fieldErrorsFromServer).forEach(([key, messages]) => {
					fieldErrors[key] = Array.isArray(messages) ? messages[0] : String(messages);
				});
				errorMessage.value = mapFetchError(e).message;
			} finally {
				submitting.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSelect = BaseSelect_default;
			_push(ssrRenderComponent(_component_BaseCard, mergeProps({ class: "pa-6" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="d-flex align-center ga-3 mb-2"${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-account-star-outline",
							size: "28",
							color: "accent"
						}, null, _parent, _scopeId));
						_push(`<h2 class="text-h6 font-weight-bold"${_scopeId}>انضم كمشهور</h2></div><p class="text-body-2 text-slate-600 mb-6"${_scopeId}> قدّم طلب انضمام. بعد المراجعة من الإدارة سيظهر لك ملفك، الحملات المتاحة، وروابط التتبع لتشاركها. </p>`);
						if (errorMessage.value) _push(ssrRenderComponent(VAlert, {
							type: "error",
							variant: "tonal",
							density: "comfortable",
							class: "mb-6",
							closable: "",
							"onClick:close": ($event) => errorMessage.value = ""
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(errorMessage.value)}`);
								else return [createTextVNode(toDisplayString(errorMessage.value), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(`<!---->`);
						_push(ssrRenderComponent(VForm, {
							ref_key: "formRef",
							ref: formRef,
							onSubmit: submit
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VRow, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
															modelValue: form.display_name,
															"onUpdate:modelValue": ($event) => form.display_name = $event,
															label: "الاسم الظاهر",
															required: "",
															"error-messages": fieldErrors.display_name
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseTextField, {
															modelValue: form.display_name,
															"onUpdate:modelValue": ($event) => form.display_name = $event,
															label: "الاسم الظاهر",
															required: "",
															"error-messages": fieldErrors.display_name
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(_component_BaseTextField, {
																modelValue: form.username,
																"onUpdate:modelValue": ($event) => form.username = $event,
																modelModifiers: { lazy: true },
																label: "اسم المستخدم",
																required: "",
																dir: "ltr",
																hint: "أحرف إنجليزية وأرقام ونقطة وشرطة سفلية فقط",
																"persistent-hint": "",
																"error-messages": fieldErrors.username,
																"append-inner-icon": checkingUsername.value ? void 0 : "mdi-account-outline"
															}, null, _parent, _scopeId));
															_push(`<div class="mt-2"${_scopeId}>`);
															_push(ssrRenderComponent(_component_BaseButton, {
																label: "اقترح اسمًا من الاسم الظاهر",
																variant: "link",
																size: "small",
																color: "accent",
																loading: checkingUsername.value,
																disabled: form.display_name.trim().length < 2,
																onClick: suggestUsername
															}, null, _parent, _scopeId));
															_push(`</div>`);
														} else return [createVNode(_component_BaseTextField, {
															modelValue: form.username,
															"onUpdate:modelValue": ($event) => form.username = $event,
															modelModifiers: { lazy: true },
															label: "اسم المستخدم",
															required: "",
															dir: "ltr",
															hint: "أحرف إنجليزية وأرقام ونقطة وشرطة سفلية فقط",
															"persistent-hint": "",
															"error-messages": fieldErrors.username,
															"append-inner-icon": checkingUsername.value ? void 0 : "mdi-account-outline"
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages",
															"append-inner-icon"
														]), createVNode("div", { class: "mt-2" }, [createVNode(_component_BaseButton, {
															label: "اقترح اسمًا من الاسم الظاهر",
															variant: "link",
															size: "small",
															color: "accent",
															loading: checkingUsername.value,
															disabled: form.display_name.trim().length < 2,
															onClick: suggestUsername
														}, null, 8, ["loading", "disabled"])])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseSelect, {
															modelValue: form.niche,
															"onUpdate:modelValue": ($event) => form.niche = $event,
															label: "التخصص",
															required: "",
															items: unref(INFLUENCER_NICHES),
															"item-title": "title",
															"item-value": "value",
															"error-messages": fieldErrors.niche
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseSelect, {
															modelValue: form.niche,
															"onUpdate:modelValue": ($event) => form.niche = $event,
															label: "التخصص",
															required: "",
															items: unref(INFLUENCER_NICHES),
															"item-title": "title",
															"item-value": "value",
															"error-messages": fieldErrors.niche
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"items",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
															modelValue: form.country_code,
															"onUpdate:modelValue": ($event) => form.country_code = $event,
															label: "رمز الدولة",
															dir: "ltr",
															hint: "حرفان، مثل: KW",
															maxlength: "2",
															"error-messages": fieldErrors.country_code
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseTextField, {
															modelValue: form.country_code,
															"onUpdate:modelValue": ($event) => form.country_code = $event,
															label: "رمز الدولة",
															dir: "ltr",
															hint: "حرفان، مثل: KW",
															maxlength: "2",
															"error-messages": fieldErrors.country_code
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VCol, { cols: "12" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
															modelValue: form.bio,
															"onUpdate:modelValue": ($event) => form.bio = $event,
															label: "نبذة",
															type: "text",
															multiline: "",
															rows: "4",
															hint: "اكتب عن محتواك وجمهورك",
															"error-messages": fieldErrors.bio
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseTextField, {
															modelValue: form.bio,
															"onUpdate:modelValue": ($event) => form.bio = $event,
															label: "نبذة",
															type: "text",
															multiline: "",
															rows: "4",
															hint: "اكتب عن محتواك وجمهورك",
															"error-messages": fieldErrors.bio
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
															modelValue: form.followers_count,
															"onUpdate:modelValue": ($event) => form.followers_count = $event,
															modelModifiers: { number: true },
															label: "عدد المتابعين",
															type: "number",
															"error-messages": fieldErrors.followers_count
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseTextField, {
															modelValue: form.followers_count,
															"onUpdate:modelValue": ($event) => form.followers_count = $event,
															modelModifiers: { number: true },
															label: "عدد المتابعين",
															type: "number",
															"error-messages": fieldErrors.followers_count
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
															modelValue: form.engagement_rate,
															"onUpdate:modelValue": ($event) => form.engagement_rate = $event,
															modelModifiers: { number: true },
															label: "نسبة التفاعل %",
															type: "number",
															hint: "من 0 إلى 100",
															"persistent-hint": "",
															"error-messages": fieldErrors.engagement_rate
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseTextField, {
															modelValue: form.engagement_rate,
															"onUpdate:modelValue": ($event) => form.engagement_rate = $event,
															modelModifiers: { number: true },
															label: "نسبة التفاعل %",
															type: "number",
															hint: "من 0 إلى 100",
															"persistent-hint": "",
															"error-messages": fieldErrors.engagement_rate
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VCol, { cols: "12" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_BaseTextField, {
															modelValue: form.primary_platform,
															"onUpdate:modelValue": ($event) => form.primary_platform = $event,
															label: "المنصة الرئيسية",
															dir: "ltr",
															hint: "مثال: instagram",
															"error-messages": fieldErrors.primary_platform
														}, null, _parent, _scopeId));
														else return [createVNode(_component_BaseTextField, {
															modelValue: form.primary_platform,
															"onUpdate:modelValue": ($event) => form.primary_platform = $event,
															label: "المنصة الرئيسية",
															dir: "ltr",
															hint: "مثال: instagram",
															"error-messages": fieldErrors.primary_platform
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"error-messages"
														])];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [
												createVNode(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: form.display_name,
														"onUpdate:modelValue": ($event) => form.display_name = $event,
														label: "الاسم الظاهر",
														required: "",
														"error-messages": fieldErrors.display_name
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: form.username,
														"onUpdate:modelValue": ($event) => form.username = $event,
														modelModifiers: { lazy: true },
														label: "اسم المستخدم",
														required: "",
														dir: "ltr",
														hint: "أحرف إنجليزية وأرقام ونقطة وشرطة سفلية فقط",
														"persistent-hint": "",
														"error-messages": fieldErrors.username,
														"append-inner-icon": checkingUsername.value ? void 0 : "mdi-account-outline"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages",
														"append-inner-icon"
													]), createVNode("div", { class: "mt-2" }, [createVNode(_component_BaseButton, {
														label: "اقترح اسمًا من الاسم الظاهر",
														variant: "link",
														size: "small",
														color: "accent",
														loading: checkingUsername.value,
														disabled: form.display_name.trim().length < 2,
														onClick: suggestUsername
													}, null, 8, ["loading", "disabled"])])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx(() => [createVNode(_component_BaseSelect, {
														modelValue: form.niche,
														"onUpdate:modelValue": ($event) => form.niche = $event,
														label: "التخصص",
														required: "",
														items: unref(INFLUENCER_NICHES),
														"item-title": "title",
														"item-value": "value",
														"error-messages": fieldErrors.niche
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"items",
														"error-messages"
													])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: form.country_code,
														"onUpdate:modelValue": ($event) => form.country_code = $event,
														label: "رمز الدولة",
														dir: "ltr",
														hint: "حرفان، مثل: KW",
														maxlength: "2",
														"error-messages": fieldErrors.country_code
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													])]),
													_: 1
												}),
												createVNode(VCol, { cols: "12" }, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: form.bio,
														"onUpdate:modelValue": ($event) => form.bio = $event,
														label: "نبذة",
														type: "text",
														multiline: "",
														rows: "4",
														hint: "اكتب عن محتواك وجمهورك",
														"error-messages": fieldErrors.bio
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: form.followers_count,
														"onUpdate:modelValue": ($event) => form.followers_count = $event,
														modelModifiers: { number: true },
														label: "عدد المتابعين",
														type: "number",
														"error-messages": fieldErrors.followers_count
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													])]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													md: "6"
												}, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: form.engagement_rate,
														"onUpdate:modelValue": ($event) => form.engagement_rate = $event,
														modelModifiers: { number: true },
														label: "نسبة التفاعل %",
														type: "number",
														hint: "من 0 إلى 100",
														"persistent-hint": "",
														"error-messages": fieldErrors.engagement_rate
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													])]),
													_: 1
												}),
												createVNode(VCol, { cols: "12" }, {
													default: withCtx(() => [createVNode(_component_BaseTextField, {
														modelValue: form.primary_platform,
														"onUpdate:modelValue": ($event) => form.primary_platform = $event,
														label: "المنصة الرئيسية",
														dir: "ltr",
														hint: "مثال: instagram",
														"error-messages": fieldErrors.primary_platform
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"error-messages"
													])]),
													_: 1
												})
											];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`<div class="d-flex justify-end ga-3 mt-4"${_scopeId}>`);
									_push(ssrRenderComponent(_component_BaseButton, {
										label: "قدّم الطلب",
										color: "accent",
										loading: submitting.value,
										disabled: !isValid.value,
										onClick: submit
									}, null, _parent, _scopeId));
									_push(`</div>`);
								} else return [createVNode(VRow, null, {
									default: withCtx(() => [
										createVNode(VCol, {
											cols: "12",
											md: "6"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: form.display_name,
												"onUpdate:modelValue": ($event) => form.display_name = $event,
												label: "الاسم الظاهر",
												required: "",
												"error-messages": fieldErrors.display_name
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "12",
											md: "6"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: form.username,
												"onUpdate:modelValue": ($event) => form.username = $event,
												modelModifiers: { lazy: true },
												label: "اسم المستخدم",
												required: "",
												dir: "ltr",
												hint: "أحرف إنجليزية وأرقام ونقطة وشرطة سفلية فقط",
												"persistent-hint": "",
												"error-messages": fieldErrors.username,
												"append-inner-icon": checkingUsername.value ? void 0 : "mdi-account-outline"
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages",
												"append-inner-icon"
											]), createVNode("div", { class: "mt-2" }, [createVNode(_component_BaseButton, {
												label: "اقترح اسمًا من الاسم الظاهر",
												variant: "link",
												size: "small",
												color: "accent",
												loading: checkingUsername.value,
												disabled: form.display_name.trim().length < 2,
												onClick: suggestUsername
											}, null, 8, ["loading", "disabled"])])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "12",
											md: "6"
										}, {
											default: withCtx(() => [createVNode(_component_BaseSelect, {
												modelValue: form.niche,
												"onUpdate:modelValue": ($event) => form.niche = $event,
												label: "التخصص",
												required: "",
												items: unref(INFLUENCER_NICHES),
												"item-title": "title",
												"item-value": "value",
												"error-messages": fieldErrors.niche
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"items",
												"error-messages"
											])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "12",
											md: "6"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: form.country_code,
												"onUpdate:modelValue": ($event) => form.country_code = $event,
												label: "رمز الدولة",
												dir: "ltr",
												hint: "حرفان، مثل: KW",
												maxlength: "2",
												"error-messages": fieldErrors.country_code
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])]),
											_: 1
										}),
										createVNode(VCol, { cols: "12" }, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: form.bio,
												"onUpdate:modelValue": ($event) => form.bio = $event,
												label: "نبذة",
												type: "text",
												multiline: "",
												rows: "4",
												hint: "اكتب عن محتواك وجمهورك",
												"error-messages": fieldErrors.bio
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "12",
											md: "6"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: form.followers_count,
												"onUpdate:modelValue": ($event) => form.followers_count = $event,
												modelModifiers: { number: true },
												label: "عدد المتابعين",
												type: "number",
												"error-messages": fieldErrors.followers_count
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])]),
											_: 1
										}),
										createVNode(VCol, {
											cols: "12",
											md: "6"
										}, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: form.engagement_rate,
												"onUpdate:modelValue": ($event) => form.engagement_rate = $event,
												modelModifiers: { number: true },
												label: "نسبة التفاعل %",
												type: "number",
												hint: "من 0 إلى 100",
												"persistent-hint": "",
												"error-messages": fieldErrors.engagement_rate
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])]),
											_: 1
										}),
										createVNode(VCol, { cols: "12" }, {
											default: withCtx(() => [createVNode(_component_BaseTextField, {
												modelValue: form.primary_platform,
												"onUpdate:modelValue": ($event) => form.primary_platform = $event,
												label: "المنصة الرئيسية",
												dir: "ltr",
												hint: "مثال: instagram",
												"error-messages": fieldErrors.primary_platform
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"error-messages"
											])]),
											_: 1
										})
									]),
									_: 1
								}), createVNode("div", { class: "d-flex justify-end ga-3 mt-4" }, [createVNode(_component_BaseButton, {
									label: "قدّم الطلب",
									color: "accent",
									loading: submitting.value,
									disabled: !isValid.value,
									onClick: submit
								}, null, 8, ["loading", "disabled"])])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode("div", { class: "d-flex align-center ga-3 mb-2" }, [createVNode(VIcon, {
							icon: "mdi-account-star-outline",
							size: "28",
							color: "accent"
						}), createVNode("h2", { class: "text-h6 font-weight-bold" }, "انضم كمشهور")]),
						createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, " قدّم طلب انضمام. بعد المراجعة من الإدارة سيظهر لك ملفك، الحملات المتاحة، وروابط التتبع لتشاركها. "),
						errorMessage.value ? (openBlock(), createBlock(VAlert, {
							key: 0,
							type: "error",
							variant: "tonal",
							density: "comfortable",
							class: "mb-6",
							closable: "",
							"onClick:close": ($event) => errorMessage.value = ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(errorMessage.value), 1)]),
							_: 1
						}, 8, ["onClick:close"])) : createCommentVNode("", true),
						createVNode(VForm, {
							ref_key: "formRef",
							ref: formRef,
							onSubmit: withModifiers(submit, ["prevent"])
						}, {
							default: withCtx(() => [createVNode(VRow, null, {
								default: withCtx(() => [
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: form.display_name,
											"onUpdate:modelValue": ($event) => form.display_name = $event,
											label: "الاسم الظاهر",
											required: "",
											"error-messages": fieldErrors.display_name
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: form.username,
											"onUpdate:modelValue": ($event) => form.username = $event,
											modelModifiers: { lazy: true },
											label: "اسم المستخدم",
											required: "",
											dir: "ltr",
											hint: "أحرف إنجليزية وأرقام ونقطة وشرطة سفلية فقط",
											"persistent-hint": "",
											"error-messages": fieldErrors.username,
											"append-inner-icon": checkingUsername.value ? void 0 : "mdi-account-outline"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages",
											"append-inner-icon"
										]), createVNode("div", { class: "mt-2" }, [createVNode(_component_BaseButton, {
											label: "اقترح اسمًا من الاسم الظاهر",
											variant: "link",
											size: "small",
											color: "accent",
											loading: checkingUsername.value,
											disabled: form.display_name.trim().length < 2,
											onClick: suggestUsername
										}, null, 8, ["loading", "disabled"])])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseSelect, {
											modelValue: form.niche,
											"onUpdate:modelValue": ($event) => form.niche = $event,
											label: "التخصص",
											required: "",
											items: unref(INFLUENCER_NICHES),
											"item-title": "title",
											"item-value": "value",
											"error-messages": fieldErrors.niche
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"items",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: form.country_code,
											"onUpdate:modelValue": ($event) => form.country_code = $event,
											label: "رمز الدولة",
											dir: "ltr",
											hint: "حرفان، مثل: KW",
											maxlength: "2",
											"error-messages": fieldErrors.country_code
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, { cols: "12" }, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: form.bio,
											"onUpdate:modelValue": ($event) => form.bio = $event,
											label: "نبذة",
											type: "text",
											multiline: "",
											rows: "4",
											hint: "اكتب عن محتواك وجمهورك",
											"error-messages": fieldErrors.bio
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: form.followers_count,
											"onUpdate:modelValue": ($event) => form.followers_count = $event,
											modelModifiers: { number: true },
											label: "عدد المتابعين",
											type: "number",
											"error-messages": fieldErrors.followers_count
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: form.engagement_rate,
											"onUpdate:modelValue": ($event) => form.engagement_rate = $event,
											modelModifiers: { number: true },
											label: "نسبة التفاعل %",
											type: "number",
											hint: "من 0 إلى 100",
											"persistent-hint": "",
											"error-messages": fieldErrors.engagement_rate
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									}),
									createVNode(VCol, { cols: "12" }, {
										default: withCtx(() => [createVNode(_component_BaseTextField, {
											modelValue: form.primary_platform,
											"onUpdate:modelValue": ($event) => form.primary_platform = $event,
											label: "المنصة الرئيسية",
											dir: "ltr",
											hint: "مثال: instagram",
											"error-messages": fieldErrors.primary_platform
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										])]),
										_: 1
									})
								]),
								_: 1
							}), createVNode("div", { class: "d-flex justify-end ga-3 mt-4" }, [createVNode(_component_BaseButton, {
								label: "قدّم الطلب",
								color: "accent",
								loading: submitting.value,
								disabled: !isValid.value,
								onClick: submit
							}, null, 8, ["loading", "disabled"])])]),
							_: 1
						}, 512)
					];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/account/InfluencerApplyForm.vue
var _sfc_setup$1 = InfluencerApplyForm_vue_vue_type_script_setup_true_lang_default.setup;
InfluencerApplyForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/account/InfluencerApplyForm.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var InfluencerApplyForm_default = Object.assign(InfluencerApplyForm_vue_vue_type_script_setup_true_lang_default, { __name: "InfluencerApplyForm" });
//#endregion
//#region node_modules/vuetify/lib/components/VTabs/shared.js
var VTabsSymbol = Symbol.for("vuetify:v-tabs");
//#endregion
//#region node_modules/vuetify/lib/components/VTabs/VTab.js
var makeVTabProps = propsFactory({
	fixed: Boolean,
	sliderColor: String,
	sliderTransition: String,
	sliderTransitionDuration: [String, Number],
	hideSlider: Boolean,
	inset: Boolean,
	direction: {
		type: String,
		default: "horizontal"
	},
	...omit(makeVBtnProps({
		selectedClass: "v-tab--selected",
		variant: "text"
	}), [
		"active",
		"block",
		"flat",
		"location",
		"position",
		"symbol"
	])
}, "VTab");
var VTab = genericComponent()({
	name: "VTab",
	props: makeVTabProps(),
	setup(props, { slots, attrs }) {
		const { textColorClasses: sliderColorClasses, textColorStyles: sliderColorStyles } = useTextColor(() => props.sliderColor);
		const { backgroundColorClasses: insetColorClasses, backgroundColorStyles: insetColorStyles } = useBackgroundColor(() => props.sliderColor);
		const rootEl = ref();
		const sliderEl = ref();
		const isHorizontal = computed(() => props.direction === "horizontal");
		const isSelected = computed(() => rootEl.value?.group?.isSelected.value ?? false);
		function fade(nextEl, prevEl) {
			return { opacity: [0, 1] };
		}
		function grow(nextEl, prevEl) {
			return props.direction === "vertical" ? { transform: ["scaleY(0)", "scaleY(1)"] } : { transform: ["scaleX(0)", "scaleX(1)"] };
		}
		function shift(nextEl, prevEl) {
			const prevBox = prevEl.getBoundingClientRect();
			const nextBox = nextEl.getBoundingClientRect();
			const xy = isHorizontal.value ? "x" : "y";
			const XY = isHorizontal.value ? "X" : "Y";
			const rightBottom = isHorizontal.value ? "right" : "bottom";
			const widthHeight = isHorizontal.value ? "width" : "height";
			const delta = prevBox[xy] > nextBox[xy] ? prevBox[rightBottom] - nextBox[rightBottom] : prevBox[xy] - nextBox[xy];
			const origin = Math.sign(delta) > 0 ? isHorizontal.value ? "right" : "bottom" : Math.sign(delta) < 0 ? isHorizontal.value ? "left" : "top" : "center";
			const scale = (Math.abs(delta) + (Math.sign(delta) < 0 ? prevBox[widthHeight] : nextBox[widthHeight])) / Math.max(prevBox[widthHeight], nextBox[widthHeight]) || 0;
			const initialScale = prevBox[widthHeight] / nextBox[widthHeight] || 0;
			const sigma = 1.5;
			return {
				transform: [
					`translate${XY}(${delta}px) scale${XY}(${initialScale})`,
					`translate${XY}(${delta / sigma}px) scale${XY}(${(scale - 1) / sigma + 1})`,
					"none"
				],
				transformOrigin: Array(3).fill(origin)
			};
		}
		function updateSlider({ value }) {
			if (value) {
				const prevEl = rootEl.value?.$el.parentElement?.querySelector(".v-tab--selected .v-tab__slider");
				const nextEl = sliderEl.value;
				if (!prevEl || !nextEl) return;
				const color = getComputedStyle(prevEl).backgroundColor;
				const keyframes = {
					fade,
					grow,
					shift
				}[props.sliderTransition ?? "shift"] ?? shift;
				const duration = Number(props.sliderTransitionDuration) || ({
					fade: 400,
					grow: 350,
					shift: 225
				}[props.sliderTransition ?? "shift"] ?? 225);
				animate(nextEl, {
					backgroundColor: [color, color],
					...keyframes(nextEl, prevEl)
				}, {
					duration,
					easing: standardEasing
				});
			}
		}
		useRender(() => {
			const btnProps = VBtn.filterProps(props);
			return createVNode(VBtn, mergeProps({
				"symbol": VTabsSymbol,
				"ref": rootEl,
				"class": [
					"v-tab",
					props.class,
					isSelected.value && props.inset ? insetColorClasses.value : []
				],
				"style": [
					props.style,
					isSelected.value && props.inset ? insetColorStyles.value : [],
					{ backgroundColor: isSelected.value && props.inset ? "transparent !important" : void 0 }
				],
				"tabindex": isSelected.value ? 0 : -1,
				"role": "tab",
				"aria-selected": String(isSelected.value),
				"active": false
			}, btnProps, attrs, {
				"block": props.fixed,
				"maxWidth": props.fixed ? 300 : void 0,
				"onGroup:selected": updateSlider
			}), {
				...slots,
				default: () => createElementVNode(Fragment, null, [slots.default?.() ?? props.text, !props.hideSlider && createElementVNode("div", {
					"ref": sliderEl,
					"class": normalizeClass(["v-tab__slider", props.inset ? insetColorClasses.value : sliderColorClasses.value]),
					"style": normalizeStyle([sliderColorStyles.value, props.inset ? insetColorStyles.value : sliderColorClasses.value])
				}, null)])
			});
		});
		return forwardRefs({}, rootEl);
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VTabs/VTabsWindow.js
var makeVTabsWindowProps = propsFactory({ ...omit(makeVWindowProps(), [
	"continuous",
	"nextIcon",
	"prevIcon",
	"showArrows",
	"touch",
	"mandatory"
]) }, "VTabsWindow");
var VTabsWindow = genericComponent()({
	name: "VTabsWindow",
	props: makeVTabsWindowProps(),
	emits: { "update:modelValue": (v) => true },
	setup(props, { slots }) {
		const group = inject(VTabsSymbol, null);
		const _model = useProxiedModel(props, "modelValue");
		const model = computed({
			get() {
				if (_model.value != null || !group) return _model.value;
				return group.items.value.find((item) => group.selected.value.includes(item.id))?.value;
			},
			set(val) {
				_model.value = val;
			}
		});
		useRender(() => {
			const windowProps = VWindow.filterProps(props);
			return createVNode(VWindow, mergeProps({ "_as": "VTabsWindow" }, windowProps, {
				"modelValue": model.value,
				"onUpdate:modelValue": ($event) => model.value = $event,
				"class": ["v-tabs-window", props.class],
				"style": props.style,
				"mandatory": false,
				"touch": false
			}), slots);
		});
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VTabs/VTabsWindowItem.js
var makeVTabsWindowItemProps = propsFactory({ ...makeVWindowItemProps() }, "VTabsWindowItem");
var VTabsWindowItem = genericComponent()({
	name: "VTabsWindowItem",
	props: makeVTabsWindowItemProps(),
	setup(props, { slots }) {
		useRender(() => {
			const windowItemProps = VWindowItem.filterProps(props);
			return createVNode(VWindowItem, mergeProps({ "_as": "VTabsWindowItem" }, windowItemProps, {
				"class": ["v-tabs-window-item", props.class],
				"style": props.style
			}), slots);
		});
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VTabs/VTabs.js
function parseItems(items) {
	if (!items) return [];
	return items.map((item) => {
		if (!isObject(item)) return {
			text: item,
			value: item
		};
		return item;
	});
}
var makeVTabsProps = propsFactory({
	alignTabs: {
		type: String,
		default: "start"
	},
	color: String,
	fixedTabs: Boolean,
	items: {
		type: Array,
		default: () => []
	},
	stacked: Boolean,
	bgColor: String,
	grow: Boolean,
	height: {
		type: [Number, String],
		default: void 0
	},
	hideSlider: Boolean,
	inset: Boolean,
	insetPadding: [String, Number],
	insetRadius: [String, Number],
	sliderColor: String,
	...pick(makeVTabProps(), [
		"spaced",
		"sliderTransition",
		"sliderTransitionDuration"
	]),
	...makeVSlideGroupProps({
		mandatory: "force",
		selectedClass: "v-tab-item--selected"
	}),
	...makeDensityProps(),
	...makeTagProps()
}, "VTabs");
var VTabs = genericComponent()({
	name: "VTabs",
	props: makeVTabsProps(),
	emits: { "update:modelValue": (v) => true },
	setup(props, { attrs, slots }) {
		const model = useProxiedModel(props, "modelValue");
		const items = computed(() => parseItems(props.items));
		const { densityClasses } = useDensity(props);
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.bgColor);
		const { scopeId } = useScopeId();
		provideDefaults({ VTab: {
			color: toRef(props, "color"),
			direction: toRef(props, "direction"),
			stacked: toRef(props, "stacked"),
			fixed: toRef(props, "fixedTabs"),
			inset: toRef(props, "inset"),
			sliderColor: toRef(props, "sliderColor"),
			sliderTransition: toRef(props, "sliderTransition"),
			sliderTransitionDuration: toRef(props, "sliderTransitionDuration"),
			hideSlider: toRef(props, "hideSlider")
		} });
		useRender(() => {
			const slideGroupProps = VSlideGroup.filterProps(props);
			const hasWindow = !!(slots.window || props.items.length > 0);
			return createElementVNode(Fragment, null, [createVNode(VSlideGroup, mergeProps(slideGroupProps, {
				"modelValue": model.value,
				"onUpdate:modelValue": ($event) => model.value = $event,
				"class": [
					"v-tabs",
					`v-tabs--${props.direction}`,
					`v-tabs--align-tabs-${props.alignTabs}`,
					{
						"v-tabs--fixed-tabs": props.fixedTabs,
						"v-tabs--grow": props.grow,
						"v-tabs--inset": props.inset,
						"v-tabs--stacked": props.stacked
					},
					densityClasses.value,
					backgroundColorClasses.value,
					props.class
				],
				"style": [
					{
						"--v-tabs-height": convertToUnit(props.height),
						"--v-tabs-inset-padding": props.inset ? convertToUnit(props.insetPadding) : void 0,
						"--v-tabs-inset-radius": props.inset ? convertToUnit(props.insetRadius) : void 0
					},
					backgroundColorStyles.value,
					props.style
				],
				"role": "tablist",
				"symbol": VTabsSymbol
			}, scopeId, attrs), {
				default: slots.default ?? (() => items.value.map((item) => slots.tab?.({ item }) ?? createVNode(VTab, mergeProps(item, {
					"key": item.text,
					"value": item.value,
					"spaced": props.spaced
				}), { default: slots[`tab.${item.value}`] ? () => slots[`tab.${item.value}`]?.({ item }) : void 0 }))),
				prev: slots.prev,
				next: slots.next
			}), hasWindow && createVNode(VTabsWindow, mergeProps({
				"modelValue": model.value,
				"onUpdate:modelValue": ($event) => model.value = $event,
				"key": "tabs-window"
			}, scopeId), { default: () => [items.value.map((item) => slots.item?.({ item }) ?? createVNode(VTabsWindowItem, { "value": item.value }, { default: () => slots[`item.${item.value}`]?.({ item }) })), slots.window?.()] })]);
		});
		return {};
	}
});
//#endregion
//#region app/pages/account/influencer/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const snackbar = ref({
			show: false,
			text: "",
			color: "success"
		});
		const WORKSPACE_TABS = [
			"overview",
			"campaigns",
			"links",
			"commissions"
		];
		const route = useRoute();
		const router = useRouter();
		function tabFromQuery(value) {
			return WORKSPACE_TABS.includes(value) ? value : "overview";
		}
		const activeTab = ref(tabFromQuery(route.query.tab));
		watch(activeTab, (tab) => {
			router.replace({ query: {
				...route.query,
				tab
			} });
		});
		/**
		* حالة العرض مشتقة من استجابة `GET /account/influencer` — phase واحدة
		* بدل `profile: X | null | undefined`. السبب أن `undefined` (لم يُحمّل بعد)
		* لا ينحكم عليه `vue-tsc` داخل القالب، فكانت كل قراءة لـ`profile.status`
		* تُبلّغ «possibly undefined».
		*/
		const phase = ref("loading");
		const profile = ref({ status: "draft" });
		async function loadProfile() {
			phase.value = "loading";
			try {
				const data = (await api("/api/v1/account/influencer")).data;
				if (!data || Object.keys(data).length === 0 || !data.status) {
					phase.value = "apply";
					return;
				}
				profile.value = data;
				if (data.status === "active") {
					phase.value = "dashboard";
					await loadAll();
				} else phase.value = "pending";
			} catch (e) {
				snackbar.value = {
					show: true,
					text: mapFetchError(e).message,
					color: "error"
				};
				phase.value = "apply";
			}
		}
		const campaigns = ref([]);
		const loadingCampaigns = ref(false);
		const trackingLinks = ref([]);
		const loadingLinks = ref(false);
		const commissions = ref([]);
		const commissionSummary = ref({
			pending: "0",
			payable: "0",
			paid: "0"
		});
		const commissionCurrency = ref("KWD");
		const loadingCommissions = ref(false);
		const totalClicks = computed(() => trackingLinks.value.reduce((sum, l) => sum + (l.clicks || 0), 0));
		const pendingIcon = computed(() => {
			if (profile.value.status === "rejected") return "mdi-close-circle-outline";
			if (profile.value.status === "suspended") return "mdi-pause-circle-outline";
			return "mdi-clock-outline";
		});
		const pendingColor = computed(() => {
			if (profile.value.status === "rejected") return "error";
			if (profile.value.status === "suspended") return "warning";
			return "info";
		});
		const pendingMessage = computed(() => {
			if (profile.value.status_note) return profile.value.status_note;
			if (profile.value.status === "rejected") return "تم رفض الطلب — تواصل مع الإدارة.";
			if (profile.value.status === "suspended") return "حسابك موقوف — تواصل مع الإدارة.";
			return "استلمنا طلبك. الموافقة من الإدارة، وستظهر الحملات فور الاعتماد.";
		});
		const createLinkDialog = ref(false);
		const selectedCampaign = ref(null);
		const selectedProduct = ref(null);
		const campaignProducts = ref([]);
		const loadingProducts = ref(false);
		const creatingLink = ref(false);
		const productSearch = ref("");
		const filteredProducts = computed(() => {
			if (!productSearch.value.trim()) return campaignProducts.value;
			const q = productSearch.value.trim().toLowerCase();
			return campaignProducts.value.filter((p) => p.name?.toLowerCase().includes(q));
		});
		async function loadAll() {
			loadingCampaigns.value = true;
			loadingLinks.value = true;
			loadingCommissions.value = true;
			try {
				const [camRes, linksRes, commRes] = await Promise.allSettled([
					api("/api/v1/account/influencer/campaigns"),
					api("/api/v1/account/influencer/tracking-links"),
					api("/api/v1/account/influencer/commissions")
				]);
				const failures = [];
				if (camRes.status === "fulfilled") campaigns.value = camRes.value.data || [];
				else failures.push(`الحملات: ${mapFetchError(camRes.reason).message}`);
				if (linksRes.status === "fulfilled") trackingLinks.value = linksRes.value.data || [];
				else failures.push(`روابط التتبع: ${mapFetchError(linksRes.reason).message}`);
				if (commRes.status === "fulfilled") {
					commissions.value = commRes.value.data || [];
					commissionSummary.value = commRes.value.meta?.summary ?? {
						pending: "0",
						payable: "0",
						paid: "0"
					};
					commissionCurrency.value = commRes.value.meta?.currency ?? commissionCurrency.value;
				} else failures.push(`العمولات: ${mapFetchError(commRes.reason).message}`);
				if (failures.length > 0) snackbar.value = {
					show: true,
					text: `تعذّر تحميل: ${failures.join(" · ")}`,
					color: "error"
				};
			} finally {
				loadingCampaigns.value = false;
				loadingLinks.value = false;
				loadingCommissions.value = false;
			}
		}
		async function openCreateLinkDialog(campaign) {
			selectedCampaign.value = campaign;
			selectedProduct.value = null;
			campaignProducts.value = [];
			productSearch.value = "";
			createLinkDialog.value = true;
			loadingProducts.value = true;
			try {
				const res = await api(`/api/v1/account/influencer/campaigns/${campaign.id}/products`);
				campaignProducts.value = res.data ?? [];
			} catch (e) {
				console.error(e);
			} finally {
				loadingProducts.value = false;
			}
		}
		async function createLink() {
			if (!selectedCampaign.value) return;
			try {
				creatingLink.value = true;
				const link = (await api("/api/v1/account/influencer/tracking-links", {
					method: "POST",
					body: {
						campaign_id: selectedCampaign.value.id,
						product_id: selectedProduct.value
					}
				})).data;
				trackingLinks.value.unshift(link);
				await (void 0).clipboard.writeText(link.url);
				snackbar.value = {
					show: true,
					text: "تم إنشاء ونسخ الرابط! " + link.url,
					color: "success"
				};
				createLinkDialog.value = false;
				activeTab.value = "links";
			} catch (e) {
				snackbar.value = {
					show: true,
					text: e.message || "حدث خطأ",
					color: "error"
				};
			} finally {
				creatingLink.value = false;
			}
		}
		async function copyLink(url) {
			await (void 0).clipboard.writeText(url);
			snackbar.value = {
				show: true,
				text: "تم نسخ الرابط!",
				color: "success"
			};
		}
		function formatMoney(amount, currency = commissionCurrency.value) {
			return displayPrice(amount ?? "0", currency);
		}
		function formatCommission(campaign) {
			return campaign.commission_type === "percentage" ? campaign.commission_value_minor / 100 + "%" : formatMoney(campaign.commission_amount, campaign.currency);
		}
		function statusColor(status) {
			return {
				pending: "warning",
				approved: "info",
				payable: "success",
				paid: "grey",
				rejected: "error",
				reversed: "error"
			}[status] || "grey";
		}
		function statusLabel(status) {
			return {
				pending: "معلقة",
				approved: "مقبولة",
				payable: "قابلة للسحب",
				paid: "مدفوعة",
				rejected: "مرفوضة",
				reversed: "ملغاة"
			}[status] || status;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_InfluencerApplyForm = InfluencerApplyForm_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-64dab254>`);
			if (phase.value === "loading") {
				_push(`<div class="text-center py-16" data-v-64dab254>`);
				_push(ssrRenderComponent(VProgressCircular, {
					indeterminate: "",
					color: "primary"
				}, null, _parent));
				_push(`</div>`);
			} else {
				_push(`<!--[--><div class="mb-6" data-aos="fade-down" data-aos-duration="800" data-v-64dab254><h1 class="text-h5 font-weight-bold" data-v-64dab254>${ssrInterpolate(phase.value === "apply" ? "انضم كمشهور" : "لوحة المشهور")}</h1></div>`);
				if (phase.value === "apply") _push(ssrRenderComponent(_component_InfluencerApplyForm, { onApplied: loadProfile }, null, _parent));
				else if (phase.value === "pending") {
					_push(`<div class="text-center py-12" data-v-64dab254>`);
					_push(ssrRenderComponent(VIcon, {
						icon: pendingIcon.value,
						size: "48",
						color: pendingColor.value,
						class: "mb-4"
					}, null, _parent));
					_push(`<h3 class="text-h6 font-weight-medium mb-2" data-v-64dab254>${ssrInterpolate(unref(INFLUENCER_STATUS_LABEL)[profile.value.status])}</h3><p class="text-body-2 text-medium-emphasis" data-v-64dab254>${ssrInterpolate(pendingMessage.value)}</p></div>`);
				} else {
					_push(`<!--[-->`);
					_push(ssrRenderComponent(VTabs, {
						modelValue: activeTab.value,
						"onUpdate:modelValue": ($event) => activeTab.value = $event,
						color: "primary",
						class: "mb-6"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(VTab, { value: "overview" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`نظرة عامة`);
										else return [createTextVNode("نظرة عامة")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VTab, { value: "campaigns" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`الحملات المتاحة`);
										else return [createTextVNode("الحملات المتاحة")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VTab, { value: "links" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`روابط التتبع`);
										else return [createTextVNode("روابط التتبع")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VTab, { value: "commissions" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`العمولات`);
										else return [createTextVNode("العمولات")];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(VTab, { value: "overview" }, {
									default: withCtx(() => [createTextVNode("نظرة عامة")]),
									_: 1
								}),
								createVNode(VTab, { value: "campaigns" }, {
									default: withCtx(() => [createTextVNode("الحملات المتاحة")]),
									_: 1
								}),
								createVNode(VTab, { value: "links" }, {
									default: withCtx(() => [createTextVNode("روابط التتبع")]),
									_: 1
								}),
								createVNode(VTab, { value: "commissions" }, {
									default: withCtx(() => [createTextVNode("العمولات")]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent));
					_push(ssrRenderComponent(VWindow, {
						modelValue: activeTab.value,
						"onUpdate:modelValue": ($event) => activeTab.value = $event
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(VWindowItem, { value: "overview" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VRow, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(VCol, {
														cols: "12",
														md: "4",
														"data-aos": "fade-up"
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VCard, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(VCardText, null, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<div class="text-caption text-medium-emphasis mb-1" data-v-64dab254${_scopeId}>العمولات المعلقة</div><div class="text-h5 font-weight-bold" data-v-64dab254${_scopeId}>${ssrInterpolate(formatMoney(commissionSummary.value.pending))}</div>`);
																			else return [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات المعلقة"), createVNode("div", { class: "text-h5 font-weight-bold" }, toDisplayString(formatMoney(commissionSummary.value.pending)), 1)];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	else return [createVNode(VCardText, null, {
																		default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات المعلقة"), createVNode("div", { class: "text-h5 font-weight-bold" }, toDisplayString(formatMoney(commissionSummary.value.pending)), 1)]),
																		_: 1
																	})];
																}),
																_: 1
															}, _parent, _scopeId));
															else return [createVNode(VCard, null, {
																default: withCtx(() => [createVNode(VCardText, null, {
																	default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات المعلقة"), createVNode("div", { class: "text-h5 font-weight-bold" }, toDisplayString(formatMoney(commissionSummary.value.pending)), 1)]),
																	_: 1
																})]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(VCol, {
														cols: "12",
														md: "4",
														"data-aos": "fade-up",
														"data-aos-delay": "100"
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VCard, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(VCardText, null, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<div class="text-caption text-medium-emphasis mb-1" data-v-64dab254${_scopeId}>العمولات القابلة للسحب</div><div class="text-h5 font-weight-bold text-success" data-v-64dab254${_scopeId}>${ssrInterpolate(formatMoney(commissionSummary.value.payable))}</div>`);
																			else return [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات القابلة للسحب"), createVNode("div", { class: "text-h5 font-weight-bold text-success" }, toDisplayString(formatMoney(commissionSummary.value.payable)), 1)];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	else return [createVNode(VCardText, null, {
																		default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات القابلة للسحب"), createVNode("div", { class: "text-h5 font-weight-bold text-success" }, toDisplayString(formatMoney(commissionSummary.value.payable)), 1)]),
																		_: 1
																	})];
																}),
																_: 1
															}, _parent, _scopeId));
															else return [createVNode(VCard, null, {
																default: withCtx(() => [createVNode(VCardText, null, {
																	default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات القابلة للسحب"), createVNode("div", { class: "text-h5 font-weight-bold text-success" }, toDisplayString(formatMoney(commissionSummary.value.payable)), 1)]),
																	_: 1
																})]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(VCol, {
														cols: "12",
														md: "4",
														"data-aos": "fade-up",
														"data-aos-delay": "200"
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VCard, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(VCardText, null, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<div class="text-caption text-medium-emphasis mb-1" data-v-64dab254${_scopeId}>إجمالي النقرات</div><div class="text-h5 font-weight-bold text-primary" data-v-64dab254${_scopeId}>${ssrInterpolate(totalClicks.value)}</div>`);
																			else return [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "إجمالي النقرات"), createVNode("div", { class: "text-h5 font-weight-bold text-primary" }, toDisplayString(totalClicks.value), 1)];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	else return [createVNode(VCardText, null, {
																		default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "إجمالي النقرات"), createVNode("div", { class: "text-h5 font-weight-bold text-primary" }, toDisplayString(totalClicks.value), 1)]),
																		_: 1
																	})];
																}),
																_: 1
															}, _parent, _scopeId));
															else return [createVNode(VCard, null, {
																default: withCtx(() => [createVNode(VCardText, null, {
																	default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "إجمالي النقرات"), createVNode("div", { class: "text-h5 font-weight-bold text-primary" }, toDisplayString(totalClicks.value), 1)]),
																	_: 1
																})]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
												} else return [
													createVNode(VCol, {
														cols: "12",
														md: "4",
														"data-aos": "fade-up"
													}, {
														default: withCtx(() => [createVNode(VCard, null, {
															default: withCtx(() => [createVNode(VCardText, null, {
																default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات المعلقة"), createVNode("div", { class: "text-h5 font-weight-bold" }, toDisplayString(formatMoney(commissionSummary.value.pending)), 1)]),
																_: 1
															})]),
															_: 1
														})]),
														_: 1
													}),
													createVNode(VCol, {
														cols: "12",
														md: "4",
														"data-aos": "fade-up",
														"data-aos-delay": "100"
													}, {
														default: withCtx(() => [createVNode(VCard, null, {
															default: withCtx(() => [createVNode(VCardText, null, {
																default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات القابلة للسحب"), createVNode("div", { class: "text-h5 font-weight-bold text-success" }, toDisplayString(formatMoney(commissionSummary.value.payable)), 1)]),
																_: 1
															})]),
															_: 1
														})]),
														_: 1
													}),
													createVNode(VCol, {
														cols: "12",
														md: "4",
														"data-aos": "fade-up",
														"data-aos-delay": "200"
													}, {
														default: withCtx(() => [createVNode(VCard, null, {
															default: withCtx(() => [createVNode(VCardText, null, {
																default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "إجمالي النقرات"), createVNode("div", { class: "text-h5 font-weight-bold text-primary" }, toDisplayString(totalClicks.value), 1)]),
																_: 1
															})]),
															_: 1
														})]),
														_: 1
													})
												];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(VRow, null, {
											default: withCtx(() => [
												createVNode(VCol, {
													cols: "12",
													md: "4",
													"data-aos": "fade-up"
												}, {
													default: withCtx(() => [createVNode(VCard, null, {
														default: withCtx(() => [createVNode(VCardText, null, {
															default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات المعلقة"), createVNode("div", { class: "text-h5 font-weight-bold" }, toDisplayString(formatMoney(commissionSummary.value.pending)), 1)]),
															_: 1
														})]),
														_: 1
													})]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													md: "4",
													"data-aos": "fade-up",
													"data-aos-delay": "100"
												}, {
													default: withCtx(() => [createVNode(VCard, null, {
														default: withCtx(() => [createVNode(VCardText, null, {
															default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات القابلة للسحب"), createVNode("div", { class: "text-h5 font-weight-bold text-success" }, toDisplayString(formatMoney(commissionSummary.value.payable)), 1)]),
															_: 1
														})]),
														_: 1
													})]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "12",
													md: "4",
													"data-aos": "fade-up",
													"data-aos-delay": "200"
												}, {
													default: withCtx(() => [createVNode(VCard, null, {
														default: withCtx(() => [createVNode(VCardText, null, {
															default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "إجمالي النقرات"), createVNode("div", { class: "text-h5 font-weight-bold text-primary" }, toDisplayString(totalClicks.value), 1)]),
															_: 1
														})]),
														_: 1
													})]),
													_: 1
												})
											]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VWindowItem, { value: "campaigns" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VCard, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													if (loadingCampaigns.value) _push(ssrRenderComponent(VCardText, { class: "text-center py-8" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VProgressCircular, {
																indeterminate: "",
																color: "primary"
															}, null, _parent, _scopeId));
															else return [createVNode(VProgressCircular, {
																indeterminate: "",
																color: "primary"
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													else if (campaigns.value.length === 0) {
														_push(`<div class="text-center py-12" data-v-64dab254${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															icon: "mdi-bullhorn-outline",
															size: "48",
															color: "grey-lighten-1",
															class: "mb-4"
														}, null, _parent, _scopeId));
														_push(`<h3 class="text-h6 font-weight-medium mb-2" data-v-64dab254${_scopeId}>لا توجد حملات متاحة لك حالياً</h3><p class="text-body-2 text-medium-emphasis" data-v-64dab254${_scopeId}>سيظهر هنا أي حملة ينشرها تاجر ويُتيحها لك.</p></div>`);
													} else _push(ssrRenderComponent(VList, { lines: "two" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<!--[-->`);
																ssrRenderList(campaigns.value, (campaign, index) => {
																	_push(ssrRenderComponent(VListItem, {
																		key: campaign.id,
																		class: "border-b",
																		"data-aos": "fade-up",
																		"data-aos-delay": index % 10 * 100
																	}, {
																		title: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<div class="font-weight-medium" data-v-64dab254${_scopeId}>${ssrInterpolate(campaign.name)}</div>`);
																			else return [createVNode("div", { class: "font-weight-medium" }, toDisplayString(campaign.name), 1)];
																		}),
																		subtitle: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<div class="mt-1" data-v-64dab254${_scopeId}><span class="me-4" data-v-64dab254${_scopeId}>متجر: ${ssrInterpolate(campaign.store?.name)}</span><span data-v-64dab254${_scopeId}>العمولة: <strong class="text-primary" data-v-64dab254${_scopeId}>${ssrInterpolate(formatCommission(campaign))}</strong></span></div>`);
																			else return [createVNode("div", { class: "mt-1" }, [createVNode("span", { class: "me-4" }, "متجر: " + toDisplayString(campaign.store?.name), 1), createVNode("span", null, [createTextVNode("العمولة: "), createVNode("strong", { class: "text-primary" }, toDisplayString(formatCommission(campaign)), 1)])])];
																		}),
																		append: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(ssrRenderComponent(VBtn, {
																				variant: "flat",
																				color: "primary",
																				size: "small",
																				onClick: ($event) => openCreateLinkDialog(campaign)
																			}, {
																				default: withCtx((_, _push, _parent, _scopeId) => {
																					if (_push) _push(` إنشاء رابط تتبع `);
																					else return [createTextVNode(" إنشاء رابط تتبع ")];
																				}),
																				_: 2
																			}, _parent, _scopeId));
																			else return [createVNode(VBtn, {
																				variant: "flat",
																				color: "primary",
																				size: "small",
																				onClick: ($event) => openCreateLinkDialog(campaign)
																			}, {
																				default: withCtx(() => [createTextVNode(" إنشاء رابط تتبع ")]),
																				_: 1
																			}, 8, ["onClick"])];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																});
																_push(`<!--]-->`);
															} else return [(openBlock(true), createBlock(Fragment, null, renderList(campaigns.value, (campaign, index) => {
																return openBlock(), createBlock(VListItem, {
																	key: campaign.id,
																	class: "border-b",
																	"data-aos": "fade-up",
																	"data-aos-delay": index % 10 * 100
																}, {
																	title: withCtx(() => [createVNode("div", { class: "font-weight-medium" }, toDisplayString(campaign.name), 1)]),
																	subtitle: withCtx(() => [createVNode("div", { class: "mt-1" }, [createVNode("span", { class: "me-4" }, "متجر: " + toDisplayString(campaign.store?.name), 1), createVNode("span", null, [createTextVNode("العمولة: "), createVNode("strong", { class: "text-primary" }, toDisplayString(formatCommission(campaign)), 1)])])]),
																	append: withCtx(() => [createVNode(VBtn, {
																		variant: "flat",
																		color: "primary",
																		size: "small",
																		onClick: ($event) => openCreateLinkDialog(campaign)
																	}, {
																		default: withCtx(() => [createTextVNode(" إنشاء رابط تتبع ")]),
																		_: 1
																	}, 8, ["onClick"])]),
																	_: 2
																}, 1032, ["data-aos-delay"]);
															}), 128))];
														}),
														_: 1
													}, _parent, _scopeId));
												} else return [loadingCampaigns.value ? (openBlock(), createBlock(VCardText, {
													key: 0,
													class: "text-center py-8"
												}, {
													default: withCtx(() => [createVNode(VProgressCircular, {
														indeterminate: "",
														color: "primary"
													})]),
													_: 1
												})) : campaigns.value.length === 0 ? (openBlock(), createBlock("div", {
													key: 1,
													class: "text-center py-12"
												}, [
													createVNode(VIcon, {
														icon: "mdi-bullhorn-outline",
														size: "48",
														color: "grey-lighten-1",
														class: "mb-4"
													}),
													createVNode("h3", { class: "text-h6 font-weight-medium mb-2" }, "لا توجد حملات متاحة لك حالياً"),
													createVNode("p", { class: "text-body-2 text-medium-emphasis" }, "سيظهر هنا أي حملة ينشرها تاجر ويُتيحها لك.")
												])) : (openBlock(), createBlock(VList, {
													key: 2,
													lines: "two"
												}, {
													default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(campaigns.value, (campaign, index) => {
														return openBlock(), createBlock(VListItem, {
															key: campaign.id,
															class: "border-b",
															"data-aos": "fade-up",
															"data-aos-delay": index % 10 * 100
														}, {
															title: withCtx(() => [createVNode("div", { class: "font-weight-medium" }, toDisplayString(campaign.name), 1)]),
															subtitle: withCtx(() => [createVNode("div", { class: "mt-1" }, [createVNode("span", { class: "me-4" }, "متجر: " + toDisplayString(campaign.store?.name), 1), createVNode("span", null, [createTextVNode("العمولة: "), createVNode("strong", { class: "text-primary" }, toDisplayString(formatCommission(campaign)), 1)])])]),
															append: withCtx(() => [createVNode(VBtn, {
																variant: "flat",
																color: "primary",
																size: "small",
																onClick: ($event) => openCreateLinkDialog(campaign)
															}, {
																default: withCtx(() => [createTextVNode(" إنشاء رابط تتبع ")]),
																_: 1
															}, 8, ["onClick"])]),
															_: 2
														}, 1032, ["data-aos-delay"]);
													}), 128))]),
													_: 1
												}))];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(VCard, null, {
											default: withCtx(() => [loadingCampaigns.value ? (openBlock(), createBlock(VCardText, {
												key: 0,
												class: "text-center py-8"
											}, {
												default: withCtx(() => [createVNode(VProgressCircular, {
													indeterminate: "",
													color: "primary"
												})]),
												_: 1
											})) : campaigns.value.length === 0 ? (openBlock(), createBlock("div", {
												key: 1,
												class: "text-center py-12"
											}, [
												createVNode(VIcon, {
													icon: "mdi-bullhorn-outline",
													size: "48",
													color: "grey-lighten-1",
													class: "mb-4"
												}),
												createVNode("h3", { class: "text-h6 font-weight-medium mb-2" }, "لا توجد حملات متاحة لك حالياً"),
												createVNode("p", { class: "text-body-2 text-medium-emphasis" }, "سيظهر هنا أي حملة ينشرها تاجر ويُتيحها لك.")
											])) : (openBlock(), createBlock(VList, {
												key: 2,
												lines: "two"
											}, {
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(campaigns.value, (campaign, index) => {
													return openBlock(), createBlock(VListItem, {
														key: campaign.id,
														class: "border-b",
														"data-aos": "fade-up",
														"data-aos-delay": index % 10 * 100
													}, {
														title: withCtx(() => [createVNode("div", { class: "font-weight-medium" }, toDisplayString(campaign.name), 1)]),
														subtitle: withCtx(() => [createVNode("div", { class: "mt-1" }, [createVNode("span", { class: "me-4" }, "متجر: " + toDisplayString(campaign.store?.name), 1), createVNode("span", null, [createTextVNode("العمولة: "), createVNode("strong", { class: "text-primary" }, toDisplayString(formatCommission(campaign)), 1)])])]),
														append: withCtx(() => [createVNode(VBtn, {
															variant: "flat",
															color: "primary",
															size: "small",
															onClick: ($event) => openCreateLinkDialog(campaign)
														}, {
															default: withCtx(() => [createTextVNode(" إنشاء رابط تتبع ")]),
															_: 1
														}, 8, ["onClick"])]),
														_: 2
													}, 1032, ["data-aos-delay"]);
												}), 128))]),
												_: 1
											}))]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VWindowItem, { value: "links" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VCard, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													if (loadingLinks.value) _push(ssrRenderComponent(VCardText, { class: "text-center py-8" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VProgressCircular, {
																indeterminate: "",
																color: "primary"
															}, null, _parent, _scopeId));
															else return [createVNode(VProgressCircular, {
																indeterminate: "",
																color: "primary"
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													else if (trackingLinks.value.length === 0) {
														_push(`<div class="text-center py-12" data-v-64dab254${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															icon: "mdi-link-variant",
															size: "48",
															color: "grey-lighten-1",
															class: "mb-4"
														}, null, _parent, _scopeId));
														_push(`<h3 class="text-h6 font-weight-medium mb-2" data-v-64dab254${_scopeId}>لا توجد روابط تتبع</h3><p class="text-body-2 text-medium-emphasis" data-v-64dab254${_scopeId}>انتقل لتبويب الحملات وأنشئ رابط تتبع.</p></div>`);
													} else _push(ssrRenderComponent(VList, { lines: "two" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<!--[-->`);
																ssrRenderList(trackingLinks.value, (link, index) => {
																	_push(ssrRenderComponent(VListItem, {
																		key: link.id,
																		class: "border-b",
																		"data-aos": "fade-up",
																		"data-aos-delay": index % 10 * 100
																	}, {
																		title: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<div class="font-weight-medium text-truncate" data-v-64dab254${_scopeId}>${ssrInterpolate(link.url)}</div>`);
																			else return [createVNode("div", { class: "font-weight-medium text-truncate" }, toDisplayString(link.url), 1)];
																		}),
																		subtitle: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				_push(`<div class="mt-1 d-flex ga-4" data-v-64dab254${_scopeId}><span data-v-64dab254${_scopeId}>`);
																				_push(ssrRenderComponent(VIcon, {
																					icon: "mdi-cursor-pointer",
																					size: "14"
																				}, null, _parent, _scopeId));
																				_push(` ${ssrInterpolate(link.clicks)} نقرة</span>`);
																				if (link.campaign) _push(`<span data-v-64dab254${_scopeId}>${ssrInterpolate(link.campaign.name)}</span>`);
																				else _push(`<!---->`);
																				_push(`</div>`);
																			} else return [createVNode("div", { class: "mt-1 d-flex ga-4" }, [createVNode("span", null, [createVNode(VIcon, {
																				icon: "mdi-cursor-pointer",
																				size: "14"
																			}), createTextVNode(" " + toDisplayString(link.clicks) + " نقرة", 1)]), link.campaign ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(link.campaign.name), 1)) : createCommentVNode("", true)])];
																		}),
																		append: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(ssrRenderComponent(VBtn, {
																				icon: "mdi-content-copy",
																				variant: "text",
																				size: "small",
																				onClick: ($event) => copyLink(link.url)
																			}, null, _parent, _scopeId));
																			else return [createVNode(VBtn, {
																				icon: "mdi-content-copy",
																				variant: "text",
																				size: "small",
																				onClick: ($event) => copyLink(link.url)
																			}, null, 8, ["onClick"])];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																});
																_push(`<!--]-->`);
															} else return [(openBlock(true), createBlock(Fragment, null, renderList(trackingLinks.value, (link, index) => {
																return openBlock(), createBlock(VListItem, {
																	key: link.id,
																	class: "border-b",
																	"data-aos": "fade-up",
																	"data-aos-delay": index % 10 * 100
																}, {
																	title: withCtx(() => [createVNode("div", { class: "font-weight-medium text-truncate" }, toDisplayString(link.url), 1)]),
																	subtitle: withCtx(() => [createVNode("div", { class: "mt-1 d-flex ga-4" }, [createVNode("span", null, [createVNode(VIcon, {
																		icon: "mdi-cursor-pointer",
																		size: "14"
																	}), createTextVNode(" " + toDisplayString(link.clicks) + " نقرة", 1)]), link.campaign ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(link.campaign.name), 1)) : createCommentVNode("", true)])]),
																	append: withCtx(() => [createVNode(VBtn, {
																		icon: "mdi-content-copy",
																		variant: "text",
																		size: "small",
																		onClick: ($event) => copyLink(link.url)
																	}, null, 8, ["onClick"])]),
																	_: 2
																}, 1032, ["data-aos-delay"]);
															}), 128))];
														}),
														_: 1
													}, _parent, _scopeId));
												} else return [loadingLinks.value ? (openBlock(), createBlock(VCardText, {
													key: 0,
													class: "text-center py-8"
												}, {
													default: withCtx(() => [createVNode(VProgressCircular, {
														indeterminate: "",
														color: "primary"
													})]),
													_: 1
												})) : trackingLinks.value.length === 0 ? (openBlock(), createBlock("div", {
													key: 1,
													class: "text-center py-12"
												}, [
													createVNode(VIcon, {
														icon: "mdi-link-variant",
														size: "48",
														color: "grey-lighten-1",
														class: "mb-4"
													}),
													createVNode("h3", { class: "text-h6 font-weight-medium mb-2" }, "لا توجد روابط تتبع"),
													createVNode("p", { class: "text-body-2 text-medium-emphasis" }, "انتقل لتبويب الحملات وأنشئ رابط تتبع.")
												])) : (openBlock(), createBlock(VList, {
													key: 2,
													lines: "two"
												}, {
													default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(trackingLinks.value, (link, index) => {
														return openBlock(), createBlock(VListItem, {
															key: link.id,
															class: "border-b",
															"data-aos": "fade-up",
															"data-aos-delay": index % 10 * 100
														}, {
															title: withCtx(() => [createVNode("div", { class: "font-weight-medium text-truncate" }, toDisplayString(link.url), 1)]),
															subtitle: withCtx(() => [createVNode("div", { class: "mt-1 d-flex ga-4" }, [createVNode("span", null, [createVNode(VIcon, {
																icon: "mdi-cursor-pointer",
																size: "14"
															}), createTextVNode(" " + toDisplayString(link.clicks) + " نقرة", 1)]), link.campaign ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(link.campaign.name), 1)) : createCommentVNode("", true)])]),
															append: withCtx(() => [createVNode(VBtn, {
																icon: "mdi-content-copy",
																variant: "text",
																size: "small",
																onClick: ($event) => copyLink(link.url)
															}, null, 8, ["onClick"])]),
															_: 2
														}, 1032, ["data-aos-delay"]);
													}), 128))]),
													_: 1
												}))];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(VCard, null, {
											default: withCtx(() => [loadingLinks.value ? (openBlock(), createBlock(VCardText, {
												key: 0,
												class: "text-center py-8"
											}, {
												default: withCtx(() => [createVNode(VProgressCircular, {
													indeterminate: "",
													color: "primary"
												})]),
												_: 1
											})) : trackingLinks.value.length === 0 ? (openBlock(), createBlock("div", {
												key: 1,
												class: "text-center py-12"
											}, [
												createVNode(VIcon, {
													icon: "mdi-link-variant",
													size: "48",
													color: "grey-lighten-1",
													class: "mb-4"
												}),
												createVNode("h3", { class: "text-h6 font-weight-medium mb-2" }, "لا توجد روابط تتبع"),
												createVNode("p", { class: "text-body-2 text-medium-emphasis" }, "انتقل لتبويب الحملات وأنشئ رابط تتبع.")
											])) : (openBlock(), createBlock(VList, {
												key: 2,
												lines: "two"
											}, {
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(trackingLinks.value, (link, index) => {
													return openBlock(), createBlock(VListItem, {
														key: link.id,
														class: "border-b",
														"data-aos": "fade-up",
														"data-aos-delay": index % 10 * 100
													}, {
														title: withCtx(() => [createVNode("div", { class: "font-weight-medium text-truncate" }, toDisplayString(link.url), 1)]),
														subtitle: withCtx(() => [createVNode("div", { class: "mt-1 d-flex ga-4" }, [createVNode("span", null, [createVNode(VIcon, {
															icon: "mdi-cursor-pointer",
															size: "14"
														}), createTextVNode(" " + toDisplayString(link.clicks) + " نقرة", 1)]), link.campaign ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(link.campaign.name), 1)) : createCommentVNode("", true)])]),
														append: withCtx(() => [createVNode(VBtn, {
															icon: "mdi-content-copy",
															variant: "text",
															size: "small",
															onClick: ($event) => copyLink(link.url)
														}, null, 8, ["onClick"])]),
														_: 2
													}, 1032, ["data-aos-delay"]);
												}), 128))]),
												_: 1
											}))]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VWindowItem, { value: "commissions" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(VCard, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													if (loadingCommissions.value) _push(ssrRenderComponent(VCardText, { class: "text-center py-8" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VProgressCircular, {
																indeterminate: "",
																color: "primary"
															}, null, _parent, _scopeId));
															else return [createVNode(VProgressCircular, {
																indeterminate: "",
																color: "primary"
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													else if (commissions.value.length === 0) {
														_push(`<div class="text-center py-12" data-v-64dab254${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															icon: "mdi-cash-multiple",
															size: "48",
															color: "grey-lighten-1",
															class: "mb-4"
														}, null, _parent, _scopeId));
														_push(`<h3 class="text-h6 font-weight-medium mb-2" data-v-64dab254${_scopeId}>لا توجد عمولات بعد</h3><p class="text-body-2 text-medium-emphasis" data-v-64dab254${_scopeId}>ستظهر هنا عمولاتك عند اكتمال طلبات من خلال روابطك.</p></div>`);
													} else _push(ssrRenderComponent(VList, { lines: "two" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<!--[-->`);
																ssrRenderList(commissions.value, (c) => {
																	_push(ssrRenderComponent(VListItem, {
																		key: c.id,
																		class: "border-b"
																	}, {
																		title: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<div class="font-weight-medium" data-v-64dab254${_scopeId}>${ssrInterpolate(formatMoney(c.value))}</div>`);
																			else return [createVNode("div", { class: "font-weight-medium" }, toDisplayString(formatMoney(c.value)), 1)];
																		}),
																		subtitle: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				_push(`<div class="mt-1 d-flex ga-3 align-center" data-v-64dab254${_scopeId}>`);
																				_push(ssrRenderComponent(VChip, {
																					size: "x-small",
																					color: statusColor(c.status)
																				}, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(`${ssrInterpolate(statusLabel(c.status))}`);
																						else return [createTextVNode(toDisplayString(statusLabel(c.status)), 1)];
																					}),
																					_: 2
																				}, _parent, _scopeId));
																				if (c.order_number) _push(`<span data-v-64dab254${_scopeId}>طلب: ${ssrInterpolate(c.order_number)}</span>`);
																				else _push(`<!---->`);
																				if (c.campaign) _push(`<span data-v-64dab254${_scopeId}>${ssrInterpolate(c.campaign.name)}</span>`);
																				else _push(`<!---->`);
																				_push(`</div>`);
																			} else return [createVNode("div", { class: "mt-1 d-flex ga-3 align-center" }, [
																				createVNode(VChip, {
																					size: "x-small",
																					color: statusColor(c.status)
																				}, {
																					default: withCtx(() => [createTextVNode(toDisplayString(statusLabel(c.status)), 1)]),
																					_: 2
																				}, 1032, ["color"]),
																				c.order_number ? (openBlock(), createBlock("span", { key: 0 }, "طلب: " + toDisplayString(c.order_number), 1)) : createCommentVNode("", true),
																				c.campaign ? (openBlock(), createBlock("span", { key: 1 }, toDisplayString(c.campaign.name), 1)) : createCommentVNode("", true)
																			])];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																});
																_push(`<!--]-->`);
															} else return [(openBlock(true), createBlock(Fragment, null, renderList(commissions.value, (c) => {
																return openBlock(), createBlock(VListItem, {
																	key: c.id,
																	class: "border-b"
																}, {
																	title: withCtx(() => [createVNode("div", { class: "font-weight-medium" }, toDisplayString(formatMoney(c.value)), 1)]),
																	subtitle: withCtx(() => [createVNode("div", { class: "mt-1 d-flex ga-3 align-center" }, [
																		createVNode(VChip, {
																			size: "x-small",
																			color: statusColor(c.status)
																		}, {
																			default: withCtx(() => [createTextVNode(toDisplayString(statusLabel(c.status)), 1)]),
																			_: 2
																		}, 1032, ["color"]),
																		c.order_number ? (openBlock(), createBlock("span", { key: 0 }, "طلب: " + toDisplayString(c.order_number), 1)) : createCommentVNode("", true),
																		c.campaign ? (openBlock(), createBlock("span", { key: 1 }, toDisplayString(c.campaign.name), 1)) : createCommentVNode("", true)
																	])]),
																	_: 2
																}, 1024);
															}), 128))];
														}),
														_: 1
													}, _parent, _scopeId));
												} else return [loadingCommissions.value ? (openBlock(), createBlock(VCardText, {
													key: 0,
													class: "text-center py-8"
												}, {
													default: withCtx(() => [createVNode(VProgressCircular, {
														indeterminate: "",
														color: "primary"
													})]),
													_: 1
												})) : commissions.value.length === 0 ? (openBlock(), createBlock("div", {
													key: 1,
													class: "text-center py-12"
												}, [
													createVNode(VIcon, {
														icon: "mdi-cash-multiple",
														size: "48",
														color: "grey-lighten-1",
														class: "mb-4"
													}),
													createVNode("h3", { class: "text-h6 font-weight-medium mb-2" }, "لا توجد عمولات بعد"),
													createVNode("p", { class: "text-body-2 text-medium-emphasis" }, "ستظهر هنا عمولاتك عند اكتمال طلبات من خلال روابطك.")
												])) : (openBlock(), createBlock(VList, {
													key: 2,
													lines: "two"
												}, {
													default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(commissions.value, (c) => {
														return openBlock(), createBlock(VListItem, {
															key: c.id,
															class: "border-b"
														}, {
															title: withCtx(() => [createVNode("div", { class: "font-weight-medium" }, toDisplayString(formatMoney(c.value)), 1)]),
															subtitle: withCtx(() => [createVNode("div", { class: "mt-1 d-flex ga-3 align-center" }, [
																createVNode(VChip, {
																	size: "x-small",
																	color: statusColor(c.status)
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(statusLabel(c.status)), 1)]),
																	_: 2
																}, 1032, ["color"]),
																c.order_number ? (openBlock(), createBlock("span", { key: 0 }, "طلب: " + toDisplayString(c.order_number), 1)) : createCommentVNode("", true),
																c.campaign ? (openBlock(), createBlock("span", { key: 1 }, toDisplayString(c.campaign.name), 1)) : createCommentVNode("", true)
															])]),
															_: 2
														}, 1024);
													}), 128))]),
													_: 1
												}))];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(VCard, null, {
											default: withCtx(() => [loadingCommissions.value ? (openBlock(), createBlock(VCardText, {
												key: 0,
												class: "text-center py-8"
											}, {
												default: withCtx(() => [createVNode(VProgressCircular, {
													indeterminate: "",
													color: "primary"
												})]),
												_: 1
											})) : commissions.value.length === 0 ? (openBlock(), createBlock("div", {
												key: 1,
												class: "text-center py-12"
											}, [
												createVNode(VIcon, {
													icon: "mdi-cash-multiple",
													size: "48",
													color: "grey-lighten-1",
													class: "mb-4"
												}),
												createVNode("h3", { class: "text-h6 font-weight-medium mb-2" }, "لا توجد عمولات بعد"),
												createVNode("p", { class: "text-body-2 text-medium-emphasis" }, "ستظهر هنا عمولاتك عند اكتمال طلبات من خلال روابطك.")
											])) : (openBlock(), createBlock(VList, {
												key: 2,
												lines: "two"
											}, {
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(commissions.value, (c) => {
													return openBlock(), createBlock(VListItem, {
														key: c.id,
														class: "border-b"
													}, {
														title: withCtx(() => [createVNode("div", { class: "font-weight-medium" }, toDisplayString(formatMoney(c.value)), 1)]),
														subtitle: withCtx(() => [createVNode("div", { class: "mt-1 d-flex ga-3 align-center" }, [
															createVNode(VChip, {
																size: "x-small",
																color: statusColor(c.status)
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(statusLabel(c.status)), 1)]),
																_: 2
															}, 1032, ["color"]),
															c.order_number ? (openBlock(), createBlock("span", { key: 0 }, "طلب: " + toDisplayString(c.order_number), 1)) : createCommentVNode("", true),
															c.campaign ? (openBlock(), createBlock("span", { key: 1 }, toDisplayString(c.campaign.name), 1)) : createCommentVNode("", true)
														])]),
														_: 2
													}, 1024);
												}), 128))]),
												_: 1
											}))]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(VWindowItem, { value: "overview" }, {
									default: withCtx(() => [createVNode(VRow, null, {
										default: withCtx(() => [
											createVNode(VCol, {
												cols: "12",
												md: "4",
												"data-aos": "fade-up"
											}, {
												default: withCtx(() => [createVNode(VCard, null, {
													default: withCtx(() => [createVNode(VCardText, null, {
														default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات المعلقة"), createVNode("div", { class: "text-h5 font-weight-bold" }, toDisplayString(formatMoney(commissionSummary.value.pending)), 1)]),
														_: 1
													})]),
													_: 1
												})]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												md: "4",
												"data-aos": "fade-up",
												"data-aos-delay": "100"
											}, {
												default: withCtx(() => [createVNode(VCard, null, {
													default: withCtx(() => [createVNode(VCardText, null, {
														default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "العمولات القابلة للسحب"), createVNode("div", { class: "text-h5 font-weight-bold text-success" }, toDisplayString(formatMoney(commissionSummary.value.payable)), 1)]),
														_: 1
													})]),
													_: 1
												})]),
												_: 1
											}),
											createVNode(VCol, {
												cols: "12",
												md: "4",
												"data-aos": "fade-up",
												"data-aos-delay": "200"
											}, {
												default: withCtx(() => [createVNode(VCard, null, {
													default: withCtx(() => [createVNode(VCardText, null, {
														default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis mb-1" }, "إجمالي النقرات"), createVNode("div", { class: "text-h5 font-weight-bold text-primary" }, toDisplayString(totalClicks.value), 1)]),
														_: 1
													})]),
													_: 1
												})]),
												_: 1
											})
										]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VWindowItem, { value: "campaigns" }, {
									default: withCtx(() => [createVNode(VCard, null, {
										default: withCtx(() => [loadingCampaigns.value ? (openBlock(), createBlock(VCardText, {
											key: 0,
											class: "text-center py-8"
										}, {
											default: withCtx(() => [createVNode(VProgressCircular, {
												indeterminate: "",
												color: "primary"
											})]),
											_: 1
										})) : campaigns.value.length === 0 ? (openBlock(), createBlock("div", {
											key: 1,
											class: "text-center py-12"
										}, [
											createVNode(VIcon, {
												icon: "mdi-bullhorn-outline",
												size: "48",
												color: "grey-lighten-1",
												class: "mb-4"
											}),
											createVNode("h3", { class: "text-h6 font-weight-medium mb-2" }, "لا توجد حملات متاحة لك حالياً"),
											createVNode("p", { class: "text-body-2 text-medium-emphasis" }, "سيظهر هنا أي حملة ينشرها تاجر ويُتيحها لك.")
										])) : (openBlock(), createBlock(VList, {
											key: 2,
											lines: "two"
										}, {
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(campaigns.value, (campaign, index) => {
												return openBlock(), createBlock(VListItem, {
													key: campaign.id,
													class: "border-b",
													"data-aos": "fade-up",
													"data-aos-delay": index % 10 * 100
												}, {
													title: withCtx(() => [createVNode("div", { class: "font-weight-medium" }, toDisplayString(campaign.name), 1)]),
													subtitle: withCtx(() => [createVNode("div", { class: "mt-1" }, [createVNode("span", { class: "me-4" }, "متجر: " + toDisplayString(campaign.store?.name), 1), createVNode("span", null, [createTextVNode("العمولة: "), createVNode("strong", { class: "text-primary" }, toDisplayString(formatCommission(campaign)), 1)])])]),
													append: withCtx(() => [createVNode(VBtn, {
														variant: "flat",
														color: "primary",
														size: "small",
														onClick: ($event) => openCreateLinkDialog(campaign)
													}, {
														default: withCtx(() => [createTextVNode(" إنشاء رابط تتبع ")]),
														_: 1
													}, 8, ["onClick"])]),
													_: 2
												}, 1032, ["data-aos-delay"]);
											}), 128))]),
											_: 1
										}))]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VWindowItem, { value: "links" }, {
									default: withCtx(() => [createVNode(VCard, null, {
										default: withCtx(() => [loadingLinks.value ? (openBlock(), createBlock(VCardText, {
											key: 0,
											class: "text-center py-8"
										}, {
											default: withCtx(() => [createVNode(VProgressCircular, {
												indeterminate: "",
												color: "primary"
											})]),
											_: 1
										})) : trackingLinks.value.length === 0 ? (openBlock(), createBlock("div", {
											key: 1,
											class: "text-center py-12"
										}, [
											createVNode(VIcon, {
												icon: "mdi-link-variant",
												size: "48",
												color: "grey-lighten-1",
												class: "mb-4"
											}),
											createVNode("h3", { class: "text-h6 font-weight-medium mb-2" }, "لا توجد روابط تتبع"),
											createVNode("p", { class: "text-body-2 text-medium-emphasis" }, "انتقل لتبويب الحملات وأنشئ رابط تتبع.")
										])) : (openBlock(), createBlock(VList, {
											key: 2,
											lines: "two"
										}, {
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(trackingLinks.value, (link, index) => {
												return openBlock(), createBlock(VListItem, {
													key: link.id,
													class: "border-b",
													"data-aos": "fade-up",
													"data-aos-delay": index % 10 * 100
												}, {
													title: withCtx(() => [createVNode("div", { class: "font-weight-medium text-truncate" }, toDisplayString(link.url), 1)]),
													subtitle: withCtx(() => [createVNode("div", { class: "mt-1 d-flex ga-4" }, [createVNode("span", null, [createVNode(VIcon, {
														icon: "mdi-cursor-pointer",
														size: "14"
													}), createTextVNode(" " + toDisplayString(link.clicks) + " نقرة", 1)]), link.campaign ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(link.campaign.name), 1)) : createCommentVNode("", true)])]),
													append: withCtx(() => [createVNode(VBtn, {
														icon: "mdi-content-copy",
														variant: "text",
														size: "small",
														onClick: ($event) => copyLink(link.url)
													}, null, 8, ["onClick"])]),
													_: 2
												}, 1032, ["data-aos-delay"]);
											}), 128))]),
											_: 1
										}))]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VWindowItem, { value: "commissions" }, {
									default: withCtx(() => [createVNode(VCard, null, {
										default: withCtx(() => [loadingCommissions.value ? (openBlock(), createBlock(VCardText, {
											key: 0,
											class: "text-center py-8"
										}, {
											default: withCtx(() => [createVNode(VProgressCircular, {
												indeterminate: "",
												color: "primary"
											})]),
											_: 1
										})) : commissions.value.length === 0 ? (openBlock(), createBlock("div", {
											key: 1,
											class: "text-center py-12"
										}, [
											createVNode(VIcon, {
												icon: "mdi-cash-multiple",
												size: "48",
												color: "grey-lighten-1",
												class: "mb-4"
											}),
											createVNode("h3", { class: "text-h6 font-weight-medium mb-2" }, "لا توجد عمولات بعد"),
											createVNode("p", { class: "text-body-2 text-medium-emphasis" }, "ستظهر هنا عمولاتك عند اكتمال طلبات من خلال روابطك.")
										])) : (openBlock(), createBlock(VList, {
											key: 2,
											lines: "two"
										}, {
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(commissions.value, (c) => {
												return openBlock(), createBlock(VListItem, {
													key: c.id,
													class: "border-b"
												}, {
													title: withCtx(() => [createVNode("div", { class: "font-weight-medium" }, toDisplayString(formatMoney(c.value)), 1)]),
													subtitle: withCtx(() => [createVNode("div", { class: "mt-1 d-flex ga-3 align-center" }, [
														createVNode(VChip, {
															size: "x-small",
															color: statusColor(c.status)
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(statusLabel(c.status)), 1)]),
															_: 2
														}, 1032, ["color"]),
														c.order_number ? (openBlock(), createBlock("span", { key: 0 }, "طلب: " + toDisplayString(c.order_number), 1)) : createCommentVNode("", true),
														c.campaign ? (openBlock(), createBlock("span", { key: 1 }, toDisplayString(c.campaign.name), 1)) : createCommentVNode("", true)
													])]),
													_: 2
												}, 1024);
											}), 128))]),
											_: 1
										}))]),
										_: 1
									})]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent));
					_push(ssrRenderComponent(VDialog, {
						modelValue: createLinkDialog.value,
						"onUpdate:modelValue": ($event) => createLinkDialog.value = $event,
						"max-width": "500px",
						eager: ""
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(VCard, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VCardTitle, { class: "pt-4 px-6" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`إنشاء رابط تتبع`);
												else return [createTextVNode("إنشاء رابط تتبع")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(VCardText, { class: "px-6 pt-2" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(`<p class="text-body-2 mb-4" data-v-64dab254${_scopeId}> ستنشئ رابطاً تتبعياً لحملة <strong data-v-64dab254${_scopeId}>${ssrInterpolate(selectedCampaign.value?.name)}</strong>. عند اكتمال أي طلب من خلال هذا الرابط ستحصل على عمولة بقيمة <strong class="text-primary" data-v-64dab254${_scopeId}>${ssrInterpolate(selectedCampaign.value ? formatCommission(selectedCampaign.value) : "")}</strong>. </p>`);
													if (loadingProducts.value) {
														_push(`<div class="d-flex justify-center my-4" data-v-64dab254${_scopeId}>`);
														_push(ssrRenderComponent(VProgressCircular, {
															indeterminate: "",
															size: "24",
															color: "primary"
														}, null, _parent, _scopeId));
														_push(`</div>`);
													} else if (campaignProducts.value.length > 0) {
														_push(`<div class="mb-4" data-v-64dab254${_scopeId}><label class="text-body-2 text-medium-emphasis d-block mb-2" data-v-64dab254${_scopeId}>اختر منتجاً للتسويق له (اختياري)</label><div class="product-select-list" data-v-64dab254${_scopeId}><div class="product-search-wrap" data-v-64dab254${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															size: "16",
															class: "product-search-icon"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-magnify`);
																else return [createTextVNode("mdi-magnify")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<input${ssrRenderAttr("value", productSearch.value)} type="text" placeholder="ابحث عن منتج..." class="product-search-input" data-v-64dab254${_scopeId}></div>`);
														if (!productSearch.value) {
															_push(`<button class="${ssrRenderClass([{ "product-select-item--active": selectedProduct.value === null }, "product-select-item"])}" type="button" data-v-64dab254${_scopeId}>`);
															_push(ssrRenderComponent(VIcon, {
																size: "18",
																class: "me-2"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`mdi-storefront-outline`);
																	else return [createTextVNode("mdi-storefront-outline")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(` رابط للمتجر كامل </button>`);
														} else _push(`<!---->`);
														_push(`<!--[-->`);
														ssrRenderList(filteredProducts.value, (prod) => {
															_push(`<button class="${ssrRenderClass([{ "product-select-item--active": selectedProduct.value === prod.id }, "product-select-item"])}" type="button" data-v-64dab254${_scopeId}>`);
															if (prod.image) _push(ssrRenderComponent(VAvatar, {
																image: prod.image,
																size: "24",
																rounded: "",
																class: "me-2"
															}, null, _parent, _scopeId));
															else _push(ssrRenderComponent(VIcon, {
																size: "18",
																class: "me-2"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`mdi-package-variant`);
																	else return [createTextVNode("mdi-package-variant")];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(` ${ssrInterpolate(prod.name)}</button>`);
														});
														_push(`<!--]-->`);
														if (filteredProducts.value.length === 0) _push(`<div class="text-center text-caption text-medium-emphasis py-3" data-v-64dab254${_scopeId}> لا توجد نتائج </div>`);
														else _push(`<!---->`);
														_push(`</div></div>`);
													} else _push(`<!---->`);
													_push(`<div class="d-flex justify-end ga-3 mt-4" data-v-64dab254${_scopeId}>`);
													_push(ssrRenderComponent(VBtn, {
														variant: "text",
														color: "grey",
														onClick: ($event) => createLinkDialog.value = false
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`إلغاء`);
															else return [createTextVNode("إلغاء")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(VBtn, {
														color: "primary",
														loading: creatingLink.value,
														onClick: createLink
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`إنشاء الرابط`);
															else return [createTextVNode("إنشاء الرابط")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`</div>`);
												} else return [
													createVNode("p", { class: "text-body-2 mb-4" }, [
														createTextVNode(" ستنشئ رابطاً تتبعياً لحملة "),
														createVNode("strong", null, toDisplayString(selectedCampaign.value?.name), 1),
														createTextVNode(". عند اكتمال أي طلب من خلال هذا الرابط ستحصل على عمولة بقيمة "),
														createVNode("strong", { class: "text-primary" }, toDisplayString(selectedCampaign.value ? formatCommission(selectedCampaign.value) : ""), 1),
														createTextVNode(". ")
													]),
													loadingProducts.value ? (openBlock(), createBlock("div", {
														key: 0,
														class: "d-flex justify-center my-4"
													}, [createVNode(VProgressCircular, {
														indeterminate: "",
														size: "24",
														color: "primary"
													})])) : campaignProducts.value.length > 0 ? (openBlock(), createBlock("div", {
														key: 1,
														class: "mb-4"
													}, [createVNode("label", { class: "text-body-2 text-medium-emphasis d-block mb-2" }, "اختر منتجاً للتسويق له (اختياري)"), createVNode("div", { class: "product-select-list" }, [
														createVNode("div", { class: "product-search-wrap" }, [createVNode(VIcon, {
															size: "16",
															class: "product-search-icon"
														}, {
															default: withCtx(() => [createTextVNode("mdi-magnify")]),
															_: 1
														}), withDirectives(createVNode("input", {
															"onUpdate:modelValue": ($event) => productSearch.value = $event,
															type: "text",
															placeholder: "ابحث عن منتج...",
															class: "product-search-input"
														}, null, 8, ["onUpdate:modelValue"]), [[vModelText, productSearch.value]])]),
														!productSearch.value ? (openBlock(), createBlock("button", {
															key: 0,
															class: ["product-select-item", { "product-select-item--active": selectedProduct.value === null }],
															type: "button",
															onClick: ($event) => selectedProduct.value = null
														}, [createVNode(VIcon, {
															size: "18",
															class: "me-2"
														}, {
															default: withCtx(() => [createTextVNode("mdi-storefront-outline")]),
															_: 1
														}), createTextVNode(" رابط للمتجر كامل ")], 10, ["onClick"])) : createCommentVNode("", true),
														(openBlock(true), createBlock(Fragment, null, renderList(filteredProducts.value, (prod) => {
															return openBlock(), createBlock("button", {
																key: prod.id,
																class: ["product-select-item", { "product-select-item--active": selectedProduct.value === prod.id }],
																type: "button",
																onClick: ($event) => selectedProduct.value = prod.id
															}, [prod.image ? (openBlock(), createBlock(VAvatar, {
																key: 0,
																image: prod.image,
																size: "24",
																rounded: "",
																class: "me-2"
															}, null, 8, ["image"])) : (openBlock(), createBlock(VIcon, {
																key: 1,
																size: "18",
																class: "me-2"
															}, {
																default: withCtx(() => [createTextVNode("mdi-package-variant")]),
																_: 1
															})), createTextVNode(" " + toDisplayString(prod.name), 1)], 10, ["onClick"]);
														}), 128)),
														filteredProducts.value.length === 0 ? (openBlock(), createBlock("div", {
															key: 1,
															class: "text-center text-caption text-medium-emphasis py-3"
														}, " لا توجد نتائج ")) : createCommentVNode("", true)
													])])) : createCommentVNode("", true),
													createVNode("div", { class: "d-flex justify-end ga-3 mt-4" }, [createVNode(VBtn, {
														variant: "text",
														color: "grey",
														onClick: ($event) => createLinkDialog.value = false
													}, {
														default: withCtx(() => [createTextVNode("إلغاء")]),
														_: 1
													}, 8, ["onClick"]), createVNode(VBtn, {
														color: "primary",
														loading: creatingLink.value,
														onClick: createLink
													}, {
														default: withCtx(() => [createTextVNode("إنشاء الرابط")]),
														_: 1
													}, 8, ["loading"])])
												];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(VCardTitle, { class: "pt-4 px-6" }, {
										default: withCtx(() => [createTextVNode("إنشاء رابط تتبع")]),
										_: 1
									}), createVNode(VCardText, { class: "px-6 pt-2" }, {
										default: withCtx(() => [
											createVNode("p", { class: "text-body-2 mb-4" }, [
												createTextVNode(" ستنشئ رابطاً تتبعياً لحملة "),
												createVNode("strong", null, toDisplayString(selectedCampaign.value?.name), 1),
												createTextVNode(". عند اكتمال أي طلب من خلال هذا الرابط ستحصل على عمولة بقيمة "),
												createVNode("strong", { class: "text-primary" }, toDisplayString(selectedCampaign.value ? formatCommission(selectedCampaign.value) : ""), 1),
												createTextVNode(". ")
											]),
											loadingProducts.value ? (openBlock(), createBlock("div", {
												key: 0,
												class: "d-flex justify-center my-4"
											}, [createVNode(VProgressCircular, {
												indeterminate: "",
												size: "24",
												color: "primary"
											})])) : campaignProducts.value.length > 0 ? (openBlock(), createBlock("div", {
												key: 1,
												class: "mb-4"
											}, [createVNode("label", { class: "text-body-2 text-medium-emphasis d-block mb-2" }, "اختر منتجاً للتسويق له (اختياري)"), createVNode("div", { class: "product-select-list" }, [
												createVNode("div", { class: "product-search-wrap" }, [createVNode(VIcon, {
													size: "16",
													class: "product-search-icon"
												}, {
													default: withCtx(() => [createTextVNode("mdi-magnify")]),
													_: 1
												}), withDirectives(createVNode("input", {
													"onUpdate:modelValue": ($event) => productSearch.value = $event,
													type: "text",
													placeholder: "ابحث عن منتج...",
													class: "product-search-input"
												}, null, 8, ["onUpdate:modelValue"]), [[vModelText, productSearch.value]])]),
												!productSearch.value ? (openBlock(), createBlock("button", {
													key: 0,
													class: ["product-select-item", { "product-select-item--active": selectedProduct.value === null }],
													type: "button",
													onClick: ($event) => selectedProduct.value = null
												}, [createVNode(VIcon, {
													size: "18",
													class: "me-2"
												}, {
													default: withCtx(() => [createTextVNode("mdi-storefront-outline")]),
													_: 1
												}), createTextVNode(" رابط للمتجر كامل ")], 10, ["onClick"])) : createCommentVNode("", true),
												(openBlock(true), createBlock(Fragment, null, renderList(filteredProducts.value, (prod) => {
													return openBlock(), createBlock("button", {
														key: prod.id,
														class: ["product-select-item", { "product-select-item--active": selectedProduct.value === prod.id }],
														type: "button",
														onClick: ($event) => selectedProduct.value = prod.id
													}, [prod.image ? (openBlock(), createBlock(VAvatar, {
														key: 0,
														image: prod.image,
														size: "24",
														rounded: "",
														class: "me-2"
													}, null, 8, ["image"])) : (openBlock(), createBlock(VIcon, {
														key: 1,
														size: "18",
														class: "me-2"
													}, {
														default: withCtx(() => [createTextVNode("mdi-package-variant")]),
														_: 1
													})), createTextVNode(" " + toDisplayString(prod.name), 1)], 10, ["onClick"]);
												}), 128)),
												filteredProducts.value.length === 0 ? (openBlock(), createBlock("div", {
													key: 1,
													class: "text-center text-caption text-medium-emphasis py-3"
												}, " لا توجد نتائج ")) : createCommentVNode("", true)
											])])) : createCommentVNode("", true),
											createVNode("div", { class: "d-flex justify-end ga-3 mt-4" }, [createVNode(VBtn, {
												variant: "text",
												color: "grey",
												onClick: ($event) => createLinkDialog.value = false
											}, {
												default: withCtx(() => [createTextVNode("إلغاء")]),
												_: 1
											}, 8, ["onClick"]), createVNode(VBtn, {
												color: "primary",
												loading: creatingLink.value,
												onClick: createLink
											}, {
												default: withCtx(() => [createTextVNode("إنشاء الرابط")]),
												_: 1
											}, 8, ["loading"])])
										]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(VCard, null, {
								default: withCtx(() => [createVNode(VCardTitle, { class: "pt-4 px-6" }, {
									default: withCtx(() => [createTextVNode("إنشاء رابط تتبع")]),
									_: 1
								}), createVNode(VCardText, { class: "px-6 pt-2" }, {
									default: withCtx(() => [
										createVNode("p", { class: "text-body-2 mb-4" }, [
											createTextVNode(" ستنشئ رابطاً تتبعياً لحملة "),
											createVNode("strong", null, toDisplayString(selectedCampaign.value?.name), 1),
											createTextVNode(". عند اكتمال أي طلب من خلال هذا الرابط ستحصل على عمولة بقيمة "),
											createVNode("strong", { class: "text-primary" }, toDisplayString(selectedCampaign.value ? formatCommission(selectedCampaign.value) : ""), 1),
											createTextVNode(". ")
										]),
										loadingProducts.value ? (openBlock(), createBlock("div", {
											key: 0,
											class: "d-flex justify-center my-4"
										}, [createVNode(VProgressCircular, {
											indeterminate: "",
											size: "24",
											color: "primary"
										})])) : campaignProducts.value.length > 0 ? (openBlock(), createBlock("div", {
											key: 1,
											class: "mb-4"
										}, [createVNode("label", { class: "text-body-2 text-medium-emphasis d-block mb-2" }, "اختر منتجاً للتسويق له (اختياري)"), createVNode("div", { class: "product-select-list" }, [
											createVNode("div", { class: "product-search-wrap" }, [createVNode(VIcon, {
												size: "16",
												class: "product-search-icon"
											}, {
												default: withCtx(() => [createTextVNode("mdi-magnify")]),
												_: 1
											}), withDirectives(createVNode("input", {
												"onUpdate:modelValue": ($event) => productSearch.value = $event,
												type: "text",
												placeholder: "ابحث عن منتج...",
												class: "product-search-input"
											}, null, 8, ["onUpdate:modelValue"]), [[vModelText, productSearch.value]])]),
											!productSearch.value ? (openBlock(), createBlock("button", {
												key: 0,
												class: ["product-select-item", { "product-select-item--active": selectedProduct.value === null }],
												type: "button",
												onClick: ($event) => selectedProduct.value = null
											}, [createVNode(VIcon, {
												size: "18",
												class: "me-2"
											}, {
												default: withCtx(() => [createTextVNode("mdi-storefront-outline")]),
												_: 1
											}), createTextVNode(" رابط للمتجر كامل ")], 10, ["onClick"])) : createCommentVNode("", true),
											(openBlock(true), createBlock(Fragment, null, renderList(filteredProducts.value, (prod) => {
												return openBlock(), createBlock("button", {
													key: prod.id,
													class: ["product-select-item", { "product-select-item--active": selectedProduct.value === prod.id }],
													type: "button",
													onClick: ($event) => selectedProduct.value = prod.id
												}, [prod.image ? (openBlock(), createBlock(VAvatar, {
													key: 0,
													image: prod.image,
													size: "24",
													rounded: "",
													class: "me-2"
												}, null, 8, ["image"])) : (openBlock(), createBlock(VIcon, {
													key: 1,
													size: "18",
													class: "me-2"
												}, {
													default: withCtx(() => [createTextVNode("mdi-package-variant")]),
													_: 1
												})), createTextVNode(" " + toDisplayString(prod.name), 1)], 10, ["onClick"]);
											}), 128)),
											filteredProducts.value.length === 0 ? (openBlock(), createBlock("div", {
												key: 1,
												class: "text-center text-caption text-medium-emphasis py-3"
											}, " لا توجد نتائج ")) : createCommentVNode("", true)
										])])) : createCommentVNode("", true),
										createVNode("div", { class: "d-flex justify-end ga-3 mt-4" }, [createVNode(VBtn, {
											variant: "text",
											color: "grey",
											onClick: ($event) => createLinkDialog.value = false
										}, {
											default: withCtx(() => [createTextVNode("إلغاء")]),
											_: 1
										}, 8, ["onClick"]), createVNode(VBtn, {
											color: "primary",
											loading: creatingLink.value,
											onClick: createLink
										}, {
											default: withCtx(() => [createTextVNode("إنشاء الرابط")]),
											_: 1
										}, 8, ["loading"])])
									]),
									_: 1
								})]),
								_: 1
							})];
						}),
						_: 1
					}, _parent));
					_push(`<!--]-->`);
				}
				_push(`<!--]-->`);
			}
			_push(ssrRenderComponent(VSnackbar, {
				modelValue: snackbar.value.show,
				"onUpdate:modelValue": ($event) => snackbar.value.show = $event,
				color: snackbar.value.color,
				location: "top"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VBtn, {
						variant: "text",
						icon: "mdi-close",
						onClick: ($event) => snackbar.value.show = false
					}, null, _parent, _scopeId));
					else return [createVNode(VBtn, {
						variant: "text",
						icon: "mdi-close",
						onClick: ($event) => snackbar.value.show = false
					}, null, 8, ["onClick"])];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(snackbar.value.text)} `);
					else return [createTextVNode(toDisplayString(snackbar.value.text) + " ", 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/influencer/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/influencer/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var influencer_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-64dab254"]]);

export { influencer_default as default };
//# sourceMappingURL=influencer-B5MLHppg.mjs.map
