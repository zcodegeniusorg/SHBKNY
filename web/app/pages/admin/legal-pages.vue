<template>
  <div>
    <AdminPageHeader
      title="الصفحات القانونية"
      subtitle="الشروط والسياسات العامة المعروضة للمستخدمين."
      icon="mdi-file-document-edit-outline"
      color="info"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      :text="'صلاحياتك لا تسمح بعرض الصفحات القانونية. تواصل مع مدير النظام.'"
      class="mb-4"
    />

    <template v-else>
      <BaseAlert
        v-if="alert"
        :model-value="!!alert"
        :type="alertType"
        :title="alertType === 'success' ? 'تم الحفظ' : 'تعذّر الحفظ'"
        :text="alert"
        class="mb-4"
        dismissible
        @update:model-value="alert = ''"
      />

      <BaseSkeleton v-if="loading && !store.legalPages.length" type="card" :lines="6" />
      <BaseErrorState
        v-else-if="store.legalPagesError && !store.legalPages.length"
        title="تعذّر تحميل الصفحات القانونية"
        :description="store.legalPagesError"
        @retry="load"
      />

      <template v-else-if="store.legalPages.length || !loading">
        <BaseCard border>
          <VCardText>
            <div class="d-flex flex-wrap align-center ga-2 mb-4">
              <div class="flex-grow-1">
                <div class="text-h6 font-weight-bold">الصفحات</div>
                <p class="text-body-2 text-slate-600 mb-0">
                  كل صفحة لها مفتاح فريد يُستخدم في روابط `/legal/{key}`.
                </p>
              </div>
              <BaseButton
                v-if="canManage"
                label="إضافة صفحة"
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
              icon="mdi-file-document-outline"
              title="لا توجد صفحات قانونية"
              text="أضف صفحة أولى مثل الشروط والأحكام أو سياسة الخصوصية."
            />

            <VRow v-else>
              <VCol
                v-for="row in draft"
                :key="row.id"
                cols="12"
                lg="6"
              >
                <VCard
                  variant="flat"
                  color="grey-lighten-4"
                  :border="false"
                  :rounded="'lg'"
                  class="pa-3 h-100"
                >
                  <div class="d-flex align-center ga-2 mb-2">
                    <VTextField
                      v-model="row.key"
                      label="المفتاح (key)"
                      :readonly="!canManage || !row.isNew"
                      :disabled="saving"
                      hide-details
                      density="compact"
                    />
                    <VSwitch
                      v-model="row.is_active"
                      :disabled="saving || !canManage"
                      :label="row.is_active ? 'منشور' : 'معطّل'"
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
                  </div>
                  <VTextField
                    v-model="row.title"
                    label="العنوان"
                    :readonly="!canManage"
                    :disabled="saving"
                    hide-details
                    density="compact"
                    class="mb-2"
                  />
                  <div class="d-flex align-center ga-2 mb-2">
                    <VTextField
                      v-model.number="row.version"
                      label="الإصدار (version)"
                      type="number"
                      min="1"
                      :readonly="!canManage"
                      :disabled="saving"
                      hide-details
                      density="compact"
                      style="max-width: 150px"
                    />
                    <VSwitch
                      v-model="row.is_mandatory"
                      :disabled="saving || !canManage"
                      :label="row.is_mandatory ? 'موافقة إلزامية' : 'اختياري'"
                      color="accent"
                      hide-details
                      density="compact"
                    />
                  </div>
                  <VTextarea
                    v-model="row.content"
                    label="المحتوى"
                    :readonly="!canManage"
                    :disabled="saving"
                    :rows="6"
                    no-resize
                    class="mb-1"
                  />
                  <div class="d-flex align-center ga-2">
                    <VIcon
                      v-if="isDirty(row)"
                      icon="mdi-circle"
                      size="12"
                      color="warning"
                    />
                    <span class="text-caption text-slate-600">
                      <template v-if="row.isNew">غير محفوظة بعد</template>
                      <template v-else>آخر تحديث: {{ formatDate(row.updated_at) }}</template>
                    </span>
                  </div>
                </VCard>
              </VCol>
            </VRow>
          </VCardText>
        </BaseCard>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { LegalPage, LegalPagePayload } from '~/types/admin'
