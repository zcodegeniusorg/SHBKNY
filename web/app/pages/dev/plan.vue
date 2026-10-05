<script setup lang="ts">
import type { DevPlanStatus } from '~/types/dev-plan'
import {
  DEV_PLAN_STATUSES,
  DEV_PLAN_STATUS_COLORS,
  DEV_PLAN_STATUS_LABELS,
  DEV_PLAN_ISSUE_TYPE_LABELS,
} from '~/types/dev-plan'

/**
 * خطة التطوير — `/dev/plan`.
 *
 * صفحة المطور: شجرة `PLAN.md` (44 نطاقًا / 388 بندًا) + 49 issue مستوردًا من
 * لقطة محلية. لا يوجد أي اتصال بـGitHub وقت التشغيل؛ القراءة كلها من
 * `GET /api/v1/admin/dev-plans` والتعديلات على نفس الشجرة.
 *
 * الفلاتر تُرسل للخادم، والفلترة على العميل ليست نسخة منطقية أخرى: المصدر
 * الوحيد للترشيح هو نفس الاستعلام حتى لا تختلف النتيجة عن الـAPI.
 */
definePageMeta({ middleware: ['developer'] })

useHead({ title: 'خطة التطوير' })

const {
  scopes,
  standaloneIssues,
  counts,
  loading,
  saving,
  error,
  activeScopeCode,
  activeScope,
  load,
  updateScope,
  updateItem,
  updateIssue,
  createIssue,
} = useDevPlan()

const filters = reactive({ status: '', phase: '', issue_type: '', q: '' })

const issueDialogOpen = ref(false)
const toast = ref('')
const toastType = ref<'success' | 'error'>('success')

/** إحصاءات البنود — الشريط أعلى الصفحة. العدادات للبنود لا للنطاقات. */
const statCards = computed(() => [
  { label: 'البنود', value: counts.value.items, color: 'primary', icon: 'mdi-checkbox-marked-outline' },
  { label: 'منجز', value: counts.value.done, color: 'success', icon: 'mdi-check-circle-outline' },
  { label: 'جارٍ التنفيذ', value: counts.value.in_progress, color: 'warning', icon: 'mdi-progress-clock' },
  { label: 'لم يبدأ', value: counts.value.todo, color: 'info', icon: 'mdi-circle-outline' },
  { label: 'مؤجّل', value: counts.value.deferred, color: 'error', icon: 'mdi-pause-circle-outline' },
  { label: 'Issues', value: counts.value.issues, color: 'secondary', icon: 'mdi-bug-outline' },
])

const progressPercent = computed(() => {
  if (!counts.value.items) return 0
  return Math.round((counts.value.done / counts.value.items) * 100)
})

const phaseOptions = computed(() => {
  const phases = [...new Set(scopes.value.map((scope) => scope.phase))].sort((a, b) => a - b)
  return phases.map((phase) => ({ title: `المرحلة ${phase}`, value: String(phase) }))
})

const statusOptions = DEV_PLAN_STATUSES.map((status) => ({
  title: DEV_PLAN_STATUS_LABELS[status],
  value: status,
}))

const typeOptions = Object.entries(DEV_PLAN_ISSUE_TYPE_LABELS).map(([value, title]) => ({ title, value }))

const hasFilters = computed(() =>
  Object.values(filters).some((value) => value.trim() !== ''),
)

async function applyFilters(): Promise<void> {
  await load({ ...filters })
}

async function clearFilters(): Promise<void> {
  filters.status = ''
  filters.phase = ''
  filters.issue_type = ''
  filters.q = ''
  await load()
}

async function onScopeStatus(status: DevPlanStatus): Promise<void> {
  if (!activeScope.value) return
  const result = await updateScope(activeScope.value.id, status)
  if (result) notify(`تم تحديث حالة النطاق إلى «${DEV_PLAN_STATUS_LABELS[status]}».`)
}

async function onItemStatus(itemId: number, status: DevPlanStatus): Promise<void> {
  const result = await updateItem(itemId, status)
  if (result) notify(`تم تحديث حالة البند إلى «${DEV_PLAN_STATUS_LABELS[status]}».`)
}

