import { g as genericComponent, x as provideTheme, H as isObject, i as isString, f as useRender, p as propsFactory, I as IconValue, m as makeThemeProps, k as makeComponentProps } from '../virtual/entry.mjs';
import { a as useRounded, m as makeRoundedProps } from './intersect-CAzPcS77.mjs';
import { u as useBorder, f as useVariant, V as VDefaultsProvider, g as genOverlays, m as makeVariantProps, n as makeBorderProps } from './ripple-CvOu6p4v.mjs';
import { u as useSize, m as makeTagProps, b as makeSizeProps } from './tag-1e3wh9iN.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { u as useDensity, m as makeDensityProps } from './density-DwNrJ-q5.mjs';
import { V as VImg, a as VBadge } from './VBadge-D78xtx_J.mjs';
import { computed, createVNode, normalizeStyle, normalizeClass } from 'vue';

//#region node_modules/vuetify/lib/components/VAvatar/VAvatar.js
var makeVAvatarProps = propsFactory({
	badge: {
		type: [Boolean, Object],
		default: false
	},
	start: Boolean,
	end: Boolean,
	icon: IconValue,
	image: String,
	text: String,
	...makeBorderProps(),
	...makeComponentProps(),
	...makeDensityProps(),
	...makeRoundedProps(),
	...makeSizeProps(),
	...makeTagProps(),
	...makeThemeProps(),
	...makeVariantProps({ variant: "flat" })
}, "VAvatar");
var VAvatar = genericComponent()({
	name: "VAvatar",
	props: makeVAvatarProps(),
	setup(props, { slots }) {
		const { themeClasses } = provideTheme(props);
		const { borderClasses } = useBorder(props);
		const { colorClasses, colorStyles, variantClasses } = useVariant(props);
		const { densityClasses } = useDensity(props);
		const { roundedClasses, roundedStyles } = useRounded(props);
		const { sizeClasses, sizeStyles } = useSize(props);
		const badgeDotSize = computed(() => {
			switch (props.size) {
				case "x-small": return 8;
				case "small": return 10;
				case "large": return 14;
				case "x-large": return 16;
				default: return 12;
			}
		});
		const badgeOffset = computed(() => {
			const { floating } = isObject(props.badge) ? props.badge : {};
			return (floating ? badgeDotSize.value / 2 : 0) - 1.5;
		});
		const badgeProps = computed(() => {
			return {
				bordered: true,
				dot: !slots.badge,
				dotSize: badgeDotSize.value,
				offsetX: badgeOffset.value,
				offsetY: badgeOffset.value,
				color: isString(props.badge) ? props.badge : "primary",
				...isObject(props.badge) ? props.badge : {}
			};
		});
		useRender(() => {
			const avatar = createVNode(props.tag, {
				"class": normalizeClass([
					"v-avatar",
					{
						"v-avatar--start": props.start,
						"v-avatar--end": props.end
					},
					themeClasses.value,
					borderClasses.value,
					colorClasses.value,
					densityClasses.value,
					roundedClasses.value,
					sizeClasses.value,
					variantClasses.value,
					props.class
				]),
				"style": normalizeStyle([
					colorStyles.value,
					sizeStyles.value,
					roundedStyles.value,
					props.style
				])
			}, { default: () => [!slots.default ? props.image ? createVNode(VImg, {
				"key": "image",
				"src": props.image,
				"alt": "",
				"cover": true
			}, null) : props.icon ? createVNode(VIcon, {
				"key": "icon",
				"icon": props.icon
			}, null) : props.text : createVNode(VDefaultsProvider, {
				"key": "content-defaults",
				"defaults": {
					VImg: {
						cover: true,
						src: props.image
					},
					VIcon: { icon: props.icon }
				}
			}, { default: () => [slots.default()] }), genOverlays(false, "v-avatar")] });
			return props.badge ? createVNode(VBadge, badgeProps.value, {
				default: () => avatar,
				badge: slots.badge
			}) : avatar;
		});
		return {};
	}
});

export { VAvatar as V };
//# sourceMappingURL=VAvatar-BATixjWT.mjs.map
