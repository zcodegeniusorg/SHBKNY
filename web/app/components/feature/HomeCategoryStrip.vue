<template>
  <HomeSectionBox
    v-if="categories.length"
    :title="title"
    :subtitle="subtitle"
    to="/categories"
    label="كل التصنيفات"
  >
    <HorizontalScroller>
      <div 
        v-for="(item, index) in categories" 
        :key="item.id" 
        class="home-cat-item"
        data-aos="fade-down"
        :data-aos-delay="index * 50"
      >
        <NuxtLink :to="`/categories/${item.slug}`" class="text-decoration-none d-block h-100">
          <div class="home-cat-card">
            <div class="home-cat-icon">
              <VImg v-if="item.image_url" :src="assetUrl(item.image_url)" :alt="item.name" cover width="48" height="48" />
              <VIcon v-else :icon="item.icon ?? 'mdi-shape-outline'" size="24" />
            </div>
            <div class="home-cat-name">{{ item.name }}</div>
          </div>
        </NuxtLink>
      </div>
    </HorizontalScroller>
  </HomeSectionBox>
</template>

<script setup lang="ts">
import type { HomeCategoryRef } from '~/types/home'

const assetUrl = useAssetUrl()

withDefaults(
  defineProps<{
    categories: Array<Pick<HomeCategoryRef, 'id' | 'name' | 'slug'> & Partial<Pick<HomeCategoryRef, 'icon' | 'image_url'>>>
    title?: string
    subtitle?: string
  }>(),
  {
    title: 'تسوّق حسب التصنيف',
    subtitle: '',
  },
)
</script>

<style scoped>
.home-cat-item {
  width: 132px;
  flex-shrink: 0;
  margin-inline-end: 10px;
}

@media (max-width: 600px) {
  .home-cat-item {
    width: 112px;
    margin-inline-end: 8px;
  }
}

.home-cat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 14px 10px 12px;
  background: var(--shk-color-surface);
  border: 1px solid rgba(0, 36, 60, 0.07);
  border-radius: var(--shk-radius-lg);
  box-shadow: var(--shk-shadow-sm);
  height: 100%;
  text-align: center;
  transition:
    transform var(--shk-duration-base) var(--shk-ease-out),
    box-shadow var(--shk-duration-base) ease,
    border-color var(--shk-duration-base) ease;
}

.home-cat-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shk-shadow-md);
  border-color: rgba(0, 160, 187, 0.3);
}

.home-cat-icon {
  overflow: hidden;
  width: 48px;
  height: 48px;
  border-radius: var(--shk-radius-xl);
  background: linear-gradient(135deg, var(--shk-color-accent-soft) 0%, var(--shk-color-surface-mint) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--shk-color-accent);
}

.home-cat-name {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--shk-color-ink);
  line-height: 1.35;
}
</style>