import { useAdmin } from '~/composables/useAdmin'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'الصفحات القانونية — لوحة الإدارة' })

const { store, can, toError } = useAdmin()

const canView = can('legal_pages.view')
const canManage = can('legal_pages.manage')

interface DraftPage {
  id: number
  key: string
  title: string
  content: string
  version: number
  is_active: boolean
  is_mandatory: boolean
  updated_at: string | null
  isNew: boolean
}

let idCounter = 0

const loading = ref(false)
const saving = ref(false)
const alert = ref('')
const alertType = ref<'success' | 'error'>('error')
const draft = ref<DraftPage[]>([])
const baseline = ref<Record<string, Omit<DraftPage, 'id' | 'isNew'>>>({})

const dirtyCount = computed(() => draft.value.filter((row) => isDirty(row)).length)

function sync() {
  draft.value = store.legalPages.map((page: LegalPage) => ({
    id: ++idCounter,
    key: page.key,
    title: page.title,
    content: page.content,
    version: page.version,
    is_active: page.is_active,
    is_mandatory: page.is_mandatory,
    updated_at: page.updated_at ?? '',
    isNew: false,
  }))
  baseline.value = Object.fromEntries(
    store.legalPages.map((page: LegalPage) => [
      page.key,
      {
        key: page.key,
        title: page.title,
        content: page.content,
        version: page.version,
        is_active: page.is_active,
        is_mandatory: page.is_mandatory,
        updated_at: page.updated_at ?? '',
      },
    ]),
  )
}

function addRow() {
  draft.value.push({
    id: ++idCounter,
    key: '',
    title: '',
    content: '',
    version: 1,
    is_active: false,
    is_mandatory: false,
    updated_at: '',
    isNew: true,
  })
}

function removeRow(id: number) {
  draft.value = draft.value.filter((row) => row.id !== id)
}

function isDirty(row: DraftPage): boolean {
  if (row.isNew) {
    return (
      row.key.trim() !== '' ||
      row.title.trim() !== '' ||
      row.content.trim() !== '' ||
      row.is_active ||
      row.is_mandatory
    )
  }
  const base = baseline.value[row.key]
  if (!base) {
    return true
  }
  return (
    base.title !== row.title ||
    base.content !== row.content ||
    base.version !== row.version ||
    base.is_active !== row.is_active ||
    base.is_mandatory !== row.is_mandatory
  )
}

function formatDate(value: string | null): string {
  if (!value) {
    return '—'
  }
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('ar-EG', { year: 'numeric', month: 'short', day: '2-digit' }).format(date)
}

async function submit() {
  const items: LegalPagePayload[] = draft.value
    .filter((row) => isDirty(row) && !row.isNew)
    .map(({ key, title, content, version, is_active, is_mandatory }) => ({ key, title, content, version, is_active, is_mandatory }))
    .concat(
      draft.value
        .filter((row) => row.isNew && row.key.trim() !== '' && row.title.trim() !== '')
        .map(({ key, title, content, version, is_active, is_mandatory }) => ({
          key: key.trim(),
          title: title.trim(),
          content,
          version,
          is_active,
          is_mandatory,
        })),
    )

  if (items.length === 0) {
    return
  }

  alert.value = ''
  saving.value = true
  try {
    const meta = await store.saveLegalPages(items)
    sync()
    alertType.value = 'success'
    alert.value = `تم نشر ${meta.updated} صفحة بنجاح.`
  } catch (error) {
    alertType.value = 'error'
    alert.value = toError(error).message
  } finally {
    saving.value = false
  }
}

async function load() {
  loading.value = true
  try {
    await store.fetchLegalPages()
    sync()
  } catch {
    /* error state reads store.legalPagesError */
  } finally {
    loading.value = false
  }
}

watch(
  () => store.legalPages,
  () => sync(),
  { deep: true },
)

onMounted(load)
</script>