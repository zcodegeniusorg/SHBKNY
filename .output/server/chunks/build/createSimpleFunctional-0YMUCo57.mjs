import { g as genericComponent, k as makeComponentProps } from '../virtual/entry.mjs';
import { h, capitalize, camelize } from 'vue';

//#region node_modules/vuetify/lib/util/createSimpleFunctional.js
function createSimpleFunctional(klass, tag = "div", name) {
	return genericComponent()({
		name: name ?? capitalize(camelize(klass.replace(/__/g, "-"))),
		props: {
			tag: {
				type: String,
				default: tag
			},
			...makeComponentProps()
		},
		setup(props, { slots }) {
			return () => {
				return h(props.tag, {
					class: [klass, props.class],
					style: props.style
				}, slots.default?.());
			};
		}
	});
}

export { createSimpleFunctional as c };
//# sourceMappingURL=createSimpleFunctional-0YMUCo57.mjs.map
