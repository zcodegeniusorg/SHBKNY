<template>
  <BaseCard border>
    <VCardText>
      <div class="d-flex flex-wrap align-center ga-2 mb-4">
        <div class="flex-grow-1">
          <div class="text-h6 font-weight-bold">مفاتيح الميزات</div>
          <p class="text-body-2 text-slate-600 mb-0">تشغيل/إيقاف أي قسم في المنصة دون تعديل الكود.</p>
        </div>
        <BaseButton
          v-if="canManage"
          label="إضافة مفتاح جديد"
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
        icon="mdi-flag-outline"
        title="لا توجد مفاتيح ميزات"
        text="أضف أول مفتاح ميزة للتحكم في أقسام المنصة."
      />

      <VRow v-else>
        <VCol v-for="row in draft" :key="row.id" cols="12">
          <VCard
            variant="flat"
            color="grey-lighten-4"
            :border="false"
            :rounded="'lg'"
            class="pa-3 flag-row"
          >
            <VRow align="center" class="flex-grow-1">
              <VCol cols="12" md="5">
                <VTextField
                  v-model="row.key"
                  label="المفتاح"
                  :readonly="!canManage || !row.isNew"
                  :disabled="saving"
                  hide-details
                  density="compact"
                  class="mb-2 mb-md-0"
                />
                <VIcon v-if="isDirty(row)" icon="mdi-circle" size="12" color="warning" class="mt-1" />
              </VCol>
              <VCol cols="12" md="4">
                <VTextField
                  v-model="row.name"
                  label="الاسم المعروض"
                  :readonly="!canManage"
                  :disabled="saving"
                  hide-details
                  density="compact"
                  class="mb-2 mb-md-0"
                />
              </VCol>
              <VCol cols="auto" class="d-flex align-center ga-2">
                <VSwitch
                  v-model="row.is_enabled"
                  :disabled="saving || !canManage"
                  :label="row.is_enabled ? 'مُفعّل' : 'مُعطّل'"
                  color="accent"
                  hide-details
                  density="compact"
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
              </VCol>
            </VRow>
            <VTextField
              v-model="row.description"
              label="الوصف"
              :readonly="!canManage"
              :disabled="saving"
              hide-details
              density="compact"
              class="mt-2"
            />
          </VCard>
        </VCol>
      </VRow>
    </VCardText>
  </BaseCard>
</template>

<script setup lang="ts">
import type { FeatureFlag, FeatureFlagPayload } from '~/types/admin'

const props = withDefaults(
  defineProps<{
    flags: FeatureFlag[]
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

const emit = defineEmits<{ save: [items: FeatureFlagPayload[]] }>()

interface DraftFlag {
  id: number
  key: string
  name: string
  description: string
  is_enabled: boolean
  isNew: boolean
}

let idCounter = 0

const draft = ref<DraftFlag[]>([])
const baseline = ref<Record<string, FeatureFlag>>({})

const dirtyCount = computed(() => draft.value.filter((row) => isDirty(row)).length)

function sync() {
  draft.value = props.flags.map((flag) => ({
    id: ++idCounter,
    key: flag.key,
    name: flag.name,
    description: flag.description ?? '',
    is_enabled: flag.is_enabled,
    isNew: false,
  }))
  baseline.value = Object.fromEntries(props.flags.map((flag) => [flag.key, flag]))
}

function addRow() {
  draft.value.push({
    id: ++idCounter,
    key: '',
    name: '',
    description: '',
    is_enabled: false,
    isNew: true,
  })
}

function removeRow(id: number) {
  draft.value = draft.value.filter((row) => row.id !== id)
}

function isDirty(row: DraftFlag): boolean {
  if (row.isNew) {
    return row.key.trim() !== '' || row.name.trim() !== '' || row.description.trim() !== '' || row.is_enabled
  }
  const base = baseline.value[row.key]
  if (!base) {
    return true
  }
  return (
    base.name !== row.name
    || (base.description ?? '') !== row.description
    || base.is_enabled !== row.is_enabled
  )
}

function submit() {
  const items: FeatureFlagPayload[] = draft.value
    .filter((row) => isDirty(row) && !row.isNew)
    .map(({ key, name, description, is_enabled }) => ({
      key,
      name,
      description: description.trim() === '' ? null : description.trim(),
      is_enabled,
    }))
    .concat(
      draft.value
        .filter((row) => row.isNew && row.key.trim() !== '')
        .map(({ key, name, description, is_enabled }) => ({
          key: key.trim(),
          name: name.trim(),
          description: description.trim() === '' ? null : description.trim(),
          is_enabled,
        })),
    )

  if (items.length > 0) {
    emit('save', items)
  }
}

watch(
  () => props.flags,
  () => sync(),
  { immediate: true, deep: true },
)
</script>