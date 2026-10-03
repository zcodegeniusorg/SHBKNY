export const ANALYTICS_EVENT_TYPES = [
  'product_view',
  'store_view',
  'influencer_view',
  'search',
  'banner_impression',
  'banner_click',
  'add_to_cart',
  'remove_from_cart',
  'checkout_started',
  'purchase',
  'refund',
  'affiliate_click',
  'follow',
  'unfollow',
  'favorite',
  'review',
] as const

export type AnalyticsEventType = (typeof ANALYTICS_EVENT_TYPES)[number]

export type AnalyticsPayload = Record<string, unknown>

export interface CollectAnalyticsRequest {
  type: AnalyticsEventType
  session_id?: string
  device?: string
  payload?: AnalyticsPayload
}

export interface AnalyticsEnvelope {
  data: Record<string, never>
  meta: Record<string, unknown>
  errors: unknown[]
}