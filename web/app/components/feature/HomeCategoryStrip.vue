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
      >
        <NuxtLink :to="`/categories/${item.slug}`" class="text-decoration-none d-block h-100">
          <div class="home-cat-card">
            <div class="home-cat-icon">
              <VImg v-if="item.image_url" :src="assetUrl(item.image_url)" :alt="item.name" cover width="60" height="60" loading="lazy" />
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

.home-cat-item { width: 80px; flex-shrink: 0; }
.home-cat-card { display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; }
.home-cat-icon { overflow: hidden; box-sizing: border-box; width: 60px; height: 60px; border-radius: 50%; background: #F7F9FA; border: 1px solid #E7ECEF; display: flex; align-items: center; justify-content: center; color: #007F91; }
.home-cat-name { font-size: 12px; color: #4C5A66; line-height: 1.4; }

</style>
