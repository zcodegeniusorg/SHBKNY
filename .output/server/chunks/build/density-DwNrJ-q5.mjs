import { o as getCurrentInstanceName, p as propsFactory } from '../virtual/entry.mjs';
import { toRef } from 'vue';

//#region node_modules/vuetify/lib/composables/density.js
var allowedDensities = [
	null,
	"default",
	"comfortable",
	"compact"
];
var makeDensityProps = propsFactory({ density: {
	type: String,
	default: "default",
	validator: (v) => allowedDensities.includes(v)
} }, "density");
function useDensity(props, name = getCurrentInstanceName()) {
	return { densityClasses: toRef(() => {
		return `${name}--density-${props.density}`;
	}) };
}

export { makeDensityProps as m, useDensity as u };
//# sourceMappingURL=density-DwNrJ-q5.mjs.map
