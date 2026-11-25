import { a as api, w as writeStoredUser } from './http-CY3k4che.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { ref } from 'vue';
import { defineStore } from 'pinia';

//#region app/stores/account.ts
var useAccountStore = defineStore("account", () => {
	const auth = useAuthStore();
	const authHeaders = () => ({ Authorization: `Bearer ${auth.token}` });
	const profile = ref(null);
	const profileLoading = ref(false);
	const profileError = ref("");
	const profileLoaded = ref(false);
	const addresses = ref([]);
	const addressesMeta = ref(null);
	const addressesLoading = ref(false);
	const addressesError = ref("");
	function syncAuthUser(next) {
		if (auth.user) {
			auth.user = {
				...auth.user,
				name: next.name
			};
			writeStoredUser(auth.user);
		}
	}
	async function fetchProfile() {
		profileLoading.value = true;
		profileError.value = "";
		try {
			const res = await api("/api/v1/profile", { headers: authHeaders() });
			profile.value = res.data;
			profileLoaded.value = true;
			return res.data;
		} catch (error) {
			profileError.value = error.message;
			throw error;
		} finally {
			profileLoading.value = false;
		}
	}
	async function updateProfile(payload) {
		const res = await api("/api/v1/profile", {
			method: "PUT",
			headers: authHeaders(),
			body: payload
		});
		profile.value = res.data;
		syncAuthUser(res.data);
		return res.data;
	}
	async function uploadAvatar(file) {
		const formData = new FormData();
		formData.append("avatar", file);
		const res = await api("/api/v1/profile/avatar", {
			method: "POST",
			headers: authHeaders(),
			body: formData
		});
		profile.value = res.data;
		syncAuthUser(res.data);
		return res.data;
	}
	async function deleteAvatar() {
		const res = await api("/api/v1/profile/avatar", {
			method: "DELETE",
			headers: authHeaders()
		});
		profile.value = res.data;
		return res.data;
	}
	async function fetchAddresses(page = 1) {
		addressesLoading.value = true;
		addressesError.value = "";
		try {
			const res = await api(`/api/v1/profile/addresses?page=${page}&per_page=10`, { headers: authHeaders() });
			addresses.value = res.data;
			addressesMeta.value = res.meta.pagination ?? null;
			return res.data;
		} catch (error) {
			addressesError.value = error.message;
			throw error;
		} finally {
			addressesLoading.value = false;
		}
	}
	async function createAddress(payload) {
		const res = await api("/api/v1/profile/addresses", {
			method: "POST",
			headers: authHeaders(),
			body: payload
		});
		await fetchAddresses();
		return res.data;
	}
	async function updateAddress(id, payload) {
		const res = await api(`/api/v1/profile/addresses/${id}`, {
			method: "PUT",
			headers: authHeaders(),
			body: payload
		});
		await fetchAddresses();
		return res.data;
	}
	async function deleteAddress(id) {
		await api(`/api/v1/profile/addresses/${id}`, {
			method: "DELETE",
			headers: authHeaders()
		});
		await fetchAddresses();
	}
	return {
		profile,
		profileLoading,
		profileError,
		profileLoaded,
		addresses,
		addressesMeta,
		addressesLoading,
		addressesError,
		fetchProfile,
		updateProfile,
		uploadAvatar,
		deleteAvatar,
		fetchAddresses,
		createAddress,
		updateAddress,
		deleteAddress
	};
});

export { useAccountStore as u };
//# sourceMappingURL=account-1sZ5XmU8.mjs.map
