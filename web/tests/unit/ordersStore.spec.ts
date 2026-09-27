import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Mock } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

vi.mock('~/utils/http', () => ({
  api: vi.fn(),
  mapFetchError: (error: unknown) => error,
  ShkHttpError: class ShkHttpError extends Error {
    code = 'request_failed'
    details: Record<string, string[]> = {}
    status = 0
  },
}))

import { api } from '~/utils/http'
import { useOrdersStore } from '~/stores/orders'
import type { PaginationMeta } from '~/types/account'
import type { Order, SubOrder } from '~/types/orders'

const mockedApi = vi.mocked(api)

const meta: PaginationMeta = {
  current_page: 1,
  per_page: 10,
  total: 2,
  last_page: 1,
  from: 1,
  to: 2,
}

const subOrder: SubOrder = {
  public_id: '01JABD',
  id: 10,
  order_id: 1,
  store: { public_id: '01ST1', id: 3, name: 'متجر', slug: 'store' },
  status: 'pending_payment',
  payment_status: 'unpaid',
  currency: 'KWD',
  subtotal: '100.000',
  subtotal_minor: 100000,
  shipping_fee: '0.000',
  shipping_fee_minor: 0,
  discount: '0.000',
  discount_minor: 0,
  total: '100.000',
  total_minor: 100000,
  notes: null,
  items: [],
  created_at: null,
  updated_at: null,
}

const order: Order = {
  public_id: '01JABC',
  id: 1,
  order_number: 'SHK-00000001',
  status: 'pending_payment',
  payment_method: 'cod',
  payment_status: 'unpaid',
  currency: 'KWD',
  subtotal: '100.000',
  subtotal_minor: 100000,
  shipping_fee: '0.000',
  shipping_fee_minor: 0,
  discount: '0.000',
  discount_minor: 0,
  total: '100.000',
  total_minor: 100000,
  shipping_address: null,
  notes: null,
  sub_orders: [subOrder],
  created_at: null,
  updated_at: null,
}

describe('orders store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    mockedApi.mockReset()
  })

  it('fetchCustomerOrders stores the list and pagination meta', async () => {
    mockedApi.mockResolvedValueOnce({ data: [order], meta: { pagination: meta }, errors: [] })
    const store = useOrdersStore()

    await store.fetchCustomerOrders()

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/account/orders?page=1&per_page=10')
    expect(store.customerOrders).toEqual([order])
    expect(store.customerMeta?.total).toBe(2)
    expect(store.customerLoading).toBe(false)
  })

  it('fetchCustomerOrder stores the detail', async () => {
    mockedApi.mockResolvedValueOnce({ data: order, meta: {}, errors: [] })
    const store = useOrdersStore()

    await store.fetchCustomerOrder(1)

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/account/orders/1')
    expect(store.customerDetail?.order_number).toBe('SHK-00000001')
  })

  it('fetchMerchantOrders stores the sub-order list', async () => {
    mockedApi.mockResolvedValueOnce({ data: [subOrder], meta: { pagination: meta }, errors: [] })
    const store = useOrdersStore()

    await store.fetchMerchantOrders(2)

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/account/store/orders?page=2&per_page=10')
    expect(store.merchantOrders).toEqual([subOrder])
  })

  it('fetchMerchantSubOrder stores the detail', async () => {
    mockedApi.mockResolvedValueOnce({ data: subOrder, meta: {}, errors: [] })
    const store = useOrdersStore()

    await store.fetchMerchantSubOrder(10)

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/account/store/orders/10')
    expect(store.merchantDetail?.id).toBe(10)
  })

  it('transitionSubOrder posts the status and updates list and detail', async () => {
    const shipped: SubOrder = { ...subOrder, status: 'shipped' }
    mockedApi.mockResolvedValueOnce({ data: shipped, meta: {}, errors: [] })
    const store = useOrdersStore()
    store.merchantOrders = [subOrder]
    store.merchantDetail = subOrder

    await store.transitionSubOrder(10, { status: 'shipped' })

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/account/store/orders/10/transition', {
      method: 'POST',
      body: { status: 'shipped' },
    })
    expect(store.merchantDetail?.status).toBe('shipped')
    expect(store.merchantOrders[0].status).toBe('shipped')
    expect(store.transitioningId).toBeNull()
  })

  it('transitionSubOrder records the error message on conflict', async () => {
    const error = new Error('تغيّرت الحالة من جهة أخرى')
    ;(error as { code?: string }).code = 'conflict'
    mockedApi.mockRejectedValueOnce(error)
    const store = useOrdersStore()

    await expect(store.transitionSubOrder(10, { status: 'paid' })).rejects.toThrow()

    expect(store.transitionError).toBe('تغيّرت الحالة من جهة أخرى')
    expect(store.transitioningId).toBeNull()
  })
})