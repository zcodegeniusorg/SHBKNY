import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCartStore } from '../../app/stores/cart'

const { api, auth } = vi.hoisted(() => ({ api: vi.fn(), auth: { isAuthenticated: true } }))
vi.mock('~/stores/auth', () => ({ useAuthStore: () => auth }))
vi.mock('~/utils/http', () => ({
  api,
  mapFetchError: () => ({ message: 'failed', details: {} }),
}))

describe('cart add feedback', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    api.mockReset()
    auth.isAuthenticated = true
    localStorage.clear()
  })

  it('sets lastAddedAt after a successful add and refresh', async () => {
    api.mockResolvedValueOnce({}).mockResolvedValueOnce({ data: { items_count: 1 } })
    const now = vi.spyOn(Date, 'now').mockReturnValue(12345)
    const store = useCartStore()
    expect(store.lastAddedAt).toBeNull()
    await store.add({ productId: 1 })
    expect(store.lastAddedAt).toBe(12345)
    now.mockRestore()
  })

  it.each(['add', 'refresh'])('does not set lastAddedAt when %s fails', async (step) => {
    if (step === 'refresh') api.mockResolvedValueOnce({})
    api.mockRejectedValueOnce(new Error('failed'))
    const store = useCartStore()
    await expect(store.add({ productId: 1 })).rejects.toThrow('failed')
    expect(store.lastAddedAt).toBeNull()
  })
})
