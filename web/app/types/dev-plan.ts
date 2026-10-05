import type { ApiEnvelope } from '~/types/auth'

export type DevPlanStatus = 'todo' | 'in_progress' | 'done' | 'deferred'

export type DevPlanIssueStatus = 'open' | 'closed'

export type DevPlanIssueSource = 'github' | 'local'

export type DevPlanIssueType = 'scope' | 'bug' | 'enhancement' | 'documentation'

export const DEV_PLAN_STATUSES: readonly DevPlanStatus[] = ['todo', 'in_progress', 'done', 'deferred']

export const DEV_PLAN_STATUS_LABELS: Record<DevPlanStatus, string> = {
  todo: 'لم يبدأ',
  in_progress: 'جارٍ التنفيذ',
  done: 'منجز',
  deferred: 'مؤجّل',
}

export const DEV_PLAN_STATUS_COLORS: Record<DevPlanStatus, string> = {
  todo: 'info',
  in_progress: 'warning',
  done: 'success',
  deferred: 'error',
}

export const DEV_PLAN_STATUS_ICONS: Record<DevPlanStatus, string> = {
  todo: 'mdi-circle-outline',
  in_progress: 'mdi-progress-clock',
  done: 'mdi-check-circle-outline',
  deferred: 'mdi-pause-circle-outline',
}

export const DEV_PLAN_ISSUE_TYPE_LABELS: Record<DevPlanIssueType, string> = {
  scope: 'نطاق',
  bug: 'خلل',
  enhancement: 'تحسين',
  documentation: 'توثيق',
}

/** issue في الخطة — `source` يحدد إن كان مستوردًا من GitHub أم أُنشئ محليًا. */
export interface DevPlanIssue {
  id: number
  source: DevPlanIssueSource
  source_number: number | null
  source_url: string | null
  title: string
  body: string | null
  status: DevPlanIssueStatus
  local_status: DevPlanStatus
  issue_type: DevPlanIssueType | null
  milestone: string | null
  labels: string[]
  sort_order: number
  dev_plan_scope_id: number | null
  dev_plan_item_id: number | null
}

/** بند خطة — العنوان نص حرفي طويل من PLAN.md فيصل كاملًا ويقصّه العرض. */
export interface DevPlanItem {
  id: number
  code: string | null
  title: string
  is_done: boolean
  status: DevPlanStatus
  sort_order: number
  notes: string | null
  issues: DevPlanIssue[]
}

export interface DevPlanScope {
  id: number
  code: string
  title: string
  sort_order: number
  status: DevPlanStatus
  /** مشتق من بادئة الكود: 3.3 ⇐ 3. لا يوجد جدول مراحل. */
  phase: number
  items: DevPlanItem[]
  issues: DevPlanIssue[]
}

export interface DevPlanCounts {
  scopes: number
  items: number
  issues: number
  done: number
  in_progress: number
  todo: number
  deferred: number
}

export interface DevPlanMeta {
  counts: DevPlanCounts
  /** issues غير مرتبطة بأي نطاق — issue النطاق يظهر داخل نطاقه فقط. */
  standalone_issues: DevPlanIssue[]
}

export type DevPlanEnvelope = ApiEnvelope<DevPlanScope[]> & { meta: DevPlanMeta }

export interface DevPlanIssuePayload {
  title: string
  body?: string | null
  local_status: DevPlanStatus
  issue_type?: DevPlanIssueType | null
  dev_plan_scope_id?: number | null
  dev_plan_item_id?: number | null
  milestone?: string | null
}
