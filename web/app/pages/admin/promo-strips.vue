<template>
  <div>
    <AdminPageHeader
      title="شرائط الترويج"
      subtitle="الرسائل التي تظهر أعلى الصفحة الرئيسية أسفل الهيدر."
      icon="mdi-message-badge-outline"
      color="info"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      :text="'صلاحياتك لا تسمح بعرض شرائط الترويج. تواصل مع مدير النظام.'"
      class="mb-4"
    />

    <template v-else>
      <BaseAlert
        v-if="alert"
        :model-value="!!alert"
        :type="alertType"
        :title="alertType === 'success' ? 'تمت العملية' : 'حدث خطأ'"
        :text="alert"
        class="mb-4"
        dismissible
        @update:model-value="alert = ''"
      />

      <div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6">
        <BaseTextField
          v-model="filters.search"
          placeholder="بحث في نص الرسالة..."
          clearable
          prepend-inner-icon="mdi-magnify"
          hide-details
          class="flex-grow-1"
          style="max-width: 360px;"
          @keyup.enter="load(1)"
        />
        <BaseButton
          v-if="canManage"
          label="إضافة شريط"
          color="primary"
          prepend-icon="mdi-plus"
          @click="openCreate"
        />
      </div>

      <BaseSkeleton v-if="loading && !strips.length" type="card" :lines="5" />
      <BaseErrorState
        v-else-if="error && !strips.length"
        title="تعذّر تحميل الشرائط"
        :description="error"
        @retry="load(1)"
      />

      <BaseEmptyState
        v-else-if="!strips.length"
        icon="mdi-message-off-outline"
        title="لا توجد شرائط ترويج"
        text="أضف شريطًا ليظهر أعلى الصفحة الرئيسية ويتبدّل تلقائيًا كل 4 ثوانٍ."
      />

      <div v-else>
        <BaseCard class="mb-6 overflow-hidden">
          <VTable>
            <thead>
              <tr>
                <th class="text-right" style="width: 1%;">الترتيب</th>
                <th class="text-right">الرسالة</th>
                <th class="text-right">الأيقونة / الرابط</th>
                <th class="text-right">النافذة الزمنية</th>
                <th class="text-right">الحالة</th>
                <th class="text-left text-nowrap" style="width: 1%;">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="strip in strips" :key="strip.id">
                <td class="text-body-2">{{ strip.sort_order }}</td>
                <td>
                  <div class="font-weight-bold text-ink">{{ strip.text_ar }}</div>
                  <span v-if="strip.text_en" class="text-caption text-slate-600 d-block" dir="ltr">
                    {{ strip.text_en }}
                  </span>
                </td>
                <td>
                  <div class="text-caption text-slate-600" dir="ltr">
                    <VIcon v-if="strip.icon" size="16" class="ml-1">{{ strip.icon }}</VIcon>
                    <span>{{ strip.link || '—' }}</span>
                  </div>
                </td>
                <td class="text-caption text-slate-600">
                  <div dir="ltr">{{ schedule(strip).label }}</div>
                </td>
                <td>
                  <BaseBadge
                    :label="schedule(strip).badge.label"
                    :color="schedule(strip).badge.color"
                    text-color="on-primary"
                    size="small"
                  />
                </td>
                <td class="text-left">
                  <div class="d-flex align-center justify-end gx-1 text-nowrap">
                    <VBtn
                      v-if="canManage"
                      variant="tonal"
                      size="small"
                      prepend-icon="mdi-pencil-outline"
                      @click="openEdit(strip)"
                    >
                      تعديل
                    </VBtn>
                    <VBtn
                      v-if="canManage"
                      variant="tonal"
                      size="small"
                      prepend-icon="mdi-content-copy"
                      :loading="acting(strip.id)"
                      @click="copy(strip)"
                    >
                      نسخ
                    </VBtn>
                    <VBtn
                      v-if="canManage"
                      color="error"
                      variant="tonal"
                      size="small"
                      :loading="acting(strip.id)"
                      @click="remove(strip)"
                    >
                      حذف
                    </VBtn>
                  </div>
                </td>
              </tr>
            </tbody>
          </VTable>
        </BaseCard>

        <div v-if="meta && meta.last_page > 1" class="d-flex justify-center mt-6">
          <VPagination
            :model-value="meta.current_page"
            :length="meta.last_page"
            rounded
            @update:model-value="load(Number($event))"
          />
        </div>
      </div>

      <!-- Create/Edit Dialog -->
      <BaseDialog
        v-model="dialog"
        :max-width="640"
        :title="editing ? 'تعديل الشريط' : 'إضافة شريط'"
      >
        <template #default>
          <div class="pa-2">
            <VRow>
              <VCol cols="12" md="7">
                <BaseTextField
                  v-model="form.text_ar"
                  label="نص الرسالة بالعربية *"
                  required
                  class="mb-4"
                  :error-messages="fieldErrors('text_ar')"
                />
              </VCol>
              <VCol cols="12" md="5">
                <BaseTextField
                  v-model="form.sort_order"
                  label="الترتيب"
                  type="number"
                  min="0"
                  class="mb-4"
                  :error-messages="fieldErrors('sort_order')"
                />
              </VCol>
            </VRow>

            <BaseTextField
              v-model="form.text_en"
              label="نص الرسالة بالإنجليزية"
              class="mb-4"
              dir="ltr"
              :error-messages="fieldErrors('text_en')"
            />

            <VRow>
              <VCol cols="12" md="6">
                <BaseTextField
                  v-model="form.icon"
                  label="الأيقونة (MDI)"
                  placeholder="mdi-sale-outline"
                  dir="ltr"
                  class="mb-4"
                  :error-messages="fieldErrors('icon')"
                />
              </VCol>
              <VCol cols="12" md="6">
                <BaseTextField
                  v-model="form.link"
                  label="الرابط عند الضغط"
                  placeholder="/products"
                  dir="ltr"
                  class="mb-4"
                  :error-messages="fieldErrors('link')"
                />
              </VCol>
            </VRow>

            <div class="text-subtitle-2 font-weight-bold mb-2">النافذة الزمنية (اختياري)</div>
            <p class="text-caption text-slate-600 mb-3">
              اترك الحقلين فارغين لعرض الشريط دائمًا، أو حدّد نافذة تبدأ/تنتهي بتوقيت محدد.
            </p>
            <VRow>
              <VCol cols="12" md="6">
                <BaseTextField
                  v-model="form.starts_at"
                  label="يبدأ العرض"
                  type="datetime-local"
                  dir="ltr"
                  class="mb-4"
                  :error-messages="fieldErrors('starts_at')"
                />
              </VCol>
              <VCol cols="12" md="6">
                <BaseTextField
                  v-model="form.ends_at"
                  label="ينتهي العرض"
                  type="datetime-local"
                  dir="ltr"
                  class="mb-4"
                  :error-messages="fieldErrors('ends_at')"
                />
              </VCol>
            </VRow>

            <VSwitch
              v-model="form.is_active"
              color="success"
              label="إظهار الشريط"
              hide-details
            />
            <p v-if="submitError" class="text-error text-body-2 mt-3 mb-0">{{ submitError }}</p>
          </div>
        </template>
        <template #actions="{ close }">
          <BaseButton
            :label="editing ? 'حفظ التغييرات' : 'إضافة الشريط'"
            color="primary"
            :loading="saving"
            @click="submit"
          />
          <BaseButton label="إلغاء" variant="outline" color="info" @click="close" />
        </template>
      </BaseDialog>
    </template>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'
