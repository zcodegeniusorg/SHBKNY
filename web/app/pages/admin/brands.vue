<template>
  <div>
    <AdminPageHeader
      title="العلامات التجارية"
      subtitle="علامات المنصة العامة وعلامات المتاجر — تُظهر في المنصة وصفحات المتاجر."
      icon="mdi-tag-heart-outline"
      color="info"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      :text="'صلاحياتك لا تسمح بعرض العلامات التجارية. تواصل مع مدير النظام.'"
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
          placeholder="بحث بالاسم أو الرابط..."
          clearable
          prepend-inner-icon="mdi-magnify"
          hide-details
          class="flex-grow-1"
          style="max-width: 360px;"
          @keyup.enter="load(1)"
        />
        <BaseButton v-if="canManage" label="إضافة علامة" color="primary" prepend-icon="mdi-plus" @click="openCreate" />
      </div>

      <BaseSkeleton v-if="loading && !brands.length" type="card" :lines="5" />
      <BaseErrorState
        v-else-if="error && !brands.length"
        title="تعذّر تحميل العلامات"
        :description="error"
        @retry="load(1)"
      />

      <BaseEmptyState
        v-else-if="!brands.length"
        icon="mdi-tag-remove-outline"
        title="لا توجد علامات تجارية"
        text="أضف علامة تجارية عامة أو انتظر إضافات المتاجر لعلاماتها الخاصة."
      />

      <div v-else>
        <BaseCard class="mb-6 overflow-hidden">
          <VTable class="shk-brands-table">
            <thead>
              <tr>
                <th class="text-right">الاسم</th>
                <th class="text-right">المصدر</th>
                <th class="text-right">التصنيف</th>
                <th class="text-right">الرابط (slug)</th>
                <th class="text-right">الحالة</th>
                <th class="text-left text-nowrap" style="width: 1%;">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="brand in brands" :key="brand.id">
                <td>
                  <div class="d-flex align-center gap-3">
                    <div class="logo-thumb d-flex align-center justify-center flex-shrink-0">
                      <VImg v-if="brand.logo_url" :src="brand.logo_url" cover />
                      <VIcon v-else size="18" class="text-slate-600">mdi-tag-heart-outline</VIcon>
                    </div>
                    <div class="font-weight-bold text-ink">{{ brand.name }}</div>
                  </div>
                </td>
                <td>
                  <BaseBadge
                    :label="brand.store_id ? `متجر #${brand.store_id}` : 'منصة عامة'"
                    :color="brand.store_id ? 'info' : 'primary'"
                    text-color="on-primary"
                    size="small"
                  />
                </td>
                <td class="text-body-2">{{ brand.category?.name ?? '—' }}</td>
                <td class="text-caption text-slate-600" dir="ltr">{{ brand.slug }}</td>
                <td>
                  <BaseBadge :label="brand.is_active ? 'نشطة' : 'مخفية'" :color="brand.is_active ? 'success' : 'info'" text-color="on-primary" size="small" />
                </td>
                <td class="text-left">
                  <div class="d-flex align-center justify-end gx-1 text-nowrap">
                    <VBtn
                      v-if="canManage"
                      variant="tonal"
                      size="small"
                      prepend-icon="mdi-content-copy"
                      :loading="acting(brand.id)"
                      @click="copy(brand)"
                    >
                      نسخ
                    </VBtn>
                    <VBtn
                      v-if="canManage"
                      color="error"
                      variant="tonal"
                      size="small"
                      :loading="acting(brand.id)"
                      @click="remove(brand)"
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

      <!-- Create Dialog -->
      <BaseDialog v-model="dialog" :max-width="480" title="إضافة علامة تجارية عامة">
        <template #default>
          <div class="pa-2">
            <BaseTextField v-model="form.name" label="الاسم *" required class="mb-4" :error-messages="fieldErrors('name')" />
            <BaseTextField
              v-model="form.slug"
              label="الرابط (slug) *"
              placeholder="electronics-brand"
              required
              class="mb-4"
              :error-messages="fieldErrors('slug')"
            />
            <BaseSelect
              v-model="form.category_id"
              label="التصنيف *"
              :items="categoryOptions"
              item-title="label"
              item-value="id"
              required
              class="mb-4"
              :error-messages="fieldErrors('category_id')"
            />
            <VSwitch v-model="form.is_active" color="success" label="نشطة وتظهر للمستخدمين" hide-details />
            <p v-if="submitError" class="text-error text-body-2 mt-3 mb-0">{{ submitError }}</p>
          </div>
        </template>
        <template #actions="{ close }">
          <BaseButton label="إضافة العلامة" color="primary" :loading="saving" @click="submit" />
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
import type { StoreBrand } from '~/types/store-content'
import type { CategoryNode } from '~/types/catalog'
import type { ApiEnvelope } from '~/types/auth'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'العلامات التجارية — الإدارة' })

