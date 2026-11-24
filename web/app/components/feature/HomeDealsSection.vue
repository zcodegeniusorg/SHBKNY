<template>
  <HomeSectionBox :title="title" :subtitle="subtitle" :to="to" :label="label" tone="coral">
    <HorizontalScroller :to="to" :label="label">
      <div
        v-for="(product, index) in products"
        :key="product.public_id || product.id"
        class="home-box-item"
      >
        <ProductCard :product="product" :badge="badge" badge-tone="discount" />
      </div>
    </HorizontalScroller>
  </HomeSectionBox>
</template>

<script setup lang="ts">
import type { Product } from '~/types/products'

withDefaults(
  defineProps<{
    products: Product[]
    title?: string
    subtitle?: string
    to?: string
    label?: string
    /** نص شارة الخصم فوق كل بطاقة. */
    badge?: string | null
  }>(),
  {
    title: 'عروض اليوم',
    subtitle: 'أفضل الخصومات من متاجر الكويت',
    to: '/products?sort=offers',
    label: 'كل العروض',
    badge: 'عرض اليوم',
  },
)

/** يحتفظ بالمرجع ليعمل الفهرس التلقائي للمكونات في Nuxt. */
defineOptions({ name: 'HomeDealsSection' })
</script>
