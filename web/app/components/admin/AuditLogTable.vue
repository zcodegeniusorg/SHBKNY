<template>
  <BaseCard border>
    <VCardText>
      <div class="d-flex flex-wrap align-center ga-2 mb-4">
        <div class="flex-grow-1">
          <div class="text-h6 font-weight-bold">سجل التدقيق</div>
          <p class="text-body-2 text-slate-600 mb-0">
            كل تغيير في المنصة يُسجَّل هنا بقيمه القديمة والجديدة.
          </p>
        </div>
        <BaseButton label="تحديث" variant="soft" :loading="loading" :disabled="loading" @click="emit('refresh')" />
      </div>

      <BaseSkeleton v-if="loading && logs.length === 0" type="list" :lines="6" />
      <BaseEmptyState
        v-else-if="!loading && logs.length === 0"
        icon="mdi-history"
        title="لا توجد أحداث"
        text="لم يُسجَّل أي حدث بعد في سجل التدقيق."
      />

      <template v-else>
        <VTable class="audit-table">
          <thead>
            <tr>
              <th class="text-body-2 font-weight-bold">الحدث</th>
              <th class="text-body-2 font-weight-bold">الكيان</th>
              <th class="text-body-2 font-weight-bold d-none d-sm-table-cell">المرجع</th>
              <th class="text-body-2 font-weight-bold d-none d-md-table-cell">المستخدم</th>
              <th class="text-body-2 font-weight-bold">الوقت</th>
              <th class="text-body-2 font-weight-bold text-center">التفاصيل</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="log in logs" :key="log.id">
              <tr class="cursor-pointer" @click="toggleExpand(log.id)">
                <td>
                  <BaseBadge :label="log.action" color="secondary-soft" :text-color="'primary'" variant="tonal" />
                </td>
                <td>
                  <span class="font-weight-medium">{{ shortClass(log.entity_type) }}</span>
                  <span class="text-slate-600 ms-1">#{{ log.entity_id }}</span>
                </td>
                <td class="d-none d-sm-table-cell">
                  <template v-if="log.ref">
                    <BaseBadge :label="log.ref" color="info" variant="tonal" />
                  </template>
                  <span v-else class="text-slate-600">—</span>
                </td>
                <td class="d-none d-md-table-cell">
                  <span>{{ shortClass(log.actor_type) }}</span>
                  <template v-if="log.actor_id">
                    <span class="text-slate-600 ms-1">#{{ log.actor_id }}</span>
                  </template>
                </td>
                <td class="text-slate-600" style="white-space: nowrap;">{{ formatDate(log.created_at) }}</td>
                <td class="text-center">
                  <VBtn
                    icon
                    variant="text"
                    size="small"
                    :aria-label="'التفاصيل'"
                    @click.stop="toggleExpand(log.id)"
                  >
                    <VIcon :icon="isExpanded(log.id) ? 'mdi-chevron-up' : 'mdi-chevron-down'" />
                  </VBtn>
                </td>
              </tr>
              <tr v-if="isExpanded(log.id)" class="audit-details">
                <td colspan="6" class="py-0">
                  <div class="pa-3">
                    <div
                      v-if="hasValues(log.old_values)"
                      class="text-body-2 mb-1"
                    >
                      <span class="font-weight-bold">القيم القديمة: </span>
                      <code class="text-pre">{{ pretty(log.old_values) }}</code>
                    </div>
                    <div
                      v-if="hasValues(log.new_values)"
                      class="text-body-2 mb-1"
                    >
                      <span class="font-weight-bold">القيم الجديدة: </span>
                      <code class="text-pre">{{ pretty(log.new_values) }}</code>
                    </div>
                    <div class="text-caption text-slate-600">
                      IP: {{ log.ip ?? '—' }} • المتصفح: {{ shortAgent(log.user_agent) }}
                    </div>
                  </div>
                </td>
              </tr>
            </template>
          </tbody>
        </VTable>

        <div v-if="meta && meta.total > 0" class="d-flex flex-wrap align-center justify-space-between ga-2 mt-4">
          <span class="text-body-2 text-slate-600">
            عرض {{ meta.from ?? 0 }}–{{ meta.to ?? 0 }} من {{ meta.total }} حدثًا
          </span>
          <div class="d-flex align-center ga-1">
            <BaseButton
              label="السابق"
              variant="outline"
              :disabled="page <= 1 || loading"
              @click="emit('update:page', page - 1)"
            />
            <span class="text-body-2 font-weight-medium mx-1">{{ page }} / {{ meta.last_page }}</span>
            <BaseButton
              label="التالي"
              variant="outline"
              :disabled="page >= meta.last_page || loading"
              @click="emit('update:page', page + 1)"
            />
          </div>
        </div>
      </template>
    </VCardText>
  </BaseCard>
</template>

<script setup lang="ts">
import type { AuditLogEntry } from '~/types/admin'
import type { PaginationMeta } from '~/types/account'

const props = withDefaults(
  defineProps<{
    logs: AuditLogEntry[]
    loading?: boolean
    meta?: PaginationMeta | null
    page?: number
  }>(),
  {
    loading: false,
    meta: null,
    page: 1,
  },
)

const emit = defineEmits<{
  'update:page': [value: number]
  refresh: []
}>()

const expandedIds = ref(new Set<number>())

function toggleExpand(id: number) {
  const next = new Set(expandedIds.value)
  if (next.has(id)) {
    next.delete(id)
  } else {
    next.add(id)
  }
  expandedIds.value = next
}

function isExpanded(id: number): boolean {
  return expandedIds.value.has(id)
}

function shortClass(value: string | null): string {
  if (!value) {
    return '—'
  }
  const parts = value.split('\\')
  return parts[parts.length - 1] ?? value
}

function shortAgent(agent: string | null): string {
  if (!agent) {
    return '—'
  }
  return agent.length > 48 ? `${agent.slice(0, 48)}…` : agent
}

function hasValues(values: Record<string, unknown>): boolean {
  return values != null && Object.keys(values).length > 0
}

function pretty(values: Record<string, unknown>): string {
  try {
    return JSON.stringify(values, null, 2)
  } catch {
    return String(values)
  }
}

const dateFormatter = new Intl.DateTimeFormat('ar-EG', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

function formatDate(iso: string): string {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? iso : dateFormatter.format(date)
}
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}

.text-pre {
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 0.8125rem;
  background-color: var(--shk-color-surface-soft);
  border-radius: var(--shk-radius-sm);
  padding: 0.25rem 0.5rem;
}

.audit-details {
  background-color: var(--shk-color-surface-soft);
  border-bottom: 1px solid var(--shk-color-gray-200);
}
</style>