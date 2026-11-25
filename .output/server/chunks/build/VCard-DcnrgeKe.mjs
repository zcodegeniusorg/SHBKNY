import { g as genericComponent, x as provideTheme, i as isString, y as isBoolean, f as useRender, j as convertToUnit, z as provideDefaults, p as propsFactory, I as IconValue, m as makeThemeProps, k as makeComponentProps } from '../virtual/entry.mjs';
import { u as useLocation, a as useRounded, m as makeRoundedProps, b as makeLocationProps } from './intersect-CAzPcS77.mjs';
import { c as createSimpleFunctional } from './createSimpleFunctional-0YMUCo57.mjs';
import { R as Ripple, u as useBorder, f as useVariant, a as useElevation, b as useLoader, c as usePosition, e as useLink, V as VDefaultsProvider, L as LoaderSlot, g as genOverlays, m as makeVariantProps, h as makeRouterProps, i as makePositionProps, j as makeLoaderProps, l as makeElevationProps, n as makeBorderProps } from './ripple-CvOu6p4v.mjs';
import { m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { u as useDimension, V as VIcon, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { u as useDensity, m as makeDensityProps } from './density-DwNrJ-q5.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { shallowRef, watch, withDirectives, createVNode, mergeProps, createElementVNode, normalizeStyle, normalizeClass, Fragment, toDisplayString } from 'vue';

//#region node_modules/vuetify/lib/components/VCard/VCardActions.js
var makeVCardActionsProps = propsFactory({
	...makeComponentProps(),
	...makeTagProps()
}, "VCardActions");
var VCardActions = genericComponent()({
	name: "VCardActions",
	props: makeVCardActionsProps(),
	setup(props, { slots }) {
		provideDefaults({ VBtn: {
			slim: true,
			variant: "text"
		} });
		useRender(() => createVNode(props.tag, {
			"class": normalizeClass(["v-card-actions", props.class]),
			"style": normalizeStyle(props.style)
		}, slots));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VCard/VCardSubtitle.js
var makeVCardSubtitleProps = propsFactory({
	opacity: [Number, String],
	...makeComponentProps(),
	...makeTagProps()
}, "VCardSubtitle");
var VCardSubtitle = genericComponent()({
	name: "VCardSubtitle",
	props: makeVCardSubtitleProps(),
	setup(props, { slots }) {
		useRender(() => createVNode(props.tag, {
			"class": normalizeClass(["v-card-subtitle", props.class]),
			"style": normalizeStyle([{ "--v-card-subtitle-opacity": props.opacity }, props.style])
		}, slots));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VCard/VCardTitle.js
var VCardTitle = createSimpleFunctional("v-card-title");
//#endregion
//#region node_modules/vuetify/lib/components/VCard/VCardItem.js
var makeCardItemProps = propsFactory({
	appendAvatar: String,
	appendIcon: IconValue,
	prependAvatar: String,
	prependIcon: IconValue,
	subtitle: {
		type: [
			String,
			Number,
			Boolean
		],
		default: void 0
	},
	title: {
		type: [
			String,
			Number,
			Boolean
		],
		default: void 0
	},
	...makeComponentProps(),
	...makeDensityProps(),
	...makeTagProps()
}, "VCardItem");
var VCardItem = genericComponent()({
	name: "VCardItem",
	props: makeCardItemProps(),
	setup(props, { slots }) {
		useRender(() => {
			const hasPrependMedia = !!(props.prependAvatar || props.prependIcon);
			const hasPrepend = !!(hasPrependMedia || slots.prepend);
			const hasAppendMedia = !!(props.appendAvatar || props.appendIcon);
			const hasAppend = !!(hasAppendMedia || slots.append);
			const hasTitle = !!(props.title != null || slots.title);
			const hasSubtitle = !!(props.subtitle != null || slots.subtitle);
			return createVNode(props.tag, {
				"class": normalizeClass(["v-card-item", props.class]),
				"style": normalizeStyle(props.style)
			}, { default: () => [
				hasPrepend && createElementVNode("div", {
					"key": "prepend",
					"class": "v-card-item__prepend"
				}, [!slots.prepend ? createElementVNode(Fragment, null, [props.prependAvatar && createVNode(VAvatar, {
					"key": "prepend-avatar",
					"density": props.density,
					"image": props.prependAvatar
				}, null), props.prependIcon && createVNode(VIcon, {
					"key": "prepend-icon",
					"density": props.density,
					"icon": props.prependIcon
				}, null)]) : createVNode(VDefaultsProvider, {
					"key": "prepend-defaults",
					"disabled": !hasPrependMedia,
					"defaults": {
						VAvatar: {
							density: props.density,
							image: props.prependAvatar
						},
						VIcon: {
							density: props.density,
							icon: props.prependIcon
						}
					}
				}, slots.prepend)]),
				createElementVNode("div", { "class": "v-card-item__content" }, [
					hasTitle && createVNode(VCardTitle, { "key": "title" }, { default: () => [slots.title?.() ?? toDisplayString(props.title)] }),
					hasSubtitle && createVNode(VCardSubtitle, { "key": "subtitle" }, { default: () => [slots.subtitle?.() ?? toDisplayString(props.subtitle)] }),
					slots.default?.()
				]),
				hasAppend && createElementVNode("div", {
					"key": "append",
					"class": "v-card-item__append"
				}, [!slots.append ? createElementVNode(Fragment, null, [props.appendIcon && createVNode(VIcon, {
					"key": "append-icon",
					"density": props.density,
					"icon": props.appendIcon
				}, null), props.appendAvatar && createVNode(VAvatar, {
					"key": "append-avatar",
					"density": props.density,
					"image": props.appendAvatar
				}, null)]) : createVNode(VDefaultsProvider, {
					"key": "append-defaults",
					"disabled": !hasAppendMedia,
					"defaults": {
						VAvatar: {
							density: props.density,
							image: props.appendAvatar
						},
						VIcon: {
							density: props.density,
							icon: props.appendIcon
						}
					}
				}, slots.append)])
			] });
		});
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VCard/VCardText.js
var makeVCardTextProps = propsFactory({
	opacity: [Number, String],
	...makeComponentProps(),
	...makeTagProps()
}, "VCardText");
var VCardText = genericComponent()({
	name: "VCardText",
	props: makeVCardTextProps(),
	setup(props, { slots }) {
		useRender(() => createVNode(props.tag, {
			"class": normalizeClass(["v-card-text", props.class]),
			"style": normalizeStyle([{ "--v-card-text-opacity": props.opacity }, props.style])
		}, slots));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VCard/VCard.js
var makeVCardProps = propsFactory({
	appendAvatar: String,
	appendIcon: IconValue,
	disabled: Boolean,
	flat: Boolean,
	hover: Boolean,
	image: String,
	link: {
		type: Boolean,
		default: void 0
	},
	prependAvatar: String,
	prependIcon: IconValue,
	ripple: {
		type: [Boolean, Object],
		default: true
	},
	subtitle: {
		type: [
			String,
			Number,
			Boolean
		],
		default: void 0
	},
	text: {
		type: [
			String,
			Number,
			Boolean
		],
		default: void 0
	},
	title: {
		type: [
			String,
			Number,
			Boolean
		],
		default: void 0
	},
	...makeBorderProps(),
	...makeComponentProps(),
	...makeDensityProps(),
	...makeDimensionProps(),
	...makeElevationProps(),
	...makeLoaderProps(),
	...makeLocationProps(),
	...makePositionProps(),
	...makeRoundedProps(),
	...makeRouterProps(),
	...makeTagProps(),
	...makeThemeProps(),
	...makeVariantProps({ variant: "elevated" })
}, "VCard");
var VCard = genericComponent()({
	name: "VCard",
	directives: { vRipple: Ripple },
	props: makeVCardProps(),
	setup(props, { attrs, slots }) {
		const { themeClasses } = provideTheme(props);
		const { borderClasses } = useBorder(props);
		const { colorClasses, colorStyles, variantClasses } = useVariant(props);
		const { densityClasses } = useDensity(props);
		const { dimensionStyles } = useDimension(props);
		const { elevationClasses } = useElevation(props);
		const { loaderClasses } = useLoader(props);
		const { locationStyles } = useLocation(props);
		const { positionClasses } = usePosition(props);
		const { roundedClasses, roundedStyles } = useRounded(props);
		const link = useLink(props, attrs);
		const loadingColor = shallowRef(void 0);
		watch(() => props.loading, (val, old) => {
			loadingColor.value = !val && isString(old) ? old : isBoolean(val) ? void 0 : val;
		}, { immediate: true });
		useRender(() => {
			const isLink = props.link !== false && link.isLink.value;
			const isClickable = !props.disabled && props.link !== false && (props.link || link.isClickable.value);
			const Tag = isLink ? "a" : props.tag;
			const hasTitle = !!(slots.title || props.title != null);
			const hasSubtitle = !!(slots.subtitle || props.subtitle != null);
			const hasHeader = hasTitle || hasSubtitle;
			const hasAppend = !!(slots.append || props.appendAvatar || props.appendIcon);
			const hasPrepend = !!(slots.prepend || props.prependAvatar || props.prependIcon);
			const hasImage = !!(slots.image || props.image);
			const hasCardItem = hasHeader || hasPrepend || hasAppend;
			const hasText = !!(slots.text || props.text != null);
			return withDirectives(createVNode(Tag, mergeProps(link.linkProps, {
				"class": [
					"v-card",
					{
						"v-card--disabled": props.disabled,
						"v-card--flat": props.flat,
						"v-card--hover": props.hover && !(props.disabled || props.flat),
						"v-card--link": isClickable
					},
					themeClasses.value,
					borderClasses.value,
					colorClasses.value,
					densityClasses.value,
					elevationClasses.value,
					loaderClasses.value,
					positionClasses.value,
					roundedClasses.value,
					variantClasses.value,
					props.class
				],
				"style": [
					colorStyles.value,
					dimensionStyles.value,
					locationStyles.value,
					{ "--v-card-height": convertToUnit(props.height) },
					roundedStyles.value,
					props.style
				],
				"onClick": isClickable && link.navigate.value,
				"tabindex": props.disabled ? -1 : void 0
			}), { default: () => [
				hasImage && createElementVNode("div", {
					"key": "image",
					"class": "v-card__image"
				}, [!slots.image ? createVNode(VImg, {
					"key": "image-img",
					"cover": true,
					"src": props.image
				}, null) : createVNode(VDefaultsProvider, {
					"key": "image-defaults",
					"disabled": !props.image,
					"defaults": { VImg: {
						cover: true,
						src: props.image
					} }
				}, slots.image)]),
				createVNode(LoaderSlot, {
					"name": "v-card",
					"active": !!props.loading,
					"color": loadingColor.value
				}, { default: slots.loader }),
				hasCardItem && createVNode(VCardItem, {
					"key": "item",
					"prependAvatar": props.prependAvatar,
					"prependIcon": props.prependIcon,
					"title": props.title,
					"subtitle": props.subtitle,
					"appendAvatar": props.appendAvatar,
					"appendIcon": props.appendIcon
				}, {
					default: slots.item,
					prepend: slots.prepend,
					title: slots.title,
					subtitle: slots.subtitle,
					append: slots.append
				}),
				hasText && createVNode(VCardText, { "key": "text" }, { default: () => [slots.text?.() ?? props.text] }),
				slots.default?.(),
				slots.actions && createVNode(VCardActions, null, { default: slots.actions }),
				genOverlays(isClickable, "v-card")
			] }), [[Ripple, isClickable && props.ripple]]);
		});
		return {};
	}
});

export { VCard as V, VCardText as a, VCardTitle as b, VCardActions as c };
//# sourceMappingURL=VCard-DcnrgeKe.mjs.map
