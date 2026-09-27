import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { buildAnalyticsRequest, detectAnalyticsDevice, getAnalyticsSessionId } from '~/utils/analytics'

describe('analytics helpers', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('buildAnalyticsRequest attaches the session and a web device', () => {
    const request = buildAnalyticsRequest('search', undefined, 'sess-1')

    expect(request.type).toBe('search')
    expect(request.session_id).toBe('sess-1')
    expect(request.device).toBe('web')
    expect(request.payload).toBeUndefined()
  })

  it('buildAnalyticsRequest includes the payload when it is non-empty', () => {
    const request = buildAnalyticsRequest('product_view', { product_slug: 'macbook', qty: 1 }, 'sess-2')

    expect(request.payload).toEqual({ product_slug: 'macbook', qty: 1 })
  })

  it('getAnalyticsSessionId persists the same id across calls', () => {
    const first = getAnalyticsSessionId()
    const second = getAnalyticsSessionId()

    expect(first).not.toBe('')
    expect(second).toBe(first)
  })

  it('detectAnalyticsDevice reports mobile web for a mobile user agent', () => {
    vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)')

    expect(detectAnalyticsDevice()).toBe('mobile_web')
  })
})