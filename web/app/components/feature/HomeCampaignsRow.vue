<template>
  <HomeSectionBox
    title="فرص تسويقية للمشاهير"
    subtitle="انضم إلى الحملات وابدأ اكتساب العمولات"
    to="/campaigns"
    label="عرض كل الفرص"
    class="home-campaigns-row"
  >
    <div v-if="loading" class="d-flex ga-4 px-4 overflow-hidden">
      <BaseSkeleton v-for="i in 4" :key="i" type="card" width="280" height="160" />
    </div>

    <BaseErrorState
      v-else-if="error"
      title="عذراً، لم نتمكن من تحميل الحملات"
      :description="error"
    />

    <BaseEmptyState
      v-else-if="campaigns.length === 0"
      icon="mdi-bullhorn-outline"
      title="لا توجد حملات متاحة حالياً"
      text="قريباً سيضيف التجار حملات تسويقية للمشاهير."
    />

    <HorizontalScroller v-else>
      <div
        v-for="campaign in campaigns"
        :key="campaign.id"
        class="campaign-item"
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

          <VCardText class="flex-grow-1 pa-3">
            <!-- Commission badge -->
            <VChip
              size="small"
              color="success"
              variant="tonal"
              class="mb-2"
              prepend-icon="mdi-cash-multiple"
            >
              {{ formatCommission(campaign) }}
            </VChip>

            <!-- Dates -->
            <div v-if="campaign.ends_at" class="text-caption text-slate-500 mt-1">
              <VIcon icon="mdi-calendar-outline" size="12" class="me-1" />
              ينتهي: {{ formatDate(campaign.ends_at) }}
            </div>
          </VCardText>

          <VCardActions class="pa-3 pt-0">
            <VBtn
              color="primary"
              variant="tonal"
              size="small"
              block
              to="/account/influencer"
            >
              انضم الآن
            </VBtn>
          </VCardActions>
        </VCard>
      </div>
    </HorizontalScroller>
  </HomeSectionBox>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api, mapFetchError } from '~/utils/http'

interface CampaignItem {
  id: string
  name: string
  store: { id: string; name: string } | null
  commission_type: 'percentage' | 'fixed'
  commission_value_minor: number
  ends_at: string | null
}

const campaigns = ref<CampaignItem[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

async function fetchCampaigns() {
  loading.value = true
  error.value = null
  try {
    // نُرسل طلباً عاماً للحملات المتاحة للمشاهير عبر الـ API العام
    const res = await api<{ data: CampaignItem[] }>('/api/v1/influencer-campaigns')
    campaigns.value = res.data?.slice(0, 8) ?? []
  } catch {
    // fallback صامت - الصفحة الرئيسية لا تُظهر خطأ إذا كان القسم اختياريًا
    campaigns.value = []
  } finally {
    loading.value = false
  }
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

onMounted(() => fetchCampaigns())
</script>

<style scoped>
.home-campaigns-row {
  margin-bottom: var(--shk-spacing-xl);
}

.campaign-item {
  width: 260px;
  flex-shrink: 0;
  scroll-snap-align: start;
}

.campaign-card {
  border-radius: var(--shk-radius-xl) !important;
  overflow: hidden;
}

.campaign-card-header {
  background: var(--shk-gradient-primary);
  padding: 1rem 1rem 0.75rem;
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

@media (max-width: 600px) {
  .campaign-item {
    width: 220px;
  }
}
</style>
