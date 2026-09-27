import { useAuthStore } from '~/stores/auth'
import { isAdminRole } from '~/utils/admin-access'

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) {
    return
  }

  const auth = useAuthStore()
  if (!auth.isAuthenticated) {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }

  // Use cached user first to prevent blocking SPA transitions
  let user = auth.user
  if (!user) {
    user = await auth.fetchMe()
  }

  if (!user || !isAdminRole(user.role)) {
    return navigateTo('/')
  }
})