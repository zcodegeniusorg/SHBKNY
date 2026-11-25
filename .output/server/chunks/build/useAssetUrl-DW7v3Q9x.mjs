import { A as useRuntimeConfig } from '../virtual/entry.mjs';
import { a as absoluteAsset } from './seo-BCZKG3QB.mjs';

//#region app/composables/useAssetUrl.ts
/** يولّد راِبطًا يحوّل مسار asset نسبي (يخدمه الـ API) إلى URL مطلق. */
function useAssetUrl() {
	const apiBase = useRuntimeConfig().public.apiBase;
	return (path) => absoluteAsset(path, apiBase);
}

export { useAssetUrl as u };
//# sourceMappingURL=useAssetUrl-DW7v3Q9x.mjs.map
