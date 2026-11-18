<template>
  <section class="home-influencers-section">
    <VContainer :max-width="'var(--shk-container-max-width)'">
      <div class="section-head">
        <div class="section-head-title">
          <span class="fire-icon">🔥</span>
          {{ title }}
        </div>
        <NuxtLink to="/influencers" class="section-view-all">عرض الكل ‹</NuxtLink>
      </div>

      <div v-if="loading" class="influencers-row">
        <div v-for="i in 5" :key="i" class="influencer-card-skeleton" />
      </div>

      <BaseErrorState
        v-else-if="error"
        title="تعذّر تحميل المسوقين"
        :description="error"
      />

      <div v-else-if="influencers.length > 0" class="influencers-row">
        <NuxtLink
          v-for="(inf, index) in influencers"
          :key="inf.public_id"
          :to="`/${inf.username}`"
          class="influencer-card"
          data-aos="fade-up"
          :data-aos-delay="index * 80"
        >
          <!-- بادج الترتيب -->
          <div class="rank-badge">#{{ index + 1 }}</div>

          <!-- الصورة -->
          <div class="influencer-avatar-wrap">
            <VAvatar size="58" class="influencer-avatar">
              <VImg v-if="avatarSrc(inf)" :src="avatarSrc(inf)" :alt="inf.display_name" />
              <VIcon v-else size="30" class="text-slate-400">mdi-account-circle-outline</VIcon>
            </VAvatar>
            <VIcon
              v-if="inf.is_verified"
              icon="mdi-check-circle"
              size="16"
              class="verified-icon"
              aria-label="موثّق"
            />
          </div>

          <!-- الاسم + التوثيق -->
          <div class="influencer-name-row">
            <span class="influencer-name">{{ inf.display_name }}</span>
            <VIcon
              v-if="inf.is_verified"
              icon="mdi-check-circle"
              size="15"
              class="verified-icon"
              aria-label="موثّق"
            />
          </div>

          <div v-if="nicheLabel(inf)" class="influencer-niche">{{ nicheLabel(inf) }}</div>

          <!-- الإحصائيات -->
          <div class="influencer-stats">
            <span class="stat-item" :aria-label="`${formatCount(inf.sales_count)} عملية بيع`">
              <VIcon icon="mdi-cart-outline" size="14" class="stat-icon-cart" />
              {{ formatCount(inf.sales_count) }}
            </span>
            <span class="stat-sep">|</span>
            <span class="stat-item" :aria-label="`${formatCount(inf.followers_count)} متابع`">
              <VIcon icon="mdi-eye-outline" size="14" class="stat-icon-eye" />
              {{ formatCount(inf.followers_count) }}
            </span>
          </div>
        </NuxtLink>
      </div>

      <BaseEmptyState
        v-else
        icon="mdi-account-star-outline"
        title="لا يوجد مسوقون حالياً"
        text="قريباً سينضم إلينا نخبة من المسوقين والمؤثرين."
      />
    </VContainer>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api, mapFetchError } from '~/utils/http'
import type { InfluencerPublic, InfluencerPublicIndex } from '~/types/influencer'
import { INFLUENCER_NICHE_LABEL } from '~/utils/influencers'

const influencers = ref<InfluencerPublic[]>([])
const loading = ref(true)
const error = ref<string | null>(null)
const assetUrl = useAssetUrl()

const title = 'المسوّقون النشطون'

function avatarSrc(inf: InfluencerPublic): string {
  return assetUrl(inf.avatar) || ''
}

function nicheLabel(inf: InfluencerPublic): string {
  return INFLUENCER_NICHE_LABEL[inf.niche ?? ''] ?? ''
}

function formatCount(value: number | undefined): string {
  const n = value ?? 0
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'K'
  return new Intl.NumberFormat('ar-EG').format(n)
}

async function fetchInfluencers() {
  loading.value = true
  error.value = null
  try {
    const res = await api<InfluencerPublicIndex>('/api/v1/influencers?per_page=5&sort=followers')
    influencers.value = res.data || []
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    loading.value = false
  }
}

onMounted(() => { fetchInfluencers() })
</script>

<style scoped>
.home-influencers-section {
  padding: 1.25rem 0 0.75rem;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.section-head-title {
  font-family: var(--shk-font-family-display);
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--shk-color-navy-800);
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.fire-icon { font-size: 1.1rem; line-height: 1; }

.section-view-all {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--shk-color-navy-800);
  text-decoration: none;
  transition: color 0.2s ease;
}

.section-view-all:hover { color: var(--shk-color-accent-hover); }

.influencers-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.75rem;
}

@media (max-width: 1024px) {
  .influencers-row { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 600px) {
  .influencers-row { grid-template-columns: repeat(2, 1fr); }
}

/* ═══ البطاقة ═══ */
.influencer-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 1.4rem 0.6rem 0.9rem;
  background: var(--shk-color-surface);
  border: 1px solid var(--shk-color-border);
  border-radius: var(--shk-radius-xl);
  box-shadow: var(--shk-shadow-xs);
  text-decoration: none;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.influencer-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shk-shadow-md);
  border-color: var(--shk-color-gold-400);
}

/* بادج الترتيب */
.rank-badge {
  position: absolute;
  top: -8px;
  inset-inline-end: -6px;
  min-width: 26px;
  height: 26px;
  padding: 0 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--shk-gradient-gold);
  color: var(--shk-color-navy-800);
  font-size: 0.65rem;
  font-weight: 900;
  border-radius: 13px;
  box-shadow: 0 2px 8px rgba(223, 170, 89, 0.5);
  border: 1.5px solid rgba(255,255,255,0.7);
}

.influencer-avatar-wrap {
  position: relative;
  margin-bottom: 0.15rem;
}

.influencer-avatar {
  border: 2.5px solid var(--shk-color-gold-400);
  background: var(--shk-color-surface-soft);
}

.verified-icon { color: var(--shk-color-verified); }

.influencer-name-row {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
}

.influencer-name {
  font-family: var(--shk-font-family-display);
  font-size: 0.84rem;
  font-weight: 800;
  color: var(--shk-color-navy-800);
  text-align: center;
  line-height: 1.3;
}

.influencer-niche {
  font-size: 0.7rem;
  color: var(--shk-color-ink-soft);
  text-align: center;
}

.influencer-stats {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.1rem;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 0.76rem;
  font-weight: 800;
  color: var(--shk-color-ink);
}

.stat-sep { color: var(--shk-color-gray-400); font-size: 0.72rem; }
.stat-icon-cart, .stat-icon-eye { color: var(--shk-color-accent); }

.influencer-card-skeleton {
  height: 185px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
  border-radius: var(--shk-radius-xl);
}

@keyframes shimmer {
  0%   { background-position: 200% center; }
  100% { background-position: -200% center; }
}
</style>
