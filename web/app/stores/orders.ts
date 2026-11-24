import { defineStore } from 'pinia'
import type {
  Order,
  OrderEnvelope,
  OrderListEnvelope,
  OrderStatus,
  SubOrder,
  SubOrderEnvelope,
  SubOrderListEnvelope,
} from '~/types/orders'
import type { PaginationMeta } from '~/types/account'
import { api } from '~/utils/http'

export const useOrdersStore = defineStore('orders', () => {
  /* طلباتي (العميل) */
  const customerOrders = ref<Order[]>([])
  const customerMeta = ref<PaginationMeta | null>(null)
  const customerLoading = ref(false)
  const customerError = ref('')

  const customerDetail = ref<Order | null>(null)
  const detailLoading = ref(false)
  const detailError = ref('')

  /* طلبات المتاجر (التاجر/الموظف) */
  const merchantOrders = ref<SubOrder[]>([])
  const merchantMeta = ref<PaginationMeta | null>(null)
  const merchantLoading = ref(false)
  const merchantError = ref('')

  const merchantDetail = ref<SubOrder | null>(null)
  const merchantDetailLoading = ref(false)
  const merchantDetailError = ref('')

  const transitioningId = ref<number | null>(null)
  const transitionError = ref('')

  async function fetchCustomerOrders(page = 1): Promise<Order[]> {
    customerLoading.value = true
    customerError.value = ''
    try {
      const res = await api<OrderListEnvelope>(`/api/v1/account/orders?page=${page}&per_page=10`)
      customerOrders.value = res.data
      customerMeta.value = res.meta.pagination
      return res.data
    } catch (e) {
      customerError.value = (e as Error).message
      throw e
    } finally {
      customerLoading.value = false
    }
  }

  async function fetchCustomerOrder(id: number | string): Promise<Order> {
    detailLoading.value = true
    detailError.value = ''
    try {
      const res = await api<OrderEnvelope>(`/api/v1/account/orders/${id}`)
      customerDetail.value = res.data
      return res.data
    } catch (e) {
      detailError.value = (e as Error).message
      throw e
    } finally {
      detailLoading.value = false
    }
  }

  async function fetchMerchantOrders(page = 1): Promise<SubOrder[]> {
    merchantLoading.value = true
    merchantError.value = ''
    try {
      const res = await api<SubOrderListEnvelope>(`/api/v1/account/store/orders?page=${page}&per_page=10`)
      merchantOrders.value = res.data
      merchantMeta.value = res.meta.pagination
      return res.data
    } catch (e) {
      merchantError.value = (e as Error).message
      throw e
    } finally {
      merchantLoading.value = false
    }
  }

  async function fetchMerchantSubOrder(id: number | string): Promise<SubOrder> {
    merchantDetailLoading.value = true
    merchantDetailError.value = ''
    try {
      const res = await api<SubOrderEnvelope>(`/api/v1/account/store/orders/${id}`)
      merchantDetail.value = res.data
      return res.data
    } catch (e) {
      merchantDetailError.value = (e as Error).message
      throw e
    } finally {
      merchantDetailLoading.value = false
    }
  }

/** انتقال حالة طلب فرعي [2.8] — يستدعي نفس المفتاح فقط عند تكرار نفس الطلب. */
async function transitionSubOrder(
    id: number,
    payload: { status: OrderStatus; note?: string | null },
  ): Promise<SubOrder> {
    transitioningId.value = id
    transitionError.value = ''
    try {
      const res = await api<SubOrderEnvelope>(`/api/v1/account/store/orders/${id}/transition`, {
        method: 'POST',
        body: payload,
      })
      if (merchantDetail.value?.id === id) {
        merchantDetail.value = res.data
      }
      merchantOrders.value = merchantOrders.value.map((o) => (o.id === id ? res.data : o))
      return res.data
    } catch (e) {
      transitionError.value = (e as Error).message
      throw e
    } finally {
      transitioningId.value = null
    }
  }

  async function cancelOrder(id: number | string): Promise<Order> {
    const res = await api<OrderEnvelope>(`/api/v1/account/orders/${id}/cancel`, { method: 'POST' })
    if (customerDetail.value?.id === Number(id)) {
      customerDetail.value = res.data
    }
    customerOrders.value = customerOrders.value.map((o) => (o.id === Number(id) ? res.data : o))
    return res.data
  }

  async function completeOrder(id: number | string): Promise<Order> {
    const res = await api<OrderEnvelope>(`/api/v1/account/orders/${id}/complete`, { method: 'POST' })
    if (customerDetail.value?.id === Number(id)) {
      customerDetail.value = res.data
    }
    customerOrders.value = customerOrders.value.map((o) => (o.id === Number(id) ? res.data : o))
    return res.data
  }

  async function disputeOrder(id: number | string, note?: string | null): Promise<Order> {
    const res = await api<OrderEnvelope>(`/api/v1/account/orders/${id}/dispute`, {
      method: 'POST',
      body: { note: note ?? null },
    })
    if (customerDetail.value?.id === Number(id)) {
      customerDetail.value = res.data
    }
    customerOrders.value = customerOrders.value.map((o) => (o.id === Number(id) ? res.data : o))
    return res.data
  }

  async function reorderOrder(id: number | string): Promise<{ added: any[]; skipped: any[] }> {
    const res = await api<{ data: { added: any[]; skipped: any[] } }>(`/api/v1/account/orders/${id}/reorder`, {
      method: 'POST',
    })
    return res.data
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
    reorderOrder,
  }
})