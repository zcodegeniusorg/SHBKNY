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

    <HorizontalScroller v-else to="/campaigns" label="عرض كل الفرص">
      <div
        v-for="(campaign, index) in campaigns"
        :key="campaign.id"
        class="campaign-item"
        data-aos="flip-right"
        :data-aos-delay="index * 100"
      >
        <div class="campaign-card">
          <div class="campaign-header">
            <div class="campaign-icon-wrap">
              <VIcon icon="mdi-bullhorn-outline" size="24" class="text-white" />
            </div>
            <div class="campaign-header-text">
              <div class="campaign-name">{{ campaign.name }}</div>
              <div class="campaign-store">{{ campaign.store?.name }}</div>
            </div>
          </div>

          <div class="campaign-body">
            <div class="commission-badge">
              <VIcon icon="mdi-cash-multiple" size="14" class="me-1" />
              {{ formatCommission(campaign) }}
            </div>
            <div v-if="campaign.ends_at" class="campaign-deadline">
              <VIcon icon="mdi-clock-outline" size="13" class="me-1" />
              ينتهي: {{ formatDate(campaign.ends_at) }}
            </div>
          </div>

          <!-- صاحب ملف مشهور: الزر ينشئ له رابط التتبع (كزر صفحة الحملات).
               غيره: رابط داخلي لصفحته، فينتقلSPA بلا تحميل كامل للمتصفح. -->
          <button
            v-if="canCreateTrackingLink"
            type="button"
            class="campaign-cta"
            :disabled="pendingId === campaign.id"
            @click="createTrackingLink(campaign.id)"
          >
            <VIcon :icon="pendingId === campaign.id ? 'mdi-loading' : 'mdi-link-plus'" size="14" class="me-1" />
            انضم الآن
            <VIcon icon="mdi-arrow-left" size="14" class="ms-1" />
          </button>
          <NuxtLink v-else to="/account/influencer" class="campaign-cta">
            <VIcon icon="mdi-link-variant" size="14" class="me-1" />
            انضم الآن
            <VIcon icon="mdi-arrow-left" size="14" class="ms-1" />
          </NuxtLink>
        </div>
      </div>
    </HorizontalScroller>
  </HomeSectionBox>

  <TrackingLinkDialog v-model="dialog" :url="createdUrl" />

  <VSnackbar
    v-model="snackbar"
    color="error"
    location="bottom end"
    :timeout="4000"
    rounded="lg"
  >
    <div class="d-flex align-center ga-2">
      <VIcon icon="mdi-alert-circle" />
      {{ errorMessage }}
    </div>
  </VSnackbar>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api } from '~/utils/http'
import { displayPrice } from '~/utils/money'
import { useAuthStore } from '~/stores/auth'
import { useTrackingLink } from '~/composables/useTrackingLink'

interface CampaignItem {
  id: string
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

const campaigns = ref<CampaignItem[]>([])
const loading = ref(true)
const error = ref<string | null>(null)
const snackbar = ref(false)

const authStore = useAuthStore()
const { pendingId, createdUrl, dialog, errorMessage, create } = useTrackingLink()

/**
 * الحساب الذي يملك ملف مشهور فقط هو القادر على إنشاء رابط تتبع؛
 * أي زائر أو عميل آخر يُحوَّل إلى صفحة المشهور ليشترك فيها.
 */
const canCreateTrackingLink = computed(
  () => authStore.isAuthenticated && authStore.user?.has_influencer_profile === true,
)

watch(errorMessage, (message) => {
  if (message) snackbar.value = true
})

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

function createTrackingLink(campaignId: string) {
  return create(campaignId)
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

onMounted(() => fetchCampaigns())
</script>

<style scoped>
.home-campaigns-row {
  margin-bottom: var(--shk-spacing-xl);
}

.campaign-item {
  width: 290px;
  flex-shrink: 0;
  height: 100%;
}

.campaign-card {
  background: #fff;
  border-radius: 20px;
  border: 1px solid rgba(0, 36, 60, 0.06);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
}

.campaign-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 32px rgba(0, 36, 60, 0.1);
}

.campaign-header {
  background: linear-gradient(135deg, #00243c 0%, #00466e 60%, #006080 100%);
  padding: 1.25rem;
  display: flex;
  align-items: flex-start;
  gap: 0.875rem;
}

.campaign-icon-wrap {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  background: rgba(255,255,255,0.15);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.campaign-header-text {
  flex: 1;
  min-width: 0;
}

.campaign-name {
  font-size: 1rem;
  font-weight: 800;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.campaign-store {
  font-size: 0.8rem;
  color: rgba(255,255,255,0.65);
  margin-top: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.campaign-body {
  padding: 1.25rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.commission-badge {
  display: inline-flex;
  align-items: center;
  background: rgba(76,175,80,0.08);
  color: #2e7d32;
  border: 1px solid rgba(76,175,80,0.2);
  border-radius: 100px;
  padding: 6px 14px;
  font-size: 0.82rem;
  font-weight: 700;
  width: fit-content;
}

.campaign-deadline {
  font-size: 0.78rem;
  color: var(--shk-color-slate-500);
  display: flex;
  align-items: center;
}

.campaign-cta {
  margin: 0 1.25rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 11px;
  border-radius: 12px;
  background: rgba(0,36,60,0.04);
  border: 1px solid rgba(0,36,60,0.08);
  color: var(--shk-color-primary);
  font-family: inherit; /* الأزرار لا ترث خط الصفحة تلقائيًا */
  font-weight: 700;
  font-size: 0.9rem;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

/* أثناء إنشاء الرابط: يمنع النقر المتكرر ويظهر مقياس تحميل مكان الأيقونة */
.campaign-cta:disabled {
  opacity: 0.65;
  cursor: progress;
}

.campaign-cta:hover {
  background: linear-gradient(135deg, #00243c 0%, #006080 100%);
  color: #fff;
  border-color: transparent;
  box-shadow: 0 6px 14px rgba(0,36,60,0.2);
}

@media (max-width: 600px) {
  .campaign-item { width: 240px; }
}
</style>
