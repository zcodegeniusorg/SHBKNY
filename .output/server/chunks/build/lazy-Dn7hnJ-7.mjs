import { p as propsFactory } from '../virtual/entry.mjs';
import { shallowRef, toRef, watch } from 'vue';

//#region node_modules/vuetify/lib/composables/lazy.js
var makeLazyProps = propsFactory({ eager: Boolean }, "lazy");
function useLazy(props, active) {
	const isBooted = shallowRef(false);
	const hasContent = toRef(() => isBooted.value || props.eager || active.value);
	watch(active, () => isBooted.value = true);
	function onAfterLeave() {
		if (!props.eager) isBooted.value = false;
	}
	return {
		isBooted,
		hasContent,
		onAfterLeave
	};
}

export { makeLazyProps as m, useLazy as u };
//# sourceMappingURL=lazy-Dn7hnJ-7.mjs.map
