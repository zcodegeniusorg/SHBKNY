import { g as genericComponent, aC as useLayout, f as useRender, p as propsFactory, k as makeComponentProps } from '../virtual/entry.mjs';
import { m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { u as useDimension, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { u as useSsrBoot } from './ssrBoot-D5Sn8-vF.mjs';
import { createVNode, normalizeStyle, normalizeClass, createElementVNode } from 'vue';

//#region node_modules/vuetify/lib/components/VMain/VMain.js
var makeVMainProps = propsFactory({
	scrollable: Boolean,
	...makeComponentProps(),
	...makeDimensionProps(),
	...makeTagProps({ tag: "main" })
}, "VMain");
var VMain = genericComponent()({
	name: "VMain",
	props: makeVMainProps(),
	setup(props, { slots }) {
		const { dimensionStyles } = useDimension(props);
		const { mainStyles } = useLayout();
		const { ssrBootStyles } = useSsrBoot();
		useRender(() => createVNode(props.tag, {
			"class": normalizeClass([
				"v-main",
				{ "v-main--scrollable": props.scrollable },
				props.class
			]),
			"style": normalizeStyle([
				mainStyles.value,
				ssrBootStyles.value,
				dimensionStyles.value,
				props.style
			])
		}, { default: () => [props.scrollable ? createElementVNode("div", { "class": "v-main__scroller" }, [slots.default?.()]) : slots.default?.()] }));
		return {};
	}
});

export { VMain as V };
//# sourceMappingURL=VMain-CZ5sLIA_.mjs.map
