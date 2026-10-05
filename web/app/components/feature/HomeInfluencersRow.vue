<template>
  <HomeSectionBox
    title="مشاهير شبكني"
    subtitle="اكتشف وتسوّق من خلال مشاهيرك المفضلين"
    to="/influencers"
    label="عرض كل المشاهير"
    class="home-influencers-row"
  >
    <div v-if="loading" class="d-flex ga-4 px-4 overflow-hidden">
      <BaseSkeleton v-for="i in 5" :key="i" type="card" width="220" height="280" />
    </div>
    
    <BaseErrorState
      v-else-if="error"
      title="عذراً، لم نتمكن من تحميل قائمة المشاهير"
      :description="error"
    />

    <HorizontalScroller v-else-if="influencers.length > 0" to="/influencers" label="عرض كل المشاهير">
      <div
        v-for="(influencer, index) in influencers"
        :key="influencer.public_id"
        class="influencer-item"
        data-aos="flip-left"
        :data-aos-delay="index * 100"
      >
        <InfluencerCard :influencer="influencer" />
      </div>
    </HorizontalScroller>
    
    <BaseEmptyState
      v-else
      icon="mdi-account-star-outline"
      title="لا يوجد مشاهير حالياً"
      text="قريباً سينضم إلينا نخبة من المشاهير والمؤثرين."
    />
  </HomeSectionBox>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api, mapFetchError } from '~/utils/http'
import type { InfluencerPublic, InfluencerPublicIndex } from '~/types/influencer'
import InfluencerCard from '~/components/feature/InfluencerCard.vue'

const influencers = ref<InfluencerPublic[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

async function fetchInfluencers() {
  loading.value = true
  error.value = null
  try {
    const res = await api<InfluencerPublicIndex>('/api/v1/influencers?per_page=10&sort=followers')
    influencers.value = res.data || []
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchInfluencers()
})
</script>

<style scoped>
.home-influencers-row {
  margin-bottom: var(--shk-spacing-xl);
}

.influencer-item {
  width: 240px;
  flex-shrink: 0;
  height: 100%;
}

@media (max-width: 600px) {
  .influencer-item {
    width: 195px;
  }
}
</style>
