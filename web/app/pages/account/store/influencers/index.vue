<template>
  <div>
    <!-- Header -->
    <div class="d-flex align-center ga-3 mb-6" data-aos="fade-down" data-aos-duration="800">
      <div class="shk-section-icon">
        <VIcon size="22">mdi-account-star-outline</VIcon>
      </div>
      <div>
        <div class="text-h6 font-weight-bold">المشاهير المروّجون</div>
        <p class="text-body-2 text-slate-600 mb-0">
          المشاهير الذين روّجوا لمتجرك أو منتجاته — يظهرون تلقائياً في بطاقة المتجر وبطاقات المنتجات.
        </p>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="d-flex justify-center py-12">
      <VProgressCircular indeterminate color="primary" size="40" />
    </div>

    <!-- Error -->
    <BaseErrorState
      v-else-if="error"
      title="تعذّر تحميل المشاهير"
      :description="error"
      @retry="load()"
    />

    <!-- Empty -->
    <BaseEmptyState
      v-else-if="!promoters.length"
      icon="mdi-account-off-outline"
      title="لا يوجد مشاهير مروّجون بعد"
      text="عندما يُنشئ مشهور رابط تتبع لمتجرك أو أحد منتجاته، سيظهر هنا تلقائياً."
    />

    <!-- Grid -->
    <div v-else>
      <p class="text-body-2 text-slate-500 mb-4">
        {{ promoters.length }} مشهور{{ promoters.length === 1 ? '' : 'ون' }} يروّجون لمتجرك
      </p>
      <VRow>
        <VCol
          v-for="(promoter, index) in promoters"
          :key="promoter.username"
          cols="12"
          sm="6"
          md="4"
          lg="3"
          data-aos="fade-up"
          :data-aos-delay="(index % 12) * 100"
        >
          <InfluencerCard :influencer="promoter" />
        </VCol>
      </VRow>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { api, mapFetchError } from '~/utils/http'
import { useMerchantStoreState } from '~/stores/merchant'
import type { InfluencerCardRef } from '~/types/influencer'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })
useHead({ title: 'المشاهير المروّجون — شبكني' })

const merchantState = useMerchantStoreState()
const storeId = computed(() => merchantState.store?.id)

if (import.meta.client && !merchantState.loaded) {
  merchantState.fetchStore().catch(() => {})
}

const promoters = ref<InfluencerCardRef[]>([])
const loading = ref(false)
const error = ref('')

async function load(): Promise<void> {
  if (!storeId.value) return

  loading.value = true
  error.value = ''
  try {
    const res = await api<{ data: InfluencerCardRef[] }>(
      `/api/v1/account/store/${storeId.value}/influencers`
    )
    promoters.value = res.data
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

watch(storeId, (id) => {
  if (id) void load()
}, { immediate: true })
</script>

<style scoped>
.shk-section-icon {
  width: 49px;
  height: 49px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-primary-soft);
  color: var(--shk-color-primary);
}
</style>
