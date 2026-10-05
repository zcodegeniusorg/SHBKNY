<script setup lang="ts">
import type { DevPlanScope } from '~/types/dev-plan'
import {
  DEV_PLAN_STATUSES,
  DEV_PLAN_STATUS_COLORS,
  DEV_PLAN_STATUS_ICONS,
  DEV_PLAN_STATUS_LABELS,
} from '~/types/dev-plan'

/**
 * قائمة جانبية لنطاقات الخطة: مجمّعة بالمرحلة (مشتقّة من بادئة الكود)
 * مع عدّاد بنود منجزة لكل نطاق. الاختيار يُعرض فقط — الفلترة على الخادم.
 */
const props = defineProps<{
  scopes: DevPlanScope[]
  modelValue: string
  loading?: boolean
}>()

const emit = defineEmits<{ 'update:modelValue': [code: string] }>()

const phases = computed(() => {
  const groups = new Map<number, DevPlanScope[]>()
  for (const scope of props.scopes) {
    const list = groups.get(scope.phase) ?? []
    list.push(scope)
    groups.set(scope.phase, list)
  }
  return [...groups.entries()].sort((a, b) => a[0] - b[0])
})

/** «12 / 44» = بنود منجزة من إجمالي بنود النطاق. */
function progress(scope: DevPlanScope): string {
  const done = scope.items.filter((item) => item.status === 'done').length
  return `${done} / ${scope.items.length}`
}

/**
 * عدد أخطاء/ملاحظات النطاق (نطاقه + بنوده). بدونه لا يجد المطور زر الإنهاء:
 * الـissues مرتبطة بنطاقات متفرقة، والقائمة الجانبية كانت صامتة عنها.
 */
function issueCount(scope: DevPlanScope): number {
  const inItems = scope.items.reduce((total, item) => total + (item.issues?.length ?? 0), 0)
  return (scope.issues?.length ?? 0) + inItems
}
</script>

<template>
  <VList
    density="compact"
    nav
    class="dev-plan-sidebar"
    :class="{ 'is-loading': loading }"
    aria-label="نطاقات خطة التطوير"
  >
    <template v-for="[phase, list] in phases" :key="phase">
      <VListSubheader class="text-uppercase dev-plan-phase" dir="ltr">
        Phase {{ phase }}
      </VListSubheader>

      <VListItem
        v-for="scope in list"
        :key="scope.id"
        :active="scope.code === modelValue"
        :value="scope.code"
        color="accent"
        @click="emit('update:modelValue', scope.code)"
      >
        <template #prepend>
          <VIcon :icon="DEV_PLAN_STATUS_ICONS[scope.status]" :color="DEV_PLAN_STATUS_COLORS[scope.status]" size="16" />
        </template>

        <VListItemTitle class="dev-plan-sidebar-title">{{ scope.title }}</VListItemTitle>

        <template #append>
          <div class="d-flex align-center ga-2 flex-shrink-0">
            <VIcon
              v-if="issueCount(scope)"
              icon="mdi-alert-circle-outline"
              size="14"
              color="error"
              :aria-label="`${issueCount(scope)} خطأ أو ملاحظة`"
            />
            <span class="text-caption text-medium-emphasis" dir="ltr">{{ progress(scope) }}</span>
          </div>
        </template>
      </VListItem>
    </template>

    <template v-if="!phases.length">
      <div class="pa-4 text-center text-caption text-medium-emphasis">لا توجد نطاقات مطابقة للفلاتر.</div>
    </template>
  </VList>
</template>

<style scoped>
.dev-plan-sidebar {
  overflow-y: auto;
  max-height: 70vh;
}

.dev-plan-sidebar.is-loading {
  opacity: 0.6;
  pointer-events: none;
}

.dev-plan-phase {
  font-size: var(--shk-font-size-xs);
  letter-spacing: 0.08em;
}

.dev-plan-sidebar-title {
  font-size: var(--shk-font-size-sm);
  line-height: 1.4;
  white-space: normal;
}
</style>
