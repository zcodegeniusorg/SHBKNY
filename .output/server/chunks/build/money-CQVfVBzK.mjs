//#region app/utils/money.ts
var CURRENCY_SYMBOLS = {
	KWD: "د.ك",
	SAR: "ر.س",
	USD: "$"
};
var DECIMALS = {
	KWD: 3,
	SAR: 2,
	USD: 2
};
/** رمز العملة للعرض، مع الرجوع إلى كود العملة نفسه عند الغياب. */
function currencySymbol(code) {
	return CURRENCY_SYMBOLS[code] ?? code;
}
/** عدد الخانات العشرية للعرض حسب العملة (الرجوع 3 لأي عملة غير معروفة). */
function currencyDecimals(code) {
	return DECIMALS[code] ?? 3;
}
/**
* تنسيق سعر مُرسَل من الـ Backend كسلسلة بالوحدة الرئيسية (مثل "120.500").
* العرض فقط — لا يُجرى أي تحويل/حساب في الواجهة [2.2.6].
*/
function formatPrice(price, currency) {
	const value = Number(price);
	if (Number.isNaN(value)) return String(price);
	return new Intl.NumberFormat("ar-KW", {
		numberingSystem: "latn",
		minimumFractionDigits: currencyDecimals(currency),
		maximumFractionDigits: currencyDecimals(currency)
	}).format(value);
}
/** سعر منسق مع رمز العملة، مثل "1.200 د.ك". */
function displayPrice(price, currency) {
	return `${formatPrice(price, currency)} ${currencySymbol(currency)}`;
}

export { displayPrice as d, formatPrice as f };
//# sourceMappingURL=money-CQVfVBzK.mjs.map
