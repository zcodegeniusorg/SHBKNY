import { g as genericComponent, z as provideDefaults, i as isString, f as useRender, p as propsFactory, I as IconValue, k as makeComponentProps, a8 as pick } from '../virtual/entry.mjs';
import { a as useRounded, m as makeRoundedProps } from './intersect-CAzPcS77.mjs';
import { V as VDefaultsProvider, e as useLink, h as makeRouterProps } from './ripple-CvOu6p4v.mjs';
import { c as useBackgroundColor, a as useTextColor, m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { V as VIcon, u as useDimension, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { u as useDensity, m as makeDensityProps } from './density-DwNrJ-q5.mjs';
import { toRef, computed, createVNode, normalizeStyle, normalizeClass, createElementVNode, Fragment, mergeProps } from 'vue';

//#region node_modules/vuetify/lib/components/VBreadcrumbs/VBreadcrumbsDivider.js
var makeVBreadcrumbsDividerProps = propsFactory({
	divider: [Number, String],
	...makeComponentProps()
}, "VBreadcrumbsDivider");
var VBreadcrumbsDivider = genericComponent()({
	name: "VBreadcrumbsDivider",
	props: makeVBreadcrumbsDividerProps(),
	setup(props, { slots }) {
		useRender(() => createElementVNode("li", {
			"aria-hidden": "true",
			"class": normalizeClass(["v-breadcrumbs-divider", props.class]),
			"style": normalizeStyle(props.style)
		}, [slots?.default?.() ?? props.divider]));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VBreadcrumbs/VBreadcrumbsItem.js
var makeVBreadcrumbsItemProps = propsFactory({
	active: Boolean,
	activeClass: String,
	activeColor: String,
	color: String,
	disabled: Boolean,
	title: String,
	...makeComponentProps(),
	...pick(makeDimensionProps(), ["width", "maxWidth"]),
	...makeRouterProps(),
	...makeTagProps({ tag: "li" })
}, "VBreadcrumbsItem");
var VBreadcrumbsItem = genericComponent()({
	name: "VBreadcrumbsItem",
	props: makeVBreadcrumbsItemProps(),
	setup(props, { slots, attrs }) {
		const link = useLink(props, attrs);
		const isActive = computed(() => props.active || link.isActive?.value);
		const { dimensionStyles } = useDimension(props);
		const { textColorClasses, textColorStyles } = useTextColor(() => isActive.value ? props.activeColor : props.color);
		useRender(() => {
			return createVNode(props.tag, {
				"class": normalizeClass([
					"v-breadcrumbs-item",
					{
						"v-breadcrumbs-item--active": isActive.value,
						"v-breadcrumbs-item--disabled": props.disabled,
						[`${props.activeClass}`]: isActive.value && props.activeClass
					},
					textColorClasses.value,
					props.class
				]),
				"style": normalizeStyle([
					textColorStyles.value,
					dimensionStyles.value,
					props.style
				]),
				"aria-current": isActive.value ? "page" : void 0
			}, { default: () => [!link.isLink.value ? slots.default?.() ?? props.title : createElementVNode("a", mergeProps({
				"class": "v-breadcrumbs-item--link",
				"onClick": link.navigate.value
			}, link.linkProps), [slots.default?.() ?? props.title])] });
		});
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VBreadcrumbs/VBreadcrumbs.js
var makeVBreadcrumbsProps = propsFactory({
	activeClass: String,
	activeColor: String,
	bgColor: String,
	color: String,
	disabled: Boolean,
	divider: {
		type: String,
		default: "/"
	},
	icon: IconValue,
	items: {
		type: Array,
		default: () => []
	},
	...makeComponentProps(),
	...makeDensityProps(),
	...makeRoundedProps(),
	...makeTagProps({ tag: "ul" })
}, "VBreadcrumbs");
var VBreadcrumbs = genericComponent()({
	name: "VBreadcrumbs",
	props: makeVBreadcrumbsProps(),
	setup(props, { slots }) {
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.bgColor);
		const { densityClasses } = useDensity(props);
		const { roundedClasses, roundedStyles } = useRounded(props);
		provideDefaults({
			VBreadcrumbsDivider: { divider: toRef(() => props.divider) },
			VBreadcrumbsItem: {
				activeClass: toRef(() => props.activeClass),
				activeColor: toRef(() => props.activeColor),
				color: toRef(() => props.color),
				disabled: toRef(() => props.disabled)
			}
		});
		const items = computed(() => props.items.map((item) => {
			return isString(item) ? {
				item: { title: item },
				raw: item
			} : {
				item,
				raw: item
			};
		}));
		useRender(() => {
			const hasPrepend = !!(slots.prepend || props.icon);
			return createVNode(props.tag, {
				"class": normalizeClass([
					"v-breadcrumbs",
					backgroundColorClasses.value,
					densityClasses.value,
					roundedClasses.value,
					props.class
				]),
				"style": normalizeStyle([
					backgroundColorStyles.value,
					roundedStyles.value,
					props.style
				])
			}, { default: () => [
				hasPrepend && createElementVNode("li", {
					"key": "prepend",
					"class": "v-breadcrumbs__prepend"
				}, [!slots.prepend ? createVNode(VIcon, {
					"key": "prepend-icon",
					"start": true,
					"icon": props.icon
				}, null) : createVNode(VDefaultsProvider, {
					"key": "prepend-defaults",
					"disabled": !props.icon,
					"defaults": { VIcon: {
						icon: props.icon,
						start: true
					} }
				}, slots.prepend)]),
				items.value.map(({ item, raw }, index, array) => createElementVNode(Fragment, null, [slots.item?.({
					item,
					index
				}) ?? createVNode(VBreadcrumbsItem, mergeProps({
					"key": index,
					"disabled": index >= array.length - 1
				}, isString(item) ? { title: item } : item), { default: slots.title ? () => slots.title?.({
					item,
					index
				}) : void 0 }), index < array.length - 1 && createVNode(VBreadcrumbsDivider, null, { default: slots.divider ? () => slots.divider?.({
					item: raw,
					index
				}) : void 0 })])),
				slots.default?.()
			] });
		});
		return {};
	}
});

export { VBreadcrumbs as V, VBreadcrumbsItem as a };
//# sourceMappingURL=VBreadcrumbs-CNHpV8Q-.mjs.map
