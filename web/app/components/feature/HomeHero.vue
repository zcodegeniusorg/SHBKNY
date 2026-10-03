<template>
  <div class="home-hero">
    <!-- قائمة التصنيفات الجانبية (Desktop) -->
    <aside v-if="categories.length" class="home-hero-nav d-none d-lg-block">
      <NuxtLink to="/categories" class="home-hero-nav-head">
        <VIcon icon="mdi-view-grid-outline" size="18" class="me-2" />
        كل التصنيفات
      </NuxtLink>
      <ul class="home-hero-nav-list">
        <li v-for="item in categories" :key="item.id">
          <NuxtLink :to="categoryLink(item)" class="home-hero-nav-item">
            <VIcon :icon="item.icon ?? 'mdi-shape-outline'" size="16" class="home-hero-nav-icon" />
            <span class="home-hero-nav-label">{{ item.name }}</span>
          </NuxtLink>
        </li>
      </ul>
    </aside>

    <!-- البانر الرئيسي -->
    <div class="home-hero-main">
      <BannerSlider v-if="banner" :banners="[banner]" contained />
      <div v-else class="home-hero-fallback">
        <div class="home-hero-fallback-badge">
          <VIcon icon="mdi-star-four-points" size="14" class="me-1" />
          الوجهة الأولى للتسوّق الذكي
        </div>
        <h1 class="home-hero-fallback-title">تسوّق <span>براحة بال</span></h1>
        <p class="home-hero-fallback-text">
          كل ما تحتاجه من متاجر موثوقة في مكان واحد — وصل، ادفع بأمان، قيّم تجربتك، واكسب النقاط.
        </p>
        <div class="d-flex flex-wrap ga-2 mt-5">
          <VBtn color="accent" size="large" rounded="lg" elevation="0" to="/products">
            <VIcon icon="mdi-store-search-outline" class="me-2" />
            تصفّح المنتجات
          </VBtn>
          <VBtn
            v-if="canBecomeMerchant"
            variant="outlined"
            size="large"
            rounded="lg"
            color="white"
            elevation="0"
            to="/store/create"
          >
            <VIcon icon="mdi-storefront-plus-outline" class="me-2" />
            انضم كمتجر
          </VBtn>
        </div>
      </div>
    </div>

    <!-- بانران جانبيان -->
    <div v-if="tiles.length" class="home-hero-tiles">
      <component
        :is="tile.link ? 'a' : 'div'"
        v-for="tile in tiles"
        :key="tile.key"
        v-bind="tile.link ? { href: tile.link, 'aria-label': tile.title } : {}"
        class="hero-tile"
        :class="{ 'hero-tile--link': tile.link, 'hero-tile--image': tile.image }"
      >
        <VImg v-if="tile.image" :src="tile.image" :alt="tile.title" cover class="hero-tile-media" />
        <div v-if="tile.image" class="hero-tile-scrim" />
        <div class="hero-tile-body">
          <VIcon :icon="tile.icon" size="22" class="hero-tile-icon" />
          <div class="hero-tile-title">{{ tile.title }}</div>
          <div v-if="tile.text" class="hero-tile-text">{{ tile.text }}</div>
        </div>
      </component>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HomeBanner, HomeHeroTile } from '~/types/home'

defineProps<{
  banner: HomeBanner | null
  tiles: HomeHeroTile[]
  categories: Array<{ id: number; name: string; slug: string; icon?: string | null }>
  canBecomeMerchant?: boolean
}>()

function categoryLink(item: { slug: string }): string {
  return `/categories/${item.slug}`
}
</script>

<style scoped>
.home-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--shk-space-md);
  padding-top: var(--shk-space-md);
}

@media (min-width: 1024px) {
  .home-hero {
    grid-template-columns: 230px minmax(0, 1fr);
    align-items: stretch;
  }
}

@media (min-width: 1280px) {
  .home-hero {
    grid-template-columns: 230px minmax(0, 1fr) 300px;
  }
}

.home-hero-main {
  min-width: 0;
  display: flex;
}

