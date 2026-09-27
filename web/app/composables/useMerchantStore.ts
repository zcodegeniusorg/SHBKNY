import { useMerchantStoreState } from '~/stores/merchant'
import { mapFetchError, ShkHttpError } from '~/utils/http'

function fieldErrors(error: unknown, field: string): string[] {
  const mapped = error instanceof ShkHttpError ? error : mapFetchError(error)
  return mapped.details[field] ?? []
}

/**
 * Thin wrapper over the merchant store plus helpers for turning backend
 * errors into displayable field/alert messages.
 */
export function useMerchantStore() {
  const state = useMerchantStoreState()

  return {
    state,
    store: state.store,
    fieldErrors,
    toError: mapFetchError,
  }
}
