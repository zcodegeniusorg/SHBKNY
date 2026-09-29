import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('ofetch', () => ({
  $fetch: vi.fn(() => Promise.resolve({ data: {} })),
}))

import type { FetchOptions } from 'ofetch'
import { $fetch } from 'ofetch'
import { api } from '~/utils/http'
import { writeStoredToken } from '~/utils/auth-storage'

const mockedFetch = vi.mocked($fetch)

function lastCall(): [string, FetchOptions<'json'>] {
  const calls = mockedFetch.mock.calls
  expect(calls.length).toBeGreaterThan(0)
  return calls[calls.length - 1] as unknown as [string, FetchOptions<'json'>]
}

describe('http api() header merging', () => {
  beforeEach(() => {
    window.localStorage.clear()
    mockedFetch.mockClear()
  })

  it('keeps Bearer token when the caller adds custom headers (e.g. Idempotency-Key)', async () => {
    writeStoredToken('tok-abc')

    await api('/api/v1/account/cart/items', {
      method: 'POST',
      headers: { 'Idempotency-Key': 'key-123' },
    })

    const [, options] = lastCall()
    expect(options.headers).toMatchObject({
      Accept: 'application/json',
      Authorization: 'Bearer tok-abc',
      'Idempotency-Key': 'key-123',
    })
  })

  it('does not send Authorization when no token is stored', async () => {
    await api('/api/v1/account/cart/items', { method: 'POST' })

    const [, options] = lastCall()
    expect(options.headers).not.toMatchObject({
      Authorization: expect.anything(),
    })
  })
})

describe('http api() base URL', () => {
  beforeEach(() => {
    mockedFetch.mockClear()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('takes the API base and cookie mode from the runtime config', async () => {
    vi.stubGlobal('useRuntimeConfig', () => ({
      public: { apiBase: 'https://api.example.test', spaCookie: true },
    }))

    await api('/api/v1/home')

    const [path, options] = lastCall()
    expect(path).toBe('/api/v1/home')
    expect(options.baseURL).toBe('https://api.example.test')
    expect(options.credentials).toBe('include')
  })

  it('omits credentials when cookie mode is off', async () => {
    vi.stubGlobal('useRuntimeConfig', () => ({
      public: { apiBase: 'https://api.example.test', spaCookie: false },
    }))

    await api('/api/v1/home')

    const [, options] = lastCall()
    expect(options.credentials).toBe('omit')
  })
})