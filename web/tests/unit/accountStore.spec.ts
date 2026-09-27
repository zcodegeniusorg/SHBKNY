import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { Address, Profile } from '~/types/account'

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
import { useAccountStore } from '~/stores/account'
import { useAuthStore } from '~/stores/auth'

const mockedApi = vi.mocked(api)

const profile: Profile = {
  id: 1,
  name: 'أحمد',
  email: null,
  phone: '01*******',
  email_verified_at: null,
  phone_verified_at: null,
  role: 'customer',
  roles: ['customer'],
  avatar_url: null,
  country: null,
  region: null,
  locale: 'ar',
  currency: 'egp',
  notification_preferences: {},
  is_active: true,
  created_at: '2026-01-01T00:00:00+00:00',
}

const address: Address = {
  id: 5,
  label: 'home',
  name: 'أحمد علي',
  phone: '+201234567890',
  address_line1: 'شارع النيل',
  address_line2: null,
  city: 'القاهرة',
  region: null,
  country: 'EG',
  postal_code: null,
  latitude: null,
  longitude: null,
  is_default: false,
  created_at: null,
}

function envelope(data: unknown, meta: Record<string, unknown> = {}) {
  return { data, meta, errors: [] }
}

const paginationMeta = {
  current_page: 1,
  per_page: 10,
  total: 25,
  last_page: 3,
  from: 1,
  to: 10,
}

describe('account store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    mockedApi.mockReset()
    const auth = useAuthStore()
    auth.token = 'test-token'
  })

  it('fetchProfile stores profile and marks loaded', async () => {
    mockedApi.mockResolvedValueOnce(envelope(profile))
    const store = useAccountStore()

    await store.fetchProfile()

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/profile', expect.any(Object))
    expect(store.profile).toEqual(profile)
    expect(store.profileLoaded).toBe(true)
    expect(store.profileError).toBe('')
  })

  it('updateProfile sends the payload body', async () => {
    mockedApi.mockResolvedValueOnce(envelope({ ...profile, name: 'أحمد الجديد' }))
    const store = useAccountStore()

    await store.updateProfile({ name: 'أحمد الجديد' })

    expect(mockedApi).toHaveBeenCalledWith(
      '/api/v1/profile',
      expect.objectContaining({ method: 'PUT', body: { name: 'أحمد الجديد' } }),
    )
    expect(store.profile?.name).toBe('أحمد الجديد')
  })

  it('uploadAvatar posts a FormData body with the avatar file', async () => {
    mockedApi.mockResolvedValueOnce(envelope(profile))
    const store = useAccountStore()
    const file = new File(['x'], 'a.png', { type: 'image/png' })

    await store.uploadAvatar(file)

    const options = mockedApi.mock.calls[0][1] as { method: string; body: FormData }
    expect(options.method).toBe('POST')
    expect(options.body.get('avatar')).toBe(file)
  })

  it('deleteAvatar calls the delete endpoint', async () => {
    mockedApi.mockResolvedValueOnce(envelope(profile))
    const store = useAccountStore()

    await store.deleteAvatar()

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/profile/avatar', expect.objectContaining({ method: 'DELETE' }))
  })

  it('fetchAddresses stores the list and pagination meta', async () => {
    mockedApi.mockResolvedValueOnce({
      data: [address],
      meta: { pagination: paginationMeta },
      errors: [],
    })
    const store = useAccountStore()

    await store.fetchAddresses(2)

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/profile/addresses?page=2&per_page=10', expect.any(Object))
    expect(store.addresses).toHaveLength(1)
    expect(store.addressesMeta?.total).toBe(25)
    expect(store.addressesMeta?.last_page).toBe(3)
  })

  it('createAddress posts then refreshes the list', async () => {
    mockedApi.mockResolvedValueOnce(envelope(address))
    mockedApi.mockResolvedValueOnce({ data: [], meta: { pagination: paginationMeta }, errors: [] })
    const store = useAccountStore()

    await store.createAddress({
      label: 'home',
      name: 'أحمد علي',
      phone: '+201234567890',
      address_line1: 'شارع النيل',
      city: 'القاهرة',
    })

    expect(mockedApi).toHaveBeenNthCalledWith(1, '/api/v1/profile/addresses', expect.objectContaining({ method: 'POST' }))
    expect(mockedApi).toHaveBeenNthCalledWith(2, '/api/v1/profile/addresses?page=1&per_page=10', expect.any(Object))
  })

  it('deleteAddress calls delete then refreshes', async () => {
    mockedApi.mockResolvedValueOnce(undefined)
    mockedApi.mockResolvedValueOnce({ data: [], meta: { pagination: paginationMeta }, errors: [] })
    const store = useAccountStore()

    await store.deleteAddress(5)

    expect(mockedApi).toHaveBeenNthCalledWith(1, '/api/v1/profile/addresses/5', expect.objectContaining({ method: 'DELETE' }))
  })
})