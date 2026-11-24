<template>
  <div class="shk-page">
    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-6">
      <!-- Page Header -->
      <div class="d-flex align-center justify-space-between mb-6 flex-wrap ga-3" data-aos="fade-down" data-aos-duration="800">
        <div>
          <h1 class="text-h4 font-weight-bold text-ink mb-1">الفرص التسويقية</h1>
          <p class="text-body-2 text-slate-500">
            تصفح الحملات المتاحة، انضم إليها، وابدأ باكتساب العمولات
          </p>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="d-flex flex-wrap ga-4">
        <VSkeletonLoader
          v-for="i in 12"
          :key="i"
          type="card"
          width="280"
          height="160"
        />
      </div>

      <!-- Error -->
      <BaseErrorState
        v-else-if="error"
        title="تعذّر تحميل الحملات"
        :description="error"
        class="my-12"
      >
        <template #actions>
          <VBtn color="primary" @click="load(true)">إعادة المحاولة</VBtn>
        </template>
      </BaseErrorState>

      <!-- Empty -->
      <BaseEmptyState
        v-else-if="campaigns.length === 0"
        title="لا توجد حملات متاحة"
        description="لم نجد أي حملات تسويقية مفتوحة حالياً."
        icon="mdi-bullhorn-outline"
        class="my-12"
      />

      <!-- Grid -->
      <template v-else>
        <VRow>
          <VCol
            v-for="(campaign, index) in campaigns"
            :key="campaign.id"
            cols="12"
            sm="6"
            md="4"
            lg="3"
            data-aos="fade-up"
            :data-aos-delay="(index % 12) * 100"
          >
            <VCard class="campaign-card h-100 d-flex flex-column" hover elevation="0" border>
              <!-- Header gradient -->
              <div class="campaign-card-header">
                <VIcon icon="mdi-bullhorn-outline" size="28" class="mb-2 text-white" />
                <div class="text-subtitle-2 font-weight-bold text-white line-clamp-1">
                  {{ campaign.name }}
                </div>
                <div class="text-caption text-white-60 mt-1 line-clamp-1">
                  {{ campaign.store?.name }}
                </div>
              </div>

              <VCardText class="flex-grow-1 pa-4">
                <!-- Commission badge -->
                <VChip
                  size="small"
                  color="success"
                  variant="tonal"
                  class="mb-3"
                  prepend-icon="mdi-cash-multiple"
                >
                  {{ formatCommission(campaign) }}
                </VChip>

                <!-- Dates -->
                <div v-if="campaign.ends_at" class="text-caption text-slate-500 mt-1 d-flex align-center">
                  <VIcon icon="mdi-calendar-outline" size="14" class="me-2" />
                  ينتهي في: {{ formatDate(campaign.ends_at) }}
                </div>
              </VCardText>

              <VCardActions class="pa-4 pt-0 d-flex flex-column ga-2">
                <!-- زر إنشاء رابط التتبع -->
                <VBtn
                  v-if="canCreateTrackingLink"
                  color="accent"
                  variant="flat"
                  block
                  prepend-icon="mdi-link-plus"
                  :loading="pendingId === campaign.id"
                  @click="createTrackingLink(campaign.id)"
                >
                  إنشاء رابط تتبع
                </VBtn>
                <VBtn
                  color="primary"
                  variant="flat"
                  block
                  to="/account/influencer"
                >
                  انضم للبدء
                </VBtn>
              </VCardActions>
            </VCard>
          </VCol>
        </VRow>

        <!-- Pagination -->
        <div v-if="pagination && pagination.last_page > 1" class="d-flex justify-center mt-8">
          <VPagination
            v-model="page"
            :length="pagination.last_page"
            :total-visible="7"
            @update:model-value="onPageChange"
          />
        </div>

        <div class="text-center text-caption text-slate-400 mt-4">
          عرض {{ pagination?.from ?? 0 }}–{{ pagination?.to ?? 0 }} من {{ pagination?.total ?? 0 }} فرصة
        </div>
      </template>
    </VContainer>

    <!-- Dialog: Created tracking link -->
    <TrackingLinkDialog v-model="dialog" :url="createdUrl" />

    <!-- Snackbar: errors -->
    <VSnackbar
      v-model="snackbar"
      :color="snackbarColor"
      location="bottom end"
      :timeout="4000"
      rounded="lg"
    >
      <div class="d-flex align-center ga-2">
        <VIcon :icon="snackbarColor === 'success' ? 'mdi-check-circle' : 'mdi-alert-circle'" />
        {{ snackbarMsg }}
      </div>
    </VSnackbar>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api, mapFetchError } from '~/utils/http'
import { displayPrice } from '~/utils/money'
import { useAuthStore } from '~/stores/auth'
import { useTrackingLink } from '~/composables/useTrackingLink'

useSeoMeta({
  title: 'الفرص التسويقية للحملات — شبكني',
  description: 'اكتشف الحملات الإعلانية وانضم كمشهور للبدء بجني الأرباح مع شبكني.',
  robots: 'index,follow',
})

interface CampaignItem {
  id: string        // public_id
  name: string
  store: { id: string; name: string } | null
  commission_type: 'percentage' | 'fixed'
  /** النسبة بنقاط أساس (1100 = 11٪). */
  commission_value_minor: number
  /** المبلغ الثابت بالوحدة الرئيسية من الـAPI؛ `null` للنسبة. */
  commission_amount: string | null
  currency: string
  ends_at: string | null
}

interface PaginationData {
  current_page: number
  per_page: number
  total: number
  last_page: number
  from: number | null
  to: number | null
}

const page = ref(1)
const campaigns = ref<CampaignItem[]>([])
const pagination = ref<PaginationData | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)
const snackbar = ref(false)
const snackbarMsg = ref('')
const snackbarColor = ref('error')

const authStore = useAuthStore()
const { pendingId, createdUrl, dialog, errorMessage, create } = useTrackingLink()

/** إنشاء رابط التتبع متاح لصاحب ملف مشهور فقط؛ البقية ترى «انضم للبدء». */
const canCreateTrackingLink = computed(
  () => authStore.isAuthenticated && authStore.user?.has_influencer_profile === true,
)

watch(errorMessage, (message) => {
  if (!message) return
  snackbarMsg.value = message
  snackbarColor.value = 'error'
  snackbar.value = true
})

async function load(resetPage = false) {
  if (resetPage) page.value = 1
  
  loading.value = true
  error.value = null
  
  try {
    const res = await api<{ data: CampaignItem[], meta: { pagination: PaginationData } }>(`/api/v1/influencer-campaigns?page=${page.value}&per_page=12`)
    campaigns.value = res.data ?? []
    pagination.value = res.meta?.pagination ?? null
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    loading.value = false
  }
}

function onPageChange() {
  load()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function formatCommission(campaign: CampaignItem): string {
  if (campaign.commission_type === 'percentage') {
    return `${(campaign.commission_value_minor / 100).toFixed(0)}٪ عمولة`
  }
  return displayPrice(campaign.commission_amount ?? '0', campaign.currency)
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('ar-SA', { day: 'numeric', month: 'short' })
}

function createTrackingLink(campaignId: string) {
  return create(campaignId)
}

onMounted(() => load())
</script>

<style scoped>
.campaign-card {
  border-radius: var(--shk-radius-xl) !important;
  overflow: hidden;
}

.campaign-card-header {
  background: var(--shk-gradient-primary);
  padding: 1.25rem 1rem 1rem;
}

.text-white-60 {
  color: rgba(255, 255, 255, 0.7);
}

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
