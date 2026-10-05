import type {
  DevPlanEnvelope,
  DevPlanIssue,
  DevPlanIssuePayload,
  DevPlanItem,
  DevPlanScope,
  DevPlanStatus,
} from '~/types/dev-plan'
import { api, mapFetchError } from '~/utils/http'
import { deriveDevPlanScopeStatus } from '~/utils/dev-plan-status'

/**
 * خطة التطوير — شجرة النطاقات والبنود والـissues.
 *
 * الشجرة كلها في طلب واحد: 44 نطاقًا و388 بندًا، والفلاتر تُمرَّر للخادم عبر
 * query params (`status`/`phase`/`issue_type`/`q`). لا يوجد أي اتصال بـGitHub.
 */
export function useDevPlan() {
  const scopes = ref<DevPlanScope[]>([])
  const standaloneIssues = ref<DevPlanIssue[]>([])
  const counts = ref({
    scopes: 0,
    items: 0,
    issues: 0,
    done: 0,
    in_progress: 0,
    todo: 0,
    deferred: 0,
  })

  const loading = ref(false)
  const saving = ref(false)
  const error = ref('')
  const loaded = ref(false)

  /** النطاق المفتوح في القائمة الجانبية. */
  const activeScopeCode = ref<string>('')

  const activeScope = computed<DevPlanScope | null>(
    () => scopes.value.find((scope) => scope.code === activeScopeCode.value) ?? null,
  )

  async function load(filters: Record<string, string> = {}): Promise<void> {
    loading.value = true
    error.value = ''

    try {
      const params = new URLSearchParams()
      for (const [key, value] of Object.entries(filters)) {
        if (value.trim()) params.set(key, value.trim())
      }

      const query = params.toString()
      const res = await api<DevPlanEnvelope>(`/api/v1/admin/dev-plans${query ? `?${query}` : ''}`)

      scopes.value = res.data
      counts.value = res.meta.counts
      standaloneIssues.value = res.meta.standalone_issues ?? []

      /* أول نطاق عند أول تحميل، وإلا أول نطاق مطابق للفلتر الحالي. */
      if (!activeScopeCode.value || !res.data.some((s) => s.code === activeScopeCode.value)) {
        activeScopeCode.value = res.data[0]?.code ?? ''
      }

      loaded.value = true
    } catch (err) {
      error.value = mapFetchError(err).message
    } finally {
      loading.value = false
    }
  }

  async function updateScope(id: number, status: DevPlanStatus): Promise<DevPlanScope | null> {
    return patch<DevPlanScope>(`/api/v1/admin/dev-plans/scopes/${id}`, { status }, 'scopes')
  }

  async function updateItem(id: number, status: DevPlanStatus): Promise<DevPlanItem | null> {
    return patch<DevPlanItem>(`/api/v1/admin/dev-plans/items/${id}`, { status }, 'items')
  }

  /**
   * تحديث الحالة في مكانه في الشجرة دون إعادة تحميل الطلب كله:
   * البند يحدّث حالته و`is_done`، والنطاق يعيد الاشتقاق من بنوده.
   */
  async function patch<T extends DevPlanScope | DevPlanItem>(
    path: string,
    body: Record<string, unknown>,
    target: 'scopes' | 'items',
  ): Promise<T | null> {
    saving.value = true
    error.value = ''

    try {
      const res = await api<{ data: T }>(path, { method: 'PATCH', body })

      if (target === 'scopes') {
        const scope = res.data as DevPlanScope
        const index = scopes.value.findIndex((s) => s.id === scope.id)
        if (index !== -1) {
          scopes.value[index] = {
            ...scopes.value[index]!,
            status: scope.status,
            items: scopes.value[index]!.items,
            issues: scopes.value[index]!.issues,
          }
        }
        recountItems()
        return scope as T
      }

      const item = res.data as DevPlanItem
      const scope = scopes.value.find((s) => s.items.some((i) => i.id === item.id))
      if (scope) {
        const index = scope.items.findIndex((i) => i.id === item.id)
        if (index !== -1) {
          scope.items[index] = { ...scope.items[index]!, status: item.status, is_done: item.is_done }
        }
        /* حالة النطاق تُشتق في الخادم وتُعاد معه. */
        scope.status = deriveDevPlanScopeStatus(scope)
      }
      recountItems()
      return item as T
    } catch (err) {
      error.value = mapFetchError(err).message
      return null
    } finally {
      saving.value = false
    }
  }

  /** إعادة حساب العدادات من الشجرة الحالية بعد أي تغيير محلي. */
  function recountItems(): void {
    const items = scopes.value.flatMap((scope) => scope.items)
    counts.value = {
      ...counts.value,
      items: items.length,
      done: items.filter((i) => i.status === 'done').length,
      in_progress: items.filter((i) => i.status === 'in_progress').length,
      todo: items.filter((i) => i.status === 'todo').length,
      deferred: items.filter((i) => i.status === 'deferred').length,
    }
  }

  async function createIssue(payload: DevPlanIssuePayload): Promise<DevPlanIssue | null> {
    saving.value = true
    error.value = ''

    try {
      const res = await api<{ data: DevPlanIssue }>('/api/v1/admin/dev-plans/issues', {
        method: 'POST',
        body: payload,
      })

      /* issue محلي داخل نطاق: يظهر في النطاق مباشرة بلا إعادة تحميل. */
      const scope = scopes.value.find((s) => s.id === res.data.dev_plan_scope_id)
      if (scope) {
        scope.issues.push(res.data)
        counts.value = { ...counts.value, issues: counts.value.issues + 1 }
      } else {
        standaloneIssues.value.unshift(res.data)
      }

      return res.data
    } catch (err) {
      error.value = mapFetchError(err).message
      return null
    } finally {
      saving.value = false
    }
  }

  /**
   * إنهاء issue أو إعادة فتحه.
   *
   * يعدّل `local_status` فقط في الخادم؛ حالة GitHub التاريخية تبقى كما
   * استُوردت. التحديث في مكانه (بند / نطاق / مستقل) بلا إعادة تحميل،
   * والبحث عن الـissue في الشجرة كلها لتحديث كل نسخة مرتبطة.
   */
  async function updateIssue(id: number, status: DevPlanStatus): Promise<DevPlanIssue | null> {
    saving.value = true
    error.value = ''

    try {
      const res = await api<{ data: DevPlanIssue }>(`/api/v1/admin/dev-plans/issues/${id}`, {
        method: 'PATCH',
        body: { local_status: status },
      })

      for (const scope of scopes.value) {
        const inScope = scope.issues.findIndex((issue) => issue.id === id)
        if (inScope !== -1) scope.issues[inScope] = res.data

        for (const item of scope.items) {
          const inItem = item.issues.findIndex((issue) => issue.id === id)
          if (inItem !== -1) item.issues[inItem] = res.data
        }
      }

      const standalone = standaloneIssues.value.findIndex((issue) => issue.id === id)
      if (standalone !== -1) standaloneIssues.value[standalone] = res.data

      return res.data
    } catch (err) {
      error.value = mapFetchError(err).message
      return null
    } finally {
      saving.value = false
    }
  }

  return {
    scopes,
    standaloneIssues,
    counts,
    loading,
    saving,
    error,
    loaded,
    activeScopeCode,
    activeScope,
    load,
    updateScope,
    updateItem,
    updateIssue,
    createIssue,
  }
}
