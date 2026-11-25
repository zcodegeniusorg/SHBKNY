import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { defineComponent, ref, computed, watch, mergeProps, withCtx, openBlock, createBlock, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';

//#region app/components/account/AvatarUploader.vue?vue&type=script&setup=true&lang.ts
var AvatarUploader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AvatarUploader",
	__ssrInlineRender: true,
	props: {
		src: { default: null },
		name: { default: "" },
		uploading: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		errorText: { default: "" },
		icon: { default: "mdi-account" }
	},
	emits: ["upload", "remove"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const inputRef = ref(null);
		const previewUrl = ref(null);
		const effectiveSrc = computed(() => previewUrl.value ?? props.src);
		watch(() => props.errorText, (value) => {
			if (value) resetPreview();
		});
		function resetPreview() {
			if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
			previewUrl.value = null;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex flex-column align-center" }, _attrs))} data-v-b673021b><div class="position-relative" data-v-b673021b>`);
			_push(ssrRenderComponent(VAvatar, {
				size: "112",
				class: "border-thin elevation-1"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (effectiveSrc.value) _push(ssrRenderComponent(VImg, {
							src: effectiveSrc.value,
							alt: `صورة ${__props.name}`,
							cover: ""
						}, null, _parent, _scopeId));
						else _push(ssrRenderComponent(VIcon, {
							icon: __props.icon,
							size: "56"
						}, null, _parent, _scopeId));
					} else return [effectiveSrc.value ? (openBlock(), createBlock(VImg, {
						key: 0,
						src: effectiveSrc.value,
						alt: `صورة ${__props.name}`,
						cover: ""
					}, null, 8, ["src", "alt"])) : (openBlock(), createBlock(VIcon, {
						key: 1,
						icon: __props.icon,
						size: "56"
					}, null, 8, ["icon"]))];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(VBtn, {
				icon: "",
				size: "x-small",
				color: "primary",
				class: "avatar-action",
				title: "تغيير الصورة",
				"aria-label": "تغيير الصورة",
				loading: __props.uploading,
				disabled: __props.disabled || __props.uploading,
				onClick: ($event) => inputRef.value?.click()
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VIcon, {
						icon: "mdi-camera",
						size: "16"
					}, null, _parent, _scopeId));
					else return [createVNode(VIcon, {
						icon: "mdi-camera",
						size: "16"
					})];
				}),
				_: 1
			}, _parent));
			if (__props.src) _push(ssrRenderComponent(VBtn, {
				icon: "",
				size: "x-small",
				color: "error",
				class: "avatar-action avatar-action-remove",
				title: "حذف الصورة",
				"aria-label": "حذف الصورة",
				disabled: __props.disabled || __props.uploading,
				onClick: ($event) => emit("remove")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VIcon, {
						icon: "mdi-trash-can-outline",
						size: "16"
					}, null, _parent, _scopeId));
					else return [createVNode(VIcon, {
						icon: "mdi-trash-can-outline",
						size: "16"
					})];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div><input type="file" accept="image/jpeg,image/png,image/webp" class="d-none"${ssrRenderAttr("aria-label", "اختيار صورة الملف الشخصي")} data-v-b673021b>`);
			if (__props.errorText) _push(`<p class="text-caption text-error mt-2 mb-0" data-v-b673021b>${ssrInterpolate(__props.errorText)}</p>`);
			else _push(`<p class="text-caption text-slate-600 mt-2 mb-0" data-v-b673021b>JPG أو PNG أو WebP — حتى 2MB</p>`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/account/AvatarUploader.vue
var _sfc_setup = AvatarUploader_vue_vue_type_script_setup_true_lang_default.setup;
AvatarUploader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/account/AvatarUploader.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var AvatarUploader_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AvatarUploader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b673021b"]]), { __name: "AvatarUploader" });

export { AvatarUploader_default as A };
//# sourceMappingURL=AvatarUploader-BBh3_c3M.mjs.map
