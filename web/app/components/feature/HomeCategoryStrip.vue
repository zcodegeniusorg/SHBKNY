<template>
  <div class="home-cat-strip">
    <!-- كل الأقسام - الذهبي المميّز -->
    <NuxtLink to="/categories" class="text-decoration-none home-cat-item home-cat-item--all">
      <div class="home-cat-card home-cat-card--all">
        <div class="home-cat-icon home-cat-icon--all">
          <VIcon icon="mdi-view-grid" size="22" />
        </div>
        <div class="home-cat-name home-cat-name--all">كل الأقسام</div>
      </div>
    </NuxtLink>

    <!-- التصنيفات الديناميكية من /api/v1/home (تُدار من لوحة التحكم) -->
    <template v-if="categories.length">
      <NuxtLink
        v-for="item in displayCategories"
        :key="item.id"
        :to="`/categories/${encodeURIComponent(item.slug)}`"
        class="text-decoration-none home-cat-item"
      >
        <div class="home-cat-card">
          <div class="home-cat-icon">
            <VImg v-if="item.image_url" :src="assetUrl(item.image_url)" alt="" cover eager width="30" height="30" class="category-image">
              <template #placeholder><VIcon :icon="categoryIcon(item.icon)" size="24" /></template>
              <template #error><VIcon :icon="categoryIcon(item.icon)" size="24" /></template>
            </VImg>
            <VIcon v-else :icon="categoryIcon(item.icon)" size="24" />
          </div>
          <div class="home-cat-name">{{ item.name }}</div>
        </div>
      </NuxtLink>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { HomeCategoryRef } from '~/types/home'

const assetUrl = useAssetUrl()

const props = withDefaults(
  defineProps<{
    categories: Array<Pick<HomeCategoryRef, 'id' | 'name' | 'slug'> & Partial<Pick<HomeCategoryRef, 'icon' | 'image_url'>>>
    title?: string
    subtitle?: string
    /** أقصى عدد تصنيفات معروضة (بلا «كل الأقسام»). */
    limit?: number
  }>(),
  {
    title: 'تسوّق حسب التصنيف',
    subtitle: '',
    limit: 9,
  },
)

/** عدد ثابت يحاكي شريط الموك-أب (9 تصنيفات + «كل الأقسام»). */
const displayCategories = computed(() => props.categories.slice(0, props.limit))

function categoryIcon(value?: string | null) {
  return value?.startsWith('mdi-') ? value : 'mdi-shape-outline'
}
</script>

<style scoped>
/* ═══ شريط التصنيفات ═══ */
.home-cat-strip {
  display: flex;
  align-items: stretch;
  justify-content: flex-start;
  gap: 0.5rem;
  padding-block: 0.6rem;
  overflow-x: auto;
  scroll-snap-type: x proximity;
}

.home-cat-item {
  flex: 1 0 88px;
  scroll-snap-align: start;
}

.home-cat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  min-height: 68px;
  padding: 0.5rem 0.3rem;
  background: var(--shk-color-surface-soft);
  border: 1px solid var(--shk-color-border);
  border-radius: var(--shk-radius-md);
  box-shadow: var(--shk-shadow-xs);
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  cursor: pointer;
}

.home-cat-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shk-shadow-md);
  border-color: var(--shk-color-gold-400);
}

/* بطاقة «كل الأقسام» الذهبية */
.home-cat-card--all {
  background: var(--shk-gradient-gold-action);
  border-color: var(--shk-color-gold-400);
  box-shadow: var(--shk-shadow-accent);
}

.home-cat-card--all:hover {
  box-shadow: var(--shk-shadow-accent-strong);
  border-color: var(--shk-color-gold-300);
}

.home-cat-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--shk-color-accent);
  transition: transform 0.2s ease;
}

.category-image :deep(.v-img__placeholder),
.category-image :deep(.v-img__error) { display: grid; place-items: center; }

.home-cat-card:hover .home-cat-icon { transform: scale(1.1); }

.home-cat-icon--all {
  color: var(--shk-color-navy-800);
}

.home-cat-name {
  font-family: var(--shk-font-family-display);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--shk-color-navy-800);
  line-height: 1.2;
  text-align: center;
}

.home-cat-name--all {
  font-weight: 900;
  color: var(--shk-color-navy-800);
}

@media (max-width: 959px) {
  .home-cat-item { flex: 0 0 80px; }
}

@media (max-width: 599px) {
  .home-cat-item { flex-basis: 76px; }
  .home-cat-card { height: 68px; }
}
</style>
