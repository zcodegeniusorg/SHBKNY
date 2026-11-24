import { defineStore } from 'pinia'
import type {
  AdminSetting,
  AdminSettingPayload,
  AdminSummary,
  AuditLogEntry,
  FeatureFlag,
  FeatureFlagPayload,
  LegalPage,
  LegalPagePayload,
  PaginatedEnvelope,
  SiteBranding,
  UpdateMeta,
} from '~/types/admin'
import type { ApiEnvelope } from '~/types/auth'
import type { PaginationMeta } from '~/types/account'
import { useAuthStore } from '~/stores/auth'
import { api } from '~/utils/http'

export interface AuditFilters {
  action?: string
  entity_type?: string
  ref?: string
}

export const useAdminStore = defineStore('admin', () => {
  const auth = useAuthStore()
  const authHeaders = () => ({ Authorization: `Bearer ${auth.token}` })

  const summary = ref<AdminSummary | null>(null)
  const summaryLoading = ref(false)
  const summaryError = ref('')

  const settings = ref<AdminSetting[]>([])
  const settingsLoading = ref(false)
  const settingsError = ref('')
  const settingsSaving = ref(false)

  const flags = ref<FeatureFlag[]>([])
  const flagsLoading = ref(false)
  const flagsError = ref('')
  const flagsSaving = ref(false)

  const legalPages = ref<LegalPage[]>([])
  const legalPagesLoading = ref(false)
  const legalPagesError = ref('')
  const legalPagesSaving = ref(false)

  const auditLogs = ref<AuditLogEntry[]>([])
  const auditMeta = ref<PaginationMeta | null>(null)
  const auditLoading = ref(false)
  const auditError = ref('')
  const auditFilters = ref<AuditFilters>({})

  const branding = ref<SiteBranding | null>(null)
  const brandingLoading = ref(false)
  const brandingError = ref('')

  async function fetchSummary(): Promise<AdminSummary> {
    summaryLoading.value = true
    summaryError.value = ''
    try {
      const res = await api<ApiEnvelope<AdminSummary>>('/api/v1/admin/dashboard/summary', { headers: authHeaders() })
      summary.value = res.data
      return res.data
    } catch (error) {
      summaryError.value = (error as Error).message
      throw error
    } finally {
      summaryLoading.value = false
    }
  }

  async function fetchSettings(): Promise<AdminSetting[]> {
    settingsLoading.value = true
    settingsError.value = ''
    try {
      const res = await api<PaginatedEnvelope<AdminSetting>>('/api/v1/admin/settings?per_page=100', {
        headers: authHeaders(),
      })
      settings.value = res.data
      return res.data
    } catch (error) {
      settingsError.value = (error as Error).message
      throw error
    } finally {
      settingsLoading.value = false
    }
  }

  async function saveSettings(items: AdminSettingPayload[]): Promise<UpdateMeta> {
    settingsSaving.value = true
    try {
      const res = await api<ApiEnvelope<null> & { meta: UpdateMeta }>('/api/v1/admin/settings', {
        method: 'PUT',
        headers: authHeaders(),
        body: { settings: items },
      })
      await fetchSettings()
      return res.meta
    } finally {
      settingsSaving.value = false
    }
  }

  async function fetchFlags(): Promise<FeatureFlag[]> {
    flagsLoading.value = true
    flagsError.value = ''
    try {
      const res = await api<PaginatedEnvelope<FeatureFlag>>('/api/v1/admin/feature-flags?per_page=100', {
        headers: authHeaders(),
      })
      flags.value = res.data
      return res.data
    } catch (error) {
      flagsError.value = (error as Error).message
      throw error
    } finally {
      flagsLoading.value = false
    }
  }

  async function saveFlags(items: FeatureFlagPayload[]): Promise<UpdateMeta> {
    flagsSaving.value = true
    try {
      const res = await api<ApiEnvelope<null> & { meta: UpdateMeta }>('/api/v1/admin/feature-flags', {
        method: 'PUT',
        headers: authHeaders(),
        body: { feature_flags: items },
      })
      await fetchFlags()
      return res.meta
    } finally {
      flagsSaving.value = false
    }
  }

  async function fetchLegalPages(): Promise<LegalPage[]> {
    legalPagesLoading.value = true
    legalPagesError.value = ''
    try {
      const res = await api<PaginatedEnvelope<LegalPage>>('/api/v1/admin/legal-pages?per_page=100', {
        headers: authHeaders(),
      })
      legalPages.value = res.data
      return res.data
    } catch (error) {
      legalPagesError.value = (error as Error).message
      throw error
    } finally {
      legalPagesLoading.value = false
    }
  }

  async function saveLegalPages(items: LegalPagePayload[]): Promise<UpdateMeta> {
    legalPagesSaving.value = true
    try {
      const res = await api<ApiEnvelope<null> & { meta: UpdateMeta }>('/api/v1/admin/legal-pages', {
        method: 'PUT',
        headers: authHeaders(),
        body: { legal_pages: items },
      })
      await fetchLegalPages()
      return res.meta
    } finally {
      legalPagesSaving.value = false
    }
  }

  async function fetchAuditLogs(page = 1): Promise<AuditLogEntry[]> {
    auditLoading.value = true
    auditError.value = ''
    try {
      const params = new URLSearchParams({ page: String(page), per_page: '15' })
      if (auditFilters.value.action) params.set('action', auditFilters.value.action)
      if (auditFilters.value.entity_type) params.set('entity_type', auditFilters.value.entity_type)
      if (auditFilters.value.ref) params.set('ref', auditFilters.value.ref)
      const res = await api<PaginatedEnvelope<AuditLogEntry>>(`/api/v1/admin/audit-logs?${params.toString()}`, {
        headers: authHeaders(),
      })
      auditLogs.value = res.data
      auditMeta.value = res.meta.pagination
      return res.data
    } catch (error) {
      auditError.value = (error as Error).message
      throw error
    } finally {
      auditLoading.value = false
    }
  }

  function setAuditFilters(next: AuditFilters) {
    auditFilters.value = next
  }

  function toFormData(payload: Record<string, unknown>): FormData | null {
    const values = Object.entries(payload)
    const hasFile = values.some(([, v]) => v instanceof File)

    if (!hasFile) {
      return null
    }

    const fd = new FormData()
    for (const [key, value] of values) {
      if (value === undefined || value === null) {
        continue
      }
      fd.append(key, value instanceof File ? value : String(value))
    }

    return fd
  }

  /**
   * تعديل بانرات صفحة متجر (عروض/هدية) من لوحة الأدمن — نفس سلوك لوحة التاجر
   * لكن عبر المسار الإداري `PATCH /admin/stores/{id}/banners`.
   */
  async function updateStoreBanners(
    storeId: number,
    payload: Record<string, unknown>,
  ): Promise<ApiEnvelope<Record<string, unknown>>> {
    const fd = toFormData(payload)
    let body: object = payload
    let method = 'PATCH'
    if (fd) {
      // PHP لا يقرأ multipart مع PATCH — نرسل POST مع _method=PATCH.
      fd.append('_method', 'PATCH')
      body = fd
      method = 'POST'
    }

    return api<ApiEnvelope<Record<string, unknown>>>(`/api/v1/admin/stores/${storeId}/banners`, {
      method,
      headers: authHeaders(),
      body,
    })
  }

  /** جلب هوية المنصة الحالية (صور ونصوص) من `GET /admin/site-branding`. */
  async function fetchBranding(): Promise<SiteBranding> {
    brandingLoading.value = true
    brandingError.value = ''
    try {
      const res = await api<ApiEnvelope<SiteBranding>>('/api/v1/admin/site-branding', { headers: authHeaders() })
      branding.value = res.data
      return res.data
    } catch (error) {
      brandingError.value = (error as Error).message
      throw error
    } finally {
      brandingLoading.value = false
    }
  }

  /**
   * تحديث هوية المنصة — الصور ترفع مع FormData (POST + `_method=PUT`
   * لأن PHP لا يقرأ multipart مع PUT)، والنصوص تُرسل JSON عاديًا.
   */
  async function updateSiteBranding(payload: Record<string, unknown>): Promise<SiteBranding> {
    const fd = toFormData(payload)
    let body: object = payload
    let method = 'PUT'
    if (fd) {
      fd.append('_method', 'PUT')
      body = fd
      method = 'POST'
    }

    const res = await api<ApiEnvelope<SiteBranding>>('/api/v1/admin/site-branding', {
      method,
      headers: authHeaders(),
      body,
    })
    branding.value = res.data
    return res.data
  }

  return {
    summary,
    summaryLoading,
    summaryError,
    settings,
    settingsLoading,
    settingsError,
    settingsSaving,
    flags,
    flagsLoading,
    flagsError,
    flagsSaving,
    legalPages,
    legalPagesLoading,
    legalPagesError,
    legalPagesSaving,
    auditLogs,
    auditMeta,
    auditLoading,
    auditError,
    auditFilters,
    branding,
    brandingLoading,
    brandingError,
    fetchBranding,
    updateSiteBranding,
    fetchSummary,
    fetchSettings,
    saveSettings,
    fetchFlags,
    saveFlags,
    fetchLegalPages,
    saveLegalPages,
    fetchAuditLogs,
    setAuditFilters,
    updateStoreBanners,
  }
})