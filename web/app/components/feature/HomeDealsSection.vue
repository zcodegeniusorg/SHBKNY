<template>
  <HomeSectionBox :title="title" :subtitle="subtitle" :to="to" :label="label">
    <template #aside>
      <HomeCountdown :ends-at="endsAt" :icon="countdownIcon" />
    </template>

    <HorizontalScroller :to="to" :label="label">
      <div
        v-for="(product, index) in products"
        :key="product.public_id || product.id"
        class="home-box-item"
        data-aos="fade-left"
        :data-aos-delay="index * 100"
      >
        <ProductCard :product="product" :badge="badge" badge-tone="discount" />
      </div>
    </HorizontalScroller>
  </HomeSectionBox>
</template>

<script setup lang="ts">
import type { Product } from '~/types/products'

const props = withDefaults(
  defineProps<{
    products: Product[]
    title?: string
    subtitle?: string
    to?: string
    label?: string
    /** نص شارة الخصم فوق كل بطاقة. */
    badge?: string | null
    /** نهاية العدّاد؛ الافتراضي نهاية اليوم. */
    endsAt?: string | null
    countdownIcon?: string
  }>(),
  {
    title: 'عروض اليوم',
    subtitle: 'خصومات محدودة بوقت — بادر بالشراء',
    to: '/products?sort=offers',
    label: 'كل العروض',
    badge: 'عرض اليوم',
    endsAt: null,
    countdownIcon: 'mdi-timer-sand',
  },
)

/** يحتفظ بالمرجع ليعمل الفهرس التلقائي للمكونات في Nuxt. */
defineOptions({ name: 'HomeDealsSection' })
</script>
