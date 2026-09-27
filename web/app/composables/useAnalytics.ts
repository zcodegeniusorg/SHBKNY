import { api } from '~/utils/http'
import { buildAnalyticsRequest, getAnalyticsSessionId } from '~/utils/analytics'
import type { AnalyticsEnvelope, AnalyticsEventType, AnalyticsPayload } from '~/types/analytics'

/**
 * تتبّع الأحداث من الواجهات (قسم 97). إطلاق النار والنسيان (fire-and-forget):
 * لا يُربط بحياة الصفحة ولا يرفع أخطاء — أي فشل في الجمع يُسكَت.
 */
export function useAnalytics() {
  function track(type: AnalyticsEventType, payload?: AnalyticsPayload): void {
    if (typeof window === 'undefined') {
      return
    }
    const request = buildAnalyticsRequest(type, payload, getAnalyticsSessionId())
    void api<AnalyticsEnvelope>('/api/v1/analytics/collect', { method: 'POST', body: request }).catch(() => {
      /* تجاهل — الأداء أهم من الأحداث */
    })
  }

  return { track }
}