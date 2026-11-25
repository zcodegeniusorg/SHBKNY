import { a as api } from './http-CY3k4che.mjs';
import { ref } from 'vue';
import { defineStore } from 'pinia';

//#region app/stores/billing.ts
var useBillingStore = defineStore("billing", () => {
	const invoices = ref([]);
	const loading = ref(false);
	const error = ref("");
	async function fetchInvoices(params = {}) {
		loading.value = true;
		error.value = "";
		try {
			const query = new URLSearchParams();
			for (const [k, v] of Object.entries(params)) query.set(k, String(v));
			const qs = query.toString();
			const res = await api(`/api/v1/account/invoices${qs ? `?${qs}` : ""}`);
			invoices.value = res.data;
		} catch (e) {
			error.value = e.message;
		} finally {
			loading.value = false;
		}
	}
	async function fetchMerchantInvoices() {
		loading.value = true;
		error.value = "";
		try {
			const res = await api("/api/v1/account/store/invoices");
			invoices.value = res.data;
		} catch (e) {
			error.value = e.message;
		} finally {
			loading.value = false;
		}
	}
	async function downloadPdf(path, filename) {
		const res = await fetch(path, { headers: {} });
		if (!res.ok) throw new Error("تعذّر تنزيل الملف");
		const blob = await res.blob();
		const url = URL.createObjectURL(blob);
		const a = (void 0).createElement("a");
		a.href = url;
		a.download = filename;
		(void 0).body.appendChild(a);
		a.click();
		a.remove();
		setTimeout(() => URL.revokeObjectURL(url), 1e3);
	}
	const returns = ref([]);
	async function fetchReturns() {
		loading.value = true;
		error.value = "";
		try {
			const res = await api("/api/v1/account/returns");
			returns.value = res.data;
		} catch (e) {
			error.value = e.message;
		} finally {
			loading.value = false;
		}
	}
	async function fetchMerchantReturns() {
		loading.value = true;
		error.value = "";
		try {
			const res = await api("/api/v1/account/store/returns");
			returns.value = res.data;
		} catch (e) {
			error.value = e.message;
		} finally {
			loading.value = false;
		}
	}
	async function createReturn(payload) {
		const res = await api("/api/v1/account/returns", {
			method: "POST",
			body: payload
		});
		returns.value.unshift(res.data);
		return res.data;
	}
	async function cancelReturn(id) {
		await api(`/api/v1/account/returns/${id}/cancel`, { method: "POST" });
		const idx = returns.value.findIndex((r) => r.id === id);
		const item = idx >= 0 ? returns.value[idx] : void 0;
		if (item) item.status = "cancelled";
	}
	async function approveReturn(id, amount, note) {
		await api(`/api/v1/account/store/returns/${id}/approve`, {
			method: "POST",
			body: {
				refund_amount_minor: amount,
				note: note ?? null
			}
		});
		const idx = returns.value.findIndex((r) => r.id === id);
		const item = idx >= 0 ? returns.value[idx] : void 0;
		if (item) item.status = "completed";
	}
	async function rejectReturn(id, note) {
		await api(`/api/v1/account/store/returns/${id}/reject`, {
			method: "POST",
			body: { note: note ?? null }
		});
		const idx = returns.value.findIndex((r) => r.id === id);
		const item = idx >= 0 ? returns.value[idx] : void 0;
		if (item) item.status = "rejected";
	}
	return {
		invoices,
		returns,
		loading,
		error,
		fetchInvoices,
		fetchMerchantInvoices,
		downloadPdf,
		fetchReturns,
		fetchMerchantReturns,
		createReturn,
		cancelReturn,
		approveReturn,
		rejectReturn
	};
});

export { useBillingStore as u };
//# sourceMappingURL=billing-CrboyeLD.mjs.map
