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
      <NuxtLink v-for="influencer in influencers" :key="influencer.public_id" :to="`/${influencer.username}`" class="story-link">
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
.story-link { display: flex; flex: 0 0 72px; flex-direction: column; align-items: center; gap: 6px; text-decoration: none; }
.story-ring { display: flex; box-sizing: border-box; width: 64px; height: 64px; padding: 2px; border: 2px solid #007F91; border-radius: 50%; background: white; }
.story-ring img, .story-initial { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
.story-initial { display: grid; place-items: center; font-size: 22px; font-weight: 700; color: #007F91; background: #EAF7F9; }
.story-ring--placeholder { border-color: #E7ECEF; background: #F7F9FA; }
.story-name--placeholder { width: 48px; height: 12px; border-radius: 6px; background: #E7ECEF; }
.story-name { max-width: 72px; font-size: 12px; color: #4C5A66; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>
