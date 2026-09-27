import { useAuthStore } from '~/stores/auth'
import { mapFetchError, ShkHttpError } from '~/utils/http'

function fieldErrors(error: unknown, field: string): string[] {
  const mapped = error instanceof ShkHttpError ? error : mapFetchError(error)
  return mapped.details[field] ?? []
}

/**
 * Thin wrapper over the auth store plus helpers for turning backend errors
 * into displayable field/alert messages.
 */
export function useAuth() {
  const store = useAuthStore()

  return {
    store,
    user: store.user,
    token: store.token,
    isAuthenticated: store.isAuthenticated,
    pendingPurpose: store.pendingPurpose,
    pendingContact: store.pendingContact,
    fieldErrors,
    toError: mapFetchError,
  }
}