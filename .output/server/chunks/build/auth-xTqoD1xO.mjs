import { r as readStoredToken, b as readStoredUser, a as api, m as mapFetchError, w as writeStoredUser, f as fetchCsrfCookie } from './http-CY3k4che.mjs';
import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

//#region app/utils/guest-cart.ts
var KEY = "shbkny.guest.cart";
function normalize(value) {
	if (!Array.isArray(value)) return [];
	const lines = [];
	for (const item of value) {
		if (!item || !Number.isSafeInteger(item.product_id) || item.product_id < 1 || !(item.variant_id === null || Number.isSafeInteger(item.variant_id) && item.variant_id > 0) || !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 1e4) continue;
		const existing = lines.find((line) => line.product_id === item.product_id && line.variant_id === item.variant_id);
		if (existing) existing.quantity = Math.min(1e4, existing.quantity + item.quantity);
		else if (lines.length < 50) lines.push({
			product_id: item.product_id,
			variant_id: item.variant_id,
			quantity: item.quantity
		});
	}
	return lines;
}
function readGuestCart() {
	try {
		return normalize(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
	} catch {
		return [];
	}
}
function writeGuestCart(lines) {
	try {
		localStorage.setItem(KEY, JSON.stringify(normalize(lines)));
	} catch {}
}
function clearGuestCart() {
	try {
		localStorage.removeItem(KEY);
	} catch {}
}
function unavailableReason(reason) {
	return {
		not_found: "المنتج غير موجود",
		inactive: "المنتج غير متاح حاليًا",
		variant_required: "يرجى اختيار أحد خيارات المنتج",
		variant_invalid: "خيار المنتج غير متاح",
		out_of_stock: "المنتج نفد من المخزون"
	}[reason] ?? "المنتج غير متاح";
}
//#endregion
//#region app/stores/cart.ts
/** مفتاح Idempotency جديد لآخر-كتابة على السلة [2.5.1] — UUID بمحارف مسموحة (A-Za-z0-9._~-). */
function idempotencyKey() {
	return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `shk-${Date.now()}-${Math.random().toString(36).slice(2, 14)}`;
}
var useCartStore = defineStore("cart", () => {
	const open = ref(false);
	const cart = ref(null);
	const loading = ref(false);
	const countLoading = ref(false);
	const mutatingIds = ref([]);
	const error = ref("");
	const lastAddedAt = ref(null);
	const unavailable = ref([]);
	const guestIds = /* @__PURE__ */ new Map();
	let nextGuestId = -1;
	const guestKey = (productId, variantId) => `${productId}:${variantId ?? ""}`;
	function guestId(productId, variantId) {
		const key = guestKey(productId, variantId);
		if (!guestIds.has(key)) guestIds.set(key, nextGuestId--);
		return guestIds.get(key);
	}
	const noticeText = ref("");
	const noticeType = ref("success");
	let noticeTimer = null;
	/** توست/إشعار عام يظهر فوق أي طبقة (تتجاوز طبقة الدرج) — يُستدعى بعد كل إجراء بالسلة. */
	function flash(text, type = "success") {
		noticeText.value = text;
		noticeType.value = type;
		if (noticeTimer) clearTimeout(noticeTimer);
		noticeTimer = setTimeout(() => {
			noticeText.value = "";
		}, 2600);
	}
	/** رسالة ودّية بدل نص 401 الخام ("Unauthenticated.") من الخادم. */
	function friendlyMessage(err, addMessage) {
		return err.status === 401 || err.code === "unauthenticated" ? addMessage : err.message;
	}
	const itemsCount = computed(() => cart.value?.items_count ?? 0);
	const productsCount = computed(() => cart.value?.products_count ?? 0);
	const stores = computed(() => cart.value?.stores ?? []);
	const total = computed(() => cart.value?.total ?? "0.000");
	const totalMinor = computed(() => cart.value?.total_minor ?? 0);
	const currency = computed(() => cart.value?.currency ?? "KWD");
	const isEmpty = computed(() => itemsCount.value === 0);
	function openDrawer() {
		if (!cart.value) refresh();
		open.value = true;
	}
	function closeDrawer() {
		open.value = false;
	}
	function isMutating(id) {
		return mutatingIds.value.includes(id);
	}
	function reset() {
		open.value = false;
		cart.value = null;
		unavailable.value = [];
		error.value = "";
	}
	async function refresh() {
		loading.value = true;
		error.value = "";
		try {
			if (!useAuthStore().isAuthenticated) {
				const items = readGuestCart();
				if (!items.length) {
					cart.value = null;
					unavailable.value = [];
					return null;
				}
				const res = await api("/api/v1/cart/preview", {
					method: "POST",
					body: { items }
				});
				unavailable.value = res.data.unavailable ?? [];
				const identify = (line) => ({
					...line,
					id: guestId(line.product.id, line.variant?.id ?? null)
				});
				cart.value = {
					...res.data,
					items: res.data.items.map(identify),
					stores: res.data.stores.map((group) => ({
						...group,
						items: group.items.map(identify)
					}))
				};
				return cart.value;
			}
			const res = await api("/api/v1/account/cart");
			cart.value = res.data;
			unavailable.value = [];
			return res.data;
		} catch (e) {
			error.value = friendlyMessage(mapFetchError(e), "انتهت الجلسة — سجّل دخولك للمتابعة.");
			throw e;
		} finally {
			loading.value = false;
		}
	}
	async function refreshCount() {
		countLoading.value = true;
		try {
			if (!useAuthStore().isAuthenticated) {
				await refresh();
				return;
			}
			const res = await api("/api/v1/account/cart/count");
			if (cart.value) cart.value = {
				...cart.value,
				items_count: res.data.items_count,
				products_count: res.data.products_count
			};
		} finally {
			countLoading.value = false;
		}
	}
	async function add(payload) {
		error.value = "";
		const body = { product_id: payload.productId };
		if (payload.variantId != null) body.variant_id = payload.variantId;
		body.quantity = payload.quantity ?? 1;
		try {
			if (!useAuthStore().isAuthenticated) {
				const lines = readGuestCart();
				const variant = payload.variantId ?? null;
				const existing = lines.find((line) => line.product_id === payload.productId && line.variant_id === variant);
				if (!existing && lines.length >= 50) throw new Error("السلة ممتلئة");
				const quantity = payload.quantity ?? 1;
				if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 1e4) throw new Error("الكمية غير صالحة");
				if (existing) existing.quantity = Math.min(1e4, existing.quantity + quantity);
				else lines.push({
					product_id: payload.productId,
					variant_id: variant,
					quantity
				});
				writeGuestCart(lines);
				await refresh();
				flash("أُضيف إلى السلة ✓");
				lastAddedAt.value = Date.now();
				return;
			}
			await api("/api/v1/account/cart/items", {
				method: "POST",
				body,
				headers: { "Idempotency-Key": idempotencyKey() }
			});
			await refresh();
			flash("أُضيف إلى السلة ✓");
			lastAddedAt.value = Date.now();
		} catch (e) {
			const err = mapFetchError(e);
			const message = err.details.variant_id?.[0] ?? friendlyMessage(err, "سجّل دخولك أولًا لإضافة المنتج إلى السلة.");
			error.value = message;
			flash(message, "error");
			throw e;
		}
	}
	async function updateQuantity(itemId, quantity) {
		mutatingIds.value = [...mutatingIds.value, itemId];
		error.value = "";
		try {
			if (!useAuthStore().isAuthenticated) {
				if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 1e4) throw new Error("الكمية غير صالحة");
				const lines = readGuestCart();
				const line = lines.find((item) => guestId(item.product_id, item.variant_id) === itemId);
				if (!line) throw new Error("المنتج غير موجود");
				line.quantity = quantity;
				writeGuestCart(lines);
				await refresh();
				return;
			}
			await api(`/api/v1/account/cart/items/${itemId}`, {
				method: "PUT",
				body: { quantity },
				headers: { "Idempotency-Key": idempotencyKey() }
			});
			await refresh();
		} catch (e) {
			const message = friendlyMessage(mapFetchError(e), "انتهت الجلسة — سجّل دخولك للمتابعة.");
			error.value = message;
			flash(message, "error");
			throw e;
		} finally {
			mutatingIds.value = mutatingIds.value.filter((id) => id !== itemId);
		}
	}
	async function remove(itemId) {
		mutatingIds.value = [...mutatingIds.value, itemId];
		error.value = "";
		try {
			if (!useAuthStore().isAuthenticated) {
				writeGuestCart(readGuestCart().filter((item) => guestId(item.product_id, item.variant_id) !== itemId));
				await refresh();
				return;
			}
			await api(`/api/v1/account/cart/items/${itemId}`, {
				method: "DELETE",
				headers: { "Idempotency-Key": idempotencyKey() }
			});
			await refresh();
			flash("أُزيل من السلة");
		} catch (e) {
			const message = friendlyMessage(mapFetchError(e), "انتهت الجلسة — سجّل دخولك للمتابعة.");
			error.value = message;
			flash(message, "error");
			throw e;
		} finally {
			mutatingIds.value = mutatingIds.value.filter((id) => id !== itemId);
		}
	}
	const couponBusy = ref(false);
	const couponError = ref("");
	/** S2 — معاينة كود كوبون على السلة الحالية (بلا تخزين). */
	async function previewCoupon(code) {
		couponError.value = "";
		return (await api(`/api/v1/account/cart/coupon/preview?code=${encodeURIComponent(code)}`)).data;
	}
	/** S2 — تطبيق كود كوبون على السلة (يُطبَّق تلقائيًا عند إتمام الطلب). */
	async function applyCoupon(code) {
		couponBusy.value = true;
		couponError.value = "";
		try {
			await api("/api/v1/account/cart/coupon", {
				method: "POST",
				body: { code },
				headers: { "Idempotency-Key": idempotencyKey() }
			});
			await refresh();
			flash("طُبِّق الكوبون ✓");
		} catch (e) {
			const message = friendlyMessage(mapFetchError(e), "انتهت الجلسة — سجّل دخولك للمتابعة.");
			couponError.value = message;
			throw e;
		} finally {
			couponBusy.value = false;
		}
	}
	/** S2 — إزالة كوبون السلة المطبَّق. */
	async function removeCoupon() {
		couponBusy.value = true;
		couponError.value = "";
		try {
			await api("/api/v1/account/cart/coupon", {
				method: "DELETE",
				headers: { "Idempotency-Key": idempotencyKey() }
			});
			await refresh();
			flash("أُزيل الكوبون");
		} catch (e) {
			const message = friendlyMessage(mapFetchError(e), "انتهت الجلسة — سجّل دخولك للمتابعة.");
			couponError.value = message;
			throw e;
		} finally {
			couponBusy.value = false;
		}
	}
	async function clear() {
		error.value = "";
		try {
			if (!useAuthStore().isAuthenticated) {
				clearGuestCart();
				await refresh();
				return;
			}
			await api("/api/v1/account/cart", {
				method: "DELETE",
				headers: { "Idempotency-Key": idempotencyKey() }
			});
			cart.value = null;
			flash("تم تفريغ السلة");
		} catch (e) {
			const message = friendlyMessage(mapFetchError(e), "انتهت الجلسة — سجّل دخولك للمتابعة.");
			error.value = message;
			flash(message, "error");
			throw e;
		}
	}
	async function removeUnavailable(line) {
		writeGuestCart(readGuestCart().filter((item) => item.product_id !== line.product_id || item.variant_id !== line.variant_id));
		await refresh();
	}
	async function mergeGuestCart() {
		const merged = [];
		const failed = [];
		for (const line of readGuestCart()) try {
			await api("/api/v1/account/cart/items", {
				method: "POST",
				body: {
					product_id: line.product_id,
					...line.variant_id !== null ? { variant_id: line.variant_id } : {},
					quantity: line.quantity
				},
				headers: { "Idempotency-Key": idempotencyKey() }
			});
			merged.push(line);
		} catch {
			failed.push(line);
		}
		clearGuestCart();
		await refresh().catch(() => null);
		return {
			merged,
			failed
		};
	}
	return {
		open,
		cart,
		loading,
		countLoading,
		mutatingIds,
		error,
		lastAddedAt,
		unavailable,
		noticeText,
		noticeType,
		flash,
		itemsCount,
		productsCount,
		stores,
		total,
		totalMinor,
		currency,
		isEmpty,
		openDrawer,
		closeDrawer,
		isMutating,
		reset,
		refresh,
		refreshCount,
		add,
		updateQuantity,
		remove,
		clear,
		couponBusy,
		couponError,
		previewCoupon,
		applyCoupon,
		removeCoupon,
		removeUnavailable,
		mergeGuestCart
	};
});
//#endregion
//#region app/stores/auth.ts
var useAuthStore = defineStore("auth", () => {
	const token = ref(readStoredToken());
	const user = ref(readStoredUser());
	const pendingPurpose = ref(null);
	const pendingContact = ref(null);
	const pendingTicket = ref(null);
	ref(0);
	const isAuthenticated = computed(() => token.value !== null);
	const authHeaders = () => {
		return token.value ? { Authorization: `Bearer ${token.value}` } : {};
	};
	function setAuthenticated(newToken, newUser) {
		token.value = newToken;
		user.value = newUser;
		try {
			const cart = useCartStore();
			cart.reset();
			cart.mergeGuestCart().catch(() => cart.refresh().catch(() => {}));
		} catch {}
	}
	function clearAuth() {
		token.value = null;
		user.value = null;
		pendingTicket.value = null;
		try {
			useCartStore().reset();
		} catch {}
	}
	/**
	* Re-hydrate from localStorage on the client. Needed because the SSR
	* payload (token: null, from the server where localStorage is absent)
	* otherwise overwrites the client state on every refresh.
	*
	* Also validates the stored token with the backend: if it returns 401
	* (invalid/expired — e.g. the DB was restored and the token no longer
	* exists), the stale session is cleared immediately instead of the user
	* appearing "logged in" until the first protected request fails.
	* Any non-401 error (network/backend down) keeps the session untouched.
	*/
	async function restore() {
		return;
	}
	/** Returns the OTP to verify, or null when the server signed the user in directly (testing phase, no SMS). */
	async function register(payload) {
		await fetchCsrfCookie();
		const res = await api("/api/v1/auth/register", {
			method: "POST",
			body: payload
		});
		if (res.data.token) {
			setAuthenticated(res.data.token, res.data.user);
			return null;
		}
		pendingPurpose.value = "register";
		pendingContact.value = payload.email ?? payload.phone ?? null;
		return res.data.otp;
	}
	async function login(payload) {
		await fetchCsrfCookie();
		const res = await api("/api/v1/auth/login", {
			method: "POST",
			body: {
				...payload,
				...payload.otp ? { otp: payload.otp } : {}
			}
		});
		setAuthenticated(res.data.token, res.data.user);
		return res.data;
	}
	async function verifyOtp(payload) {
		await fetchCsrfCookie();
		const data = (await api("/api/v1/auth/otp/verify", {
			method: "POST",
			body: payload
		})).data;
		if (data.mode === "forgot_password") {
			pendingTicket.value = data.ticket;
			return data;
		}
		setAuthenticated(data.token, data.user);
		pendingPurpose.value = null;
		pendingContact.value = null;
		return data;
	}
	async function resendOtp(payload) {
		const res = await api("/api/v1/auth/otp/resend", {
			method: "POST",
			body: payload
		});
		pendingPurpose.value = payload.purpose;
		pendingContact.value = payload.contact;
		return res.data.otp;
	}
	async function forgotPassword(email) {
		await api("/api/v1/auth/forgot-password", {
			method: "POST",
			body: { email }
		});
		pendingPurpose.value = "forgot_password";
		pendingContact.value = email;
	}
	async function resetPassword(ticket, password, password_confirmation) {
		const res = await api("/api/v1/auth/reset-password", {
			method: "POST",
			body: {
				ticket,
				password,
				password_confirmation
			}
		});
		setAuthenticated(res.data.token, res.data.user);
		pendingTicket.value = null;
		return res.data;
	}
	async function changePassword(current_password, password, password_confirmation) {
		const res = await api("/api/v1/auth/change-password", {
			method: "POST",
			body: {
				current_password,
				password,
				password_confirmation
			},
			headers: authHeaders()
		});
		user.value = res.data;
		writeStoredUser(res.data);
		return res.data;
	}
	async function fetchMe() {
		if (!token.value) return null;
		try {
			const res = await api("/api/v1/auth/me", { headers: authHeaders() });
			user.value = res.data;
			writeStoredUser(res.data);
			return res.data;
		} catch {
			return null;
		}
	}
	async function logout(all = false) {
		try {
			if (token.value) await api("/api/v1/auth/logout", {
				method: "POST",
				body: { all },
				headers: authHeaders()
			});
		} finally {
			clearAuth();
		}
	}
	return {
		token,
		user,
		isAuthenticated,
		pendingPurpose,
		pendingContact,
		pendingTicket,
		restore,
		register,
		login,
		verifyOtp,
		resendOtp,
		forgotPassword,
		resetPassword,
		changePassword,
		fetchMe,
		logout
	};
});

export { useCartStore as a, unavailableReason as b, useAuthStore as u };
//# sourceMappingURL=auth-xTqoD1xO.mjs.map
