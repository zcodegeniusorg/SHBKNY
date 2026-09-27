import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { AdminSetting, FeatureFlag, LegalPage } from '~/types/admin'

vi.mock('~/utils/http', () => ({
  api: vi.fn(),
  mapFetchError: (error: unknown) => error,
  ShkHttpError: class ShkHttpError extends Error {
    code = 'request_failed'
    details: Record<string, string[]> = {}
    status = 0
  },
}))

import { api } from '~/utils/http'
import { useAdminStore } from '~/stores/admin'
import { useAuthStore } from '~/stores/auth'

const mockedApi = vi.mocked(api)

function envelope(data: unknown, meta: Record<string, unknown> = {}) {
  return { data, meta, errors: [] }
}

const paginationMeta = {
  current_page: 1,
  per_page: 15,
  total: 2,
  last_page: 1,
  from: 1,
  to: 2,
}

const setting: AdminSetting = { key: 'site.name', value: 'SHBKNY', group: 'general', is_public: true }
const flag: FeatureFlag = { key: 'user.registration', name: 'التسجيل مفتوح', description: null, is_enabled: true }
const legalPage: LegalPage = {
  key: 'terms',
  title: 'الشروط والأحكام',
  content: 'نص الشروط',
  version: 1,
  is_active: true,
  is_mandatory: true,
  updated_at: null,
}

describe('admin store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    mockedApi.mockReset()
    const auth = useAuthStore()
    auth.token = 'test-token'
  })

  it('fetchSummary stores the summary payload', async () => {
    const summary = {
      users: { total: 10, new_today: 1, new_7d: 3, active: 8, inactive: 2, by_role: { customer: 8 } },
      audit: { total: 120, today: 5 },
      moderation: { open_reports: 2, resolved: 50 },
      feature_flags: { enabled: 1, total: 2 },
      sessions: { total: 4, today: 1 },
    }
    mockedApi.mockResolvedValueOnce(envelope(summary))
    const store = useAdminStore()

    await store.fetchSummary()

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/admin/dashboard/summary', expect.any(Object))
    expect(store.summary?.users.total).toBe(10)
    expect(store.summaryError).toBe('')
  })

  it('fetchSettings requests a large per_page and stores the list', async () => {
    mockedApi.mockResolvedValueOnce(envelope([setting], { pagination: paginationMeta }))
    const store = useAdminStore()

    await store.fetchSettings()

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/admin/settings?per_page=100', expect.any(Object))
    expect(store.settings).toEqual([setting])
  })

  it('saveSettings PUTs the payload then refreshes the list', async () => {
    mockedApi.mockResolvedValueOnce(envelope(null, { keys: ['site.name'], updated: 1 }))
    mockedApi.mockResolvedValueOnce(envelope([setting], { pagination: paginationMeta }))
    const store = useAdminStore()

    const meta = await store.saveSettings([{ key: 'site.name', value: 'SHBKNY' }])

    expect(mockedApi).toHaveBeenNthCalledWith(
      1,
      '/api/v1/admin/settings',
      expect.objectContaining({ method: 'PUT', body: { settings: [{ key: 'site.name', value: 'SHBKNY' }] } }),
    )
    expect(meta.updated).toBe(1)
    expect(store.settings).toEqual([setting])
  })

  it('fetchFlags stores enabled flags', async () => {
    mockedApi.mockResolvedValueOnce(envelope([flag], { pagination: paginationMeta }))
    const store = useAdminStore()

    await store.fetchFlags()

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/admin/feature-flags?per_page=100', expect.any(Object))
    expect(store.flags).toEqual([flag])
  })

  it('saveFlags sends the feature_flags body', async () => {
    mockedApi.mockResolvedValueOnce(envelope(null, { keys: ['user.registration'], updated: 1 }))
    mockedApi.mockResolvedValueOnce(envelope([flag], { pagination: paginationMeta }))
    const store = useAdminStore()

    const meta = await store.saveFlags([{ key: 'user.registration', name: 'التسجيل مفتوح', is_enabled: true }])

    expect(mockedApi).toHaveBeenNthCalledWith(
      1,
      '/api/v1/admin/feature-flags',
      expect.objectContaining({ body: { feature_flags: [{ key: 'user.registration', name: 'التسجيل مفتوح', is_enabled: true }] } }),
    )
    expect(meta.updated).toBe(1)
  })

  it('fetchLegalPages stores the list', async () => {
    mockedApi.mockResolvedValueOnce(envelope([legalPage], { pagination: paginationMeta }))
    const store = useAdminStore()

    await store.fetchLegalPages()

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/admin/legal-pages?per_page=100', expect.any(Object))
    expect(store.legalPages).toEqual([legalPage])
  })

  it('saveLegalPages sends the legal_pages body and refreshes', async () => {
    mockedApi.mockResolvedValueOnce(envelope(null, { keys: ['terms'], updated: 1 }))
    mockedApi.mockResolvedValueOnce(envelope([legalPage], { pagination: paginationMeta }))
    const store = useAdminStore()

    const meta = await store.saveLegalPages([
      { key: 'terms', title: 'الشروط والأحكام', content: 'نص الشروط', version: 1, is_active: true, is_mandatory: true },
    ])

    expect(mockedApi).toHaveBeenNthCalledWith(
      1,
      '/api/v1/admin/legal-pages',
      expect.objectContaining({ method: 'PUT' }),
    )
    expect(meta.updated).toBe(1)
  })

  it('fetchAuditLogs builds query params from filters and stores meta', async () => {
    mockedApi.mockResolvedValueOnce({ data: [], meta: { pagination: paginationMeta }, errors: [] })
    const store = useAdminStore()
    store.setAuditFilters({ action: 'admin.settings.update', entity_type: 'App\\Models\\Setting', ref: 'x' })

    await store.fetchAuditLogs(2)

    expect(mockedApi).toHaveBeenCalledWith(
      '/api/v1/admin/audit-logs?page=2&per_page=15&action=admin.settings.update&entity_type=App%5CModels%5CSetting&ref=x',
      expect.any(Object),
    )
    expect(store.auditLogs).toEqual([])
    expect(store.auditMeta?.total).toBe(2)
  })
})