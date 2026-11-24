import type { ApiEnvelope } from '~/types/auth'
import type { PaginationMeta } from '~/types/account'

export type AdminRole =
  | 'admin'
  | 'finance'
  | 'moderation'
  | 'marketing'
  | 'support'
  | 'store_management'
  /**
   * دور المطور: خطة التطوير فقط. ليس دور لوحات إدارة، لكنه محمول في نفس
   * قائمة الصلاحيات لأن `/api/v1/admin/dev-plans` محمي بـ`dev_plans.*`.
   */
  | 'developer'

export interface AdminSummaryUsers {
  total: number
  new_today: number
  new_7d: number
  active: number
  inactive: number
  by_role: Record<string, number>
}

export interface AdminSummaryStores {
  total: number
  active: number
  pending: number
  suspended: number
}
export interface AdminSummaryProducts {
  total: number
  active: number
}
export interface AdminSummaryOrders {
  total: number
  today: number
  paid: number
  completed: number
  cancelled: number
}
export interface AdminSummaryInfluencers {
  total: number
  active: number
}
export interface AdminSummaryCoupons {
  total: number
  active: number
}
export interface AdminSummaryReturns {
  requested: number
  completed: number
}
export interface AdminSummaryWithdrawals {
  pending: number
  paid: number
}
export interface AdminSummarySubscriptions {
  total: number
  active: number
}
export interface AdminSummary {
  users: AdminSummaryUsers
  stores: AdminSummaryStores
  products: AdminSummaryProducts
  orders: AdminSummaryOrders
  revenue_minor: number
  influencers: AdminSummaryInfluencers
  coupons: AdminSummaryCoupons
  returns: AdminSummaryReturns
  withdrawals: AdminSummaryWithdrawals
  subscriptions: AdminSummarySubscriptions
  audit: { total: number; today: number }
  moderation: { open_reports: number; resolved: number }
  feature_flags: { total: number; enabled: number }
  sessions: { total: number; today: number }
}

export interface AdminSetting {
  key: string
  value: unknown
  group: string
  is_public: boolean
}

/**
 * هوية المنصة (صور + نصوص) — من `GET /api/v1/admin/site-branding`.
 * الصور كروابط مطلقة (null إن لم تُرفَع بعد)، والنصوص null تعني
 * «استخدم النص الافتراضي في الواجهة».
 */
export interface SiteBranding {
  logo_url: string | null
  hero_background_url: string | null
  deals_banner_url: string | null
  cta_store_image_url: string | null
  cta_marketer_image_url: string | null
  deals_title: string | null
  deals_subtitle: string | null
  cta_store_title: string | null
  cta_store_subtitle: string | null
  cta_store_action: string | null
  cta_marketer_title: string | null
  cta_marketer_subtitle: string | null
  cta_marketer_action: string | null
}

export interface AdminSettingPayload {
  key: string
  value?: unknown
  group?: string
  is_public?: boolean
}

export interface FeatureFlag {
  key: string
  name: string
  description: string | null
  is_enabled: boolean
}

export interface FeatureFlagPayload {
  key: string
  name: string
  description?: string | null
  is_enabled: boolean
}

export interface LegalPage {
  key: string
  title: string
  content: string
  version: number
  is_active: boolean
  is_mandatory: boolean
  updated_at: string | null
}

export interface LegalPagePayload {
  key: string
  title: string
  content: string
  version?: number
  is_active: boolean
  is_mandatory?: boolean
}

export interface AuditLogEntry {
  id: number
  action: string
  actor_type: string
  actor_id: number | null
  entity_type: string
  entity_id: number
  old_values: Record<string, unknown>
  new_values: Record<string, unknown>
  ref: string | null
  ip: string | null
  user_agent: string | null
  created_at: string
}

export type PaginatedEnvelope<T> = ApiEnvelope<T[]> & {
  meta: { pagination: PaginationMeta }
}

export type UpdateMeta = {
  keys: string[]
  updated: number
}