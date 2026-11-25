import { H as isObject, p as propsFactory } from '../virtual/entry.mjs';
import { shallowRef, ref, toRef } from 'vue';

//#region node_modules/vuetify/lib/composables/intersectionObserver.js
function useIntersectionObserver(callback, options) {
	return {
		intersectionRef: ref(),
		isIntersecting: shallowRef(false)
	};
}
//#endregion
//#region node_modules/vuetify/lib/composables/reveal.js
var makeRevealProps = propsFactory({ reveal: {
	type: [Boolean, Object],
	default: false
} }, "reveal");
function useReveal(props) {
	const defaultDuration = 900;
	return {
		duration: toRef(() => isObject(props.reveal) ? Math.max(0, Number(props.reveal.duration ?? defaultDuration)) : defaultDuration),
		state: shallowRef(props.reveal ? "initial" : "disabled")
	};
}

export { useReveal as a, makeRevealProps as m, useIntersectionObserver as u };
//# sourceMappingURL=reveal-CFjm-CMq.mjs.map
