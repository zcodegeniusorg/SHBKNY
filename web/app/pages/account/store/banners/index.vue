<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800">
      <div class="d-flex align-center ga-3">
        <div class="shk-section-icon">
          <VIcon size="22">mdi-image-edit-outline</VIcon>
        </div>
        <div>
          <div class="text-h6 font-weight-bold">بانرات متجري</div>
          <p class="text-body-2 text-slate-600 mb-0">بانرات السلايدر التي تظهر أعلى صفحة متجرك.</p>
        </div>
      </div>
      <BaseButton label="بانر جديد" color="primary" prepend-icon="mdi-plus" to="/account/store/banners/new" min-height="44" />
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
      text="أضف بانرًا ليظهر كسلايدر أعلى صفحة متجرك."
    >
      <BaseButton label="إضافة بانر" color="primary" prepend-icon="mdi-plus" to="/account/store/banners/new" />
    </BaseEmptyState>

    <div v-else>
      <BaseCard class="mb-6 overflow-hidden" data-aos="fade-up">
        <VTable class="shk-banners-table">
          <thead>
            <tr>
              <th class="text-center" style="width: 64px;">صورة الديسكتوب</th>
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
                <div class="product-thumb d-flex align-center justify-center">
                  <VImg v-if="banner.image_desktop" :src="banner.image_desktop" cover />
                  <VIcon v-else size="22" class="text-slate-600">mdi-image-off-outline</VIcon>
                </div>
              </td>
              <td>
                <NuxtLink :to="`/account/store/banners/${banner.id}`" class="font-weight-bold text-decoration-none text-ink">
                  {{ banner.name_ar }}
                </NuxtLink>
                <span v-if="banner.name_en" class="text-caption text-slate-600 d-block">
                  {{ banner.name_en }}
                </span>
              </td>
              <td class="text-caption text-slate-600" dir="ltr">{{ banner.link || '—' }}</td>
              <td class="text-body-2">{{ banner.sort_order }}</td>
              <td>
                <BaseBadge :label="banner.is_active ? 'ظاهر' : 'مخفي'" :color="banner.is_active ? 'success' : 'info'" text-color="on-primary" size="small" />
              </td>
              <td class="text-left">
                <div class="d-flex align-center justify-end gx-1 text-nowrap">
                  <VBtn :to="`/account/store/banners/${banner.id}`" variant="tonal" size="small" prepend-icon="mdi-pencil-outline">
                    تعديل
                  </VBtn>
                  <VBtn variant="tonal" size="small" prepend-icon="mdi-content-copy" :loading="acting(banner.id)" @click="copy(banner)">
                    نسخ
                  </VBtn>
                  <VBtn color="error" variant="tonal" size="small" :loading="acting(banner.id)" @click="remove(banner)">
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
import type { StoreBanner } from '~/types/store-content'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })

useHead({ title: 'بانرات متجري — شبكني' })

const banners = ref<StoreBanner[]>([])
const meta = ref<PaginationMeta | null>(null)
const loading = ref(false)
const error = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const actingKey = ref('')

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
    const res = await api<PaginatedEnvelope<StoreBanner>>(
      `/api/v1/account/store/banners?${params.toString()}`,
    )
    banners.value = res.data
    meta.value = res.meta.pagination
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

async function remove(banner: StoreBanner): Promise<void> {
  actingKey.value = String(banner.id)
  try {
    await api(`/api/v1/account/store/banners/${banner.id}`, { method: 'DELETE' })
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
    await api(`/api/v1/account/store/banners/${banner.id}/duplicate`, { method: 'POST' })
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

.product-thumb {
  width: 56px;
  height: 40px;
  border-radius: var(--shk-radius-md);
  background: var(--shk-color-surface-soft);
  overflow: hidden;
}
</style>