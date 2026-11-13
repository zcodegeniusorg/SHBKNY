<template>
  <div class="home-hero">
    <h1 v-if="banner" class="hero-sr-only">شبكني — تسوّق من متاجر الكويت في مكان واحد</h1>
    <!-- قائمة التصنيفات الجانبية (Desktop) -->
    <aside v-if="categories.length" class="home-hero-nav">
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
      <BannerSlider v-if="banner" :banners="sliderBanners" contained />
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
        v-for="(tile, index) in tiles"
        :key="tile.key"
        v-bind="tile.link ? { href: tile.link, 'aria-label': tile.title } : {}"
        class="hero-tile"
        :class="{ 'hero-tile--link': tile.link, 'hero-tile--image': tile.image }"
      >
        <VImg v-if="tile.image" :src="tile.image" :alt="tile.title" cover loading="lazy" class="hero-tile-media" />
        <div class="hero-tile-body">
          <div class="hero-tile-title">{{ tile.title }}</div>
          <span v-if="tile.link" class="hero-tile-cta">تسوّق الآن</span>
        </div>
      </component>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HomeBanner, HomeHeroTile } from '~/types/home'

const props = defineProps<{
  banners?: HomeBanner[]
  banner: HomeBanner | null
  tiles: HomeHeroTile[]
  categories: Array<{ id: number; name: string; slug: string; icon?: string | null }>
  canBecomeMerchant?: boolean
}>()

const sliderBanners = computed(() => props.banners?.length ? props.banners.slice(0, 3) : props.banner ? [props.banner] : [])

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
    grid-template-columns: 200px minmax(0, 1fr) 240px;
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
  background: #007F91;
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
  gap: 0.75rem;
  padding: 0.6rem 1.25rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--shk-color-ink);
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  position: relative;
  overflow: hidden;
}

.home-hero-nav-item::before {
  content: '';
  position: absolute;
  inset: 0;
  background: #EAF7F9;
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 0;
}

.home-hero-nav-item:hover {
  color: var(--shk-color-accent-vivid);
  padding-inline-start: 1.5rem;
}

.home-hero-nav-item:hover::before {
  opacity: 1;
}

.home-hero-nav-icon {
  color: var(--shk-color-accent);
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.home-hero-nav-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  position: relative;
  z-index: 1;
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

@media (max-width: 1023.98px) {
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
  border-radius: var(--shk-radius-xl);
  overflow: hidden;
  background: #EAF7F9;
  color: #fff;
  box-shadow: 0 4px 15px rgba(0, 36, 60, 0.08);
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
}

.hero-tile:nth-child(2n) {
  background: #EAF7F9;
  color: var(--shk-color-on-surface);
}

.hero-tile--link:hover {
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 12px 24px rgba(0, 160, 187, 0.15), 0 4px 8px rgba(0, 36, 60, 0.08);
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
  background: #EAF7F9;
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
  background: #00243C;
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
.hero-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.home-hero-nav { display: block; box-shadow: none; border-color: #E7ECEF; border-radius: 14px; }
.home-hero-nav-head { color: white; }
.hero-tile, .hero-tile:nth-child(2n) { background: #EAF7F9; border-radius: 14px; box-shadow: none; align-items: end; }
.hero-tile--link:hover { transform: none; box-shadow: none; }
.hero-tile-body { display: flex; flex-direction: row; align-items: center; gap: 8px; background: rgba(0,36,60,0.78); color: white; padding: 10px 12px; }
.hero-tile-title { font-size: 16px; font-weight: 700; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; flex: 1; }
.hero-tile-cta { border-radius: 999px; background: white; color: #007F91; padding: 6px 10px; font-size: 14px; font-weight: 600; white-space: nowrap; }
@media (max-width: 1023.98px) {
 .home-hero-nav, .home-hero-tiles, .home-hero-fallback { display: none; }
 .home-hero-main { min-height: 160px; }
 .home-hero { padding-top: 0; }
}
</style>
