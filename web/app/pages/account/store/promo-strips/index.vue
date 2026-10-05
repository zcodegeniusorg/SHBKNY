<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800">
      <div class="d-flex align-center ga-3">
        <div class="shk-section-icon">
          <VIcon size="22">mdi-message-badge-outline</VIcon>
        </div>
        <div>
          <div class="text-h6 font-weight-bold">شرائط ترويج متجري</div>
          <p class="text-body-2 text-slate-600 mb-0">الرسائل الترويجية التي تظهر أعلى صفحة متجرك.</p>
        </div>
      </div>
      <BaseButton label="شريط جديد" color="primary" prepend-icon="mdi-plus" to="/account/store/promo-strips/new" min-height="44" />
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
      text="أضف شريطًا ليظهر أعلى صفحة متجرك ويتبدّل تلقائيًا كل 4 ثوانٍ."
    >
      <BaseButton label="إضافة شريط" color="primary" prepend-icon="mdi-plus" to="/account/store/promo-strips/new" />
    </BaseEmptyState>

    <div v-else>
      <BaseCard class="mb-6 overflow-hidden" data-aos="fade-up">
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
                <NuxtLink
                  :to="`/account/store/promo-strips/${strip.id}`"
                  class="font-weight-bold text-decoration-none text-ink"
                >
                  {{ strip.text_ar }}
                </NuxtLink>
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
                    :to="`/account/store/promo-strips/${strip.id}`"
                    variant="tonal"
                    size="small"
                    prepend-icon="mdi-pencil-outline"
                  >
                    تعديل
                  </VBtn>
                  <VBtn
                    variant="tonal"
                    size="small"
                    prepend-icon="mdi-content-copy"
                    :loading="acting(strip.id)"
                    @click="copy(strip)"
                  >
                    نسخ
                  </VBtn>
                  <VBtn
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
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'
import type { PaginatedEnvelope } from '~/types/admin'
import type { PaginationMeta } from '~/types/account'
import type { PromoStrip } from '~/types/store-content'
import { promoStripSchedule } from '~/utils/promo-strips'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })

useHead({ title: 'شرائط متجري — شبكني' })

const strips = ref<PromoStrip[]>([])
const meta = ref<PaginationMeta | null>(null)
const loading = ref(false)
const error = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const actingKey = ref('')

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

async function load(page = 1): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams({ page: String(page), per_page: '12' })
    const res = await api<PaginatedEnvelope<PromoStrip>>(
      `/api/v1/account/store/promo-strips?${params.toString()}`,
    )
    strips.value = res.data
    meta.value = res.meta.pagination
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

async function remove(strip: PromoStrip): Promise<void> {
  actingKey.value = String(strip.id)
  try {
    await api(`/api/v1/account/store/promo-strips/${strip.id}`, { method: 'DELETE' })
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
    await api(`/api/v1/account/store/promo-strips/${strip.id}/duplicate`, { method: 'POST' })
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
</style>
