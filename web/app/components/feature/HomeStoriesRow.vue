<template>
  <VContainer v-if="!loaded || influencers.length" :max-width="'var(--shk-container-max-width)'" class="home-stories">
    <h2 class="stories-label">مشاهير شبكني</h2>
    <!-- يحجز مكان الصف أثناء التحميل حتى لا تقفز الصفحة (CLS) -->
    <div v-if="!loaded" class="stories-track" aria-hidden="true">
      <span v-for="n in 5" :key="n" class="story-link">
        <span class="story-ring story-ring--placeholder" />
        <span class="story-name story-name--placeholder" />
      </span>
    </div>
    <div v-else class="stories-track">
      <NuxtLink v-for="(influencer, index) in influencers" :key="influencer.public_id" :to="`/${influencer.username}`" class="story-link" :class="`story-link--${tones[index % tones.length]}`">
        <span class="story-ring">
          <img v-if="assetUrl(influencer.avatar)" :src="assetUrl(influencer.avatar)" :alt="influencer.display_name" loading="lazy" width="64" height="64" />
          <span v-else class="story-initial">{{ influencer.display_name.trim().charAt(0) }}</span>
        </span>
        <span class="story-name">{{ influencer.display_name }}</span>
      </NuxtLink>
    </div>
  </VContainer>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api } from '~/utils/http'
import type { InfluencerPublic, InfluencerPublicIndex } from '~/types/influencer'

const assetUrl = useAssetUrl()
const influencers = ref<InfluencerPublic[]>([])
const loaded = ref(false)
const tones = ['coral', 'sky', 'yellow', 'mint', 'sand'] as const
// Replaces HomeInfluencersRow's request with the same endpoint and parameters.
onMounted(async () => {
  try {
    const res = await api<InfluencerPublicIndex>('/api/v1/influencers?per_page=10&sort=followers')
    influencers.value = res.data || []
  } catch {
    influencers.value = []
  } finally {
    loaded.value = true
  }
})
</script>

<style scoped>
.home-stories { padding-block: 12px 0; }
.stories-label { margin: 0 0 10px; font-size: 14px; font-weight: 600; color: #00243C; }
.stories-track { display: flex; gap: 16px; overflow-x: auto; padding-block: 2px; }
.story-link { display: flex; flex: 0 0 72px; min-height: 88px; flex-direction: column; align-items: center; gap: 6px; text-decoration: none; }
.story-ring { position: relative; display: flex; box-sizing: border-box; width: 64px; height: 64px; padding: 4px; border-radius: 50%; background: white; }
.story-link--coral { --story-strong: var(--shk-joy-coral, #F2605C); --story-tint: var(--shk-joy-coral-tint, #FFECEB); }
.story-link--sky { --story-strong: var(--shk-joy-sky, #29B0E8); --story-tint: var(--shk-joy-sky-tint, #E4F5FD); }
.story-link--yellow { --story-strong: var(--shk-joy-yellow, #FFC23D); --story-tint: var(--shk-joy-yellow-tint, #FFF6DC); }
.story-link--mint { --story-strong: var(--shk-joy-mint, #2DB67C); --story-tint: var(--shk-joy-mint-tint, #E3F6EE); }
.story-link--sand { --story-strong: var(--shk-joy-sand, #C99A6B); --story-tint: var(--shk-joy-sand-tint, #F7EFE4); }
.story-ring:not(.story-ring--placeholder)::before { content: ''; position: absolute; inset: 0; border: 2px solid var(--story-strong); border-radius: 50%; pointer-events: none; animation: story-breathe 2.4s ease-in-out; animation-iteration-count: 3; }
@keyframes story-breathe { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.04); opacity: .7; } }
@media (prefers-reduced-motion: reduce) { .story-ring::before { animation: none !important; } }
.story-ring img, .story-initial { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
.story-initial { display: grid; place-items: center; font-size: 22px; font-weight: 700; color: #00243C; background: var(--story-tint); }
.story-ring--placeholder { border: 2px solid #E7ECEF; background: #F7F9FA; }
.story-name--placeholder { width: 48px; height: 12px; border-radius: 6px; background: #E7ECEF; }
.story-name { max-width: 72px; font-size: 12px; line-height: 18px; color: #4C5A66; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>
