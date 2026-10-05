<template>
  <HomeSectionBox :title="title" :subtitle="subtitle" :to="to" :label="label">
    <ol v-if="products.length" class="best-list" :class="`best-list--${columns}`">
      <li
        v-for="(product, index) in products"
        :key="product.public_id || product.id"
        class="best-item"
        data-aos="flip-up"
        :data-aos-delay="index * 100"
      >
        <span class="best-rank" :class="`best-rank--${rankTone(index + 1)}`">
          {{ index + 1 }}
        </span>

        <NuxtLink
          :to="product.public_id ? `/products/${product.public_id}` : ''"
          class="best-link"
        >
          <div class="best-media">
            <VImg
              v-if="product.main_image"
              :src="imageUrl(product.main_image)"
              :alt="product.name"
              cover
              height="72"
              class="best-image"
            />
            <div v-else class="best-image best-image--placeholder d-flex align-center justify-center">
              <VIcon size="22">mdi-image-outline</VIcon>
            </div>
          </div>

          <div class="best-body">
            <div v-if="product.store" class="best-store">{{ product.store.name }}</div>
            <div class="best-name">{{ product.name }}</div>
            <div class="best-price">{{ displayPrice(product.price, product.currency) }}</div>
          </div>
        </NuxtLink>
      </li>
    </ol>

    <!-- لا مبيعات بعد: يبقى القسم ظاهرًا بدل أن يختفي من الصفحة. -->
    <div v-else class="best-empty">
      <VIcon size="26" class="best-empty-icon">mdi-chart-line-variant</VIcon>
      <p class="best-empty-text">لا توجد مبيعات حتى الآن</p>
    </div>
  </HomeSectionBox>
</template>

<script setup lang="ts">
import type { Product } from '~/types/products'
import { displayPrice } from '~/utils/money'

const props = withDefaults(
  defineProps<{
    products: Product[]
    title?: string
    subtitle?: string
    to?: string
    label?: string
    columns?: 1 | 2
  }>(),
  {
    title: 'الأكثر مبيعًا',
    subtitle: 'اختارها عملاؤنا أكثر من غيرها',
    to: '/products?sort=best-sellers',
    label: 'عرض المزيد',
    columns: 2,
  },
)

defineOptions({ name: 'HomeBestSellers' })

const assetUrl = useAssetUrl()

function imageUrl(path: string): string {
  return assetUrl(path)
}

/** ألوان المراكز الثلاثة الأولى كما في أمازون، ثم لون محايد. */
function rankTone(rank: number): string {
  if (rank === 1) return 'gold'
  if (rank === 2) return 'silver'
  if (rank === 3) return 'bronze'

  return 'default'
}
</script>

<style scoped>
.best-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1.5rem;
}

.best-list--1 { grid-template-columns: 1fr; }
.best-list--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }

.best-item {
  display: flex;
  align-items: center;
  gap: var(--shk-space-sm);
  background: var(--shk-color-surface);
  border: 1px solid rgba(0, 36, 60, 0.08);
  border-radius: var(--shk-radius-lg);
  padding: var(--shk-space-sm) var(--shk-space-md);
  transition:
    box-shadow var(--shk-duration-base) ease,
    transform var(--shk-duration-base) var(--shk-ease-spring);
}

.best-item:hover {
  box-shadow: var(--shk-shadow-md);
  transform: translateY(-2px);
}

.best-rank {
  flex-shrink: 0;
  width: 26px;
  text-align: center;
  font-weight: 800;
  font-size: 0.9rem;
  color: var(--shk-color-slate-600);
}

.best-rank--gold { color: #d79a00; }
.best-rank--silver { color: #8e9aa6; }
.best-rank--bronze { color: #b06b2c; }

.best-link {
  display: flex;
  align-items: center;
  gap: var(--shk-space-sm);
  flex: 1;
  min-width: 0;
  text-decoration: none;
}

.best-media {
  flex-shrink: 0;
  width: 72px;
  border-radius: var(--shk-radius-md);
  overflow: hidden;
  background: var(--shk-color-surface-soft);
}

.best-image--placeholder {
  color: var(--shk-color-gray-400);
}

.best-body {
  min-width: 0;
  flex: 1;
}

.best-store {
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--shk-color-accent);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 2px;
}

.best-name {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--shk-color-ink);
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 4px;
}

.best-price {
  font-size: 0.9rem;
  font-weight: 800;
  color: var(--shk-color-primary);
}

.best-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: var(--shk-space-5xl) var(--shk-space-md);
  text-align: center;
}

.best-empty-icon {
  color: var(--shk-color-gray-400);
}

.best-empty-text {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--shk-color-slate-600);
}

@media (max-width: 960px) {
  .best-list--2 { grid-template-columns: 1fr; }
}
</style>
