import { usePublicSettingsStore } from '~/stores/public-settings'

/**
 * الواجهة العامة للإعدادات المسموح بعرضها للعملاء.
 *
 * `fetchPublicSettings()` يحمي من تكرار الطلب داخل نفس المخزن (نفس
 * الطلب/الجلسة): بعد اكتمال الجلب الأول ترجع الفحص من الذاكرة مباشرة.
 * `str(key)` يقرأ قيمة مفتاح كسلسلة (`null` إن لم تكن محفوظة) حتى
 * تُبنى الـfallbacks من غير فحص إضافي.
 *
 * مثال:
 *   const site = usePublicSettings()
 *   await site.fetchPublicSettings()
 *   const logo = site.str('site.logo_url') ?? '/images/logo-sk.png'
 */
export function usePublicSettings() {
  const store = usePublicSettingsStore()

  const fetchPublicSettings = (): Promise<void> => store.fetchSettings()

  return {
    store,
    settings: store.settings,
    loading: store.loading,
    loaded: store.loaded,
    error: store.error,
    str: store.str,
    fetchPublicSettings,
  }
}
