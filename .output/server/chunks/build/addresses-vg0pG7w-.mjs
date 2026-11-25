import { u as useHead$1 } from '../virtual/entry.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseDialog_default } from './BaseDialog-DC7b0kaz.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { B as BaseSelect_default } from './BaseSelect-D0B2YwFA.mjs';
import { u as useAccount } from './useAccount-DcECzNd5.mjs';
import { c as countries } from './countries-Cfq1Dqlu.mjs';
import { V as VForm } from './VForm-DY-NBiU2.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { defineComponent, ref, reactive, computed, withCtx, createTextVNode, unref, createVNode, openBlock, createBlock, Fragment, renderList, isRef, withModifiers, toDisplayString, mergeProps, createCommentVNode, useSSRContext } from 'vue';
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
import './tag-1e3wh9iN.mjs';
import './density-DwNrJ-q5.mjs';
import './VTextField-XB_xfb4H.mjs';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './transitions-B-gL5Oud.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './VDialog-DKTNQXq5.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VAlert-DfwXkw-b.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './VSelect-u-UCs2f0.mjs';
import './VList-Cl9exoxr.mjs';
import './VDivider-BADHi5Jd.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
import './http-CY3k4che.mjs';
import './account-1sZ5XmU8.mjs';
import './auth-xTqoD1xO.mjs';

