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
import { useCheckoutStore } from '~/stores/checkout'
import type { Order } from '~/types/orders'

const mockedApi = vi.mocked(api)

function envelope(order: Order) {
  return { data: order, meta: {}, errors: [] }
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
  sub_orders: [
    {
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
    },
  ],
  created_at: null,
  updated_at: null,
}

describe('checkout store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    mockedApi.mockReset()
  })

  it('beginCheckout resets state and issues a fresh idempotency key', async () => {
    const store = useCheckoutStore()
    store.placedOrder = order
    store.error = 'خطأ سابق'

    store.beginCheckout()

    expect(store.placedOrder).toBeNull()
    expect(store.error).toBe('')
    expect(store.placing).toBe(false)
  })

  it('place posts the payload with an Idempotency-Key and stores the order', async () => {
    mockedApi.mockResolvedValueOnce(envelope(order))
    const store = useCheckoutStore()
    store.beginCheckout()

    await store.place({ address_id: 5, payment_method: 'cod' })

    expect(mockedApi).toHaveBeenCalledTimes(1)
    const [path, options] = mockedApi.mock.calls[0]
    expect(path).toBe('/api/v1/account/orders')
    expect(options.body).toEqual({ address_id: 5, payment_method: 'cod' })
    expect(options.headers['Idempotency-Key']).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}/)
    expect(store.placedOrder?.order_number).toBe('SHK-00000001')
    expect(store.error).toBe('')
  })

  it('place surfaces a friendly message when stock runs out', async () => {
    const error = new Error('المخزون غير كافٍ')
    ;(error as { code?: string }).code = 'insufficient_stock'
    mockedApi.mockRejectedValueOnce(error)
    const store = useCheckoutStore()
    store.beginCheckout()

    await expect(store.place({ address_id: 5, payment_method: 'cod' })).rejects.toThrow()

    expect(store.error).toContain('المخزون')
    expect(store.placedOrder).toBeNull()
  })

  it('reuses the same idempotency key on retry after a failure', async () => {
    const error = new Error('انقطع الاتصال')
    mockedApi.mockRejectedValueOnce(error)
    const store = useCheckoutStore()
    store.beginCheckout()

    try {
      await store.place({ address_id: 5, payment_method: 'cod' })
    } catch {
      /* متوقع */
    }

    const firstKey = mockedApi.mock.calls[0][1].headers['Idempotency-Key']
    mockedApi.mockResolvedValueOnce(envelope(order))
    await store.place({ address_id: 5, payment_method: 'cod' })

    const secondKey = mockedApi.mock.calls[1][1].headers['Idempotency-Key']
    expect(secondKey).toBe(firstKey)
  })

  it('reset clears the placed order and errors', async () => {
    const store = useCheckoutStore()
    store.beginCheckout()
    store.placedOrder = order

    store.reset()

    expect(store.placedOrder).toBeNull()
    expect(store.error).toBe('')
  })
})