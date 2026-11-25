import { g as genericComponent, S as useRtl, f as useRender, p as propsFactory, k as makeComponentProps } from '../virtual/entry.mjs';
import { m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { u as useDimension, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { createVNode, normalizeStyle, normalizeClass } from 'vue';

//#region node_modules/vuetify/lib/components/VGrid/VContainer.js
var makeVContainerProps = propsFactory({
	fluid: {
		type: Boolean,
		default: false
	},
	...makeComponentProps(),
	...makeDimensionProps(),
	...makeTagProps()
}, "VContainer");
var VContainer = genericComponent()({
	name: "VContainer",
	props: makeVContainerProps(),
	setup(props, { slots }) {
		const { rtlClasses } = useRtl();
		const { dimensionStyles } = useDimension(props);
		useRender(() => createVNode(props.tag, {
			"class": normalizeClass([
				"v-container",
				{ "v-container--fluid": props.fluid },
				rtlClasses.value,
				props.class
			]),
			"style": normalizeStyle([dimensionStyles.value, props.style])
		}, slots));
		return {};
	}
});

export { VContainer as V };
//# sourceMappingURL=VContainer-CY_RKhVu.mjs.map
