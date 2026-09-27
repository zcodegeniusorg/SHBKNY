import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { RequiredConsent } from '~/types/legal'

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
import { useConsentStore } from '~/stores/consent'

const mockedApi = vi.mocked(api)

const terms: RequiredConsent = { key: 'terms', title: 'الشروط والأحكام', version: 2 }
const privacy: RequiredConsent = { key: 'privacy-policy', title: 'سياسة الخصوصية', version: 1 }

function envelope(data: unknown) {
  return { data, meta: {}, errors: [] }
}

describe('consent store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    mockedApi.mockReset()
  })

  it('fetchRequired stores the pending mandatory consents', async () => {
    mockedApi.mockResolvedValueOnce(envelope([terms, privacy]))
    const store = useConsentStore()

    const result = await store.fetchRequired()

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/profile/consents/required')
    expect(result).toEqual([terms, privacy])
    expect(store.required).toEqual([terms, privacy])
    expect(store.hasRequired).toBe(true)
    expect(store.fetched).toBe(true)
  })

  it('fetchRequired uses default pagination and propagates errors', async () => {
    mockedApi.mockRejectedValueOnce(new Error('network'))
    const store = useConsentStore()

    await expect(store.fetchRequired()).rejects.toThrow('network')

    expect(store.error).toBe('network')
    expect(store.loading).toBe(false)
  })

  it('sign posts every consent and removes the signed keys from required', async () => {
    mockedApi.mockResolvedValue(envelope(null))
    const store = useConsentStore()
    store.required.push(terms, privacy)

    await store.sign([
      { policy_key: 'terms', policy_version: '2', consent_type: 'agreement' },
      { policy_key: 'privacy-policy', policy_version: '1' },
    ])

    expect(mockedApi).toHaveBeenNthCalledWith(
      1,
      '/api/v1/profile/consents',
      expect.objectContaining({ method: 'POST', body: { policy_key: 'terms', policy_version: '2', consent_type: 'agreement' } }),
    )
    expect(mockedApi).toHaveBeenNthCalledWith(
      2,
      '/api/v1/profile/consents',
      expect.objectContaining({ method: 'POST', body: { policy_key: 'privacy-policy', policy_version: '1' } }),
    )
    expect(store.required).toEqual([])
    expect(store.hasRequired).toBe(false)
  })

  it('sign keeps the keys that failed and surfaces the error', async () => {
    mockedApi
      .mockResolvedValueOnce(envelope(null))
      .mockRejectedValueOnce(new Error('stale version'))
    const store = useConsentStore()
    store.required.push(terms, privacy)

    await expect(
      store.sign([
        { policy_key: 'terms', policy_version: '2' },
        { policy_key: 'privacy-policy', policy_version: '2' },
      ]),
    ).rejects.toThrow('stale version')

    expect(store.required.map((entry) => entry.key)).toEqual(['privacy-policy'])
    expect(store.error).toBe('stale version')
  })

  it('reset clears the pending consents', () => {
    const store = useConsentStore()
    store.required.push(terms)
    store.fetched = true

    store.reset()

    expect(store.required).toEqual([])
    expect(store.fetched).toBe(false)
    expect(store.error).toBe('')
  })
})