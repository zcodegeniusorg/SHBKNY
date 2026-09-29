<template>
  <section>
    <div class="d-flex align-center justify-space-between mb-4">
      <h3 class="text-h6 font-weight-bold text-ink mb-0">منتجات مشابهة</h3>
    </div>

    <VRow v-if="status === 'pending'">
      <VCol v-for="i in 4" :key="i" cols="6" lg="3">
        <BaseSkeleton type="card" :lines="3" />
      </VCol>
    </VRow>

    <BaseErrorState
      v-else-if="error"
      title="تعذّر تحميل المنتجات المشابهة"
      :description="error.message"
      @retry="refresh"
    />

    <template v-else-if="products.length">
      <VRow>
        <VCol v-for="product in products" :key="product.public_id" cols="6" lg="3">
          <ProductCard :product="product" />
        </VCol>
      </VRow>
    </template>

    <div v-else class="pa-6 text-center bg-surface rounded-lg">
      <VIcon size="40" color="slate-300" class="mb-2">mdi-view-grid-outline</VIcon>
      <p class="text-slate-500 mb-0">لا توجد منتجات مشابهة بعد.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { api } from '~/utils/http'
import type { RelatedProductEnvelope } from '~/types/products'

const props = defineProps<{ productId: string }>()

const { data, status, error, refresh } = await useAsyncData(
  `product-related-${props.productId}`,
  async () => {
    const res = await api<RelatedProductEnvelope>(`/api/v1/products/${props.productId}/related`)
    return res.data ?? []
  },
)

const products = computed(() => data.value ?? [])
</script>