import { useAdmin } from '~/composables/useAdmin'
import type { PaginatedEnvelope } from '~/types/admin'
import type { PaginationMeta } from '~/types/account'
import type { PromoStrip, PromoStripPayload } from '~/types/store-content'
import { promoStripSchedule, toDateTimeLocal, fromDateTimeLocal } from '~/utils/promo-strips'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'شرائط الترويج — الإدارة' })

const { can } = useAdmin()

const canView = computed(() => can('home_sections.view'))
const canManage = computed(() => can('home_sections.manage'))

const strips = ref<PromoStrip[]>([])
const meta = ref<PaginationMeta | null>(null)
const loading = ref(false)
const error = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const actingKey = ref('')

const filters = reactive({ search: '' })

const dialog = ref(false)
const editing = ref(false)
const editingStrip = ref<PromoStrip | null>(null)
const saving = ref(false)
const submitError = ref('')
const fieldErrorsRaw = ref<Record<string, string[]>>({})

const form = reactive({
  text_ar: '',
  text_en: '',
  icon: '',
  link: '',
  sort_order: 0,
  is_active: true,
  starts_at: '',
  ends_at: '',
})

function acting(id: number): boolean {
  return actingKey.value === String(id)
}

function schedule(strip: PromoStrip) {
  return promoStripSchedule(strip, new Date())
}

