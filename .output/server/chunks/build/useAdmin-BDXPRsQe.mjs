import { m as mapFetchError, a as api } from './http-CY3k4che.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { i as isAdminRole, c as can } from './admin-access-DCHDyI_R.mjs';
import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

//#region app/stores/admin.ts
var useAdminStore = defineStore("admin", () => {
	const auth = useAuthStore();
	const authHeaders = () => ({ Authorization: `Bearer ${auth.token}` });
	const summary = ref(null);
	const summaryLoading = ref(false);
	const summaryError = ref("");
	const settings = ref([]);
	const settingsLoading = ref(false);
	const settingsError = ref("");
	const settingsSaving = ref(false);
	const flags = ref([]);
	const flagsLoading = ref(false);
	const flagsError = ref("");
	const flagsSaving = ref(false);
	const legalPages = ref([]);
	const legalPagesLoading = ref(false);
	const legalPagesError = ref("");
	const legalPagesSaving = ref(false);
	const auditLogs = ref([]);
	const auditMeta = ref(null);
	const auditLoading = ref(false);
	const auditError = ref("");
	const auditFilters = ref({});
	const branding = ref(null);
	const brandingLoading = ref(false);
	const brandingError = ref("");
	async function fetchSummary() {
		summaryLoading.value = true;
		summaryError.value = "";
		try {
			const res = await api("/api/v1/admin/dashboard/summary", { headers: authHeaders() });
			summary.value = res.data;
			return res.data;
		} catch (error) {
			summaryError.value = error.message;
			throw error;
		} finally {
			summaryLoading.value = false;
		}
	}
	async function fetchSettings() {
		settingsLoading.value = true;
		settingsError.value = "";
		try {
			const res = await api("/api/v1/admin/settings?per_page=100", { headers: authHeaders() });
			settings.value = res.data;
			return res.data;
		} catch (error) {
			settingsError.value = error.message;
			throw error;
		} finally {
			settingsLoading.value = false;
		}
	}
	async function saveSettings(items) {
		settingsSaving.value = true;
		try {
			const res = await api("/api/v1/admin/settings", {
				method: "PUT",
				headers: authHeaders(),
				body: { settings: items }
			});
			await fetchSettings();
			return res.meta;
		} finally {
			settingsSaving.value = false;
		}
	}
	async function fetchFlags() {
		flagsLoading.value = true;
		flagsError.value = "";
		try {
			const res = await api("/api/v1/admin/feature-flags?per_page=100", { headers: authHeaders() });
			flags.value = res.data;
			return res.data;
		} catch (error) {
			flagsError.value = error.message;
			throw error;
		} finally {
			flagsLoading.value = false;
		}
	}
	async function saveFlags(items) {
		flagsSaving.value = true;
		try {
			const res = await api("/api/v1/admin/feature-flags", {
				method: "PUT",
				headers: authHeaders(),
				body: { feature_flags: items }
			});
			await fetchFlags();
			return res.meta;
		} finally {
			flagsSaving.value = false;
		}
	}
	async function fetchLegalPages() {
		legalPagesLoading.value = true;
		legalPagesError.value = "";
		try {
			const res = await api("/api/v1/admin/legal-pages?per_page=100", { headers: authHeaders() });
			legalPages.value = res.data;
			return res.data;
		} catch (error) {
			legalPagesError.value = error.message;
			throw error;
		} finally {
			legalPagesLoading.value = false;
		}
	}
	async function saveLegalPages(items) {
		legalPagesSaving.value = true;
		try {
			const res = await api("/api/v1/admin/legal-pages", {
				method: "PUT",
				headers: authHeaders(),
				body: { legal_pages: items }
			});
			await fetchLegalPages();
			return res.meta;
		} finally {
			legalPagesSaving.value = false;
		}
	}
	async function fetchAuditLogs(page = 1) {
		auditLoading.value = true;
		auditError.value = "";
		try {
			const params = new URLSearchParams({
				page: String(page),
				per_page: "15"
			});
			if (auditFilters.value.action) params.set("action", auditFilters.value.action);
			if (auditFilters.value.entity_type) params.set("entity_type", auditFilters.value.entity_type);
			if (auditFilters.value.ref) params.set("ref", auditFilters.value.ref);
			const res = await api(`/api/v1/admin/audit-logs?${params.toString()}`, { headers: authHeaders() });
			auditLogs.value = res.data;
			auditMeta.value = res.meta.pagination;
			return res.data;
		} catch (error) {
			auditError.value = error.message;
			throw error;
		} finally {
			auditLoading.value = false;
		}
	}
	function setAuditFilters(next) {
		auditFilters.value = next;
	}
	function toFormData(payload) {
		const values = Object.entries(payload);
		if (!values.some(([, v]) => v instanceof File)) return null;
		const fd = new FormData();
		for (const [key, value] of values) {
			if (value === void 0 || value === null) continue;
			fd.append(key, value instanceof File ? value : String(value));
		}
		return fd;
	}
	/**
	* تعديل بانرات صفحة متجر (عروض/هدية) من لوحة الأدمن — نفس سلوك لوحة التاجر
	* لكن عبر المسار الإداري `PATCH /admin/stores/{id}/banners`.
	*/
	async function updateStoreBanners(storeId, payload) {
		const fd = toFormData(payload);
		let body = payload;
		let method = "PATCH";
		if (fd) {
			fd.append("_method", "PATCH");
			body = fd;
			method = "POST";
		}
		return api(`/api/v1/admin/stores/${storeId}/banners`, {
			method,
			headers: authHeaders(),
			body
		});
	}
	/** جلب هوية المنصة الحالية (صور ونصوص) من `GET /admin/site-branding`. */
	async function fetchBranding() {
		brandingLoading.value = true;
		brandingError.value = "";
		try {
			const res = await api("/api/v1/admin/site-branding", { headers: authHeaders() });
			branding.value = res.data;
			return res.data;
		} catch (error) {
			brandingError.value = error.message;
			throw error;
		} finally {
			brandingLoading.value = false;
		}
	}
	/**
	* تحديث هوية المنصة — الصور ترفع مع FormData (POST + `_method=PUT`
	* لأن PHP لا يقرأ multipart مع PUT)، والنصوص تُرسل JSON عاديًا.
	*/
	async function updateSiteBranding(payload) {
		const fd = toFormData(payload);
		let body = payload;
		let method = "PUT";
		if (fd) {
			fd.append("_method", "PUT");
			body = fd;
			method = "POST";
		}
		const res = await api("/api/v1/admin/site-branding", {
			method,
			headers: authHeaders(),
			body
		});
		branding.value = res.data;
		return res.data;
	}
	return {
		summary,
		summaryLoading,
		summaryError,
		settings,
		settingsLoading,
		settingsError,
		settingsSaving,
		flags,
		flagsLoading,
		flagsError,
		flagsSaving,
		legalPages,
		legalPagesLoading,
		legalPagesError,
		legalPagesSaving,
		auditLogs,
		auditMeta,
		auditLoading,
		auditError,
		auditFilters,
		branding,
		brandingLoading,
		brandingError,
		fetchBranding,
		updateSiteBranding,
		fetchSummary,
		fetchSettings,
		saveSettings,
		fetchFlags,
		saveFlags,
		fetchLegalPages,
		saveLegalPages,
		fetchAuditLogs,
		setAuditFilters,
		updateStoreBanners
	};
});
//#endregion
//#region app/composables/useAdmin.ts
/**
* Thin wrapper over the admin store plus role/permission helpers for the admin panel.
*/
function useAdmin() {
	const store = useAdminStore();
	const auth = useAuthStore();
	const role = computed(() => auth.user?.role);
	const isAdmin = computed(() => isAdminRole(role.value));
	function can$1(permission) {
		return can(role.value, permission);
	}
	return {
		store,
		role,
		isAdmin,
		can: can$1,
		toError: mapFetchError
	};
}

export { useAdminStore as a, useAdmin as u };
//# sourceMappingURL=useAdmin-BDXPRsQe.mjs.map
