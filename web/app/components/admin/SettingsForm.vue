<template>
  <BaseCard border>
    <VCardText>
      <div class="d-flex flex-wrap align-center ga-2 mb-4">
        <div class="flex-grow-1">
          <div class="text-h6 font-weight-bold">إعدادات المنصة</div>
          <p class="text-body-2 text-slate-600 mb-0">قيم عامة (key/value) تُقرأ منها الواجهات والخدمات.</p>
        </div>
        <BaseButton
          v-if="canManage"
          label="إضافة إعداد"
          variant="soft"
          :disabled="saving"
          @click="addRow"
        />
        <BaseButton
          v-if="canManage"
          label="حفظ التغييرات"
          :loading="saving"
          :disabled="saving || !dirtyCount"
          @click="submit"
        />
      </div>

      <BaseEmptyState
        v-if="!loading && draft.length === 0"
        icon="mdi-cog-outline"
        title="لا توجد إعدادات"
        text="أضف أول إعداد (key/value) للمنصة."
      />

      <VRow v-else>
        <VCol v-for="row in draft" :key="row.id" cols="12">
          <VCard
            variant="flat"
            color="grey-lighten-4"
            :border="false"
            :rounded="'lg'"
            class="pa-3 setting-row"
          >
            <VRow>
              <VCol cols="12" md="4">
                <VTextField
                  v-model="row.key"
                  label="المفتاح (key)"
                  :readonly="!canManage || !row.isNew"
                  :disabled="saving"
                  hide-details
                  density="compact"
                  class="mb-2 mb-md-0"
                />
              </VCol>
              <VCol cols="12" md="5">
                <VTextField
                  v-model="row.valueText"
                  label="القيمة (value)"
                  :readonly="!canManage"
                  :disabled="saving"
                  hide-details
                  density="compact"
                  class="mb-2 mb-md-0"
                />
              </VCol>
              <VCol cols="12" md="3">
                <VTextField
                  v-model="row.group"
                  label="المجموعة"
                  :readonly="!canManage"
                  :disabled="saving"
                  hide-details
                  density="compact"
                  class="mb-2 mb-md-0"
                />
              </VCol>
            </VRow>
            <div class="d-flex align-center mt-1">
              <VSwitch
                v-model="row.is_public"
                :disabled="saving || !canManage"
                label="ظاهر للعموم"
                color="accent"
                hide-details
                density="compact"
              />
              <VIcon
                v-if="isDirty(row)"
                icon="mdi-circle"
                size="12"
                color="warning"
                class="mx-2"
              />
              <VBtn
                v-if="row.isNew"
                icon
                variant="text"
                color="error"
                size="small"
                :disabled="saving"
                :aria-label="'حذف'"
                :title="'حذف'"
                @click="removeRow(row.id)"
              >
                <VIcon icon="mdi-close" />
              </VBtn>
            </div>
          </VCard>
        </VCol>
      </VRow>
    </VCardText>
  </BaseCard>
</template>

<script setup lang="ts">
import type { AdminSetting, AdminSettingPayload } from '~/types/admin'

const props = withDefaults(
  defineProps<{
    settings: AdminSetting[]
    loading?: boolean
    saving?: boolean
    canManage?: boolean
  }>(),
  {
    loading: false,
    saving: false,
    canManage: true,
  },
)

const emit = defineEmits<{ save: [items: AdminSettingPayload[]] }>()

interface DraftSetting {
  id: number
  key: string
  valueText: string
  group: string
  is_public: boolean
  isNew: boolean
}

let idCounter = 0

const draft = ref<DraftSetting[]>([])
const baseline = ref<Record<string, DraftSetting>>({})

const dirtyCount = computed(() => draft.value.filter((row) => isDirty(row)).length)

function toText(value: unknown): string {
  if (value === null || value === undefined) {
    return ''
  }
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value)
    } catch {
      return String(value)
    }
  }
  return String(value)
}

function sync() {
  draft.value = props.settings.map((setting) => ({
    id: ++idCounter,
    key: setting.key,
    valueText: toText(setting.value),
    group: setting.group,
    is_public: setting.is_public,
    isNew: false,
  }))
  baseline.value = Object.fromEntries(
    draft.value.map((row) => [
      row.key,
      { key: row.key, valueText: row.valueText, group: row.group, is_public: row.is_public, isNew: false, id: row.id },
    ]),
  )
}

function addRow() {
  draft.value.push({
    id: ++idCounter,
    key: '',
    valueText: '',
    group: 'general',
    is_public: false,
    isNew: true,
  })
}

function removeRow(id: number) {
  draft.value = draft.value.filter((row) => row.id !== id)
}

function isDirty(row: DraftSetting): boolean {
  if (row.isNew) {
    return row.key.trim() !== '' || row.valueText.trim() !== '' || row.group.trim() !== '' || row.is_public
  }
  const base = baseline.value[row.key]
  if (!base) {
    return true
  }
  return (
    base.valueText !== row.valueText
    || base.group !== row.group
    || base.is_public !== row.is_public
  )
}

function parseValue(text: string): unknown {
  const trimmed = text.trim()
  if (!trimmed) {
    return null
  }
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      return JSON.parse(trimmed)
    } catch {
      return trimmed
    }
  }
  if (trimmed === 'true') return true
  if (trimmed === 'false') return false
  if (trimmed !== '' && !Number.isNaN(Number(trimmed))) return Number(trimmed)
  return trimmed
}

function submit() {
  const items: AdminSettingPayload[] = draft.value
    .filter((row) => isDirty(row) && !row.isNew)
    .map(({ key, valueText, group, is_public }) => ({
      key,
      value: parseValue(valueText),
      group: group.trim() === '' ? 'general' : group.trim(),
      is_public,
    }))
    .concat(
      draft.value
        .filter((row) => row.isNew && row.key.trim() !== '')
        .map(({ key, valueText, group, is_public }) => ({
          key: key.trim(),
          value: parseValue(valueText),
          group: group.trim() === '' ? 'general' : group.trim(),
          is_public,
        })),
    )

  if (items.length > 0) {
    emit('save', items)
  }
}

watch(
  () => props.settings,
  () => sync(),
  { immediate: true, deep: true },
)
</script>