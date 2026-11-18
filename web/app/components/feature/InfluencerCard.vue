<template>
  <NuxtLink class="influencer-card" :to="`/${influencer.username}`">
    <!-- صورة دائرية + بادج التحقق -->
    <div class="influencer-avatar-wrap">
      <VAvatar size="58" class="influencer-avatar">
        <VImg v-if="avatarSrc" :src="avatarSrc" :alt="influencer.display_name" />
        <VIcon v-else size="30" class="text-slate-400">mdi-account-circle-outline</VIcon>
      </VAvatar>
      <VIcon
        v-if="influencer.is_verified"
        icon="mdi-check-decagram"
        size="18"
        class="verified-badge"
        aria-label="حساب موثّق"
      />
    </div>

    <!-- الاسم + شارة التوثيق -->
    <div class="influencer-name-row">
      <span class="influencer-name">{{ influencer.display_name }}</span>
      <VIcon
        v-if="influencer.is_verified"
        icon="mdi-check-circle"
        size="15"
        class="verified-icon"
        aria-label="موثّق"
      />
    </div>

    <!-- الفئة -->
    <div v-if="nicheLabel" class="influencer-niche">{{ nicheLabel }}</div>

    <!-- الإحصائيات: متابعون + نسبة تفاعل -->
    <div class="influencer-stats">
      <span class="stat-row" :aria-label="`${formatCount(influencer.followers_count)} متابع`">
        <VIcon icon="mdi-cart-outline" size="14" class="stat-icon-cart" />
        <span>{{ formatCount(influencer.followers_count) }}</span>
      </span>
      <span class="stat-sep">|</span>
      <span class="stat-row" :aria-label="`نسبة التفاعل ${formatPercent(influencer.engagement_rate)}`">
        <VIcon icon="mdi-eye-outline" size="14" class="stat-icon-eye" />
        <span>{{ formatPercent(influencer.engagement_rate) }}</span>
      </span>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { InfluencerCardRef } from '~/types/influencer'
import { INFLUENCER_NICHE_LABEL } from '~/utils/influencers'

const props = defineProps<{
  influencer: InfluencerCardRef
}>()

const assetUrl = useAssetUrl()

const avatarSrc = computed(() => assetUrl(props.influencer.avatar) || '')

const nicheLabel = computed(() =>
  INFLUENCER_NICHE_LABEL[props.influencer.niche ?? ''] ?? '',
)

function formatCount(value: number | undefined): string {
  const n = value ?? 0
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'K'
  return new Intl.NumberFormat('ar-EG').format(n)
}

function formatPercent(value: number | undefined): string {
  const n = value ?? 0
  return `${n.toFixed(1)}%`
}
</script>

<style scoped>
/* ═══ بطاقة المسوّق ═══ */
.influencer-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  padding: 1.5rem 0.75rem 0.9rem;
  background: var(--shk-color-surface);
  border: 1px solid var(--shk-color-border);
  border-radius: var(--shk-radius-xl);
  box-shadow: var(--shk-shadow-xs);
  text-decoration: none;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  cursor: pointer;
}

.influencer-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shk-shadow-md);
  border-color: var(--shk-color-border-gold);
}

.influencer-avatar-wrap {
  position: relative;
  margin-bottom: 0.2rem;
}

.influencer-avatar {
  border: 2px solid var(--shk-color-gold-300);
  background: var(--shk-color-surface-soft);
}

.verified-badge {
  position: absolute;
  bottom: -2px;
  inset-inline-end: -2px;
  color: var(--shk-color-verified);
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
}

.influencer-name-row {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
}

.influencer-name {
  font-family: var(--shk-font-family-display);
  font-size: 0.86rem;
  font-weight: 800;
  color: var(--shk-color-navy-800);
  text-align: center;
  line-height: 1.3;
}

.verified-icon {
  color: var(--shk-color-verified);
}

.influencer-niche {
  font-size: 0.72rem;
  color: var(--shk-color-ink-soft);
  text-align: center;
}

.influencer-stats {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-top: 0.2rem;
}

.stat-row {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.78rem;
  font-weight: 800;
  color: var(--shk-color-ink);
}

.stat-sep {
  color: var(--shk-color-gray-400);
  font-size: 0.75rem;
}

.stat-icon-cart {
  color: var(--shk-color-accent);
}

.stat-icon-eye {
  color: var(--shk-color-accent);
}
</style>
