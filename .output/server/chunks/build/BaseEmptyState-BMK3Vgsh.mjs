import { g as genericComponent, x as provideTheme, ab as useDisplay, f as useRender, j as convertToUnit, p as propsFactory, I as IconValue, m as makeThemeProps, k as makeComponentProps } from '../virtual/entry.mjs';
import { V as VDefaultsProvider } from './ripple-CvOu6p4v.mjs';
import { c as useBackgroundColor, b as makeSizeProps } from './tag-1e3wh9iN.mjs';
import { u as useDimension, V as VIcon, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { defineComponent, mergeProps, withCtx, renderSlot, openBlock, createBlock, createCommentVNode, createElementVNode, normalizeStyle, normalizeClass, Fragment, createVNode, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';

//#region node_modules/vuetify/lib/components/VEmptyState/VEmptyState.js
var makeVEmptyStateProps = propsFactory({
	actionText: String,
	bgColor: String,
	color: String,
	icon: IconValue,
	image: String,
	justify: {
		type: String,
		default: "center"
	},
	headline: String,
	title: String,
	text: String,
	textWidth: {
		type: [Number, String],
		default: 500
	},
	href: String,
	to: String,
	...makeComponentProps(),
	...makeDimensionProps(),
	...makeSizeProps({ size: void 0 }),
	...makeThemeProps()
}, "VEmptyState");
var VEmptyState = genericComponent()({
	name: "VEmptyState",
	props: makeVEmptyStateProps(),
	emits: { "click:action": (e) => true },
	setup(props, { emit, slots }) {
		const { themeClasses } = provideTheme(props);
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.bgColor);
		const { dimensionStyles } = useDimension(props);
		const { displayClasses } = useDisplay();
		function onClickAction(e) {
			emit("click:action", e);
		}
		useRender(() => {
			const hasActions = !!(slots.actions || props.actionText);
			const hasHeadline = !!(slots.headline || props.headline);
			const hasTitle = !!(slots.title || props.title);
			const hasText = !!(slots.text || props.text);
			const hasMedia = !!(slots.media || props.image || props.icon);
			const size = props.size || (props.image ? 200 : 96);
			return createElementVNode("div", {
				"class": normalizeClass([
					"v-empty-state",
					{ [`v-empty-state--${props.justify}`]: true },
					themeClasses.value,
					backgroundColorClasses.value,
					displayClasses.value,
					props.class
				]),
				"style": normalizeStyle([
					backgroundColorStyles.value,
					dimensionStyles.value,
					props.style
				])
			}, [
				hasMedia && createElementVNode("div", {
					"key": "media",
					"class": "v-empty-state__media"
				}, [!slots.media ? createElementVNode(Fragment, null, [props.image ? createVNode(VImg, {
					"key": "image",
					"src": props.image,
					"height": size
				}, null) : props.icon ? createVNode(VIcon, {
					"key": "icon",
					"color": props.color,
					"size": size,
					"icon": props.icon
				}, null) : void 0]) : createVNode(VDefaultsProvider, {
					"key": "media-defaults",
					"defaults": {
						VImg: {
							src: props.image,
							height: size
						},
						VIcon: {
							size,
							icon: props.icon
						}
					}
				}, { default: () => [slots.media()] })]),
				hasHeadline && createElementVNode("div", {
					"key": "headline",
					"class": "v-empty-state__headline"
				}, [slots.headline?.() ?? props.headline]),
				hasTitle && createElementVNode("div", {
					"key": "title",
					"class": "v-empty-state__title"
				}, [slots.title?.() ?? props.title]),
				hasText && createElementVNode("div", {
					"key": "text",
					"class": "v-empty-state__text",
					"style": { maxWidth: convertToUnit(props.textWidth) }
				}, [slots.text?.() ?? props.text]),
				slots.default && createElementVNode("div", {
					"key": "content",
					"class": "v-empty-state__content"
				}, [slots.default()]),
				hasActions && createElementVNode("div", {
					"key": "actions",
					"class": "v-empty-state__actions"
				}, [createVNode(VDefaultsProvider, { "defaults": { VBtn: {
					class: "v-empty-state__action-btn",
					color: props.color ?? "surface-variant",
					href: props.href,
					text: props.actionText,
					to: props.to
				} } }, { default: () => [slots.actions?.({ props: { onClick: onClickAction } }) ?? createVNode(VBtn, { "onClick": onClickAction }, null)] })])
			]);
		});
		return {};
	}
});
//#endregion
//#region app/components/base/BaseEmptyState.vue?vue&type=script&setup=true&lang.ts
var BaseEmptyState_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BaseEmptyState",
	__ssrInlineRender: true,
	props: {
		icon: { default: "mdi-package-variant" },
		title: { default: "" },
		text: { default: "" },
		actionText: { default: "" }
	},
	emits: ["action"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseButton = BaseButton_default;
			_push(ssrRenderComponent(VEmptyState, mergeProps({
				icon: __props.icon,
				title: __props.title ?? "",
				text: __props.text,
				"image-height": "96",
				"text-color": "info"
			}, _attrs), {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						ssrRenderSlot(_ctx.$slots, "actions", {}, null, _push, _parent, _scopeId);
						if (__props.actionText) _push(ssrRenderComponent(_component_BaseButton, {
							label: __props.actionText,
							onClick: ($event) => emit("action")
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
					} else return [renderSlot(_ctx.$slots, "actions"), __props.actionText ? (openBlock(), createBlock(_component_BaseButton, {
						key: 0,
						label: __props.actionText,
						onClick: ($event) => emit("action")
					}, null, 8, ["label", "onClick"])) : createCommentVNode("", true)];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/base/BaseEmptyState.vue
var _sfc_setup = BaseEmptyState_vue_vue_type_script_setup_true_lang_default.setup;
BaseEmptyState_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseEmptyState.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var BaseEmptyState_default = Object.assign(BaseEmptyState_vue_vue_type_script_setup_true_lang_default, { __name: "BaseEmptyState" });

export { BaseEmptyState_default as B };
//# sourceMappingURL=BaseEmptyState-BMK3Vgsh.mjs.map
