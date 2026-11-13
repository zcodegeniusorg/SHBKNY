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
            <div class="home-cat-icon" :class="`home-cat-icon--${tones[index % tones.length]}`">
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
const tones = ['coral', 'sky', 'sand', 'yellow', 'mint'] as const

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
.home-cat-icon--coral { background: var(--shk-joy-coral-tint, #FFECEB); color: var(--shk-joy-coral, #F2605C); }
.home-cat-icon--sky { background: var(--shk-joy-sky-tint, #E4F5FD); color: var(--shk-joy-sky, #29B0E8); }
.home-cat-icon--sand { background: var(--shk-joy-sand-tint, #F7EFE4); color: var(--shk-joy-sand, #C99A6B); }
.home-cat-icon--yellow { background: var(--shk-joy-yellow-tint, #FFF6DC); color: var(--shk-joy-yellow-ink, #B98500); }
.home-cat-icon--mint { background: var(--shk-joy-mint-tint, #E3F6EE); color: var(--shk-joy-mint, #2DB67C); }

</style>
