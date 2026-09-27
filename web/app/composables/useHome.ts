import { useHomeStore } from '~/stores/home'
import { mapFetchError } from '~/utils/http'

/**
 * Facade فوق مخزن الصفحة الرئيسية (أقسام الديناميكية من GET /api/v1/home).
 */
export function useHome() {
  const store = useHomeStore()

  return {
    store,
    sections: store.sections,
    loading: store.loading,
    error: store.error,
    hasSections: store.hasSections,
    toError: mapFetchError,
  }
}