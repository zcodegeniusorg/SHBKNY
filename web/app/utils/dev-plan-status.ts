import type { DevPlanScope, DevPlanStatus } from '~/types/dev-plan'

/**
 * اشتقاق حالة النطاق من بنوده — نسخة العميل من قاعدة
 * `UpdateDevPlanStatusAction` في الخادم.
 *
 * لزمت لأن `PATCH .../items/{id}` يعيد البند فقط، فيبقى شريط حالة النطاق
 * قديمًا في الواجهة ما لم نُشتقّه هنا. القاعدتان اللتان تُطبَّقان (مطابقة
 * لاختبار `scope becomes in_progress when one item is done`):
 *   - كل البنود `done`      ⇒ `done`
 *   - يوجد `in_progress`     ⇒ `in_progress`
 *   - يوجد `done` مع غيرها  ⇒ `in_progress` (تحت التنفيذ)
 *   - كلها `deferred`        ⇒ `deferred`
 *   - غير ذلك               ⇒ `todo`
 *
 * نطاق بلا بنود يبقى `todo` ولا يُعتبر `done` أبدًا.
 */
export function deriveDevPlanScopeStatus(scope: DevPlanScope): DevPlanStatus {
  const statuses = scope.items.map((item) => item.status)

  if (statuses.length === 0) return 'todo'
  if (statuses.every((status) => status === 'done')) return 'done'
  if (statuses.includes('in_progress')) return 'in_progress'
  if (statuses.includes('done')) return 'in_progress'
  if (statuses.every((status) => status === 'deferred')) return 'deferred'

  return 'todo'
}
