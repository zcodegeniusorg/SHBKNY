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

  it('always sends credentials so the attribution cookie reaches the api', async () => {
    /*
     * كان `credentials: SPA_COOKIE ? 'include' : 'omit'`، ومع الوضع الافتراضي
     * (Bearer و`NUXT_PUBLIC_SPA_COOKIE` غير مفعّل) المتصفح لم يكن يرسل
     * `shbkny_inf_ref` مع `POST /account/orders` ⇒ صفر عمولة من أي طلب أتمّه
     * متصفح حقيقي بعد نقر رابط تتبّع.
     *
     * `NUXT_PUBLIC_SPA_COOKIE` غير مضبوط في `web/.env`، فهذه الحالة مغطّاة.
     */
    await api('/api/v1/account/orders', { method: 'POST' })

    const [, options] = lastCall()
    expect(options.credentials).toBe('include')
  })

  it('sends credentials even for a guest request with no token', async () => {
    window.localStorage.clear()

    await api('/api/v1/stores')

    const [, options] = lastCall()
    expect(options.credentials).toBe('include')
    expect(options.headers).not.toMatchObject({
      Authorization: expect.anything(),
    })
  })

  it('never sends a caller-supplied credentials mode', async () => {
    await api('/api/v1/stores', { credentials: 'omit' })

    const [, options] = lastCall()
    expect(options.credentials).toBe('include')
  })
})