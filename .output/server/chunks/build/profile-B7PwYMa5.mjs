import { u as useHead$1 } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { u as useAccount } from './useAccount-DcECzNd5.mjs';
import { c as countries, a as countryTitle } from './countries-Cfq1Dqlu.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { A as AvatarUploader_default } from './AvatarUploader-BBh3_c3M.mjs';
import { defineComponent, ref, reactive, unref, withCtx, createTextVNode, createVNode, openBlock, createBlock, createCommentVNode, withModifiers, computed, mergeProps, toDisplayString, useSSRContext } from 'vue';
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
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VAlert-DfwXkw-b.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VCard-DcnrgeKe.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './VChip-8qkSIbgE.mjs';
import './VSelect-u-UCs2f0.mjs';
import './VList-Cl9exoxr.mjs';
import './VDivider-BADHi5Jd.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
import './http-CY3k4che.mjs';
import './account-1sZ5XmU8.mjs';
import './auth-xTqoD1xO.mjs';

//#region app/components/account/ProfileCard.vue?vue&type=script&setup=true&lang.ts
var ProfileCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ProfileCard",
	__ssrInlineRender: true,
	props: {
		profile: { default: null },
		uploading: {
			type: Boolean,
			default: false
		},
		avatarError: { default: "" }
	},
	emits: ["upload", "removeAvatar"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const roleLabel = computed(() => {
			const role = props.profile?.role;
			if (!role) return "";
			return {
				customer: "عميل",
				store: "تاجر",
				admin: "مدير"
			}[role] ?? role;
		});
		const locationLabel = computed(() => {
			const country = countryTitle(props.profile?.country ?? null);
			return [props.profile?.region, country].filter(Boolean).join(" • ");
		});
		const joinedAt = computed(() => {
			const at = props.profile?.created_at;
			if (!at) return "";
			return new Intl.DateTimeFormat("ar", {
				year: "numeric",
				month: "long"
			}).format(new Date(at));
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			const _component_AvatarUploader = AvatarUploader_default;
			const _component_BaseBadge = BaseBadge_default;
			_push(ssrRenderComponent(_component_BaseCard, mergeProps({ class: "pa-5 pa-md-7" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="d-flex flex-column flex-sm-row align-center ga-6"${_scopeId}>`);
						_push(ssrRenderComponent(_component_AvatarUploader, {
							src: __props.profile?.avatar_url ?? null,
							name: __props.profile?.name ?? "",
							uploading: __props.uploading,
							"error-text": __props.avatarError,
							onUpload: ($event) => emit("upload", $event),
							onRemove: ($event) => emit("removeAvatar")
						}, null, _parent, _scopeId));
						_push(`<div class="text-center text-sm-start flex-grow-1"${_scopeId}><div class="d-flex align-center justify-center text-sm-start justify-sm-start ga-2 flex-wrap"${_scopeId}><span class="text-h5 font-weight-bold"${_scopeId}>${ssrInterpolate(__props.profile?.name ?? "—")}</span>`);
						if (roleLabel.value) _push(ssrRenderComponent(_component_BaseBadge, {
							label: roleLabel.value,
							color: "accent",
							variant: "tonal"
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(`</div><div class="d-flex flex-column flex-sm-row justify-center justify-sm-start ga-sm-6 mt-2 flex-wrap"${_scopeId}>`);
						if (__props.profile?.phone) {
							_push(`<div class="d-flex align-center ga-1 text-body-2 text-slate-600"${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, {
								icon: "mdi-phone-outline",
								size: "16"
							}, null, _parent, _scopeId));
							_push(`<span dir="ltr"${_scopeId}>${ssrInterpolate(__props.profile.phone)}</span></div>`);
						} else _push(`<!---->`);
						if (__props.profile?.email) {
							_push(`<div class="d-flex align-center ga-1 text-body-2 text-slate-600"${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, {
								icon: "mdi-email-outline",
								size: "16"
							}, null, _parent, _scopeId));
							_push(`<span dir="ltr"${_scopeId}>${ssrInterpolate(__props.profile.email)}</span></div>`);
						} else _push(`<!---->`);
						if (locationLabel.value) {
							_push(`<div class="d-flex align-center ga-1 text-body-2 text-slate-600"${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, {
								icon: "mdi-map-marker-outline",
								size: "16"
							}, null, _parent, _scopeId));
							_push(`<span${_scopeId}>${ssrInterpolate(locationLabel.value)}</span></div>`);
						} else _push(`<!---->`);
						_push(`</div>`);
						if (__props.profile?.created_at) _push(`<p class="text-caption text-slate-600 mt-3 mb-0"${_scopeId}> عضو منذ ${ssrInterpolate(joinedAt.value)}</p>`);
						else _push(`<!---->`);
						_push(`</div></div>`);
					} else return [createVNode("div", { class: "d-flex flex-column flex-sm-row align-center ga-6" }, [createVNode(_component_AvatarUploader, {
						src: __props.profile?.avatar_url ?? null,
						name: __props.profile?.name ?? "",
						uploading: __props.uploading,
						"error-text": __props.avatarError,
						onUpload: ($event) => emit("upload", $event),
						onRemove: ($event) => emit("removeAvatar")
					}, null, 8, [
						"src",
						"name",
						"uploading",
						"error-text",
						"onUpload",
						"onRemove"
					]), createVNode("div", { class: "text-center text-sm-start flex-grow-1" }, [
						createVNode("div", { class: "d-flex align-center justify-center text-sm-start justify-sm-start ga-2 flex-wrap" }, [createVNode("span", { class: "text-h5 font-weight-bold" }, toDisplayString(__props.profile?.name ?? "—"), 1), roleLabel.value ? (openBlock(), createBlock(_component_BaseBadge, {
							key: 0,
							label: roleLabel.value,
							color: "accent",
							variant: "tonal"
						}, null, 8, ["label"])) : createCommentVNode("", true)]),
						createVNode("div", { class: "d-flex flex-column flex-sm-row justify-center justify-sm-start ga-sm-6 mt-2 flex-wrap" }, [
							__props.profile?.phone ? (openBlock(), createBlock("div", {
								key: 0,
								class: "d-flex align-center ga-1 text-body-2 text-slate-600"
							}, [createVNode(VIcon, {
								icon: "mdi-phone-outline",
								size: "16"
							}), createVNode("span", { dir: "ltr" }, toDisplayString(__props.profile.phone), 1)])) : createCommentVNode("", true),
							__props.profile?.email ? (openBlock(), createBlock("div", {
								key: 1,
								class: "d-flex align-center ga-1 text-body-2 text-slate-600"
							}, [createVNode(VIcon, {
								icon: "mdi-email-outline",
								size: "16"
							}), createVNode("span", { dir: "ltr" }, toDisplayString(__props.profile.email), 1)])) : createCommentVNode("", true),
							locationLabel.value ? (openBlock(), createBlock("div", {
								key: 2,
								class: "d-flex align-center ga-1 text-body-2 text-slate-600"
							}, [createVNode(VIcon, {
								icon: "mdi-map-marker-outline",
								size: "16"
							}), createVNode("span", null, toDisplayString(locationLabel.value), 1)])) : createCommentVNode("", true)
						]),
						__props.profile?.created_at ? (openBlock(), createBlock("p", {
							key: 0,
							class: "text-caption text-slate-600 mt-3 mb-0"
						}, " عضو منذ " + toDisplayString(joinedAt.value), 1)) : createCommentVNode("", true)
					])])];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/account/ProfileCard.vue
var _sfc_setup$1 = ProfileCard_vue_vue_type_script_setup_true_lang_default.setup;
ProfileCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/account/ProfileCard.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ProfileCard_default = Object.assign(ProfileCard_vue_vue_type_script_setup_true_lang_default, { __name: "ProfileCard" });
//#endregion
//#region app/pages/account/profile.vue?vue&type=script&setup=true&lang.ts
var profile_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "profile",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "الملف الشخصي — شبكني" });
		const { store, toError } = useAccount();
		const loading = ref(false);
		const saving = ref(false);
		const avatarUploading = ref(false);
		const avatarError = ref("");
		const alert = ref("");
		const alertType = ref("error");
		const fields = reactive({
			name: [],
			country: [],
			region: []
		});
		const form = reactive({
			name: "",
			country: "",
			region: ""
		});
		async function load() {
			loading.value = true;
			try {
				await store.fetchProfile();
				syncForm();
			} catch {} finally {
				loading.value = false;
			}
		}
		function syncForm() {
			const profile = store.profile;
			if (!profile) return;
			form.name = profile.name ?? "";
			form.country = profile.country ?? "";
			form.region = profile.region ?? "";
		}
		function showError(error) {
			const mapped = toError(error);
			Object.assign(fields, mapped.details);
			avatarError.value = mapped.details.avatar?.[0] ?? "";
			alertType.value = "error";
			alert.value = mapped.message;
		}
		function showSuccess(message) {
			alertType.value = "success";
			alert.value = message;
		}
		async function onAvatarUpload(file) {
			avatarUploading.value = true;
			avatarError.value = "";
			try {
				await store.uploadAvatar(file);
				showSuccess("تم تحديث الصورة الشخصية.");
			} catch (error) {
				showError(error);
			} finally {
				avatarUploading.value = false;
			}
		}
		async function onAvatarRemove() {
			avatarUploading.value = true;
			avatarError.value = "";
			try {
				await store.deleteAvatar();
				showSuccess("تم حذف الصورة الشخصية.");
			} catch (error) {
				showError(error);
			} finally {
				avatarUploading.value = false;
			}
		}
		function validate() {
			Object.keys(fields).forEach((key) => fields[key] = []);
			let valid = true;
			if (!form.name.trim()) {
				fields.name = ["أدخل الاسم الكامل"];
				valid = false;
			}
			return valid;
		}
		async function submit() {
			alert.value = "";
			if (!validate()) return;
			saving.value = true;
			try {
				await store.updateProfile({
					name: form.name.trim(),
					country: form.country || null,
					region: form.region.trim() || null
				});
				showSuccess("تم حفظ التغييرات.");
			} catch (error) {
				showError(error);
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_ProfileCard = ProfileCard_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseSelect = BaseSelect_default;
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-bc960afc>`);
			if (unref(loading) && !unref(store).profile) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 6,
				class: "mb-4"
			}, null, _parent));
			else if (unref(loading)) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "list",
				lines: 3
			}, null, _parent));
			else if (unref(store).profileError && !unref(store).profile) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل الملف الشخصي",
				description: unref(store).profileError,
				onRetry: load
			}, null, _parent));
			else if (unref(store).profile) {
				_push(`<!--[-->`);
				_push(ssrRenderComponent(_component_ProfileCard, {
					profile: unref(store).profile,
					uploading: unref(avatarUploading),
					"avatar-error": unref(avatarError),
					class: "mb-5",
					"data-aos": "fade-up",
					"data-aos-duration": "800",
					onUpload: onAvatarUpload,
					onRemoveAvatar: onAvatarRemove
				}, null, _parent));
				_push(ssrRenderComponent(_component_BaseCard, {
					class: "pa-5 pa-md-7",
					"data-aos": "fade-up",
					"data-aos-delay": "100"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="d-flex align-center ga-3 mb-1" data-v-bc960afc${_scopeId}><div class="shk-section-icon" data-v-bc960afc${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, { size: "20" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-account-details-outline`);
									else return [createTextVNode("mdi-account-details-outline")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div><div class="text-h6 font-weight-bold mb-0" data-v-bc960afc${_scopeId}>البيانات الأساسية</div></div><p class="text-body-2 text-slate-600 mb-6" data-v-bc960afc${_scopeId}>الاسم والدولة والمنطقة تظهر في ملفك وطلباتك.</p>`);
							if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
								"model-value": !!unref(alert),
								type: unref(alertType),
								title: unref(alertType) === "success" ? "تم الحفظ" : "تعذّر الحفظ",
								text: unref(alert),
								class: "mb-4",
								dismissible: "",
								"onUpdate:modelValue": ($event) => alert.value = ""
							}, null, _parent, _scopeId));
							else _push(`<!---->`);
							_push(ssrRenderComponent(VForm, { onSubmit: submit }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(_component_BaseTextField, {
											modelValue: unref(form).name,
											"onUpdate:modelValue": ($event) => unref(form).name = $event,
											label: "الاسم الكامل",
											"error-messages": unref(fields).name,
											maxlength: "100",
											autocomplete: "name",
											class: "mb-4"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(_component_BaseSelect, {
											modelValue: unref(form).country,
											"onUpdate:modelValue": ($event) => unref(form).country = $event,
											label: "الدولة (اختياري)",
											items: unref(countries),
											"item-title": "title",
											"item-value": "value",
											clearable: "",
											"error-messages": unref(fields).country,
											class: "mb-4"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(_component_BaseTextField, {
											modelValue: unref(form).region,
											"onUpdate:modelValue": ($event) => unref(form).region = $event,
											label: "المدينة أو المنطقة (اختياري)",
											"error-messages": unref(fields).region,
											maxlength: "100",
											class: "mb-6"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(_component_BaseButton, {
											label: "حفظ التغييرات",
											type: "submit",
											block: "",
											loading: unref(saving),
											disabled: unref(saving),
											"min-height": "48"
										}, null, _parent, _scopeId));
									} else return [
										createVNode(_component_BaseTextField, {
											modelValue: unref(form).name,
											"onUpdate:modelValue": ($event) => unref(form).name = $event,
											label: "الاسم الكامل",
											"error-messages": unref(fields).name,
											maxlength: "100",
											autocomplete: "name",
											class: "mb-4"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										]),
										createVNode(_component_BaseSelect, {
											modelValue: unref(form).country,
											"onUpdate:modelValue": ($event) => unref(form).country = $event,
											label: "الدولة (اختياري)",
											items: unref(countries),
											"item-title": "title",
											"item-value": "value",
											clearable: "",
											"error-messages": unref(fields).country,
											class: "mb-4"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"items",
											"error-messages"
										]),
										createVNode(_component_BaseTextField, {
											modelValue: unref(form).region,
											"onUpdate:modelValue": ($event) => unref(form).region = $event,
											label: "المدينة أو المنطقة (اختياري)",
											"error-messages": unref(fields).region,
											maxlength: "100",
											class: "mb-6"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"error-messages"
										]),
										createVNode(_component_BaseButton, {
											label: "حفظ التغييرات",
											type: "submit",
											block: "",
											loading: unref(saving),
											disabled: unref(saving),
											"min-height": "48"
										}, null, 8, ["loading", "disabled"])
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [
							createVNode("div", { class: "d-flex align-center ga-3 mb-1" }, [createVNode("div", { class: "shk-section-icon" }, [createVNode(VIcon, { size: "20" }, {
								default: withCtx(() => [createTextVNode("mdi-account-details-outline")]),
								_: 1
							})]), createVNode("div", { class: "text-h6 font-weight-bold mb-0" }, "البيانات الأساسية")]),
							createVNode("p", { class: "text-body-2 text-slate-600 mb-6" }, "الاسم والدولة والمنطقة تظهر في ملفك وطلباتك."),
							unref(alert) ? (openBlock(), createBlock(_component_BaseAlert, {
								key: 0,
								"model-value": !!unref(alert),
								type: unref(alertType),
								title: unref(alertType) === "success" ? "تم الحفظ" : "تعذّر الحفظ",
								text: unref(alert),
								class: "mb-4",
								dismissible: "",
								"onUpdate:modelValue": ($event) => alert.value = ""
							}, null, 8, [
								"model-value",
								"type",
								"title",
								"text",
								"onUpdate:modelValue"
							])) : createCommentVNode("", true),
							createVNode(VForm, { onSubmit: withModifiers(submit, ["prevent"]) }, {
								default: withCtx(() => [
									createVNode(_component_BaseTextField, {
										modelValue: unref(form).name,
										"onUpdate:modelValue": ($event) => unref(form).name = $event,
										label: "الاسم الكامل",
										"error-messages": unref(fields).name,
										maxlength: "100",
										autocomplete: "name",
										class: "mb-4"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									]),
									createVNode(_component_BaseSelect, {
										modelValue: unref(form).country,
										"onUpdate:modelValue": ($event) => unref(form).country = $event,
										label: "الدولة (اختياري)",
										items: unref(countries),
										"item-title": "title",
										"item-value": "value",
										clearable: "",
										"error-messages": unref(fields).country,
										class: "mb-4"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"items",
										"error-messages"
									]),
									createVNode(_component_BaseTextField, {
										modelValue: unref(form).region,
										"onUpdate:modelValue": ($event) => unref(form).region = $event,
										label: "المدينة أو المنطقة (اختياري)",
										"error-messages": unref(fields).region,
										maxlength: "100",
										class: "mb-6"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"error-messages"
									]),
									createVNode(_component_BaseButton, {
										label: "حفظ التغييرات",
										type: "submit",
										block: "",
										loading: unref(saving),
										disabled: unref(saving),
										"min-height": "48"
									}, null, 8, ["loading", "disabled"])
								]),
								_: 1
							})
						];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/profile.vue
var _sfc_setup = profile_vue_vue_type_script_setup_true_lang_default.setup;
profile_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/profile.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var profile_default = /*#__PURE__*/ _plugin_vue_export_helper_default(profile_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-bc960afc"]]);

export { profile_default as default };
//# sourceMappingURL=profile-B7PwYMa5.mjs.map
