import { useAdminStore } from '~/stores/admin'
import { useAuthStore } from '~/stores/auth'
import { can as hasPermission, isAdminRole } from '~/utils/admin-access'
import type { AdminPermission } from '~/utils/admin-access'
import { mapFetchError } from '~/utils/http'

/**
 * Thin wrapper over the admin store plus role/permission helpers for the admin panel.
 */
export function useAdmin() {
  const store = useAdminStore()
  const auth = useAuthStore()

  const role = computed(() => auth.user?.role)

  const isAdmin = computed(() => isAdminRole(role.value))

  function can(permission: AdminPermission): boolean {
    return hasPermission(role.value, permission)
  }

  return {
    store,
    role,
    isAdmin,
    can,
    toError: mapFetchError,
  }
}