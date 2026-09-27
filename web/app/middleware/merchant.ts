import { useAuthStore } from '~/stores/auth'
import { useMerchantStoreState } from '~/stores/merchant'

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
  if (!user) {
    return navigateTo('/')
  }

  // Merchant by role, or owner of an existing store (حتى لو لم يرتبط الدور بعد)
  if (user.role === 'store') {
    return
  }

  const merchant = useMerchantStoreState()
  try {
    await merchant.fetchStore()
  } catch {
    /* ignore — 404 يعني لا متجر */
  }
  if (merchant.store) {
    return
  }

  return navigateTo('/')
})