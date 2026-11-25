import { shallowRef, readonly, toRef } from 'vue';

//#region node_modules/vuetify/lib/composables/ssrBoot.js
function useSsrBoot() {
	const isBooted = shallowRef(false);
	return {
		ssrBootStyles: toRef(() => !isBooted.value ? { transition: "none !important" } : void 0),
		isBooted: readonly(isBooted)
	};
}

export { useSsrBoot as u };
//# sourceMappingURL=ssrBoot-D5Sn8-vF.mjs.map
