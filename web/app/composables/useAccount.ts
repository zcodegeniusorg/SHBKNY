import { useAccountStore } from '~/stores/account'
import { mapFetchError, ShkHttpError } from '~/utils/http'

function fieldErrors(error: unknown, field: string): string[] {
  const mapped = error instanceof ShkHttpError ? error : mapFetchError(error)
  return mapped.details[field] ?? []
}

/**
 * Thin wrapper over the account store plus helpers for turning backend
 * errors into displayable field/alert messages.
 */
export function useAccount() {
  const store = useAccountStore()

  return {
    store,
    profile: store.profile,
    addresses: store.addresses,
    fieldErrors,
    toError: mapFetchError,
  }
}