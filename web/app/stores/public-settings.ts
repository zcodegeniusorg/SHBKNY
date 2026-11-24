import { defineStore } from 'pinia'
import type { PublicSettingsEnvelope } from '~/types/public-settings'
import { api } from '~/utils/http'

/**
 * مخزن الإعدادات العامة المعروضة للعملاء (من `GET /api/v1/settings`).
 *
 * يُجلب مرة واحدة لكل جلسة: الخادم يخزّن الـsettings بذاكرة مع تاگات
 * `settings`، والفرنت يمنع تكرار الطلب داخل نفس الجلسة (نقطة 5 من خطة
 * إزالة الداتا الثابتة).
 */
export const usePublicSettingsStore = defineStore('public-settings', () => {
  const settings = ref<Record<string, unknown>>({})
  const loading = ref(false)
  const loaded = ref(false)
  const error = ref('')

  /**
   * يعيد قيمة المفتاح كسلسلة — قيمة غائبة أو `null` ترجع `null`.
   * القيم غير النصية (أعداد/أصناف) تُمثَّل بنصّها كما جاءت من الـAPI.
   */
  function str(key: string): string | null {
    const value = settings.value[key]
    if (value === null || value === undefined) {
      return null
    }
    return typeof value === 'string' ? value : String(value)
  }

  async function fetchSettings(): Promise<void> {
    if (loaded.value || loading.value) {
      return
    }
    loading.value = true
    error.value = ''
    try {
      const res = await api<PublicSettingsEnvelope>('/api/v1/settings')
      const next: Record<string, unknown> = {}
      for (const item of res.data ?? []) {
        next[item.key] = item.value
      }
      settings.value = next
      loaded.value = true
    } catch (err) {
      error.value = (err as Error).message
    } finally {
      loading.value = false
    }
  }

  return {
    settings,
    loading,
    loaded,
    error,
    str,
    fetchSettings,
  }
})
