<template>
  <div class="shk-page">
    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-8">
      <div class="d-flex align-center gap-2 mb-6" data-aos="fade-down" data-aos-duration="800">
        <div class="store-section-bar" />
        <h1 class="text-h5 font-weight-bold text-ink">الأكثر مبيعًا</h1>
      </div>

      <div v-if="pending" class="py-8">
        <VRow>
          <VCol v-for="i in 8" :key="i" cols="6" sm="4" md="3" lg="2">
            <BaseSkeleton type="card" :lines="3" />
          </VCol>
        </VRow>
      </div>

      <BaseEmptyState
        v-else-if="products.length === 0"
        icon="mdi-chart-line-variant"
        title="لا توجد مبيعات حتى الآن"
      />

      <template v-else>
        <VRow class="products-grid">
          <VCol
            v-for="(product, index) in products"
            :key="product.public_id"
            cols="6"
            sm="6"
            md="4"
            lg="3"
            class="pa-3"
            data-aos="fade-up"
            :data-aos-delay="(index % 12) * 100"
          >
            <ProductCard :product="product" />
          </VCol>
        </VRow>

        <div v-if="meta && meta.last_page > 1" class="d-flex justify-center mt-8">
          <VPagination
            v-model="page"
            :length="meta.last_page"
            :total-visible="5"
            color="accent"
          />
        </div>
      </template>
    </VContainer>
  </div>
</template>

<script setup lang="ts">
import { api } from '~/utils/http'
import type { PaginatedProductEnvelope } from '~/types/products'

const route = useRoute()
const router = useRouter()

const page = ref(Number(route.query.page) || 1)

const { data, pending, refresh } = await useAsyncData(
  'best-sellers',
  async () => {
    const params = new URLSearchParams({ sort: 'best-sellers', page: String(page.value), per_page: '12' })
    const res = await api<PaginatedProductEnvelope>(`/api/v1/products?${params.toString()}`)
    return {
      products: res.data,
      total: res.meta?.pagination?.total ?? res.data.length,
      meta: res.meta?.pagination ?? null,
    }
  },
  { lazy: true },
)

const products = computed(() => data.value?.products ?? [])
const meta = computed(() => data.value?.meta ?? null)

watch(page, (value) => {
  router.replace({ query: { ...route.query, page: String(value) } })
  refresh()
})
</script>
