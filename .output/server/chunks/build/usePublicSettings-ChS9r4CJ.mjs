import { a as api } from './http-CY3k4che.mjs';
import { ref } from 'vue';
import { defineStore } from 'pinia';

//#region app/stores/public-settings.ts
/**
* مخزن الإعدادات العامة المعروضة للعملاء (من `GET /api/v1/settings`).
*
* يُجلب مرة واحدة لكل جلسة: الخادم يخزّن الـsettings بذاكرة مع تاگات
* `settings`، والفرنت يمنع تكرار الطلب داخل نفس الجلسة (نقطة 5 من خطة
* إزالة الداتا الثابتة).
*/
var usePublicSettingsStore = defineStore("public-settings", () => {
	const settings = ref({});
	const loading = ref(false);
	const loaded = ref(false);
	const error = ref("");
	/**
	* يعيد قيمة المفتاح كسلسلة — قيمة غائبة أو `null` ترجع `null`.
	* القيم غير النصية (أعداد/أصناف) تُمثَّل بنصّها كما جاءت من الـAPI.
	*/
	function str(key) {
		const value = settings.value[key];
		if (value === null || value === void 0) return null;
		return typeof value === "string" ? value : String(value);
	}
	async function fetchSettings() {
		if (loaded.value || loading.value) return;
		loading.value = true;
		error.value = "";
		try {
			const res = await api("/api/v1/settings");
			const next = {};
			for (const item of res.data ?? []) next[item.key] = item.value;
			settings.value = next;
			loaded.value = true;
		} catch (err) {
			error.value = err.message;
		} finally {
			loading.value = false;
		}
	}
	return {
		settings,
		loading,
		loaded,
		error,
		str,
		fetchSettings
	};
});
//#endregion
//#region app/composables/usePublicSettings.ts
/**
* الواجهة العامة للإعدادات المسموح بعرضها للعملاء.
*
* `fetchPublicSettings()` يحمي من تكرار الطلب داخل نفس المخزن (نفس
* الطلب/الجلسة): بعد اكتمال الجلب الأول ترجع الفحص من الذاكرة مباشرة.
* `str(key)` يقرأ قيمة مفتاح كسلسلة (`null` إن لم تكن محفوظة) حتى
* تُبنى الـfallbacks من غير فحص إضافي.
*
* مثال:
*   const site = usePublicSettings()
*   await site.fetchPublicSettings()
*   const logo = site.str('site.logo_url') ?? '/images/logo-sk.png'
*/
function usePublicSettings() {
	const store = usePublicSettingsStore();
	const fetchPublicSettings = () => store.fetchSettings();
	return {
		store,
		settings: store.settings,
		loading: store.loading,
		loaded: store.loaded,
		error: store.error,
		str: store.str,
		fetchPublicSettings
	};
}

export { usePublicSettings as u };
//# sourceMappingURL=usePublicSettings-ChS9r4CJ.mjs.map
