//#region app/utils/orders.ts
/**
* وصلات الحالة المسموحة للتاجر [2.8] — تُعرض كأزرار إجراءات في لوحة الطلبات.
* تُطبَّق فعليًا في الـ Backend (OrderStatusMachine).
*/
var ORDER_TRANSITIONS = {
	draft: ["pending_payment"],
	pending_payment: ["paid", "cancelled"],
	paid: [
		"processing",
		"cancelled",
		"refunded"
	],
	processing: ["shipped", "cancelled"],
	shipped: ["delivered"],
	delivered: ["completed", "disputed"],
	completed: [],
	cancelled: [],
	refunded: [],
	partially_refunded: [],
	disputed: ["completed", "refunded"]
};
function allowedTransitions(status) {
	return ORDER_TRANSITIONS[status] ?? [];
}
var ORDER_STATUS_LABELS = {
	draft: "مسودة",
	pending_payment: "بانتظار الدفع",
	paid: "مدفوع",
	processing: "قيد التجهيز",
	shipped: "تم الشحن",
	delivered: "تم التوصيل",
	completed: "مكتمل",
	cancelled: "ملغي",
	refunded: "مسترجع",
	partially_refunded: "مسترجع جزئيًا",
	disputed: "نزاع"
};
var ORDER_STATUS_COLORS = {
	draft: "info",
	pending_payment: "warning",
	paid: "primary",
	processing: "info",
	shipped: "primary",
	delivered: "success",
	completed: "success",
	cancelled: "error",
	refunded: "grey-darken-1",
	partially_refunded: "grey-darken-1",
	disputed: "error"
};
var PAYMENT_METHOD_LABELS = {
	card: "بطاقة",
	cod: "الدفع عند الاستلام",
	wallet: "محفظة"
};
var PAYMENT_STATUS_LABELS = {
	unpaid: "غير مدفوع",
	paid: "مدفوع",
	failed: "فشل الدفع",
	refunded: "مسترجع",
	partially_refunded: "مسترجع جزئيًا"
};
function orderStatusLabel(status) {
	return ORDER_STATUS_LABELS[status] ?? status;
}
function orderStatusColor(status) {
	return ORDER_STATUS_COLORS[status] ?? "info";
}
function paymentMethodLabel(method) {
	return PAYMENT_METHOD_LABELS[method] ?? method;
}
function paymentStatusLabel(status) {
	return PAYMENT_STATUS_LABELS[status] ?? status;
}
var PAYMENT_STATUS_COLORS = {
	unpaid: "warning",
	paid: "success",
	failed: "error",
	refunded: "grey-darken-1",
	partially_refunded: "grey-darken-1"
};
function paymentStatusColor(status) {
	return PAYMENT_STATUS_COLORS[status] ?? "info";
}
/** تنسيق التاريخ والوقت للطلبات. */
function formatOrderDate(value) {
	if (!value) return "—";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return value;
	return new Intl.DateTimeFormat("ar-KW", {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(date);
}

export { allowedTransitions as a, orderStatusLabel as b, paymentMethodLabel as c, paymentStatusLabel as d, formatOrderDate as f, orderStatusColor as o, paymentStatusColor as p };
//# sourceMappingURL=orders-CdgmGvr8.mjs.map
