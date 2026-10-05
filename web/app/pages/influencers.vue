<template>
  <div class="shk-page">
    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-6">
      <!-- Page Header -->
      <div class="d-flex align-center justify-space-between mb-6 flex-wrap ga-3">
        <div>
          <h1 class="text-h4 font-weight-bold text-ink mb-1">سوق المشاهير</h1>
          <p class="text-body-2 text-slate-500">
            اكتشف المشاهير وتعاون معهم لتنمية متجرك
          </p>
        </div>
      </div>

      <!-- Filters & Sort -->
      <VCard class="mb-6 pa-4" data-aos="fade-down" data-aos-duration="800">
        <VRow dense align="center">
          <VCol cols="12" sm="4">
            <VTextField
              v-model="search"
              prepend-inner-icon="mdi-magnify"
              placeholder="بحث باسم المشهور أو المعرّف..."
              variant="outlined"
              density="compact"
              hide-details
              clearable
              @update:model-value="onSearchChange"
            />
          </VCol>

          <VCol cols="6" sm="2">
            <VSelect
              v-model="filters.niche"
              :items="[{ title: 'كل التخصصات', value: '' }, ...INFLUENCER_NICHES]"
              item-title="title"
              item-value="value"
              label="التخصص"
              variant="outlined"
              density="compact"
              hide-details
              @update:model-value="load(true)"
            />
          </VCol>

          <VCol cols="6" sm="2">
            <VSelect
              v-model="filters.tier"
              :items="tierOptions"
              item-title="title"
              item-value="value"
              label="المستوى"
              variant="outlined"
              density="compact"
              hide-details
              @update:model-value="load(true)"
            />
          </VCol>

          <VCol cols="6" sm="2">
            <VSelect
              v-model="filters.sort"
              :items="sortOptions"
              item-title="title"
              item-value="value"
              label="الترتيب"
              variant="outlined"
              density="compact"
              hide-details
              @update:model-value="load(true)"
            />
          </VCol>

          <VCol cols="6" sm="2">
            <VAutocomplete
              v-model="filters.country_code"
              :items="[{ title: 'كل الدول', value: '' }, ...COUNTRIES]"
              item-title="title"
              item-value="value"
              label="الدولة"
              variant="outlined"
              density="compact"
              hide-details
              clearable
              @update:model-value="load(true)"
            />
          </VCol>
        </VRow>
      </VCard>

      <!-- Loading -->
      <div v-if="loading" class="d-flex flex-wrap ga-4">
        <VSkeletonLoader
          v-for="i in 12"
          :key="i"
          type="card"
          width="220"
          height="280"
        />
      </div>

      <!-- Error -->
      <BaseErrorState
        v-else-if="error"
        title="تعذّر تحميل المشاهير"
        :description="error"
        class="my-12"
      >
        <template #actions>
          <VBtn color="primary" @click="load(true)">إعادة المحاولة</VBtn>
        </template>
      </BaseErrorState>

      <!-- Empty -->
      <BaseEmptyState
        v-else-if="influencers.length === 0"
        title="لا توجد نتائج"
        description="لم نعثر على مشاهير بهذه المعايير. جرّب تغيير الفلاتر."
        icon="mdi-account-search-outline"
        class="my-12"
      />

      <!-- Grid -->
      <template v-else>
        <VRow>
          <VCol
            v-for="(influencer, index) in influencers"
            :key="influencer.public_id"
            cols="12"
            sm="6"
            md="3"
            data-aos="fade-up"
            :data-aos-delay="(index % 12) * 100"
          >
            <InfluencerCard :influencer="influencer" />
          </VCol>
        </VRow>

        <!-- Pagination -->
        <div v-if="pagination && pagination.last_page > 1" class="d-flex justify-center mt-8">
          <VPagination
            v-model="page"
            :length="pagination.last_page"
            :total-visible="7"
            @update:model-value="onPageChange"
          />
        </div>

        <div class="text-center text-caption text-slate-400 mt-4">
          عرض {{ pagination?.from ?? 0 }}–{{ pagination?.to ?? 0 }} من {{ pagination?.total ?? 0 }} مشهور
        </div>
      </template>
    </VContainer>
  </div>
</template>

<script setup lang="ts">
import type { InfluencerPublic, InfluencerPublicIndex } from '~/types/influencer'
import { INFLUENCER_NICHES } from '~/utils/influencers'
import { api, mapFetchError } from '~/utils/http'
import { countries as COUNTRIES } from '~/utils/countries'

useSeoMeta({
  title: 'سوق المشاهير — شبكني',
  description: 'اكتشف المشاهير والمؤثرين على منصة شبكني وتعاون معهم.',
  robots: 'index,follow',
})

const tierOptions = [
  { title: 'كل المستويات', value: '' },
  { title: 'جديد', value: 'new' },
  { title: 'نشط', value: 'active' },
  { title: 'برو', value: 'pro' },
  { title: 'إليت', value: 'elite' },
]

const sortOptions = [
  { title: 'افتراضي (المنصة)', value: 'platform' },
  { title: 'الأكثر متابعين', value: 'followers' },
  { title: 'الأعلى تفاعلاً', value: 'engagement' },
  { title: 'الأحدث انضماماً', value: 'joined' },
]

const search = ref('')
const filters = reactive({
  niche: '',
  tier: '',
  sort: 'platform',
  country_code: '',
})
const page = ref(1)

const influencers = ref<InfluencerPublic[]>([])
const pagination = ref<InfluencerPublicIndex['meta']['pagination'] | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

let searchTimeout: ReturnType<typeof setTimeout> | null = null

function onSearchChange() {
  if (searchTimeout) clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => load(true), 400)
}

function onPageChange() {
  load(false)
}

async function load(reset = false) {
  if (reset) page.value = 1
  loading.value = true
  error.value = null

  try {
    const params: Record<string, string | number> = {
      page: page.value,
      per_page: 24,
    }

    if (search.value) params.search = search.value
    if (filters.niche) params.niche = filters.niche
    if (filters.tier) params.tier = filters.tier
    if (filters.sort) params.sort = filters.sort
    if (filters.country_code) params.country_code = filters.country_code

    const queryString = Object.entries(params)
      .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
      .join('&')

    const res = await api<InfluencerPublicIndex>(`/api/v1/influencers?${queryString}`)
    influencers.value = res.data
    pagination.value = res.meta?.pagination ?? null
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    loading.value = false
  }
}

onMounted(() => load(true))
</script>
