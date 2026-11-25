import { g as genericComponent, x as provideTheme, z as provideDefaults, f as useRender, j as convertToUnit, p as propsFactory, k as makeComponentProps, m as makeThemeProps, a8 as pick, I as IconValue } from '../virtual/entry.mjs';
import { a as useRounded, m as makeRoundedProps } from './intersect-CAzPcS77.mjs';
import { p as useGroup, d as useGroupItem, a as useElevation, V as VDefaultsProvider, R as Ripple, o as makeGroupProps, k as makeGroupItemProps, l as makeElevationProps } from './ripple-CvOu6p4v.mjs';
import { c as useBackgroundColor, m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { u as useDimension, V as VIcon, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { d as VExpandTransition } from './transitions-B-gL5Oud.mjs';
import { u as useLazy, m as makeLazyProps } from './lazy-Dn7hnJ-7.mjs';
import { toRef, createVNode, normalizeStyle, normalizeClass, computed, provide, createElementVNode, inject, withDirectives, vShow } from 'vue';

//#region node_modules/vuetify/lib/components/VExpansionPanel/shared.js
var VExpansionPanelSymbol = Symbol.for("vuetify:v-expansion-panel");
//#endregion
//#region node_modules/vuetify/lib/components/VExpansionPanel/VExpansionPanelText.js
var makeVExpansionPanelTextProps = propsFactory({
	...makeComponentProps(),
	...makeLazyProps()
}, "VExpansionPanelText");
var VExpansionPanelText = genericComponent()({
	name: "VExpansionPanelText",
	props: makeVExpansionPanelTextProps(),
	setup(props, { slots }) {
		const expansionPanel = inject(VExpansionPanelSymbol);
		if (!expansionPanel) throw new Error("[Vuetify] v-expansion-panel-text needs to be placed inside v-expansion-panel");
		const { hasContent, onAfterLeave } = useLazy(props, expansionPanel.isSelected);
		useRender(() => createVNode(VExpandTransition, { "onAfterLeave": onAfterLeave }, { default: () => [withDirectives(createElementVNode("div", {
			"class": normalizeClass(["v-expansion-panel-text", props.class]),
			"style": normalizeStyle(props.style)
		}, [slots.default && hasContent.value && createElementVNode("div", { "class": "v-expansion-panel-text__wrapper" }, [slots.default?.()])]), [[vShow, expansionPanel.isSelected.value]])] }));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VExpansionPanel/VExpansionPanelTitle.js
var makeVExpansionPanelTitleProps = propsFactory({
	color: String,
	expandIcon: {
		type: IconValue,
		default: "$expand"
	},
	collapseIcon: {
		type: IconValue,
		default: "$collapse"
	},
	hideActions: Boolean,
	focusable: Boolean,
	static: Boolean,
	ripple: {
		type: [Boolean, Object],
		default: false
	},
	readonly: Boolean,
	hover: {
		type: Boolean,
		default: true
	},
	...makeComponentProps(),
	...makeDimensionProps()
}, "VExpansionPanelTitle");
var VExpansionPanelTitle = genericComponent()({
	name: "VExpansionPanelTitle",
	directives: { vRipple: Ripple },
	props: makeVExpansionPanelTitleProps(),
	setup(props, { slots }) {
		const expansionPanel = inject(VExpansionPanelSymbol);
		if (!expansionPanel) throw new Error("[Vuetify] v-expansion-panel-title needs to be placed inside v-expansion-panel");
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.color);
		const { dimensionStyles } = useDimension(props);
		const slotProps = computed(() => ({
			collapseIcon: props.collapseIcon,
			disabled: expansionPanel.disabled.value,
			expanded: expansionPanel.isSelected.value,
			expandIcon: props.expandIcon,
			readonly: props.readonly
		}));
		const icon = toRef(() => expansionPanel.isSelected.value ? props.collapseIcon : props.expandIcon);
		useRender(() => withDirectives(createElementVNode("button", {
			"class": normalizeClass([
				"v-expansion-panel-title",
				{
					"v-expansion-panel-title--active": expansionPanel.isSelected.value,
					"v-expansion-panel-title--focusable": props.focusable,
					"v-expansion-panel-title--static": props.static,
					"v-expansion-panel-title--hover": props.hover
				},
				backgroundColorClasses.value,
				props.class
			]),
			"style": normalizeStyle([
				backgroundColorStyles.value,
				dimensionStyles.value,
				props.style
			]),
			"type": "button",
			"tabindex": expansionPanel.disabled.value ? -1 : void 0,
			"disabled": expansionPanel.disabled.value,
			"aria-expanded": expansionPanel.isSelected.value,
			"onClick": !props.readonly ? expansionPanel.toggle : void 0
		}, [
			createElementVNode("span", { "class": "v-expansion-panel-title__overlay" }, null),
			slots.default?.(slotProps.value),
			!props.hideActions && createVNode(VDefaultsProvider, { "defaults": { VIcon: { icon: icon.value } } }, { default: () => [createElementVNode("span", { "class": "v-expansion-panel-title__icon" }, [slots.actions?.(slotProps.value) ?? createVNode(VIcon, null, null)])] })
		]), [[Ripple, props.ripple]]));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VExpansionPanel/VExpansionPanel.js
var makeVExpansionPanelProps = propsFactory({
	title: String,
	text: String,
	bgColor: String,
	...makeElevationProps(),
	...makeGroupItemProps(),
	...makeRoundedProps(),
	...makeTagProps(),
	...makeVExpansionPanelTitleProps(),
	...makeVExpansionPanelTextProps()
}, "VExpansionPanel");
var VExpansionPanel = genericComponent()({
	name: "VExpansionPanel",
	props: makeVExpansionPanelProps(),
	emits: { "group:selected": (val) => true },
	setup(props, { slots }) {
		const groupItem = useGroupItem(props, VExpansionPanelSymbol);
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.bgColor);
		const { elevationClasses } = useElevation(props);
		const { roundedClasses, roundedStyles } = useRounded(props);
		const isDisabled = toRef(() => groupItem?.disabled.value || props.disabled);
		const selectedIndices = computed(() => groupItem.group.items.value.reduce((arr, item, index) => {
			if (groupItem.group.selected.value.includes(item.id)) arr.push(index);
			return arr;
		}, []));
		const isBeforeSelected = computed(() => {
			const index = groupItem.group.items.value.findIndex((item) => item.id === groupItem.id);
			return !groupItem.isSelected.value && selectedIndices.value.some((selectedIndex) => selectedIndex - index === 1);
		});
		const isAfterSelected = computed(() => {
			const index = groupItem.group.items.value.findIndex((item) => item.id === groupItem.id);
			return !groupItem.isSelected.value && selectedIndices.value.some((selectedIndex) => selectedIndex - index === -1);
		});
		provide(VExpansionPanelSymbol, groupItem);
		useRender(() => {
			const hasText = !!(slots.text || props.text);
			const hasTitle = !!(slots.title || props.title);
			const expansionPanelTitleProps = VExpansionPanelTitle.filterProps(props);
			const expansionPanelTextProps = VExpansionPanelText.filterProps(props);
			return createVNode(props.tag, {
				"class": normalizeClass([
					"v-expansion-panel",
					{
						"v-expansion-panel--active": groupItem.isSelected.value,
						"v-expansion-panel--before-active": isBeforeSelected.value,
						"v-expansion-panel--after-active": isAfterSelected.value,
						"v-expansion-panel--disabled": isDisabled.value
					},
					roundedClasses.value,
					backgroundColorClasses.value,
					props.class
				]),
				"style": normalizeStyle([
					backgroundColorStyles.value,
					roundedStyles.value,
					props.style
				])
			}, { default: () => [createElementVNode("div", { "class": normalizeClass(["v-expansion-panel__shadow", ...elevationClasses.value]) }, null), createVNode(VDefaultsProvider, { "defaults": {
				VExpansionPanelTitle: { ...expansionPanelTitleProps },
				VExpansionPanelText: { ...expansionPanelTextProps }
			} }, { default: () => [
				hasTitle && createVNode(VExpansionPanelTitle, { "key": "title" }, { default: () => [slots.title ? slots.title() : props.title] }),
				hasText && createVNode(VExpansionPanelText, { "key": "text" }, { default: () => [slots.text ? slots.text() : props.text] }),
				slots.default?.()
			] })] });
		});
		return { groupItem };
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VExpansionPanel/VExpansionPanels.js
var allowedVariants = [
	"default",
	"accordion",
	"inset",
	"popout"
];
var makeVExpansionPanelsProps = propsFactory({
	flat: Boolean,
	gap: [String, Number],
	noDivider: Boolean,
	rounded: [
		Boolean,
		Number,
		String,
		Array
	],
	...makeGroupProps(),
	...pick(makeVExpansionPanelProps(), [
		"bgColor",
		"collapseIcon",
		"color",
		"eager",
		"elevation",
		"expandIcon",
		"focusable",
		"hideActions",
		"hover",
		"readonly",
		"ripple",
		"static",
		"tile"
	]),
	...makeThemeProps(),
	...makeComponentProps(),
	...makeTagProps(),
	variant: {
		type: String,
		default: "default",
		validator: (v) => allowedVariants.includes(v)
	}
}, "VExpansionPanels");
var VExpansionPanels = genericComponent()({
	name: "VExpansionPanels",
	props: makeVExpansionPanelsProps(),
	emits: { "update:modelValue": (val) => true },
	setup(props, { slots }) {
		const { next, prev } = useGroup(props, VExpansionPanelSymbol);
		const { themeClasses } = provideTheme(props);
		const outerRounded = toRef(() => Array.isArray(props.rounded) ? props.rounded[0] : props.rounded);
		const innerRounded = toRef(() => Array.isArray(props.rounded) ? props.rounded[1] : void 0);
		const { roundedClasses, roundedStyles } = useRounded(outerRounded);
		const variantClass = toRef(() => props.variant && `v-expansion-panels--variant-${props.variant}`);
		provideDefaults({ VExpansionPanel: {
			bgColor: toRef(() => props.bgColor),
			collapseIcon: toRef(() => props.collapseIcon),
			color: toRef(() => props.color),
			eager: toRef(() => props.eager),
			elevation: toRef(() => props.elevation),
			expandIcon: toRef(() => props.expandIcon),
			focusable: toRef(() => props.focusable),
			hideActions: toRef(() => props.hideActions),
			hover: toRef(() => props.hover),
			readonly: toRef(() => props.readonly),
			ripple: toRef(() => props.ripple),
			static: toRef(() => props.static)
		} });
		useRender(() => createVNode(props.tag, {
			"class": normalizeClass([
				"v-expansion-panels",
				{
					"v-expansion-panels--flat": props.flat,
					"v-expansion-panels--tile": props.tile,
					"v-expansion-panels--no-divider": props.noDivider || !!props.gap
				},
				themeClasses.value,
				roundedClasses.value,
				variantClass.value,
				props.class
			]),
			"style": normalizeStyle([
				roundedStyles.value,
				{
					"--v-expansion-panels-inner-radius": convertToUnit(innerRounded.value),
					gap: props.gap ? convertToUnit(props.gap) : void 0
				},
				props.style
			])
		}, { default: () => [slots.default?.({
			prev,
			next
		})] }));
		return {
			next,
			prev
		};
	}
});

export { VExpansionPanels as V, VExpansionPanel as a, VExpansionPanelTitle as b, VExpansionPanelText as c };
//# sourceMappingURL=VExpansionPanels-CbuBNDUx.mjs.map
