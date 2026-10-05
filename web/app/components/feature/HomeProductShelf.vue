<template>
  <HomeSectionBox :title="title" :subtitle="subtitle" :to="to" :label="label">
    <HorizontalScroller :to="to" :label="label">
      <div
        v-for="(product, index) in products"
        :key="product.public_id || product.id"
        class="home-box-item"
        data-aos="fade-right"
        :data-aos-delay="index * 100"
      >
        <ProductCard :product="product" :badge="badge" :badge-tone="badgeTone" />
      </div>
    </HorizontalScroller>
  </HomeSectionBox>
</template>

<script setup lang="ts">
import type { Product } from '~/types/products'

/** رف منتجات أفقي قابل لإعادة الاستخدام (وصل حديثًا، مختارات، الأكثر بحثًا). */
const props = withDefaults(
  defineProps<{
    products: Product[]
    title?: string
    subtitle?: string
    to?: string
    label?: string
    /** شارة فوق كل بطاقة (مثال: "جديد")؛ تُخفى عند `null`. */
    badge?: string | null
    badgeTone?: 'discount' | 'accent' | 'info'
  }>(),
  {
    title: 'مختارات لك',
    subtitle: 'اختيارات بناءً على اهتماماتك',
    to: '/products',
    label: 'عرض المزيد',
    badge: null,
    badgeTone: 'accent',
  },
)

defineOptions({ name: 'HomeProductShelf' })
</script>