/* قائمة التصنيفات الجانبية */
.home-hero-nav {
  background: var(--shk-color-surface);
  border: 1px solid rgba(0, 36, 60, 0.07);
  border-radius: var(--shk-radius-lg);
  box-shadow: var(--shk-shadow-sm);
  overflow: hidden;
  height: fit-content;
}

.home-hero-nav-head {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  background: var(--shk-gradient-accent);
  color: var(--shk-color-on-secondary);
  font-weight: 700;
  font-size: 0.9rem;
  text-decoration: none;
}

.home-hero-nav-list {
  list-style: none;
  margin: 0;
  padding: 0.375rem 0;
  max-height: 320px;
  overflow-y: auto;
}

.home-hero-nav-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  color: var(--shk-color-ink);
  text-decoration: none;
  transition: background var(--shk-duration-fast) ease, color var(--shk-duration-fast) ease;
}

.home-hero-nav-item:hover {
  background: rgba(0, 160, 187, 0.08);
  color: var(--shk-color-accent-vivid);
}

.home-hero-nav-icon {
  color: var(--shk-color-accent);
  flex-shrink: 0;
}

.home-hero-nav-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* بانران جانبيان بنمط أمازون */
.home-hero-tiles {
  display: grid;
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: var(--shk-space-md);
}

@media (max-width: 1279px) {
  .home-hero-tiles {
    grid-template-rows: none;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 599px) {
  .home-hero-tiles {
    grid-template-columns: minmax(0, 1fr);
  }
}

.hero-tile {
  text-decoration: none;
  position: relative;
  display: flex;
  align-items: center;
  min-height: 120px;
  border-radius: var(--shk-radius-lg);
  overflow: hidden;
  background: linear-gradient(135deg, #00243c 0%, #00466e 55%, #006080 100%);
  color: #fff;
  box-shadow: var(--shk-shadow-sm);
  transition: transform var(--shk-duration-base) var(--shk-ease-out), box-shadow var(--shk-duration-base) ease;
}

.hero-tile:nth-child(2n) {
  background: linear-gradient(135deg, #e0f7f5 0%, #ccf0f8 60%, #e4f9f7 100%);
  color: var(--shk-color-on-surface);
}

.hero-tile--link:hover {
  transform: translateY(-3px);
  box-shadow: var(--shk-shadow-md);
}

.hero-tile-media {
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
}

.hero-tile-body {
  position: relative;
  z-index: 1;
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
}

.hero-tile-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0, 20, 36, 0.4), rgba(0, 20, 36, 0.85));
  pointer-events: none;
}

.hero-tile--image .hero-tile-body {
  color: #fff;
}

.hero-tile-icon {
  color: var(--shk-color-accent-vivid);
}

.hero-tile:nth-child(2n) .hero-tile-icon {
  color: var(--shk-color-accent);
}

.hero-tile-title {
  font-weight: 800;
  font-size: 1rem;
  line-height: 1.35;
}

.hero-tile-text {
  font-size: 0.8rem;
  opacity: 0.85;
  line-height: 1.5;
}

/* بانر بديل عند غياب البانرات */
.home-hero-fallback {
  flex: 1;
  background: var(--shk-gradient-hero);
  color: #fff;
  border-radius: var(--shk-radius-lg);
  padding: clamp(1.5rem, 4vw, 3rem);
  box-shadow: var(--shk-shadow-md);
  min-height: 260px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.home-hero-fallback-badge {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  background: rgba(0, 180, 183, 0.18);
  border: 1px solid rgba(0, 200, 205, 0.35);
  color: #7ee8ec;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.3rem 0.85rem;
  border-radius: var(--shk-radius-full);
  margin-bottom: 1rem;
}

.home-hero-fallback-title {
  font-size: clamp(1.5rem, 3.5vw, 2.5rem);
  font-weight: 800;
  margin: 0 0 0.75rem;
  line-height: 1.2;
}

.home-hero-fallback-title span {
  color: #7ee2ec;
}

.home-hero-fallback-text {
  font-size: 0.95rem;
  line-height: 1.7;
  opacity: 0.85;
  max-width: 52ch;
  margin: 0;
}
</style>
