<script setup lang="ts">
import type { DevPlanIssuePayload, DevPlanIssueType, DevPlanStatus } from '~/types/dev-plan'
import {
  DEV_PLAN_ISSUE_TYPE_LABELS,
  DEV_PLAN_STATUSES,
  DEV_PLAN_STATUS_LABELS,
} from '~/types/dev-plan'

/**
 * إنشاء issue محلي داخل الخطة. لا يتصل بـGitHub إطلاقًا: `POST` واحد إلى
 * `/api/v1/admin/dev-plans/issues` يخزّنه في `dev_plan_issues` بـ`source=local`.
 *
 * الربط بالنطاق اختياري؛ عند اختيار بند يرث الـ`dev_plan_scope_id` من البند
 * والخادم يتحقق من أن البند داخل النطاق المختار.
 */
const props = defineProps<{
  modelValue: boolean
  scopeId: number | null
  items: Array<{ id: number; code: string | null; title: string; status: DevPlanStatus }>
  saving?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  submit: [payload: DevPlanIssuePayload]
}>()

const title = ref('')
const body = ref('')
const localStatus = ref<DevPlanStatus>('todo')
const issueType = ref<DevPlanIssueType | null>(null)
const itemId = ref<number | null>(null)

const visible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const canSubmit = computed(() => title.value.trim().length >= 3 && !props.saving)

const itemOptions = computed(() =>
  props.items.map((item) => ({
    title: `${item.code ?? '—'} · ${item.title}`,
    value: item.id,
  })),
)

function reset(): void {
  title.value = ''
  body.value = ''
  localStatus.value = 'todo'
  issueType.value = null
  itemId.value = null
}

function submit(): void {
  if (!canSubmit.value) return

  emit('submit', {
    title: title.value.trim(),
    body: body.value.trim() || null,
    local_status: localStatus.value,
    issue_type: issueType.value,
    dev_plan_scope_id: props.scopeId,
    dev_plan_item_id: itemId.value,
  })
  visible.value = false
}

watch(visible, (isOpen) => {
  if (isOpen) reset()
})
</script>

<template>
  <BaseDialog v-model="visible" title="إضافة خطأ أو ملاحظة" max-width="640">
    <VAlert v-if="scopeId === null" type="info" variant="tonal" density="compact" class="mb-4">
      سيُسجَّل الخطأ أو الملاحظة بلا نطاق. اختر نطاقًا من القائمة الجانبية لربطه مباشرة.
    </VAlert>

    <BaseTextField
      v-model="title"
      label="العنوان"
      density="comfortable"
      :disabled="saving"
      maxlength="180"
      persistent-hint
      hint="3 أحرف على الأقل"
    />

    <VTextarea
      v-model="body"
      label="الوصف"
      rows="4"
      auto-grow
      density="comfortable"
      variant="outlined"
      class="mt-3"
      :disabled="saving"
    />

    <VRow dense class="mt-2">
      <VCol cols="12" sm="6">
        <VSelect
          v-model="localStatus"
          :items="DEV_PLAN_STATUSES.map((status) => ({ title: DEV_PLAN_STATUS_LABELS[status], value: status }))"
          label="الحالة المحلية"
          variant="outlined"
          density="comfortable"
          hide-details
          :disabled="saving"
        />
      </VCol>
      <VCol cols="12" sm="6">
        <VSelect
          v-model="issueType"
          :items="Object.entries(DEV_PLAN_ISSUE_TYPE_LABELS).map(([value, t]) => ({ title: t, value }))"
          label="النوع (اختياري)"
          variant="outlined"
          density="comfortable"
          clearable
          hide-details
          :disabled="saving"
        />
      </VCol>
    </VRow>

    <VSelect
      v-model="itemId"
      :items="itemOptions"
      label="ربط ببند (اختياري)"
      variant="outlined"
      density="comfortable"
      clearable
      hide-details
      class="mt-3"
      :disabled="saving || !items.length"
    />

    <template #actions="{ close }">
      <BaseButton variant="ghost" :disabled="saving" @click="close()">إلغاء</BaseButton>
      <BaseButton
        :disabled="!canSubmit"
        :loading="saving"
        color="accent"
        @click="submit"
      >
        حفظ
      </BaseButton>
    </template>
  </BaseDialog>
</template>
