import { useAuthStore } from '~/stores/auth'
import { isDeveloperRole } from '~/utils/admin-access'

/**
 * حماية `/dev/plan`.
 *
 * الدور `developer` ليس دور لوحة إدارة ولا يملك أي صلاحية أخرى، فالفحص
 * قائم بذاته. الخادم يرفض الطلب بـ403 في كل الأحوال لو مرّ من هنا خطأً
 * (المسار محمي بـ`permission:dev_plans.view`).
 */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return

  const auth = useAuthStore()
  if (!auth.isAuthenticated) {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }

  /* المستخدم المخزّن أولًا حتى لا يتجمد الانتقال داخل SPA. */
  let user = auth.user
  if (!user) user = await auth.fetchMe()

  if (!user || !isDeveloperRole(user.role)) {
    return navigateTo('/')
  }
})
