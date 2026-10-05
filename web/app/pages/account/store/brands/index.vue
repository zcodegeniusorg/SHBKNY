<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800">
      <div class="d-flex align-center ga-3">
        <div class="shk-section-icon">
          <VIcon size="22">mdi-tag-heart-outline</VIcon>
        </div>
        <div>
          <div class="text-h6 font-weight-bold">علامات متجري التجارية</div>
          <p class="text-body-2 text-slate-600 mb-0">العلامات التي تظهر في المنصة وفي صفحة متجرك.</p>
        </div>
      </div>
      <BaseButton label="علامة جديدة" color="primary" prepend-icon="mdi-plus" to="/account/store/brands/new" min-height="44" />
    </div>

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

    <!-- Toolbar -->
    <div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6" data-aos="fade-down">
      <BaseTextField
        v-model="filters.search"
        placeholder="بحث بالاسم..."
        clearable
        prepend-inner-icon="mdi-magnify"
        hide-details
        class="flex-grow-1"
        style="max-width: 360px;"
        @keyup.enter="load(1)"
      />
      <BaseButton label="بحث" prepend-icon="mdi-magnify" @click="load(1)" />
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
      text="أضف علامات متجرك لتظهر للعملاء في المنصة وصفحة متجرك."
    >
      <BaseButton label="إضافة علامة" color="primary" prepend-icon="mdi-plus" to="/account/store/brands/new" />
    </BaseEmptyState>

    <div v-else>
      <BaseCard class="mb-6 overflow-hidden" data-aos="fade-up">
        <VTable class="shk-brands-table">
          <thead>
            <tr>
              <th class="text-center" style="width: 64px;">الشعار</th>
              <th class="text-right">الاسم</th>
              <th class="text-right">الرابط (slug)</th>
              <th class="text-right">الحالة</th>
              <th class="text-left text-nowrap" style="width: 1%;">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="brand in brands" :key="brand.id">
              <td class="text-center">
                <div class="logo-thumb d-flex align-center justify-center">
                  <VImg v-if="brand.logo_url" :src="brand.logo_url" cover />
                  <VIcon v-else size="20" class="text-slate-600">mdi-tag-heart-outline</VIcon>
                </div>
              </td>
              <td>
                <NuxtLink :to="`/account/store/brands/${brand.id}`" class="font-weight-bold text-decoration-none text-ink">
                  {{ brand.name }}
                </NuxtLink>
              </td>
              <td class="text-caption text-slate-600" dir="ltr">{{ brand.slug }}</td>
              <td>
                <BaseBadge :label="brand.is_active ? 'ظاهرة' : 'مخفية'" :color="brand.is_active ? 'success' : 'info'" text-color="on-primary" size="small" />
              </td>
              <td class="text-left">
                <div class="d-flex align-center justify-end gx-1 text-nowrap">
                  <VBtn :to="`/account/store/brands/${brand.id}`" variant="tonal" size="small" prepend-icon="mdi-pencil-outline">
                    تعديل
                  </VBtn>
                  <VBtn variant="tonal" size="small" prepend-icon="mdi-content-copy" :loading="acting(brand.id)" @click="copy(brand)">
                    نسخ
                  </VBtn>
                  <VBtn color="error" variant="tonal" size="small" :loading="acting(brand.id)" @click="remove(brand)">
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
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'
import type { PaginatedEnvelope } from '~/types/admin'
import type { PaginationMeta } from '~/types/account'
import type { StoreBrand } from '~/types/store-content'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })

useHead({ title: 'علامات متجري التجارية — شبكني' })

const brands = ref<StoreBrand[]>([])
const meta = ref<PaginationMeta | null>(null)
const loading = ref(false)
const error = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const actingKey = ref('')

const filters = reactive({ search: '' })

function acting(id: number): boolean {
  return actingKey.value === String(id)
}

function setAlert(message: string, type: 'success' | 'error'): void {
  alert.value = message
  alertType.value = type
}

async function load(page = 1): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams({ page: String(page), per_page: '12' })
    if (filters.search.trim()) params.set('search', filters.search.trim())

    const res = await api<PaginatedEnvelope<StoreBrand>>(
      `/api/v1/account/store/brands?${params.toString()}`,
    )
    brands.value = res.data
    meta.value = res.meta.pagination
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

async function remove(brand: StoreBrand): Promise<void> {
  actingKey.value = String(brand.id)
  try {
    await api(`/api/v1/account/store/brands/${brand.id}`, { method: 'DELETE' })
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
    await api(`/api/v1/account/store/brands/${brand.id}/duplicate`, { method: 'POST' })
    setAlert(`تم نسخ العلامة «${brand.name}» كمسودة.`, 'success')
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
.shk-section-icon {
  width: 49px;
  height: 49px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-primary-soft);
  color: var(--shk-color-primary);
}

.logo-thumb {
  width: 48px;
  height: 48px;
  border-radius: var(--shk-radius-md);
  background: var(--shk-color-surface-soft);
  overflow: hidden;
}
</style>