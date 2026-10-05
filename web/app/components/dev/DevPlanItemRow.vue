<script setup lang="ts">
import type { DevPlanItem, DevPlanStatus } from '~/types/dev-plan'
import { DEV_PLAN_STATUSES, DEV_PLAN_STATUS_COLORS, DEV_PLAN_STATUS_LABELS } from '~/types/dev-plan'

/**
 * بند واحد في خطة التطوير: checkbox سريع (done ⇄ todo) + قائمة للحالات الأربعة.
 *
 * العنوان نص حرفي من `PLAN.md` يصل حتى 782 حرفًا، فيُقصّ عند COLLAPSED_LENGTH
 * مع زر «اقرأ المزيد» — القصّ في العرض فقط ولا يمس النص الأصلي.
 */
const props = withDefaults(
  defineProps<{
    item: DevPlanItem
    readonly?: boolean
    saving?: boolean
  }>(),
  { readonly: false, saving: false },
)

/* `status` للبند نفسه، `issueStatus` لأي issue مرتبط به — الحدثان منفصلان
   حتى لا يفسّر زر إنهاء الـissue كتعليم البند منجزًا. */
const emit = defineEmits<{
  status: [status: DevPlanStatus]
  issueStatus: [issueId: number, status: DevPlanStatus]
}>()

const COLLAPSED_LENGTH = 140

const expanded = ref(false)
const hasLongText = computed(() => props.item.title.length > COLLAPSED_LENGTH)

/* `issues` تصل من `whenLoaded`، فقد تكون غائبة في ردّ لم يحمّلها. */
const issues = computed(() => props.item.issues ?? [])

const isDone = computed(() => props.item.status === 'done')

const displayedTitle = computed(() => {
  if (!hasLongText.value || expanded.value) return props.item.title
  return `${props.item.title.slice(0, COLLAPSED_LENGTH)}…`
})

/* الضغط على checkbox ينقل بين done وtodo — الطريق الأسرع لـ388 بند. */
function toggleQuick(): void {
  if (props.readonly || props.saving) return
  emit('status', isDone.value ? 'todo' : 'done')
}
</script>

<template>
  <div class="dev-plan-item" :class="{ 'is-done': isDone, 'is-readonly': readonly }">
    <div class="d-flex align-start ga-3">
      <VCheckbox
        :model-value="isDone"
        :disabled="readonly || saving"
        color="success"
        density="compact"
        hide-details
        class="flex-shrink-0 mt-1"
        :aria-label="isDone ? 'إلغاء الإنجاز' : 'تعليم كمنجز'"
        @update:model-value="toggleQuick"
      />

      <div class="flex-grow-1 min-width-0">
        <div v-if="item.code" class="dev-plan-item-code" dir="ltr">{{ item.code }}</div>

        <p class="dev-plan-item-title">{{ displayedTitle }}</p>

        <div class="d-flex align-center flex-wrap ga-2 mt-2">
          <BaseBadge
            :label="DEV_PLAN_STATUS_LABELS[item.status]"
            :color="DEV_PLAN_STATUS_COLORS[item.status]"
            text-color="on-primary"
            size="small"
          />

          <VBtn
            v-if="hasLongText"
            variant="text"
            size="x-small"
            class="px-1"
            @click="expanded = !expanded"
          >
            {{ expanded ? 'أقل' : 'اقرأ المزيد' }}
          </VBtn>

          <span class="text-caption text-medium-emphasis">
            {{ issues.length ? `${issues.length} issue` : '' }}
          </span>
        </div>

        <VDivider v-if="issues.length" class="my-2" />

        <ul v-if="issues.length" class="dev-plan-item-issues">
          <li v-for="issue in issues" :key="issue.id">
            <DevPlanIssueRow
              :issue="issue"
              :saving="saving"
              :readonly="readonly"
              @status="emit('issueStatus', issue.id, $event)"
            />
          </li>
        </ul>
      </div>

      <VMenu v-if="!readonly">
        <template #activator="{ props: menuProps }">
          <VBtn
            v-bind="menuProps"
            icon="mdi-dots-vertical"
            variant="text"
            size="small"
            :loading="saving"
            :aria-label="`تغيير حالة البند ${item.code ?? ''}`"
          />
        </template>
        <VList density="compact" min-width="180">
          <VListSubheader>حالة البند</VListSubheader>
          <VListItem
            v-for="status in DEV_PLAN_STATUSES"
            :key="status"
            :active="status === item.status"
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
</template>

<style scoped>
.dev-plan-item {
  padding: var(--shk-space-2) 0;
}

.dev-plan-item + .dev-plan-item {
  border-top: 1px solid var(--shk-color-slate-100);
}

.dev-plan-item.is-done .dev-plan-item-title {
  color: rgba(0, 0, 0, 0.55);
}

.dev-plan-item.is-readonly {
  opacity: 0.85;
}

.dev-plan-item-code {
  font-size: var(--shk-font-size-xs);
  font-weight: 700;
  color: var(--shk-color-slate-400);
}

.dev-plan-item-title {
  margin: 0;
  font-size: var(--shk-font-size-sm);
  line-height: 1.7;
  word-break: break-word;
}

.dev-plan-item-issues {
  list-style: none;
  padding: 0;
  margin: 0;
}

.min-width-0 {
  min-width: 0;
}
</style>
