import type { ApiEnvelope } from '~/types/auth'
import type { PaginationMeta } from '~/types/account'

export type AdminRole =
  | 'super_admin'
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

export interface AdminSummary {
  users: AdminSummaryUsers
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