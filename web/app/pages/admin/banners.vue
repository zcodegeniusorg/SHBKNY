<template>
  <div>
    <AdminPageHeader
      title="بانرات المنصة"
      subtitle="السلايدر الذي يظهر أعلى الصفحة الرئيسية."
      icon="mdi-image-multiple-outline"
      color="info"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      :text="'صلاحياتك لا تسمح بإدارة بانرات المنصة. تواصل مع مدير النظام.'"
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
          placeholder="بحث بالاسم العربي أو الإنجليزي..."
          clearable
          prepend-inner-icon="mdi-magnify"
          hide-details
          class="flex-grow-1"
          style="max-width: 360px;"
          @keyup.enter="load(1)"
        />
        <BaseButton label="إضافة بانر" color="primary" prepend-icon="mdi-plus" @click="openCreate" />
      </div>

      <BaseSkeleton v-if="loading && !banners.length" type="card" :lines="5" />
      <BaseErrorState
        v-else-if="error && !banners.length"
        title="تعذّر تحميل البانرات"
        :description="error"
        @retry="load(1)"
      />

      <BaseEmptyState
        v-else-if="!banners.length"
        icon="mdi-image-off-outline"
        title="لا توجد بانرات"
        text="أضف بانرًا ليظهر كسلايدر أعلى الصفحة الرئيسية."
      />

      <div v-else>
        <BaseCard class="mb-6 overflow-hidden">
          <VTable class="shk-banners-table">
            <thead>
              <tr>
                <th class="text-center" style="width: 64px;">الصورة</th>
                <th class="text-right">الاسم</th>
                <th class="text-right">الرابط</th>
                <th class="text-right">الترتيب</th>
                <th class="text-right">الحالة</th>
                <th class="text-left text-nowrap" style="width: 1%;">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="banner in banners" :key="banner.id">
                <td class="text-center">
                  <div class="banner-thumb d-flex align-center justify-center">
                    <VImg v-if="banner.image_desktop" :src="banner.image_desktop" cover />
                    <VIcon v-else size="22" class="text-slate-600">mdi-image-off-outline</VIcon>
                  </div>
                </td>
                <td>
                  <div class="font-weight-bold text-ink">{{ banner.name_ar }}</div>
                  <span v-if="banner.name_en" class="text-caption text-slate-600 d-block">{{ banner.name_en }}</span>
                </td>
                <td class="text-caption text-slate-600" dir="ltr">{{ banner.link || '—' }}</td>
                <td class="text-body-2">{{ banner.sort_order }}</td>
                <td>
                  <BaseBadge :label="banner.is_active ? 'ظاهر' : 'مخفي'" :color="banner.is_active ? 'success' : 'info'" text-color="on-primary" size="small" />
                </td>
                <td class="text-left">
                  <div class="d-flex align-center justify-end gx-1 text-nowrap">
                    <VBtn v-if="canManage" variant="tonal" size="small" prepend-icon="mdi-pencil-outline" @click="openEdit(banner)">
                      تعديل
                    </VBtn>
                    <VBtn
                      v-if="canManage"
                      variant="tonal"
                      size="small"
                      prepend-icon="mdi-content-copy"
                      :loading="acting(banner.id)"
                      @click="copy(banner)"
                    >
                      نسخ
                    </VBtn>
                    <VBtn
                      v-if="canManage"
                      color="error"
                      variant="tonal"
                      size="small"
                      :loading="acting(banner.id)"
                      @click="remove(banner)"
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
        :title="editing ? 'تعديل البانر' : 'إضافة بانر'"
      >
        <template #default>
          <div class="pa-2">
            <VRow>
              <VCol cols="12" md="6">
                <BaseTextField v-model="form.name_ar" label="الاسم بالعربية *" required class="mb-4" :error-messages="fieldErrors('name_ar')" />
              </VCol>
              <VCol cols="12" md="6">
                <BaseTextField v-model="form.name_en" label="الاسم بالإنجليزية" class="mb-4" :error-messages="fieldErrors('name_en')" />
              </VCol>
            </VRow>

            <div class="text-subtitle-2 font-weight-bold mb-2">صورة الشاشات الكبيرة</div>
            <div v-if="editingBanner?.image_desktop" class="mb-2">
              <VImg :src="editingBanner.image_desktop" height="110" cover class="rounded" />
            </div>
            <VFileInput
              v-model="desktopFile"
              accept="image/*"
              prepend-icon="mdi-desktop-mac-dashboard"
              label="اختر صورة (جديد أو استبدال)"
              density="comfortable"
              variant="outlined"
              hide-details
              class="mb-4"
              :error-messages="fieldErrors('image_desktop')"
            />

            <div class="text-subtitle-2 font-weight-bold mb-2">صورة الموبايل</div>
            <div v-if="editingBanner?.image_mobile" class="mb-2">
              <VImg :src="editingBanner.image_mobile" height="110" cover class="rounded" />
            </div>
            <VFileInput
              v-model="mobileFile"
              accept="image/*"
              prepend-icon="mdi-cellphone"
              label="اختر صورة (جديد أو استبدال)"
              density="comfortable"
              variant="outlined"
              hide-details
              class="mb-4"
              :error-messages="fieldErrors('image_mobile')"
            />

            <VRow>
              <VCol cols="12" md="7">
                <BaseTextField v-model="form.link" label="الرابط عند الضغط" placeholder="/products أو https://..." class="mb-4" :error-messages="fieldErrors('link')" />
              </VCol>
              <VCol cols="12" md="5">
                <BaseTextField v-model="form.sort_order" label="الترتيب" type="number" min="0" class="mb-4" :error-messages="fieldErrors('sort_order')" />
              </VCol>
            </VRow>

            <VSwitch v-model="form.is_active" color="success" label="إظهار البانر" hide-details />
            <p v-if="submitError" class="text-error text-body-2 mt-3 mb-0">{{ submitError }}</p>
          </div>
        </template>
        <template #actions="{ close }">
          <BaseButton
            :label="editing ? 'حفظ التغييرات' : 'إضافة البانر'"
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
import type { StoreBanner } from '~/types/store-content'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'بانرات المنصة — الإدارة' })

