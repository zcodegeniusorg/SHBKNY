import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { A as useRuntimeConfig } from '../virtual/entry.mjs';
import { $ as $fetch } from '../nitro/nitro.mjs';

function read(key) {
	return null;
}
function readStoredToken() {
	return null;
}
function readStoredUser() {
	return read();
}
function writeStoredUser(user) {
	return;
}
//#endregion
//#region app/utils/http.ts
/**
* معرّف جلسة التحليلات (قسم 97) يُرسل مع كل الطلبات حتى تصله نقاط تتبع
* الخادم (store_view/product_view/...) بـ `X-Session-Id` نفسه الذي تستخدمه
* الواجهات — وهذا ما يربط «الزوار الفريدة» عبر مسارين مختلفي التسجيل.
*/
function sessionHeaders() {
	return {};
}
/**
* Public runtime config, read on every call. `globalThis._importMeta_.env` never carries NUXT_PUBLIC_*
* (Vite only exposes VITE_*), so reading it here made every production build call
* http://localhost:8000. On the server, useRuntimeConfig() throws once the Nuxt context is
* lost (after an await inside a store action); the same variables are then read from the
* process environment, which is where the runtime config gets them from in the first place.
*/
function publicConfig() {
	try {
		const config = useRuntimeConfig().public;
		return {
			apiBase: config.apiBase,
			spaCookie: config.spaCookie === true
		};
	} catch (error) {
		return {
			apiBase: process.env.NUXT_PUBLIC_API_BASE ?? "http://localhost:8000",
			spaCookie: process.env.NUXT_PUBLIC_SPA_COOKIE === "true"
		};
	}
}
/**
* إرسال الكوكيز مستقل عن نموذج المصادقة.
*
* كان `credentials: SPA_COOKIE ? 'include' : 'omit'`، فمع الوضع الافتراضي
* (Bearer) كان المتصفح **لا يرسل كوكي الإسناد** `shbkny_inf_ref` إطلاقاً مع
* `POST /account/orders` ⇒ `PlaceOrderAction::resolveTrackingRef` كان يرجع
* `null` ⇒ **مفيش عمولة من أي طلب أتمّه متصفح حقيقي** بعد نقر رابط تتبّع.
*
* `SPA_COOKIE` يبقى يقرر نموذج المصادقة فقط (Bearer أم Sanctum stateful) —
* أرسلنا `credentials: 'include'` دائماً لأن الخادم يعلن
* `supports_credentials` (انظر `backend/config/cors.php`) والمصدر محدود
* بـ`CORS_ALLOWED_ORIGINS`. إرسال كوكيز لا يفعّل مصادقة كوكي من نفسه.
*/
var CREDENTIALS = "include";
function authHeaders() {
	return {};
}
function cookieAuthHeaders(spaCookie) {
	return {};
}
async function api(path, options = {}) {
	const { apiBase, spaCookie } = publicConfig();
	const { headers: optionHeaders, credentials: _ignoredCredentials, ...restOptions } = options;
	return $fetch(path, {
		baseURL: apiBase,
		headers: {
			Accept: "application/json",
			...authHeaders(),
			...cookieAuthHeaders(),
			...sessionHeaders(),
			...optionHeaders ?? {}
		},
		onRequest() {},
		onResponse() {},
		onResponseError(error) {},
		onRequestError() {},
		...restOptions,
		credentials: CREDENTIALS
	});
}
async function fetchCsrfCookie() {
	const { apiBase, spaCookie } = publicConfig();
	if (!spaCookie) return;
	await $fetch("/sanctum/csrf-cookie", {
		baseURL: apiBase,
		credentials: "include"
	});
}
var ShkHttpError = class extends Error {
	code;
	details;
	status;
	constructor(code, message, details = {}, status = 0) {
		super(message);
		this.code = code;
		this.details = details;
		this.status = status;
		this.name = "ShkHttpError";
	}
};
function mapFetchError(error) {
	if (error instanceof ShkHttpError) return error;
	const candidate = error;
	const first = candidate?.data?.errors?.[0];
	return new ShkHttpError(first?.code ?? "request_failed", first?.message ?? "تعذّر الاتصال بالخادم، حاول مجددًا.", first?.details ?? {}, candidate?.response?.status ?? 0);
}
/**
* العنوان القانوني (canonical) من استجابة «أُعيد التوجيه» — 301 ومعها
* `{"data":{"redirect_to":"..."}}` بلا ترويسة `Location`.
*
* لا يتتبّع `ofetch` تحويلاً بلا `Location`، فيرميه كخطأ، و`mapFetchError`
* يبتلع `data.redirect_to` لأنه لا يقرأ إلا `errors[0]`. فبدون هذه الدالة
* يعرض متجرٌ باسم قديم — أو مشهورٌ باسم قديم — حالة «غير موجود» بدل أن
* يوصل الزائر للصفحة الصحيحة.
*
* الخادم يستعمل هذا الشكل في `PublicInfluencerController::show` (سجل
* `username_redirects`) و`StoreController::show/redirect` (سجل
* `store_slugs_history`) — وهو نفس العرف في النطاقين.
*/
function canonicalRedirectFrom(error) {
	const candidate = error;
	const status = candidate?.response?.status ?? 0;
	const target = candidate?.data?.data?.redirect_to;
	if (typeof target !== "string" || target === "") return null;
	if (status !== 301 && status !== 308) return null;
	return target;
}

export { ShkHttpError as S, api as a, readStoredUser as b, canonicalRedirectFrom as c, fetchCsrfCookie as f, mapFetchError as m, readStoredToken as r, writeStoredUser as w };
//# sourceMappingURL=http-CY3k4che.mjs.map
