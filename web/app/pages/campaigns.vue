<template>
  <div class="shk-page">
    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-6">
      <!-- Page Header -->
      <div class="d-flex align-center justify-space-between mb-6 flex-wrap ga-3">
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
            v-for="campaign in campaigns"
            :key="campaign.id"
            cols="12"
            sm="6"
            md="4"
            lg="3"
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
                  v-if="authStore.isAuthenticated && authStore.user?.has_influencer_profile"
                  color="accent"
                  variant="flat"
                  block
                  prepend-icon="mdi-link-plus"
                  :loading="creatingLink === campaign.id"
                  @click="createTrackingLink(campaign)"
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
    <VDialog v-model="linkDialog" max-width="480" rounded="xl">
      <VCard rounded="xl" elevation="0" border>
        <VCardTitle class="pa-5 pb-2 d-flex align-center ga-2">
          <VIcon icon="mdi-check-circle" color="success" size="24" />
          <span>تم إنشاء رابط التتبع!</span>
        </VCardTitle>
        <VCardText class="pa-5 pt-2">
          <p class="text-body-2 text-slate-500 mb-4">انسخ الرابط وشاركه مع جمهورك. ستُسجَّل كل نقرة تلقائياً.</p>
          <div class="link-box d-flex align-center ga-2 pa-3 rounded-lg">
            <code class="text-caption flex-grow-1 text-truncate" style="direction:ltr;text-align:left;">{{ createdLink }}</code>
            <VBtn
              icon
              size="small"
              variant="tonal"
              color="primary"
              :title="'نسخ'"
              @click="copyLink"
            >
              <VIcon size="18">{{ copied ? 'mdi-check' : 'mdi-content-copy' }}</VIcon>
            </VBtn>
          </div>
        </VCardText>
        <VCardActions class="pa-5 pt-0">
          <VSpacer />
          <VBtn variant="flat" color="primary" @click="linkDialog = false">تم</VBtn>
        </VCardActions>
      </VCard>
    </VDialog>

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
import { useAuthStore } from '~/stores/auth'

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
  commission_value_minor: number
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
const creatingLink = ref<string | null>(null)
const snackbar = ref(false)
const snackbarMsg = ref('')
const snackbarColor = ref('error')
const createdLink = ref<string | null>(null)
const linkDialog = ref(false)
const copied = ref(false)

const authStore = useAuthStore()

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
  return `${(campaign.commission_value_minor / 100).toFixed(2)} ر.س`
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('ar-SA', { day: 'numeric', month: 'short' })
}

async function createTrackingLink(campaign: CampaignItem) {
  if (!authStore.isAuthenticated) {
    navigateTo('/login')
    return
  }
  creatingLink.value = campaign.id
  try {
    const res = await api<{ data: { url: string; code: string } }>('/api/v1/account/influencer/tracking-links', {
      method: 'POST',
      body: { campaign_id: campaign.id },
    })
    createdLink.value = res.data?.url ?? null
    linkDialog.value = true
    copied.value = false
    // Auto-copy
    if (res.data?.url) {
      await navigator.clipboard.writeText(res.data.url).catch(() => {})
      copied.value = true
      setTimeout(() => { copied.value = false }, 2000)
    }
  } catch (e) {
    snackbarMsg.value = mapFetchError(e).message
    snackbarColor.value = 'error'
    snackbar.value = true
  } finally {
    creatingLink.value = null
  }
}

async function copyLink() {
  if (!createdLink.value) return
  await navigator.clipboard.writeText(createdLink.value).catch(() => {})
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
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

.link-box {
  background: var(--shk-color-surface-soft, #f4f6f8);
  border: 1px solid var(--shk-color-gray-200, #e2e8f0);
  font-family: monospace;
  word-break: break-all;
}
</style>