const { can } = useAdmin()

const canView = computed(() => can('home_sections.view'))
const canManage = computed(() => can('home_sections.manage'))

const banners = ref<StoreBanner[]>([])
const meta = ref<PaginationMeta | null>(null)
const loading = ref(false)
const error = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const actingKey = ref('')

const filters = reactive({ search: '' })

const dialog = ref(false)
const editing = ref(false)
const editingBanner = ref<StoreBanner | null>(null)
const saving = ref(false)
const submitError = ref('')
const fieldErrorsRaw = ref<Record<string, string[]>>({})

const form = reactive({
  name_ar: '',
  name_en: '',
  link: '',
  sort_order: 0,
  is_active: true,
})

const desktopFile = ref<File | null>(null)
const mobileFile = ref<File | null>(null)

function acting(id: number): boolean {
  return actingKey.value === String(id)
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

    const res = await api<PaginatedEnvelope<StoreBanner>>(
      `/api/v1/admin/banners?${params.toString()}`,
    )
    banners.value = res.data
    meta.value = res.meta.pagination
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

function resetForm(): void {
  form.name_ar = ''
  form.name_en = ''
  form.link = ''
  form.sort_order = 0
  form.is_active = true
  desktopFile.value = null
  mobileFile.value = null
  fieldErrorsRaw.value = {}
  submitError.value = ''
}

function openCreate(): void {
  editing.value = false
  editingBanner.value = null
  resetForm()
  dialog.value = true
}

function openEdit(banner: StoreBanner): void {
  editing.value = true
  editingBanner.value = banner
  resetForm()
  form.name_ar = banner.name_ar
  form.name_en = banner.name_en ?? ''
  form.link = banner.link ?? ''
  form.sort_order = banner.sort_order
  form.is_active = banner.is_active
  dialog.value = true
}

function buildPayload(): FormData | Record<string, unknown> {
  const hasFiles = desktopFile.value instanceof File || mobileFile.value instanceof File

  const payload = {
    name_ar: form.name_ar.trim(),
    name_en: form.name_en.trim() || null,
    link: form.link.trim() || null,
    sort_order: form.sort_order,
    is_active: form.is_active,
  }

  if (!hasFiles) return payload

  const fd = new FormData()
  const append = (key: string, value: unknown): void => {
    if (value === null || value === undefined) return
    if (value instanceof File) {
      fd.append(key, value)
    } else {
      fd.append(key, typeof value === 'boolean' ? (value ? '1' : '0') : String(value))
    }
  }
  for (const [key, value] of Object.entries(payload)) append(key, value)
  append('image_desktop', desktopFile.value)
  append('image_mobile', mobileFile.value)
  return fd
}

async function submit(): Promise<void> {
  submitError.value = ''
  fieldErrorsRaw.value = {}

  if (!form.name_ar.trim()) {
    submitError.value = 'الاسم بالعربية مطلوب.'
    return
  }

  const body = buildPayload()

  saving.value = true
  try {
    const path = editingBanner.value
      ? `/api/v1/admin/banners/${editingBanner.value.id}`
      : '/api/v1/admin/banners'
    let method = editingBanner.value ? 'PUT' : 'POST'

    if (body instanceof FormData && editingBanner.value) {
      body.append('_method', 'PUT')
      method = 'POST'
    }

    await api(path, { method, body })
    dialog.value = false
    setAlert(editingBanner.value ? 'تم تحديث البانر.' : 'تمت إضافة البانر.', 'success')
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

async function remove(banner: StoreBanner): Promise<void> {
  actingKey.value = String(banner.id)
  try {
    await api(`/api/v1/admin/banners/${banner.id}`, { method: 'DELETE' })
    setAlert(`تم حذف البانر «${banner.name_ar}».`, 'success')
    void load()
  } catch (err) {
    setAlert(mapFetchError(err).message, 'error')
  } finally {
    actingKey.value = ''
  }
}

async function copy(banner: StoreBanner): Promise<void> {
  actingKey.value = String(banner.id)
  try {
    await api(`/api/v1/admin/banners/${banner.id}/duplicate`, { method: 'POST' })
    setAlert(`تم نسخ البانر «${banner.name_ar}» كمسودة.`, 'success')
    void load()
  } catch (err) {
    setAlert(mapFetchError(err).message, 'error')
  } finally {
    actingKey.value = ''
  }
}

onMounted(() => void load())
</script>

<style scoped>
.banner-thumb {
  width: 72px;
  height: 44px;
  border-radius: var(--shk-radius-md);
  background: var(--shk-color-surface-soft);
  overflow: hidden;
}
</style>