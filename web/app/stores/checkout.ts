import { defineStore } from 'pinia'
import type { Order, OrderEnvelope, PlaceOrderPayload } from '~/types/orders'
import { api, mapFetchError } from '~/utils/http'

/** مفتاح Idempotency جديد [2.5.1] — يحافظ على نفس المفتاح عند إعادة المحاولة حتى النجاح. */
function idempotencyKey(): string {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `checkout-${Date.now()}-${Math.random().toString(36).slice(2, 14)}`
}

export const useCheckoutStore = defineStore('checkout', () => {
  const placing = ref(false)
  const placedOrder = ref<Order | null>(null)
  const error = ref('')

  let key = ''

  function beginCheckout(): void {
    key = idempotencyKey()
    placedOrder.value = null
    error.value = ''
  }

  /** إنشاء الطلب [3.2] — يخزن تفاصيل المجموعات الفرعية لكل متجر. */
  async function place(payload: PlaceOrderPayload): Promise<Order> {
    placing.value = true
    error.value = ''
    try {
      const res = await api<OrderEnvelope>('/api/v1/account/orders', {
        method: 'POST',
        body: payload,
        headers: { 'Idempotency-Key': key },
      })
      placedOrder.value = res.data
      return res.data
    } catch (e) {
      const err = mapFetchError(e)
      if (err.code === 'insufficient_stock') {
        error.value = 'تغيّر المخزون أثناء المعالجة — راجع سلة التسوق وأعد المحاولة.'
      } else if (err.code === 'payment_failed') {
        error.value = 'تعذّر إتمام الدفع — تحقّق من رصيد المحفظة أو وسيلة الدفع وأعد المحاولة.'
      } else {
        error.value = err.message
      }
      throw e
    } finally {
      placing.value = false
    }
  }

  function reset(): void {
    key = ''
    placedOrder.value = null
    error.value = ''
  }

  return {
    placing,
    placedOrder,
    error,
    beginCheckout,
    place,
    reset,
  }
})