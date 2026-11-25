import { a as api } from './http-CY3k4che.mjs';
import { ref } from 'vue';
import { defineStore } from 'pinia';

//#region app/stores/merchant.ts
var useMerchantStoreState = defineStore("merchant", () => {
	const store = ref(null);
	const loading = ref(false);
	const error = ref("");
	const loaded = ref(false);
	async function fetchStore() {
		loading.value = true;
		error.value = "";
		try {
			const res = await api("/api/v1/account/store");
			store.value = res.data;
			loaded.value = true;
			return res.data;
		} catch (err) {
			if (err.response?.status === 404) {
				store.value = null;
				loaded.value = true;
				return null;
			}
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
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
	async function applyForStore(payload) {
		const body = toFormData(payload) ?? payload;
		const res = await api("/api/v1/account/store", {
			method: "POST",
			body
		});
		store.value = res.data;
		loaded.value = true;
		return res.data;
	}
	async function updateStore(storeId, payload) {
		const fd = toFormData(payload);
		let body = payload;
		let method = "PUT";
		if (fd) {
			fd.append("_method", "PUT");
			body = fd;
			method = "POST";
		}
		const res = await api(`/api/v1/account/store/${storeId}`, {
			method,
			body
		});
		store.value = res.data;
		return res.data;
	}
	function $reset() {
		store.value = null;
		loading.value = false;
		error.value = "";
		loaded.value = false;
	}
	return {
		store,
		loading,
		error,
		loaded,
		fetchStore,
		applyForStore,
		updateStore,
		$reset
	};
});

export { useMerchantStoreState as u };
//# sourceMappingURL=merchant-DBvshUVU.mjs.map
