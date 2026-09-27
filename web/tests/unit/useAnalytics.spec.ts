import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('~/utils/http', () => ({
  api: vi.fn(),
}))

import { api } from '~/utils/http'
import { useAnalytics } from '~/composables/useAnalytics'

const mockedApi = vi.mocked(api)

describe('useAnalytics', () => {
  beforeEach(() => {
    window.localStorage.clear()
    mockedApi.mockReset()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('track posts a collect request with type, session and payload', async () => {
    mockedApi.mockResolvedValue({ data: {}, meta: {}, errors: [] })
    const { track } = useAnalytics()

    track('banner_click', { position: 'top' })

    await Promise.resolve()
    await Promise.resolve()

    const call = mockedApi.mock.calls[0]
    expect(call[0]).toBe('/api/v1/analytics/collect')
    expect(call[1]).toEqual({
      method: 'POST',
      body: expect.objectContaining({
        type: 'banner_click',
        payload: { position: 'top' },
        session_id: expect.any(String),
        device: expect.any(String),
      }),
    })
  })

  it('track stays silent when collecting two events keeps the same session id', async () => {
    mockedApi.mockResolvedValue({ data: {}, meta: {}, errors: [] })
    const { track } = useAnalytics()

    track('favorite')
    track('unfollow')

    await Promise.resolve()
    await Promise.resolve()
    await Promise.resolve()
    await Promise.resolve()

    expect(mockedApi).toHaveBeenCalledTimes(2)
    const firstBody = mockedApi.mock.calls[0][1]?.body as { session_id?: string }
    const secondBody = mockedApi.mock.calls[1][1]?.body as { session_id?: string }
    expect(secondBody.session_id).toBe(firstBody.session_id)
  })

  it('track swallows network failures without throwing', async () => {
    mockedApi.mockRejectedValue(new Error('offline'))
    const { track } = useAnalytics()

    expect(() => track('search', { q: 'x' })).not.toThrow()
  })
})