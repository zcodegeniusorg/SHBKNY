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
    <VCardText class="d-flex flex-column flex-grow-1 pt-10">
      <div class="text-center mb-2">
        <div class="text-subtitle-1 font-weight-bold text-ink mb-0 d-flex align-center justify-center ga-1">
          {{ influencer.display_name }}
          <VIcon
            v-if="influencer.is_verified"
            icon="mdi-check-decagram"
            size="16"
            color="info"
            :title="'موثّق'"
          />
        </div>
        <div class="text-caption text-slate-500" dir="ltr">@{{ influencer.username }}</div>
      </div>

      <!-- Niche chip -->
      <div class="d-flex justify-center mb-3">
        <VChip v-if="nicheLabel" size="x-small" variant="tonal" color="primary">
          {{ nicheLabel }}
        </VChip>
      </div>

      <!-- Stats — تُخفى كلها إن لم يصل شيء منها (بطاقة مبنية من ملخّص) -->
      <div v-if="hasStats" class="d-flex justify-space-around mt-auto pt-3 border-t">
        <div v-if="influencer.followers_count !== undefined" class="text-center">
          <div class="text-caption text-slate-500">متابعون</div>
          <div class="text-body-2 font-weight-bold text-ink">{{ formatCount(influencer.followers_count) }}</div>
        </div>
        <VDivider v-if="influencer.followers_count !== undefined && influencer.engagement_rate !== undefined" vertical />
        <div v-if="influencer.engagement_rate !== undefined" class="text-center">
          <div class="text-caption text-slate-500">تفاعل</div>
          <div class="text-body-2 font-weight-bold text-ink">{{ formatRate(influencer.engagement_rate) }}</div>
        </div>
        <VDivider v-if="influencer.engagement_rate !== undefined && platformLabel" vertical />
        <div v-if="platformLabel" class="text-center">
          <div class="text-caption text-slate-500">المنصة</div>
          <div class="text-body-2 font-weight-bold text-ink">{{ platformLabel }}</div>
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
  transition: transform var(--shk-duration-base) ease, box-shadow var(--shk-duration-base) ease;
}

.influencer-card:hover {
  transform: translateY(-4px);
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
  transition: transform var(--shk-duration-base) var(--shk-ease-default);
}

.influencer-card:hover .influencer-cover {
  transform: scale(1.04);
}

.influencer-avatar {
  position: absolute;
  bottom: -36px;
  right: 50%;
  transform: translateX(50%);
  border: 3px solid #fff;
}

.border-t {
  border-top: 1px solid var(--shk-color-gray-200);
}
</style>
