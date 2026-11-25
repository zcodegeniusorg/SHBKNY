import { g as genericComponent, x as provideTheme, f as useRender, F as pickWithRest, j as convertToUnit, p as propsFactory, m as makeThemeProps, k as makeComponentProps, y as isBoolean } from '../virtual/entry.mjs';
import { m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { u as useDensity, m as makeDensityProps } from './density-DwNrJ-q5.mjs';
import { computed, createVNode, mergeProps, createElementVNode, normalizeProps, guardReactiveProps } from 'vue';

//#region node_modules/vuetify/lib/components/VTable/VTable.js
var makeVTableProps = propsFactory({
	gridlines: {
		type: [Boolean, String],
		default: "horizontal",
		validator: (v) => isBoolean(v) || [
			"horizontal",
			"vertical",
			"all"
		].includes(v)
	},
	fixedHeader: Boolean,
	fixedFooter: Boolean,
	height: [Number, String],
	hover: Boolean,
	striped: {
		type: String,
		default: null,
		validator: (v) => ["even", "odd"].includes(v)
	},
	...makeComponentProps(),
	...makeDensityProps(),
	...makeTagProps(),
	...makeThemeProps()
}, "VTable");
var VTable = genericComponent()({
	name: "VTable",
	inheritAttrs: false,
	props: makeVTableProps(),
	setup(props, { attrs, slots, emit }) {
		const { themeClasses } = provideTheme(props);
		const { densityClasses } = useDensity(props);
		const gridlinesVariant = computed(() => {
			if (props.gridlines === false) return "none";
			if (props.gridlines === true) return "all";
			return props.gridlines;
		});
		useRender(() => {
			const [tableAttrs, rootAttrs] = pickWithRest(attrs, [/^aria-label/]);
			return createVNode(props.tag, mergeProps(rootAttrs, {
				"class": [
					"v-table",
					`v-table--gridlines-${gridlinesVariant.value}`,
					{
						"v-table--fixed-height": !!props.height,
						"v-table--fixed-header": props.fixedHeader,
						"v-table--fixed-footer": props.fixedFooter,
						"v-table--has-top": !!slots.top,
						"v-table--has-bottom": !!slots.bottom,
						"v-table--hover": props.hover,
						"v-table--striped-even": props.striped === "even",
						"v-table--striped-odd": props.striped === "odd"
					},
					themeClasses.value,
					densityClasses.value,
					props.class
				],
				"style": props.style
			}), { default: () => [
				slots.top?.(),
				slots.default ? createElementVNode("div", {
					"class": "v-table__wrapper",
					"style": { height: convertToUnit(props.height) }
				}, [createElementVNode("table", normalizeProps(guardReactiveProps(tableAttrs)), [slots.caption?.(), slots.default()])]) : slots.wrapper?.(),
				slots.bottom?.()
			] });
		});
		return {};
	}
});

export { VTable as V };
//# sourceMappingURL=VTable-DPhQMLUx.mjs.map
