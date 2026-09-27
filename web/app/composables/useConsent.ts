import { useConsentStore } from '~/stores/consent'
import { mapFetchError } from '~/utils/http'

/**
 * Facade فوق مخزن الموافقات (السياسات الإلزامية للمستخدم الحالي).
 */
export function useConsent() {
  const store = useConsentStore()

  return {
    store,
    toError: mapFetchError,
  }
}