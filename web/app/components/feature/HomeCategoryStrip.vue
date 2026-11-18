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

    <!-- إلكترونيات -->
    <NuxtLink to="/categories/electronics" class="text-decoration-none home-cat-item">
      <div class="home-cat-card">
        <div class="home-cat-icon"><VIcon icon="mdi-laptop" size="22" /></div>
        <div class="home-cat-name">إلكترونيات</div>
      </div>
    </NuxtLink>

    <!-- أزياء -->
    <NuxtLink to="/categories/fashion" class="text-decoration-none home-cat-item">
      <div class="home-cat-card">
        <div class="home-cat-icon"><VIcon icon="mdi-tshirt-crew-outline" size="22" /></div>
        <div class="home-cat-name">أزياء</div>
      </div>
    </NuxtLink>

    <!-- عطور -->
    <NuxtLink to="/categories/perfumes" class="text-decoration-none home-cat-item">
      <div class="home-cat-card">
        <div class="home-cat-icon"><VIcon icon="mdi-spray" size="22" /></div>
        <div class="home-cat-name">عطور</div>
      </div>
    </NuxtLink>

    <!-- جمال وعناية -->
    <NuxtLink to="/categories/beauty" class="text-decoration-none home-cat-item">
      <div class="home-cat-card">
        <div class="home-cat-icon"><VIcon icon="mdi-face-woman-shimmer-outline" size="22" /></div>
        <div class="home-cat-name">جمال وعناية</div>
      </div>
    </NuxtLink>

    <!-- منزل ومطبخ -->
    <NuxtLink to="/categories/home" class="text-decoration-none home-cat-item">
      <div class="home-cat-card">
        <div class="home-cat-icon"><VIcon icon="mdi-home-outline" size="22" /></div>
        <div class="home-cat-name">منزل ومطبخ</div>
      </div>
    </NuxtLink>

    <!-- رياضة ولياقة -->
    <NuxtLink to="/categories/sports" class="text-decoration-none home-cat-item">
      <div class="home-cat-card">
        <div class="home-cat-icon"><VIcon icon="mdi-dumbbell" size="22" /></div>
        <div class="home-cat-name">رياضة ولياقة</div>
      </div>
    </NuxtLink>

    <!-- ألعاب وهوايات -->
    <NuxtLink to="/categories/games" class="text-decoration-none home-cat-item">
      <div class="home-cat-card">
        <div class="home-cat-icon"><VIcon icon="mdi-gamepad-variant-outline" size="22" /></div>
        <div class="home-cat-name">ألعاب وهوايات</div>
      </div>
    </NuxtLink>

    <!-- خدمات -->
    <NuxtLink to="/categories/services" class="text-decoration-none home-cat-item">
      <div class="home-cat-card">
        <div class="home-cat-icon"><VIcon icon="mdi-tools" size="22" /></div>
        <div class="home-cat-name">خدمات</div>
      </div>
    </NuxtLink>

    <!-- سيارات -->
    <NuxtLink to="/categories/cars" class="text-decoration-none home-cat-item">
      <div class="home-cat-card">
        <div class="home-cat-icon"><VIcon icon="mdi-car-outline" size="22" /></div>
        <div class="home-cat-name">سيارات</div>
      </div>
    </NuxtLink>

    <!-- التصنيفات الديناميكية (إن وُجدت) -->
    <template v-if="categories.length">
      <NuxtLink
        v-for="(item, index) in displayCategories"
        :key="item.id"
        :to="`/categories/${item.slug}`"
        class="text-decoration-none home-cat-item"
        :data-aos-delay="index * 40"
      >
        <div class="home-cat-card">
          <div class="home-cat-icon">
            <VImg v-if="item.image_url" :src="assetUrl(item.image_url)" :alt="item.name" cover width="30" height="30" />
            <VIcon v-else :icon="item.icon ?? 'mdi-shape-outline'" size="22" />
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
</script>

<style scoped>
/* ═══ شريط التصنيفات ═══ */
.home-cat-strip {
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 0.5rem;
  padding-block: 0.6rem;
  overflow-x: auto;
  scrollbar-width: none;
}

.home-cat-strip::-webkit-scrollbar { display: none; }

.home-cat-item {
  flex: 0 0 auto;
  width: 88px;
}

.home-cat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  height: 76px;
  padding: 0.5rem 0.3rem;
  background: var(--shk-color-surface);
  border: 1px solid var(--shk-color-border);
  border-radius: var(--shk-radius-xl);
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
  background: var(--shk-gradient-gold);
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
  .home-cat-item { width: 76px; }
}

@media (max-width: 599px) {
  .home-cat-item { width: 68px; }
  .home-cat-card { height: 68px; }
}
</style>
