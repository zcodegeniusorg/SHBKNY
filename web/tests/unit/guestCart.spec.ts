import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCartStore } from '../../app/stores/cart'
import { readGuestCart, writeGuestCart } from '../../app/utils/guest-cart'

const { api, auth } = vi.hoisted(() => ({ api: vi.fn(), auth: { isAuthenticated: false } }))
vi.mock('~/stores/auth', () => ({ useAuthStore: () => auth }))
vi.mock('~/utils/http', () => ({ api, mapFetchError: () => ({ message: 'failed' }) }))

const empty = { id: 0, items_count: 0, products_count: 0, total: '0.000', total_minor: 0, currency: 'KWD', stores: [], items: [] }
const line = { product_id: 7, variant_id: null, quantity: 2 }
const preview = () => ({ data: { ...empty, items_count: 2, products_count: 1, items: [{ id: null, product: { id: 7 }, variant: null, quantity: 2 }], stores: [], unavailable: [{ product_id: 8, variant_id: null, reason: 'inactive' }] } })

describe('guest cart', () => {
  beforeEach(() => { localStorage.clear(); setActivePinia(createPinia()); api.mockReset(); auth.isAuthenticated = false })
  it('validates stored data, merges duplicates and caps lines', () => {
    localStorage.setItem('shbkny.guest.cart', JSON.stringify([line, line, { product_id: 0, variant_id: null, quantity: 1 }, ...Array.from({ length: 60 }, (_, i) => ({ product_id: i + 10, variant_id: null, quantity: 1 }))]))
    expect(readGuestCart()).toHaveLength(50)
    expect(readGuestCart()[0]?.quantity).toBe(4)
    localStorage.setItem('shbkny.guest.cart', '{')
    expect(readGuestCart()).toEqual([])
  })
  it('adds, previews, persists, updates and removes guest lines', async () => {
    api.mockImplementation(async () => preview())
    const store = useCartStore()
    await store.add({ productId: 7, quantity: 2 })
    expect(api).toHaveBeenCalledWith('/api/v1/cart/preview', { method: 'POST', body: { items: [line] } })
    expect(store.lastAddedAt).not.toBeNull()
    expect(store.itemsCount).toBe(2)
    expect(store.productsCount).toBe(1)
    expect(store.unavailable[0]?.reason).toBe('inactive')
    const id = store.cart!.items[0]!.id
    await store.updateQuantity(id, 3)
    expect(readGuestCart()[0]?.quantity).toBe(3)
    await store.remove(id)
    expect(readGuestCart()).toEqual([])
    expect(store.unavailable).toEqual([])
  })
  it('removes unavailable lines', async () => {
    writeGuestCart([line, { product_id: 8, variant_id: null, quantity: 1 }])
    api.mockResolvedValue(preview())
    const store = useCartStore()
    await store.refresh()
    await store.removeUnavailable(store.unavailable[0]!)
    expect(readGuestCart()).toEqual([line])
  })
  it.each([false, true])('merges all lines and reports failures (partial=%s)', async partial => {
    const second = { product_id: 8, variant_id: 3, quantity: 1 }
    writeGuestCart([line, second]); auth.isAuthenticated = true
    api.mockResolvedValueOnce({})
    if (partial) api.mockRejectedValueOnce(new Error('failed')); else api.mockResolvedValueOnce({})
    api.mockResolvedValueOnce({ data: empty })
    const result = await useCartStore().mergeGuestCart()
    expect(result.merged).toEqual(partial ? [line] : [line, second])
    expect(result.failed).toEqual(partial ? [second] : [])
    expect(readGuestCart()).toEqual([])
  })
})