function setAlert(message: string, type: 'success' | 'error'): void {
  alert.value = message
  alertType.value = type
}

function fieldErrors(key: string): string[] | undefined {
  return fieldErrorsRaw.value[key]
}

async function load(page = 1): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams({ page: String(page), per_page: '12' })
    if (filters.search.trim()) params.set('search', filters.search.trim())

    const res = await api<PaginatedEnvelope<PromoStrip>>(
      `/api/v1/admin/promo-strips?${params.toString()}`,
    )
    strips.value = res.data
    meta.value = res.meta.pagination
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

function resetForm(): void {
  form.text_ar = ''
  form.text_en = ''
  form.icon = ''
  form.link = ''
  form.sort_order = 0
  form.is_active = true
  form.starts_at = ''
  form.ends_at = ''
  fieldErrorsRaw.value = {}
  submitError.value = ''
}

function openCreate(): void {
  editing.value = false
  editingStrip.value = null
  resetForm()
  dialog.value = true
}

function openEdit(strip: PromoStrip): void {
  editing.value = true
  editingStrip.value = strip
  resetForm()
  form.text_ar = strip.text_ar
  form.text_en = strip.text_en ?? ''
  form.icon = strip.icon ?? ''
  form.link = strip.link ?? ''
  form.sort_order = strip.sort_order
  form.is_active = strip.is_active
  form.starts_at = toDateTimeLocal(strip.starts_at)
  form.ends_at = toDateTimeLocal(strip.ends_at)
  dialog.value = true
}

function buildPayload(): PromoStripPayload {
  return {
    text_ar: form.text_ar.trim(),
    text_en: form.text_en.trim() || null,
    icon: form.icon.trim() || null,
    link: form.link.trim() || null,
    is_active: form.is_active,
    sort_order: Number(form.sort_order),
    starts_at: fromDateTimeLocal(form.starts_at),
    ends_at: fromDateTimeLocal(form.ends_at),
  }
}

async function submit(): Promise<void> {
  submitError.value = ''
  fieldErrorsRaw.value = {}

  if (!form.text_ar.trim()) {
    submitError.value = 'نص الرسالة بالعربية مطلوب.'
    return
  }

  saving.value = true
  try {
    const path = editingStrip.value
      ? `/api/v1/admin/promo-strips/${editingStrip.value.id}`
      : '/api/v1/admin/promo-strips'
    const method = editingStrip.value ? 'PUT' : 'POST'

    await api(path, { method, body: buildPayload() })
    dialog.value = false
    setAlert(editingStrip.value ? 'تم تحديث الشريط.' : 'تمت إضافة الشريط.', 'success')
    void load()
  } catch (err) {
    const mapped = mapFetchError(err)
    fieldErrorsRaw.value = mapped.details
    const keys = Object.keys(mapped.details)
    submitError.value = keys.length
      ? `تحقق من الحقول المميزة بالأحمر (${keys.join('، ')}).`
      : mapped.message
  } finally {
    saving.value = false
  }
}

async function remove(strip: PromoStrip): Promise<void> {
  actingKey.value = String(strip.id)
  try {
    await api(`/api/v1/admin/promo-strips/${strip.id}`, { method: 'DELETE' })
    setAlert(`تم حذف الشريط «${strip.text_ar}».`, 'success')
    void load()
  } catch (err) {
    setAlert(mapFetchError(err).message, 'error')
  } finally {
    actingKey.value = ''
  }
}

async function copy(strip: PromoStrip): Promise<void> {
  actingKey.value = String(strip.id)
  try {
    await api(`/api/v1/admin/promo-strips/${strip.id}/duplicate`, { method: 'POST' })
    setAlert(`تم نسخ الشريط «${strip.text_ar}» كمسودة.`, 'success')
    void load()
  } catch (err) {
    setAlert(mapFetchError(err).message, 'error')
  } finally {
    actingKey.value = ''
  }
}

onMounted(() => void load())
</script>
