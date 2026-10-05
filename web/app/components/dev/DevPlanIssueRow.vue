<script setup lang="ts">
import type { DevPlanIssue, DevPlanStatus } from '~/types/dev-plan'
import {
  DEV_PLAN_STATUSES,
  DEV_PLAN_STATUS_COLORS,
  DEV_PLAN_STATUS_LABELS,
  DEV_PLAN_STATUS_ICONS,
  DEV_PLAN_ISSUE_TYPE_LABELS,
} from '~/types/dev-plan'

/**
 * سطر واحد للـissue داخل الخطة، مستخدم في ثلاث أماكن: على البند، على النطاق،
 * وفي قائمة الـissues المستقلة.
 *
 * زر الإنهاء **نصّي وواضح** («إنهاء الـissue») لا أيقونة غامضة: هو الإجراء
 * الأكثر استخدامًا في الصفحة، وشكله يتبدّل بين «إنهاء» و«إعادة الفتح»
 * حسب `local_status` — مع قائمة جانبية للحالات الثلاث الأخرى.
 */
const props = withDefaults(
  defineProps<{
    issue: DevPlanIssue
    saving?: boolean
    readonly?: boolean
  }>(),
  { saving: false, readonly: false },
)

const emit = defineEmits<{ status: [status: DevPlanStatus] }>()

const isDone = computed(() => props.issue.local_status === 'done')

const finishLabel = computed(() => (isDone.value ? 'إعادة الفتح' : 'إنهاء الـissue'))

/* زر واحد يفتح قائمة الحالات: «إنهاء» مختصر و«إعادة الفتح» يعيد `todo`. */
const otherStatuses = computed(() =>
  DEV_PLAN_STATUSES.filter((status) => status !== props.issue.local_status),
)
</script>

<template>
  <div class="dev-plan-issue" :class="{ 'is-done': isDone }">
    <div class="d-flex align-center ga-2 flex-wrap">
      <VIcon
        :icon="isDone ? 'mdi-check-circle' : DEV_PLAN_STATUS_ICONS[issue.local_status]"
        :color="DEV_PLAN_STATUS_COLORS[issue.local_status]"
        size="16"
      />

      <span class="text-body-2 dev-plan-issue-title">{{ issue.title }}</span>

      <BaseBadge
        v-if="issue.issue_type"
        :label="DEV_PLAN_ISSUE_TYPE_LABELS[issue.issue_type]"
        size="x-small"
      />

      <span v-if="issue.source === 'github'" class="text-caption text-medium-emphasis" dir="ltr">
        #{{ issue.source_number }}
      </span>
      <BaseBadge v-else label="أُضيف من الصفحة" color="secondary" size="x-small" />

      <div v-if="!readonly" class="dev-plan-issue-actions d-flex align-center ga-1">
        <BaseButton
          :label="finishLabel"
          :icon="isDone ? 'mdi-undo-variant' : 'mdi-check-bold'"
          :color="isDone ? 'primary' : 'success'"
          :variant="isDone ? 'ghost' : 'soft'"
          size="small"
          min-height="40"
          :loading="saving"
          @click="emit('status', isDone ? 'todo' : 'done')"
        />

        <VMenu>
          <template #activator="{ props: menuProps }">
            <VBtn
              v-bind="menuProps"
              icon="mdi-dots-vertical"
              variant="text"
              size="small"
              :aria-label="`حالات أخرى للـissue ${issue.title}`"
            />
          </template>
          <VList density="compact" min-width="200">
            <VListSubheader>حالة الـissue</VListSubheader>
            <VListItem
              v-for="status in otherStatuses"
              :key="status"
              :active="false"
              @click="emit('status', status)"
            >
              <template #prepend>
                <VAvatar size="8" :color="DEV_PLAN_STATUS_COLORS[status]" class="ms-1" />
              </template>
              <VListItemTitle>{{ DEV_PLAN_STATUS_LABELS[status] }}</VListItemTitle>
            </VListItem>
          </VList>
        </VMenu>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dev-plan-issue {
  padding: var(--shk-space-1) 0;
}

.dev-plan-issue + .dev-plan-issue {
  border-top: 1px solid var(--shk-color-slate-100);
}

.dev-plan-issue.is-done .dev-plan-issue-title {
  text-decoration: line-through;
  color: rgba(0, 0, 0, 0.55);
}

/* العنوان يأخذ ما يستحق ويكسر سطره عند الحاجة. */
.dev-plan-issue-title {
  flex: 1 1 260px;
  min-width: 0;
  word-break: break-word;
}

/*
 * صف مستقل لزر الإنهاء: كان داخل صف العنوان فلم يتبقَّ له عرض كافٍ في
 * الشاشات الضيقة فقُصّت كلمة «إنهاء الـissue». سطر مستقل + `nowrap` + منع
 * الانكماش يضمن ظهور النص كاملًا مهما كان عرض العمود.
 */
.dev-plan-issue-actions {
  flex-shrink: 0;
  margin-inline-start: auto;
  white-space: nowrap;
  justify-content: left;
}


.dev-plan-issue-actions :deep(.v-btn) {
  flex-shrink: 0;
  width: auto;
  padding:11px;
  /* Vuetify يضع `max-width: 100%` + `overflow: hidden` على الزر، فكلما ضاق
     الصف انقطع النص إلى نصفه. هنا الزر على سطر مستقل فلا حاجة لذلك. */
  max-width: none;
  white-space: nowrap;
}
</style>
