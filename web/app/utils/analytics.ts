import type { AnalyticsEventType, AnalyticsPayload, CollectAnalyticsRequest } from '~/types/analytics'

const SESSION_KEY = 'shbk.analytics.session_id'

function makeSessionId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

export function getAnalyticsSessionId(): string {
  if (typeof window === 'undefined') {
    return ''
  }
  let id = window.localStorage.getItem(SESSION_KEY)
  if (!id) {
    id = makeSessionId()
    try {
      window.localStorage.setItem(SESSION_KEY, id)
    } catch {
      /* localStorage غير متاح — نكمل بمعرّف عابر */
    }
  }
  return id
}

export function detectAnalyticsDevice(): string {
  if (typeof navigator === 'undefined' || !navigator.userAgent) {
    return 'web'
  }
  return /android|iphone|ipad|mobile/i.test(navigator.userAgent) ? 'mobile_web' : 'web'
}

export function buildAnalyticsRequest(
  type: AnalyticsEventType,
  payload: AnalyticsPayload | undefined,
  sessionId: string,
): CollectAnalyticsRequest {
  const request: CollectAnalyticsRequest = {
    type,
    session_id: sessionId || undefined,
    device: detectAnalyticsDevice(),
  }
  if (payload && Object.keys(payload).length > 0) {
    request.payload = payload
  }
  return request
}