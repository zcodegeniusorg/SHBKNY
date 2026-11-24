import type { OrderStatus, PaymentMethod, PaymentStatus } from '~/types/orders'

/**
 * وصلات الحالة المسموحة للتاجر [2.8] — تُعرض كأزرار إجراءات في لوحة الطلبات.
 * تُطبَّق فعليًا في الـ Backend (OrderStatusMachine).
 */
const ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  draft: ['pending_payment'],
  pending_payment: ['paid', 'cancelled'],
  paid: ['processing', 'cancelled', 'refunded'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: ['completed', 'disputed'],
  completed: [],
  cancelled: [],
  refunded: [],
  partially_refunded: [],
  disputed: ['completed', 'refunded'],
}

export function allowedTransitions(status: OrderStatus): OrderStatus[] {
  return ORDER_TRANSITIONS[status] ?? []
}

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  draft: 'مسودة',
  pending_payment: 'بانتظار الدفع',
  paid: 'مدفوع',
  processing: 'قيد التجهيز',
  shipped: 'تم الشحن',
  delivered: 'تم التوصيل',
  completed: 'مكتمل',
  cancelled: 'ملغي',
  refunded: 'مسترجع',
  partially_refunded: 'مسترجع جزئيًا',
  disputed: 'نزاع',
}

const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  draft: 'info',
  pending_payment: 'warning',
  paid: 'primary',
  processing: 'info',
  shipped: 'primary',
  delivered: 'success',
  completed: 'success',
  cancelled: 'error',
  refunded: 'grey-darken-1',
  partially_refunded: 'grey-darken-1',
  disputed: 'error',
}

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  card: 'بطاقة',
  cod: 'الدفع عند الاستلام',
  wallet: 'محفظة',
}

const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  unpaid: 'غير مدفوع',
  paid: 'مدفوع',
  failed: 'فشل الدفع',
  refunded: 'مسترجع',
  partially_refunded: 'مسترجع جزئيًا',
}

export function orderStatusLabel(status: OrderStatus): string {
  return ORDER_STATUS_LABELS[status] ?? status
}

export function orderStatusColor(status: OrderStatus): string {
  return ORDER_STATUS_COLORS[status] ?? 'info'
}

export function paymentMethodLabel(method: PaymentMethod): string {
  return PAYMENT_METHOD_LABELS[method] ?? method
}

export function paymentStatusLabel(status: PaymentStatus): string {
  return PAYMENT_STATUS_LABELS[status] ?? status
}

const PAYMENT_STATUS_COLORS: Record<PaymentStatus, string> = {
  unpaid: 'warning',
  paid: 'success',
  failed: 'error',
  refunded: 'grey-darken-1',
  partially_refunded: 'grey-darken-1',
}

export function paymentStatusColor(status: PaymentStatus): string {
  return PAYMENT_STATUS_COLORS[status] ?? 'info'
}

/** تنسيق التاريخ والوقت للطلبات. */
export function formatOrderDate(value: string | null): string {
  if (!value) {
    return '—'
  }
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }
  return new Intl.DateTimeFormat('ar-KW', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}