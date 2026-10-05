<template>
  <BaseCard
    class="influencer-card d-flex flex-column"
    :to="`/${influencer.username}`"
    hover
  >
    <!-- Cover -->
    <div class="influencer-cover-container">
      <VImg
        :src="coverSrc"
        cover
        class="influencer-cover"
        height="100"
      />
      <VAvatar
        class="influencer-avatar elevation-3 bg-surface"
        size="72"
      >
        <VImg v-if="avatarSrc" :src="avatarSrc" :alt="influencer.display_name" />
        <VIcon v-else size="36" class="text-slate-600">mdi-account-circle-outline</VIcon>
      </VAvatar>
    </div>

    <!-- Info -->
    <VCardText class="d-flex flex-column flex-grow-1 pt-12 px-5 pb-5">
      <div class="text-center mb-4">
        <div class="text-h6 font-weight-black text-ink mb-1 d-flex align-center justify-center ga-1">
          {{ influencer.display_name }}
          <VIcon
            v-if="influencer.is_verified"
            icon="mdi-check-decagram"
            size="18"
            color="info"
            :title="'موثّق'"
          />
        </div>
        <div class="text-subtitle-2 text-slate-500" dir="ltr">@{{ influencer.username }}</div>
      </div>

      <!-- Niche chip -->
      <div class="d-flex justify-center mb-5">
        <VChip v-if="nicheLabel" size="small" variant="elevated" elevation="0" class="niche-chip font-weight-bold">
          {{ nicheLabel }}
        </VChip>
      </div>

      <!-- Stats -->
      <div v-if="hasStats" class="influencer-stats-container mt-auto">
        <div v-if="influencer.followers_count !== undefined" class="influencer-stat-box">
          <div class="stat-label">متابعون</div>
          <div class="stat-value">{{ formatCount(influencer.followers_count) }}</div>
        </div>
        <div v-if="influencer.engagement_rate !== undefined" class="influencer-stat-box">
          <div class="stat-label">تفاعل</div>
          <div class="stat-value">{{ formatRate(influencer.engagement_rate) }}</div>
        </div>
        <div v-if="platformLabel" class="influencer-stat-box">
          <div class="stat-label">المنصة</div>
          <div class="stat-value text-accent">{{ platformLabel }}</div>
        </div>
      </div>
    </VCardText>
  </BaseCard>
</template>

<script setup lang="ts">
import type { InfluencerCardRef } from '~/types/influencer'
import { INFLUENCER_NICHE_LABEL } from '~/utils/influencers'

const props = defineProps<{
  influencer: InfluencerCardRef
}>()

const assetUrl = useAssetUrl()

const coverSrc = computed(() =>
  assetUrl(props.influencer.cover) || '/images/placeholders/store-cover.svg',
)
const avatarSrc = computed(() => assetUrl(props.influencer.avatar) || '')

const nicheLabel = computed(() => INFLUENCER_NICHE_LABEL[props.influencer.niche ?? ''] ?? '')

const PLATFORM_LABELS: Record<string, string> = {
  instagram: 'إنستغرام',
  tiktok: 'تيك توك',
  youtube: 'يوتيوب',
  twitter: 'إكس',
  x: 'إكس',
  snapchat: 'سناب',
  facebook: 'فيسبوك',
}

const platformLabel = computed(() => {
  const p = props.influencer.primary_platform
  /* `''` لا `—`: الفارغ يعني «غير معروف» والشرطة تعني «قيمة موجودة» فتُربك. */
  if (!p) return ''
  return PLATFORM_LABELS[p] ?? p
})

const hasStats = computed(
  () =>
    props.influencer.followers_count !== undefined
    || props.influencer.engagement_rate !== undefined
    || platformLabel.value !== '',
)

function formatCount(value: number | undefined): string {
  const n = value ?? 0
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'م'
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'ك'
  return new Intl.NumberFormat('ar-EG').format(n)
}

function formatRate(value: number | undefined): string {
  if (!value) return '—'
  return `${new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 1 }).format(value)}٪`
}
</script>

<style scoped>
.influencer-card {
  text-decoration: none;
  overflow: hidden;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
  box-shadow: 0 2px 8px rgba(0, 36, 60, 0.04);
}

.influencer-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 24px rgba(0, 160, 187, 0.12), 0 4px 8px rgba(0, 36, 60, 0.06);
}

.influencer-card:focus-within {
  outline: 2px solid var(--shk-color-accent);
  outline-offset: 3px;
}

.influencer-cover-container {
  position: relative;
  background-color: var(--shk-color-gray-100);
  overflow: visible;
}

.influencer-cover {
  transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.influencer-card:hover .influencer-cover {
  transform: scale(1.04);
}

.influencer-avatar {
  position: absolute;
  bottom: -40px;
  right: 50%;
  transform: translateX(50%);
  border: 5px solid #fff;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
  background: #fff;
}

.influencer-card:hover .influencer-avatar {
  transform: translateX(50%) scale(1.1);
  box-shadow: 0 10px 20px rgba(0, 160, 187, 0.25);
  border-color: rgba(0, 160, 187, 0.1);
}

.niche-chip {
  background: linear-gradient(135deg, rgba(0, 160, 187, 0.1) 0%, rgba(0, 127, 160, 0.1) 100%) !important;
  color: var(--shk-color-accent) !important;
}

.influencer-stats-container {
  display: flex;
  justify-content: space-between;
  background: rgba(0, 36, 60, 0.02);
  border-radius: 12px;
  padding: 12px;
  border: 1px solid rgba(0, 36, 60, 0.04);
}

.influencer-stat-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.stat-label {
  font-size: 0.7rem;
  color: var(--shk-color-slate-500);
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-value {
  font-size: 1rem;
  font-weight: 800;
  color: var(--shk-color-ink);
}
</style>