//#region app/components/account/AddressCard.vue?vue&type=script&setup=true&lang.ts
var AddressCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AddressCard",
	__ssrInlineRender: true,
	props: { address: {} },
	emits: [
		"edit",
		"remove",
		"setDefault"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const labelText = computed(() => {
			return {
				home: "المنزل",
				office: "العمل",
				other: "أخرى"
			}[props.address.label] ?? props.address.label;
		});
		const labelIcon = computed(() => {
			return {
				home: "mdi-home-outline",
				office: "mdi-briefcase-outline",
				other: "mdi-map-marker-outline"
			}[props.address.label] ?? "mdi-map-marker-outline";
		});
		const cityAndRegion = computed(() => {
			return [
				props.address.city,
				props.address.region,
				props.address.country
			].filter(Boolean).join(" • ") || "—";
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			const _component_BaseBadge = BaseBadge_default;
			const _component_BaseButton = BaseButton_default;
			_push(ssrRenderComponent(_component_BaseCard, mergeProps({ class: "pa-5 h-100" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="d-flex align-start justify-space-between ga-3" data-v-f9f98554${_scopeId}><div class="flex-grow-1 min-width-0" data-v-f9f98554${_scopeId}><div class="d-flex align-center ga-2 flex-wrap mb-1" data-v-f9f98554${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							icon: labelIcon.value,
							size: "20",
							class: "text-accent"
						}, null, _parent, _scopeId));
						_push(`<span class="text-subtitle-1 font-weight-bold" data-v-f9f98554${_scopeId}>${ssrInterpolate(labelText.value)}</span>`);
						if (__props.address.is_default) _push(ssrRenderComponent(_component_BaseBadge, {
							label: "افتراضي",
							color: "primary",
							variant: "tonal",
							size: "small"
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(`</div><div class="text-body-2 font-weight-medium" data-v-f9f98554${_scopeId}>${ssrInterpolate(__props.address.name)}</div><div class="text-body-2 text-slate-600" dir="ltr" data-v-f9f98554${_scopeId}>${ssrInterpolate(__props.address.phone)}</div><div class="text-body-2 text-slate-700 mt-2" data-v-f9f98554${_scopeId}>${ssrInterpolate(__props.address.address_line1)} `);
						if (__props.address.address_line2) _push(`<span data-v-f9f98554${_scopeId}>، ${ssrInterpolate(__props.address.address_line2)}</span>`);
						else _push(`<!---->`);
						_push(`</div><div class="text-caption text-slate-600" data-v-f9f98554${_scopeId}>${ssrInterpolate(cityAndRegion.value)}</div></div></div><div class="d-flex align-center ga-2 form-actions-border" data-v-f9f98554${_scopeId}>`);
						if (!__props.address.is_default) _push(ssrRenderComponent(_component_BaseButton, {
							label: "تعيين افتراضي",
							variant: "link",
							size: "small",
							color: "primary",
							onClick: ($event) => emit("setDefault")
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "تعديل",
							variant: "ghost",
							size: "small",
							"prepend-icon": "mdi-square-edit-outline",
							onClick: ($event) => emit("edit")
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "حذف",
							variant: "ghost",
							size: "small",
							color: "error",
							"prepend-icon": "mdi-trash-can-outline",
							onClick: ($event) => emit("remove")
						}, null, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode("div", { class: "d-flex align-start justify-space-between ga-3" }, [createVNode("div", { class: "flex-grow-1 min-width-0" }, [
						createVNode("div", { class: "d-flex align-center ga-2 flex-wrap mb-1" }, [
							createVNode(VIcon, {
								icon: labelIcon.value,
								size: "20",
								class: "text-accent"
							}, null, 8, ["icon"]),
							createVNode("span", { class: "text-subtitle-1 font-weight-bold" }, toDisplayString(labelText.value), 1),
							__props.address.is_default ? (openBlock(), createBlock(_component_BaseBadge, {
								key: 0,
								label: "افتراضي",
								color: "primary",
								variant: "tonal",
								size: "small"
							})) : createCommentVNode("", true)
						]),
						createVNode("div", { class: "text-body-2 font-weight-medium" }, toDisplayString(__props.address.name), 1),
						createVNode("div", {
							class: "text-body-2 text-slate-600",
							dir: "ltr"
						}, toDisplayString(__props.address.phone), 1),
						createVNode("div", { class: "text-body-2 text-slate-700 mt-2" }, [createTextVNode(toDisplayString(__props.address.address_line1) + " ", 1), __props.address.address_line2 ? (openBlock(), createBlock("span", { key: 0 }, "، " + toDisplayString(__props.address.address_line2), 1)) : createCommentVNode("", true)]),
						createVNode("div", { class: "text-caption text-slate-600" }, toDisplayString(cityAndRegion.value), 1)
					])]), createVNode("div", { class: "d-flex align-center ga-2 form-actions-border" }, [
						!__props.address.is_default ? (openBlock(), createBlock(_component_BaseButton, {
							key: 0,
							label: "تعيين افتراضي",
							variant: "link",
							size: "small",
							color: "primary",
							onClick: ($event) => emit("setDefault")
						}, null, 8, ["onClick"])) : createCommentVNode("", true),
						createVNode(_component_BaseButton, {
							label: "تعديل",
							variant: "ghost",
							size: "small",
							"prepend-icon": "mdi-square-edit-outline",
							onClick: ($event) => emit("edit")
						}, null, 8, ["onClick"]),
						createVNode(_component_BaseButton, {
							label: "حذف",
							variant: "ghost",
							size: "small",
							color: "error",
							"prepend-icon": "mdi-trash-can-outline",
							onClick: ($event) => emit("remove")
						}, null, 8, ["onClick"])
					])];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/account/AddressCard.vue
var _sfc_setup$1 = AddressCard_vue_vue_type_script_setup_true_lang_default.setup;
AddressCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/account/AddressCard.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AddressCard_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AddressCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f9f98554"]]), { __name: "AddressCard" });
//#endregion
//#region app/pages/account/addresses.vue?vue&type=script&setup=true&lang.ts
var addresses_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "addresses",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "دفتر العناوين — شبكني" });
		const { store, toError } = useAccount();
		const labelItems = [
			{
				title: "المنزل",
				value: "home"
			},
			{
				title: "العمل",
				value: "office"
			},
			{
				title: "أخرى",
				value: "other"
			}
		];
		const dialogOpen = ref(false);
		const deleteOpen = ref(false);
		const editing = ref(null);
		const deleteTarget = ref(null);
		const saving = ref(false);
		const deleting = ref(false);
		const alert = ref("");
		const alertType = ref("error");
		const fields = reactive({
			label: [],
			name: [],
			phone: [],
			address_line1: [],
			address_line2: [],
			city: [],
			region: [],
			country: [],
			postal_code: []
		});
		const form = reactive({
			label: "home",
			name: "",
			phone: "",
			address_line1: "",
			address_line2: "",
			city: "",
			region: "",
			country: "",
			postal_code: "",
			is_default: false
		});
		const meta = computed(() => store.addressesMeta);
		async function load(page = 1) {
			try {
				await store.fetchAddresses(page);
			} catch {}
		}
		function goTo(page) {
			load(page);
		}
		function resetForm() {
			Object.assign(form, {
				label: "home",
				name: "",
				phone: "",
				address_line1: "",
				address_line2: "",
				city: "",
				region: "",
				country: "",
				postal_code: "",
				is_default: false
			});
			Object.keys(fields).forEach((key) => fields[key] = []);
		}
		function openCreate() {
			resetForm();
			editing.value = null;
			dialogOpen.value = true;
		}
		function openEdit(address) {
			resetForm();
			editing.value = address;
			Object.assign(form, {
				label: address.label,
				name: address.name,
				phone: address.phone,
				address_line1: address.address_line1,
				address_line2: address.address_line2 ?? "",
				city: address.city,
				region: address.region ?? "",
				country: address.country ?? "",
				postal_code: address.postal_code ?? "",
				is_default: address.is_default
			});
			dialogOpen.value = true;
		}
		function confirmDelete(address) {
			deleteTarget.value = address;
			deleteOpen.value = true;
		}
		async function doDelete() {
			if (!deleteTarget.value) return;
			deleting.value = true;
			alert.value = "";
			try {
				await store.deleteAddress(deleteTarget.value.id);
				deleteOpen.value = false;
				deleteTarget.value = null;
				alertType.value = "success";
				alert.value = "تم حذف العنوان.";
			} catch (error) {
				const mapped = toError(error);
				alertType.value = "error";
				alert.value = mapped.message;
			} finally {
				deleting.value = false;
			}
		}
		function addressToPayload(address, overrides = {}) {
			return {
				label: address.label,
				name: address.name,
				phone: address.phone,
				address_line1: address.address_line1,
				address_line2: address.address_line2,
				city: address.city,
				region: address.region,
				country: address.country,
				postal_code: address.postal_code,
				latitude: address.latitude,
				longitude: address.longitude,
				is_default: address.is_default,
				...overrides
			};
		}
		async function setDefault(address) {
			await store.updateAddress(address.id, {
				...addressToPayload(address),
				is_default: true
			});
			alertType.value = "success";
			alert.value = `تم تعيين ${address.name} كعنوان افتراضي.`;
		}
		function validate() {
			Object.keys(fields).forEach((key) => fields[key] = []);
			let valid = true;
			if (!form.name.trim()) {
				fields.name = ["أدخل اسم المستلم"];
				valid = false;
			}
			if (!form.phone.trim()) {
				fields.phone = ["أدخل رقم الهاتف"];
				valid = false;
			}
			if (!form.address_line1.trim()) {
				fields.address_line1 = ["أدخل العنوان الأول"];
				valid = false;
			}
			if (!form.city.trim()) {
				fields.city = ["أدخل المدينة"];
				valid = false;
			}
			return valid;
		}
		async function submitForm() {
			alert.value = "";
			if (!validate()) return;
			saving.value = true;
			const payload = {
				label: form.label,
				name: form.name.trim(),
				phone: form.phone.trim(),
				address_line1: form.address_line1.trim(),
				address_line2: form.address_line2.trim() || null,
				city: form.city.trim(),
				region: form.region.trim() || null,
				country: form.country || null,
				postal_code: form.postal_code.trim() || null,
				is_default: form.is_default
			};
			try {
				if (editing.value) await store.updateAddress(editing.value.id, payload);
				else await store.createAddress(payload);
				dialogOpen.value = false;
				alertType.value = "success";
				alert.value = editing.value ? "تم تحديث العنوان." : "تمت إضافة العنوان.";
			} catch (error) {
				const mapped = toError(error);
				Object.assign(fields, mapped.details);
				alertType.value = "error";
				alert.value = mapped.message;
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseButton = BaseButton_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_AddressCard = AddressCard_default;
			const _component_BaseDialog = BaseDialog_default;
			const _component_BaseSelect = BaseSelect_default;
			const _component_BaseTextField = BaseTextField_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-1e300216><div class="d-flex align-center justify-space-between mb-5 flex-wrap ga-3" data-aos="fade-down" data-aos-duration="800" data-v-1e300216><div class="d-flex align-center ga-3" data-v-1e300216><div class="shk-section-icon" data-v-1e300216>`);
			_push(ssrRenderComponent(VIcon, { size: "22" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`mdi-map-marker-multiple-outline`);
					else return [createTextVNode("mdi-map-marker-multiple-outline")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div data-v-1e300216><div class="text-h6 font-weight-bold mb-1" data-v-1e300216>دفتر العناوين</div><p class="text-body-2 text-slate-600 mb-0" data-v-1e300216>عناوين الشحن والتوصيل الخاصة بك.</p></div></div>`);
			_push(ssrRenderComponent(_component_BaseButton, {
				label: "إضافة عنوان",
				"prepend-icon": "mdi-plus",
				onClick: openCreate
			}, null, _parent));
			_push(`</div>`);
			if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
				"model-value": !!unref(alert),
				type: unref(alertType),
				title: unref(alertType) === "success" ? "تمت العملية" : "تعذّرت العملية",
				text: unref(alert),
				class: "mb-4",
				dismissible: "",
				"onUpdate:modelValue": ($event) => alert.value = ""
			}, null, _parent));
			else _push(`<!---->`);
			if (unref(store).addressesLoading && unref(store).addresses.length === 0) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 4
			}, null, _parent));
			else if (unref(store).addressesError && unref(store).addresses.length === 0) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر تحميل العناوين",
				description: unref(store).addressesError,
				onRetry: load
			}, null, _parent));
			else if (unref(store).addresses.length === 0) _push(ssrRenderComponent(_component_BaseEmptyState, {
				icon: "mdi-map-marker-plus-outline",
				title: "لا توجد عناوين بعد",
				text: "أضف عنوانًا لتتمكن من إتمام طلباتك بسرعة أثناء الشراء.",
				"action-text": "إضافة أول عنوان",
				onAction: openCreate
			}, null, _parent));
			else _push(ssrRenderComponent(VRow, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<!--[-->`);
						ssrRenderList(unref(store).addresses, (address, index) => {
							_push(ssrRenderComponent(VCol, {
								key: address.id,
								cols: "12",
								md: "6",
								"data-aos": "fade-up",
								"data-aos-delay": index % 8 * 100
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(_component_AddressCard, {
										address,
										onEdit: ($event) => openEdit(address),
										onRemove: ($event) => confirmDelete(address),
										onSetDefault: ($event) => setDefault(address)
									}, null, _parent, _scopeId));
									else return [createVNode(_component_AddressCard, {
										address,
										onEdit: ($event) => openEdit(address),
										onRemove: ($event) => confirmDelete(address),
										onSetDefault: ($event) => setDefault(address)
									}, null, 8, [
										"address",
										"onEdit",
										"onRemove",
										"onSetDefault"
									])];
								}),
								_: 2
							}, _parent, _scopeId));
						});
						_push(`<!--]-->`);
					} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(store).addresses, (address, index) => {
						return openBlock(), createBlock(VCol, {
							key: address.id,
							cols: "12",
							md: "6",
							"data-aos": "fade-up",
							"data-aos-delay": index % 8 * 100
						}, {
							default: withCtx(() => [createVNode(_component_AddressCard, {
								address,
								onEdit: ($event) => openEdit(address),
								onRemove: ($event) => confirmDelete(address),
								onSetDefault: ($event) => setDefault(address)
							}, null, 8, [
								"address",
								"onEdit",
								"onRemove",
								"onSetDefault"
							])]),
							_: 2
						}, 1032, ["data-aos-delay"]);
					}), 128))];
				}),
				_: 1
			}, _parent));
			if (unref(meta) && unref(meta).last_page > 1) {
				_push(`<div class="d-flex align-center justify-center ga-4 mt-6" data-v-1e300216>`);
				_push(ssrRenderComponent(_component_BaseButton, {
					label: "السابق",
					variant: "outline",
					"prepend-icon": "mdi-chevron-right",
					disabled: unref(meta).current_page <= 1 || unref(store).addressesLoading,
					onClick: ($event) => goTo(unref(meta).current_page - 1)
				}, null, _parent));
				_push(`<span class="text-body-2 text-slate-600" data-v-1e300216>صفحة ${ssrInterpolate(unref(meta).current_page)} من ${ssrInterpolate(unref(meta).last_page)}</span>`);
				_push(ssrRenderComponent(_component_BaseButton, {
					label: "التالي",
					variant: "outline",
					"append-icon": "mdi-chevron-left",
					disabled: unref(meta).current_page >= unref(meta).last_page || unref(store).addressesLoading,
					onClick: ($event) => goTo(unref(meta).current_page + 1)
				}, null, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(ssrRenderComponent(_component_BaseDialog, {
				modelValue: unref(dialogOpen),
				"onUpdate:modelValue": ($event) => isRef(dialogOpen) ? dialogOpen.value = $event : null,
				title: unref(editing) ? "تعديل العنوان" : "إضافة عنوان جديد",
				persistent: "",
				"max-width": "640"
			}, {
				actions: withCtx(({ close }, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "إلغاء",
							variant: "ghost",
							color: "info",
							onClick: close
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "حفظ",
							loading: unref(saving),
							disabled: unref(saving),
							onClick: submitForm
						}, null, _parent, _scopeId));
					} else return [createVNode(_component_BaseButton, {
						label: "إلغاء",
						variant: "ghost",
						color: "info",
						onClick: close
					}, null, 8, ["onClick"]), createVNode(_component_BaseButton, {
						label: "حفظ",
						loading: unref(saving),
						disabled: unref(saving),
						onClick: submitForm
					}, null, 8, ["loading", "disabled"])];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VForm, { onSubmit: submitForm }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(_component_BaseSelect, {
									modelValue: unref(form).label,
									"onUpdate:modelValue": ($event) => unref(form).label = $event,
									label: "نوع العنوان",
									items: labelItems,
									"item-title": "title",
									"item-value": "value",
									"error-messages": unref(fields).label,
									class: "mb-4"
								}, null, _parent, _scopeId));
								_push(`<div class="d-flex ga-3 flex-wrap" data-v-1e300216${_scopeId}>`);
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: unref(form).name,
									"onUpdate:modelValue": ($event) => unref(form).name = $event,
									label: "اسم المستلم",
									"error-messages": unref(fields).name,
									maxlength: "100",
									autocomplete: "name",
									class: "mb-4 flex-grow-1"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: unref(form).phone,
									"onUpdate:modelValue": ($event) => unref(form).phone = $event,
									label: "الهاتف",
									type: "tel",
									"error-messages": unref(fields).phone,
									maxlength: "20",
									autocomplete: "tel",
									class: "mb-4 flex-grow-1"
								}, null, _parent, _scopeId));
								_push(`</div>`);
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: unref(form).address_line1,
									"onUpdate:modelValue": ($event) => unref(form).address_line1 = $event,
									label: "العنوان الأول",
									"error-messages": unref(fields).address_line1,
									maxlength: "255",
									autocomplete: "address-line1",
									class: "mb-4"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: unref(form).address_line2,
									"onUpdate:modelValue": ($event) => unref(form).address_line2 = $event,
									label: "العنوان الثاني (اختياري)",
									"error-messages": unref(fields).address_line2,
									maxlength: "255",
									autocomplete: "address-line2",
									class: "mb-4"
								}, null, _parent, _scopeId));
								_push(`<div class="d-flex ga-3 flex-wrap" data-v-1e300216${_scopeId}>`);
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: unref(form).city,
									"onUpdate:modelValue": ($event) => unref(form).city = $event,
									label: "المدينة",
									"error-messages": unref(fields).city,
									maxlength: "100",
									class: "mb-4 flex-grow-1"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: unref(form).region,
									"onUpdate:modelValue": ($event) => unref(form).region = $event,
									label: "المنطقة (اختياري)",
									"error-messages": unref(fields).region,
									maxlength: "100",
									class: "mb-4 flex-grow-1"
								}, null, _parent, _scopeId));
								_push(`</div><div class="d-flex ga-3 flex-wrap" data-v-1e300216${_scopeId}>`);
								_push(ssrRenderComponent(_component_BaseSelect, {
									modelValue: unref(form).country,
									"onUpdate:modelValue": ($event) => unref(form).country = $event,
									label: "الدولة (اختياري)",
									items: unref(countries),
									"item-title": "title",
									"item-value": "value",
									clearable: "",
									"error-messages": unref(fields).country,
									class: "mb-4 flex-grow-1"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_BaseTextField, {
									modelValue: unref(form).postal_code,
									"onUpdate:modelValue": ($event) => unref(form).postal_code = $event,
									label: "الرمز البريدي (اختياري)",
									"error-messages": unref(fields).postal_code,
									maxlength: "20",
									class: "mb-4 flex-grow-1"
								}, null, _parent, _scopeId));
								_push(`</div>`);
								_push(ssrRenderComponent(VSwitch, {
									modelValue: unref(form).is_default,
									"onUpdate:modelValue": ($event) => unref(form).is_default = $event,
									label: "تعيين كعنوان افتراضي",
									color: "accent",
									class: "mb-4"
								}, null, _parent, _scopeId));
							} else return [
								createVNode(_component_BaseSelect, {
									modelValue: unref(form).label,
									"onUpdate:modelValue": ($event) => unref(form).label = $event,
									label: "نوع العنوان",
									items: labelItems,
									"item-title": "title",
									"item-value": "value",
									"error-messages": unref(fields).label,
									class: "mb-4"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								]),
								createVNode("div", { class: "d-flex ga-3 flex-wrap" }, [createVNode(_component_BaseTextField, {
									modelValue: unref(form).name,
									"onUpdate:modelValue": ($event) => unref(form).name = $event,
									label: "اسم المستلم",
									"error-messages": unref(fields).name,
									maxlength: "100",
									autocomplete: "name",
									class: "mb-4 flex-grow-1"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								]), createVNode(_component_BaseTextField, {
									modelValue: unref(form).phone,
									"onUpdate:modelValue": ($event) => unref(form).phone = $event,
									label: "الهاتف",
									type: "tel",
									"error-messages": unref(fields).phone,
									maxlength: "20",
									autocomplete: "tel",
									class: "mb-4 flex-grow-1"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								createVNode(_component_BaseTextField, {
									modelValue: unref(form).address_line1,
									"onUpdate:modelValue": ($event) => unref(form).address_line1 = $event,
									label: "العنوان الأول",
									"error-messages": unref(fields).address_line1,
									maxlength: "255",
									autocomplete: "address-line1",
									class: "mb-4"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								]),
								createVNode(_component_BaseTextField, {
									modelValue: unref(form).address_line2,
									"onUpdate:modelValue": ($event) => unref(form).address_line2 = $event,
									label: "العنوان الثاني (اختياري)",
									"error-messages": unref(fields).address_line2,
									maxlength: "255",
									autocomplete: "address-line2",
									class: "mb-4"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								]),
								createVNode("div", { class: "d-flex ga-3 flex-wrap" }, [createVNode(_component_BaseTextField, {
									modelValue: unref(form).city,
									"onUpdate:modelValue": ($event) => unref(form).city = $event,
									label: "المدينة",
									"error-messages": unref(fields).city,
									maxlength: "100",
									class: "mb-4 flex-grow-1"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								]), createVNode(_component_BaseTextField, {
									modelValue: unref(form).region,
									"onUpdate:modelValue": ($event) => unref(form).region = $event,
									label: "المنطقة (اختياري)",
									"error-messages": unref(fields).region,
									maxlength: "100",
									class: "mb-4 flex-grow-1"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								createVNode("div", { class: "d-flex ga-3 flex-wrap" }, [createVNode(_component_BaseSelect, {
									modelValue: unref(form).country,
									"onUpdate:modelValue": ($event) => unref(form).country = $event,
									label: "الدولة (اختياري)",
									items: unref(countries),
									"item-title": "title",
									"item-value": "value",
									clearable: "",
									"error-messages": unref(fields).country,
									class: "mb-4 flex-grow-1"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"items",
									"error-messages"
								]), createVNode(_component_BaseTextField, {
									modelValue: unref(form).postal_code,
									"onUpdate:modelValue": ($event) => unref(form).postal_code = $event,
									label: "الرمز البريدي (اختياري)",
									"error-messages": unref(fields).postal_code,
									maxlength: "20",
									class: "mb-4 flex-grow-1"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"error-messages"
								])]),
								createVNode(VSwitch, {
									modelValue: unref(form).is_default,
									"onUpdate:modelValue": ($event) => unref(form).is_default = $event,
									label: "تعيين كعنوان افتراضي",
									color: "accent",
									class: "mb-4"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VForm, { onSubmit: withModifiers(submitForm, ["prevent"]) }, {
						default: withCtx(() => [
							createVNode(_component_BaseSelect, {
								modelValue: unref(form).label,
								"onUpdate:modelValue": ($event) => unref(form).label = $event,
								label: "نوع العنوان",
								items: labelItems,
								"item-title": "title",
								"item-value": "value",
								"error-messages": unref(fields).label,
								class: "mb-4"
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode("div", { class: "d-flex ga-3 flex-wrap" }, [createVNode(_component_BaseTextField, {
								modelValue: unref(form).name,
								"onUpdate:modelValue": ($event) => unref(form).name = $event,
								label: "اسم المستلم",
								"error-messages": unref(fields).name,
								maxlength: "100",
								autocomplete: "name",
								class: "mb-4 flex-grow-1"
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]), createVNode(_component_BaseTextField, {
								modelValue: unref(form).phone,
								"onUpdate:modelValue": ($event) => unref(form).phone = $event,
								label: "الهاتف",
								type: "tel",
								"error-messages": unref(fields).phone,
								maxlength: "20",
								autocomplete: "tel",
								class: "mb-4 flex-grow-1"
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							])]),
							createVNode(_component_BaseTextField, {
								modelValue: unref(form).address_line1,
								"onUpdate:modelValue": ($event) => unref(form).address_line1 = $event,
								label: "العنوان الأول",
								"error-messages": unref(fields).address_line1,
								maxlength: "255",
								autocomplete: "address-line1",
								class: "mb-4"
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode(_component_BaseTextField, {
								modelValue: unref(form).address_line2,
								"onUpdate:modelValue": ($event) => unref(form).address_line2 = $event,
								label: "العنوان الثاني (اختياري)",
								"error-messages": unref(fields).address_line2,
								maxlength: "255",
								autocomplete: "address-line2",
								class: "mb-4"
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]),
							createVNode("div", { class: "d-flex ga-3 flex-wrap" }, [createVNode(_component_BaseTextField, {
								modelValue: unref(form).city,
								"onUpdate:modelValue": ($event) => unref(form).city = $event,
								label: "المدينة",
								"error-messages": unref(fields).city,
								maxlength: "100",
								class: "mb-4 flex-grow-1"
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							]), createVNode(_component_BaseTextField, {
								modelValue: unref(form).region,
								"onUpdate:modelValue": ($event) => unref(form).region = $event,
								label: "المنطقة (اختياري)",
								"error-messages": unref(fields).region,
								maxlength: "100",
								class: "mb-4 flex-grow-1"
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							])]),
							createVNode("div", { class: "d-flex ga-3 flex-wrap" }, [createVNode(_component_BaseSelect, {
								modelValue: unref(form).country,
								"onUpdate:modelValue": ($event) => unref(form).country = $event,
								label: "الدولة (اختياري)",
								items: unref(countries),
								"item-title": "title",
								"item-value": "value",
								clearable: "",
								"error-messages": unref(fields).country,
								class: "mb-4 flex-grow-1"
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"items",
								"error-messages"
							]), createVNode(_component_BaseTextField, {
								modelValue: unref(form).postal_code,
								"onUpdate:modelValue": ($event) => unref(form).postal_code = $event,
								label: "الرمز البريدي (اختياري)",
								"error-messages": unref(fields).postal_code,
								maxlength: "20",
								class: "mb-4 flex-grow-1"
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"error-messages"
							])]),
							createVNode(VSwitch, {
								modelValue: unref(form).is_default,
								"onUpdate:modelValue": ($event) => unref(form).is_default = $event,
								label: "تعيين كعنوان افتراضي",
								color: "accent",
								class: "mb-4"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BaseDialog, {
				modelValue: unref(deleteOpen),
				"onUpdate:modelValue": ($event) => isRef(deleteOpen) ? deleteOpen.value = $event : null,
				title: "حذف العنوان",
				persistent: "",
				"max-width": "480"
			}, {
				actions: withCtx(({ close }, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "إلغاء",
							variant: "ghost",
							color: "info",
							onClick: close
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseButton, {
							label: "حذف",
							color: "error",
							loading: unref(deleting),
							disabled: unref(deleting),
							onClick: doDelete
						}, null, _parent, _scopeId));
					} else return [createVNode(_component_BaseButton, {
						label: "إلغاء",
						variant: "ghost",
						color: "info",
						onClick: close
					}, null, 8, ["onClick"]), createVNode(_component_BaseButton, {
						label: "حذف",
						color: "error",
						loading: unref(deleting),
						disabled: unref(deleting),
						onClick: doDelete
					}, null, 8, ["loading", "disabled"])];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="mb-0 text-body-1" data-v-1e300216${_scopeId}> هل تريد حذف العنوان «${ssrInterpolate(unref(deleteTarget)?.name)}»؟ لا يمكن التراجع عن هذا الإجراء. </p>`);
					else return [createVNode("p", { class: "mb-0 text-body-1" }, " هل تريد حذف العنوان «" + toDisplayString(unref(deleteTarget)?.name) + "»؟ لا يمكن التراجع عن هذا الإجراء. ", 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/addresses.vue
var _sfc_setup = addresses_vue_vue_type_script_setup_true_lang_default.setup;
addresses_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/addresses.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var addresses_default = /*#__PURE__*/ _plugin_vue_export_helper_default(addresses_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1e300216"]]);

export { addresses_default as default };
//# sourceMappingURL=addresses-vg0pG7w-.mjs.map