async function onIssueStatus(issueId: number, status: DevPlanStatus): Promise<void> {
  const result = await updateIssue(issueId, status)
  if (!result) {
    notify('تعذّر تحديث حالة الـissue.', 'error')
    return
  }

  notify(
    status === 'done'
      ? 'تم إنهاء الـissue محليًا.'
      : `تم تحديث حالة الـissue إلى «${DEV_PLAN_STATUS_LABELS[status]}».`,
  )
}

async function onCreateIssue(payload: Parameters<typeof createIssue>[0]): Promise<void> {
  const issue = await createIssue(payload)
  notify(issue ? 'تمت إضافة الـissue محليًا.' : 'تعذّرت إضافة الـissue.', issue ? 'success' : 'error')
}

function notify(message: string, type: 'success' | 'error' = 'success'): void {
  toast.value = message
  toastType.value = type
}

function openIssueDialog(): void {
  issueDialogOpen.value = true
}

onMounted(applyFilters)
</script>

<template>
  <VContainer fluid class="py-6">
    <div class="d-flex align-center flex-wrap ga-3 mb-4 dev-plan-header">
      <div class="flex-grow-1">
        <h1 class="text-h5 font-weight-bold">خطة التطوير</h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ counts.scopes }} نطاق · {{ counts.items }} بند · لقطة محلية بلا اتصال بـGitHub
        </p>
      </div>

      <VProgressCircular
        :model-value="progressPercent"
        :size="44"
        :width="5"
        color="success"
      >
        <span class="text-caption font-weight-bold">{{ progressPercent }}%</span>
      </VProgressCircular>

      <BaseButton
        variant="soft"
        color="accent"
        icon="mdi-alert-plus-outline"
        label="إضافة خطأ أو ملاحظة"
        min-height="44"
        class="flex-shrink-0"
        @click="openIssueDialog"
      />
    </div>

    <BaseAlert
      v-if="toast"
      :model-value="!!toast"
      :type="toastType"
      :title="toastType === 'success' ? 'تم' : 'خطأ'"
      :text="toast"
      class="mb-4"
      dismissible
      @update:model-value="toast = ''"
    />

    <VRow dense class="mb-4">
      <VCol v-for="card in statCards" :key="card.label" cols="6" sm="4" md="2">
        <BaseCard border class="h-100">
          <VCardText class="d-flex align-center ga-3 py-3">
            <VIcon :icon="card.icon" :color="card.color" size="22" />
            <div>
              <div class="text-h6 font-weight-bold lh-1">{{ card.value }}</div>
              <div class="text-caption text-medium-emphasis">{{ card.label }}</div>
            </div>
          </VCardText>
        </BaseCard>
      </VCol>
    </VRow>

    <BaseCard border class="mb-4">
      <VCardText>
        <VForm @submit.prevent="applyFilters">
          <VRow dense>
            <VCol cols="12" sm="6" md="3">
              <VSelect
                v-model="filters.status"
                :items="statusOptions"
                label="الحالة"
                density="compact"
                clearable
                hide-details
              />
            </VCol>
            <VCol cols="12" sm="6" md="3">
              <VSelect
                v-model="filters.phase"
                :items="phaseOptions"
                label="المرحلة"
                density="compact"
                clearable
                hide-details
              />
            </VCol>
            <VCol cols="12" sm="6" md="3">
              <VSelect
                v-model="filters.issue_type"
                :items="typeOptions"
                label="نوع الـissue"
                density="compact"
                clearable
                hide-details
              />
            </VCol>
            <VCol cols="12" sm="6" md="3">
              <VTextField
                v-model="filters.q"
                label="بحث في العناوين"
                density="compact"
                hide-details
                clearable
                @keyup.enter="applyFilters"
              />
            </VCol>
          </VRow>

          <div class="d-flex align-center ga-2 mt-3">
            <BaseButton type="submit" size="sm" variant="soft" icon="mdi-filter-variant">
              تطبيق
            </BaseButton>
            <BaseButton
              v-if="hasFilters"
              size="sm"
              variant="ghost"
              icon="mdi-filter-remove-outline"
              @click="clearFilters"
            >
              مسح الفلاتر
            </BaseButton>
          </div>
        </VForm>
      </VCardText>
    </BaseCard>

    <BaseErrorState v-if="error && !loading" :message="error" class="mb-4" @retry="applyFilters" />

    <VSkeletonLoader v-if="loading && !scopes.length" type="list-item-three-line@5" />

    <VRow v-else dense>
      <VCol cols="12" md="4" lg="3">
        <BaseCard border>
          <VCardTitle class="text-subtitle-1 font-weight-bold">النطاقات</VCardTitle>
          <VCardText class="pa-2">
            <DevPlanScopeList
              v-model="activeScopeCode"
              :scopes="scopes"
              :loading="loading"
            />
          </VCardText>
        </BaseCard>
      </VCol>

      <VCol cols="12" md="8" lg="9">
        <BaseCard v-if="activeScope" border>
          <VCardTitle class="d-flex align-center flex-wrap ga-2">
            <VAvatar size="8" :color="DEV_PLAN_STATUS_COLORS[activeScope.status]" />
            <span class="text-h6 font-weight-bold">{{ activeScope.title }}</span>
            <span class="text-caption text-medium-emphasis" dir="ltr">{{ activeScope.code }}</span>
            <VSpacer />
            <VMenu>
              <template #activator="{ props: menuProps }">
                <VBtn v-bind="menuProps" size="small" variant="tonal" :loading="saving">
                  {{ DEV_PLAN_STATUS_LABELS[activeScope.status] }}
                  <VIcon icon="mdi-chevron-down" size="16" class="ms-1" />
                </VBtn>
              </template>
              <VList density="compact" min-width="180">
                <VListItem
                  v-for="status in DEV_PLAN_STATUSES"
                  :key="status"
                  :active="status === activeScope.status"
                  @click="onScopeStatus(status)"
                >
                  <template #prepend>
                    <VAvatar size="8" :color="DEV_PLAN_STATUS_COLORS[status]" class="ms-1" />
                  </template>
                  <VListItemTitle>{{ DEV_PLAN_STATUS_LABELS[status] }}</VListItemTitle>
                </VListItem>
              </VList>
            </VMenu>
          </VCardTitle>

          <VDivider />

          <VCardText>
            <VAlert
              v-if="activeScope.issues.length"
              type="info"
              variant="tonal"
              density="compact"
              class="mb-4"
            >
              {{ activeScope.issues.length }} issue على مستوى النطاق
            </VAlert>

            <div v-if="activeScope.issues.length" class="mb-4">
              <DevPlanIssueRow
                v-for="issue in activeScope.issues"
                :key="issue.id"
                :issue="issue"
                :saving="saving"
                @status="onIssueStatus(issue.id, $event)"
              />
            </div>

            <BaseEmptyState
              v-if="!activeScope.items.length"
              title="لا توجد بنود"
              text="لا يطابق هذا النطاق الفلاتر الحالية."
            />

            <DevPlanItemRow
              v-for="item in activeScope.items"
              :key="item.id"
              :item="item"
              :saving="saving"
              @status="onItemStatus(item.id, $event)"
              @issue-status="(issueId, status) => onIssueStatus(issueId, status)"
            />
          </VCardText>
        </BaseCard>

        <BaseCard v-if="standaloneIssues.length" border class="mt-4">
          <VCardTitle class="text-subtitle-1 font-weight-bold">
            Issues غير مرتبطة بنطاق
          </VCardTitle>
          <VCardText class="pa-2">
            <DevPlanIssueRow
              v-for="issue in standaloneIssues"
              :key="issue.id"
              :issue="issue"
              :saving="saving"
              @status="onIssueStatus(issue.id, $event)"
            />
          </VCardText>
        </BaseCard>
      </VCol>
    </VRow>

    <DevPlanIssueDialog
      v-model="issueDialogOpen"
      :scope-id="activeScope?.id ?? null"
      :items="activeScope?.items ?? []"
      :saving="saving"
      @submit="onCreateIssue"
    />
  </VContainer>
</template>

<style scoped>
/*
 * Vuetify يضع على الزر `max-width: 100%` + `overflow: hidden`، وأي زر داخل صف
 * `d-flex` ينكمش افتراضيًا فيقتطع نصّه («إضافة خطأ أو ملاحظة» تتحوّل إلى كلمة
 * واحدة). الحل: منع انكماس أزرار الترويسة، فتكتب كاملة على أي عرض.
 */
.dev-plan-header :deep(.v-btn) {
  flex-shrink: 0;
  white-space: nowrap;
  width:auto;
  padding: 10px;
}
</style>
