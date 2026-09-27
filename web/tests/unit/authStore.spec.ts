import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { AuthUser } from '~/types/auth'

vi.mock('~/utils/http', () => ({
  api: vi.fn(),
  fetchCsrfCookie: vi.fn(),
  mapFetchError: (error: unknown) => error,
  ShkHttpError: class ShkHttpError extends Error {},
}))

import { useAuthStore } from '~/stores/auth'
import { writeStoredToken, writeStoredUser } from '~/utils/auth-storage'

const user: AuthUser = {
  id: 1,
  name: 'أحمد',
  email: 'a@example.com',
  phone: null,
  email_verified_at: null,
  phone_verified_at: null,
  role: 'customer',
  is_active: true,
  locale: 'ar',
  currency: 'egp',
  created_at: '2026-01-01T00:00:00+00:00',
}

describe('auth store', () => {
  beforeEach(() => {
    window.localStorage.clear()
    setActivePinia(createPinia())
  })

  it('restores token and user from localStorage after an SSR reset', () => {
    writeStoredToken('tok-123')
    writeStoredUser(user)

    const store = useAuthStore()
    store.token = null
    store.user = null

    store.restore()

    expect(store.token).toBe('tok-123')
    expect(store.user).toEqual(user)
    expect(store.isAuthenticated).toBe(true)
  })

  it('leaves the session empty when no token is stored', () => {
    const store = useAuthStore()

    store.restore()

    expect(store.token).toBeNull()
    expect(store.isAuthenticated).toBe(false)
  })
})
