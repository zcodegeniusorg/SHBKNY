import { a as api } from './http-CY3k4che.mjs';
import { ref } from 'vue';
import { defineStore } from 'pinia';

//#region app/stores/orders.ts
var useOrdersStore = defineStore("orders", () => {
	const customerOrders = ref([]);
	const customerMeta = ref(null);
	const customerLoading = ref(false);
	const customerError = ref("");
	const customerDetail = ref(null);
	const detailLoading = ref(false);
	const detailError = ref("");
	const merchantOrders = ref([]);
	const merchantMeta = ref(null);
	const merchantLoading = ref(false);
	const merchantError = ref("");
	const merchantDetail = ref(null);
	const merchantDetailLoading = ref(false);
	const merchantDetailError = ref("");
	const transitioningId = ref(null);
	const transitionError = ref("");
	async function fetchCustomerOrders(page = 1) {
		customerLoading.value = true;
		customerError.value = "";
		try {
			const res = await api(`/api/v1/account/orders?page=${page}&per_page=10`);
			customerOrders.value = res.data;
			customerMeta.value = res.meta.pagination;
			return res.data;
		} catch (e) {
			customerError.value = e.message;
			throw e;
		} finally {
			customerLoading.value = false;
		}
	}
	async function fetchCustomerOrder(id) {
		detailLoading.value = true;
		detailError.value = "";
		try {
			const res = await api(`/api/v1/account/orders/${id}`);
			customerDetail.value = res.data;
			return res.data;
		} catch (e) {
			detailError.value = e.message;
			throw e;
		} finally {
			detailLoading.value = false;
		}
	}
	async function fetchMerchantOrders(page = 1) {
		merchantLoading.value = true;
		merchantError.value = "";
		try {
			const res = await api(`/api/v1/account/store/orders?page=${page}&per_page=10`);
			merchantOrders.value = res.data;
			merchantMeta.value = res.meta.pagination;
			return res.data;
		} catch (e) {
			merchantError.value = e.message;
			throw e;
		} finally {
			merchantLoading.value = false;
		}
	}
	async function fetchMerchantSubOrder(id) {
		merchantDetailLoading.value = true;
		merchantDetailError.value = "";
		try {
			const res = await api(`/api/v1/account/store/orders/${id}`);
			merchantDetail.value = res.data;
			return res.data;
		} catch (e) {
			merchantDetailError.value = e.message;
			throw e;
		} finally {
			merchantDetailLoading.value = false;
		}
	}
	/** انتقال حالة طلب فرعي [2.8] — يستدعي نفس المفتاح فقط عند تكرار نفس الطلب. */
	async function transitionSubOrder(id, payload) {
		transitioningId.value = id;
		transitionError.value = "";
		try {
			const res = await api(`/api/v1/account/store/orders/${id}/transition`, {
				method: "POST",
				body: payload
			});
			if (merchantDetail.value?.id === id) merchantDetail.value = res.data;
			merchantOrders.value = merchantOrders.value.map((o) => o.id === id ? res.data : o);
			return res.data;
		} catch (e) {
			transitionError.value = e.message;
			throw e;
		} finally {
			transitioningId.value = null;
		}
	}
	async function cancelOrder(id) {
		const res = await api(`/api/v1/account/orders/${id}/cancel`, { method: "POST" });
		if (customerDetail.value?.id === Number(id)) customerDetail.value = res.data;
		customerOrders.value = customerOrders.value.map((o) => o.id === Number(id) ? res.data : o);
		return res.data;
	}
	async function completeOrder(id) {
		const res = await api(`/api/v1/account/orders/${id}/complete`, { method: "POST" });
		if (customerDetail.value?.id === Number(id)) customerDetail.value = res.data;
		customerOrders.value = customerOrders.value.map((o) => o.id === Number(id) ? res.data : o);
		return res.data;
	}
	async function disputeOrder(id, note) {
		const res = await api(`/api/v1/account/orders/${id}/dispute`, {
			method: "POST",
			body: { note: note ?? null }
		});
		if (customerDetail.value?.id === Number(id)) customerDetail.value = res.data;
		customerOrders.value = customerOrders.value.map((o) => o.id === Number(id) ? res.data : o);
		return res.data;
	}
	async function reorderOrder(id) {
		return (await api(`/api/v1/account/orders/${id}/reorder`, { method: "POST" })).data;
	}
	return {
		customerOrders,
		customerMeta,
		customerLoading,
		customerError,
		customerDetail,
		detailLoading,
		detailError,
		merchantOrders,
		merchantMeta,
		merchantLoading,
		merchantError,
		merchantDetail,
		merchantDetailLoading,
		merchantDetailError,
		transitioningId,
		transitionError,
		fetchCustomerOrders,
		fetchCustomerOrder,
		fetchMerchantOrders,
		fetchMerchantSubOrder,
		transitionSubOrder,
		cancelOrder,
		completeOrder,
		disputeOrder,
		reorderOrder
	};
});

export { useOrdersStore as u };
//# sourceMappingURL=orders-4MDloEBB.mjs.map