const { can } = useAdmin()

const canView = computed(() => can('catalog.view'))
const canManage = computed(() => can('catalog.manage'))

const brands = ref<StoreBrand[]>([])
const meta = ref<PaginationMeta | null>(null)
const loading = ref(false)
const error = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const actingKey = ref('')

const filters = reactive({ search: '' })

const dialog = ref(false)
const saving = ref(false)
const submitError = ref('')
const fieldErrorsRaw = ref<Record<string, string[]>>({})

const form = reactive({
  name: '',
  slug: '',
  category_id: null as number | null,
  is_active: true,
})

const categories = ref<CategoryNode[]>([])

const categoryOptions = computed(() => {
  const flat: Array<{ id: number; label: string }> = []
  const walk = (nodes: CategoryNode[], prefix: string): void => {
    for (const node of nodes) {
      flat.push({ id: node.id, label: `${prefix}${node.name}` })
      if (node.children?.length) walk(node.children, `${prefix}${node.name} / `)
    }
  }
  walk(categories.value, '')
  return flat
})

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

    const res = await api<PaginatedEnvelope<StoreBrand>>(
      `/api/v1/admin/brands?${params.toString()}`,
    )
    brands.value = res.data
    meta.value = res.meta.pagination
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

function openCreate(): void {
  form.name = ''
  form.slug = ''
  form.category_id = null
  form.is_active = true
  fieldErrorsRaw.value = {}
  submitError.value = ''
  dialog.value = true
}

async function submit(): Promise<void> {
  submitError.value = ''
  fieldErrorsRaw.value = {}

  if (!form.name.trim()) {
    submitError.value = 'الاسم مطلوب.'
    return
  }
  if (!form.slug.trim()) {
    submitError.value = 'الرابط (slug) مطلوب.'
    return
  }
  if (!/^[a-z0-9-]+$/i.test(form.slug.trim())) {
    submitError.value = 'الرابط يجب أن يحتوي حروف لاتينية وأرقام وشرطة فقط.'
    return
  }
  if (!form.category_id) {
    submitError.value = 'التصنيف مطلوب.'
    return
  }

  saving.value = true
  try {
    await api('/api/v1/admin/brands', {
      method: 'POST',
      body: {
        name: form.name.trim(),
        slug: form.slug.trim(),
        category_id: form.category_id,
        is_active: form.is_active,
      },
    })
    dialog.value = false
    setAlert(`تمت إضافة العلامة «${form.name}».`, 'success')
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

async function remove(brand: StoreBrand): Promise<void> {
  actingKey.value = String(brand.id)
  try {
    await api(`/api/v1/admin/brands/${brand.id}`, { method: 'DELETE' })
    setAlert(`تم حذف العلامة «${brand.name}».`, 'success')
    void load()
  } catch (err) {
    setAlert(mapFetchError(err).message, 'error')
  } finally {
    actingKey.value = ''
  }
}

async function copy(brand: StoreBrand): Promise<void> {
  actingKey.value = String(brand.id)
  try {
    await api(`/api/v1/admin/brands/${brand.id}/duplicate`, { method: 'POST' })
    setAlert(`تم نسخ العلامة «${brand.name}» كمسودة.`, 'success')
    void load()
  } catch (err) {
    setAlert(mapFetchError(err).message, 'error')
  } finally {
    actingKey.value = ''
  }
}

async function loadCategories(): Promise<void> {
  try {
    const res = await api<ApiEnvelope<CategoryNode[]>>('/api/v1/categories')
    categories.value = res.data
  } catch {
    categories.value = []
  }
}

onMounted(() => {
  void load()
  void loadCategories()
})
</script>

<style scoped>
.logo-thumb {
  width: 40px;
  height: 40px;
  border-radius: var(--shk-radius-md);
  background: var(--shk-color-surface-soft);
  overflow: hidden;
}
</style>