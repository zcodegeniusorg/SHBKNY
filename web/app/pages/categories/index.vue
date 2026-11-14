<template>
  <div class="shk-categories">
    <!-- هيدر التصنيفات -->
    <section class="categories-hero">
      <VContainer :max-width="'var(--shk-container-max-width)'">
        <div class="categories-hero-inner">
          <div class="categories-hero-content" data-aos="fade-down" data-aos-duration="800">
            <div class="categories-hero-badge mb-4">
              <VIcon icon="mdi-shape-outline" size="15" class="me-1" />
              كل التصنيفات
            </div>
            <h1 class="categories-hero-title mb-3">تصنيفات التسوّق</h1>
            <p class="categories-hero-sub mb-0">
              تصفّح كل التصنيفات والفرعية في شبكني — من الأشمل إلى الأكثر تخصصًا، بضغطة واحدة.
            </p>
          </div>
          <div class="categories-hero-stats d-none d-md-flex" data-aos="fade-down" data-aos-delay="150" data-aos-duration="800">
            <div class="category-hero-stat">
              <div class="stat-value">{{ topCount }}</div>
              <div class="stat-label">تصنيف رئيسي</div>
            </div>
            <div class="category-hero-stat">
              <div class="stat-value">{{ childCount }}</div>
              <div class="stat-label">تصنيف فرعي</div>
            </div>
          </div>
        </div>
      </VContainer>
      <div class="categories-decor categories-decor-1" />
      <div class="categories-decor categories-decor-2" />
    </section>

    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-8">
      <BaseSkeleton v-if="pending" type="article" :lines="6" />

      <BaseErrorState
        v-else-if="error"
        :code="errorCode"
        :title="'تعذّر تحميل التصنيفات'"
        :description="errorMessage"
        @retry="refresh"
      />

      <BaseEmptyState
        v-else-if="!safeTree.length"
        icon="mdi-shape-outline"
        title="لا توجد تصنيفات بعد"
        text="ستظهر التصنيفات هنا بمجرد إعدادها من لوحة الإدارة."
      />

      <div v-else class="d-flex flex-column ga-6">
        <section
          v-for="(group, groupIndex) in groupedTree"
          :key="group.category.id"
          data-aos="fade-up"
          :data-aos-delay="(groupIndex % 6) * 100"
        >
          <BaseCard border class="category-group">
            <div class="category-group-header pa-4">
              <div class="d-flex align-center ga-3">
                <div class="category-group-icon">
                  <img v-if="group.category.image_url" :src="group.category.image_url" alt="" class="category-thumb" loading="lazy" >
                  <VIcon v-else :icon="group.category.icon ?? 'mdi-shape-outline'" size="26" />
                </div>
                <div>
                  <h2 class="text-h6 font-weight-bold text-on-surface mb-0">{{ group.category.name }}</h2>
                  <div class="text-caption text-slate-600">{{ group.children.length }} تصنيف فرعي</div>
                </div>
              </div>
              <BaseButton
                label="عرض الكل"
                variant="soft"
                size="small"
                color="accent"
                :to="`/categories/${group.category.slug}`"
              />
            </div>
            <VDivider />
            <div class="category-group-body pa-4">
              <VRow v-if="group.children.length" class="gy-3">
                <VCol
                  v-for="(child, index) in group.children"
                  :key="child.id"
                  cols="6"
                  sm="4"
                  md="3"
                  lg="2"
                  data-aos="fade-up"
                  :data-aos-delay="(index % 10) * 60"
                >
                  <NuxtLink :to="`/categories/${child.slug}`" class="text-decoration-none">
                    <div class="child-card h-100">
                      <div class="child-icon d-flex align-center justify-center mx-auto mb-2">
                        <img v-if="child.image_url" :src="child.image_url" alt="" class="category-thumb" loading="lazy" >
                        <VIcon v-else :icon="child.icon ?? group.category.icon ?? 'mdi-shape-outline'" size="20" />
                      </div>
                      <div class="text-caption font-weight-semibold text-center text-on-surface">{{ child.name }}</div>
                    </div>
                  </NuxtLink>
                </VCol>
              </VRow>
              <div v-else class="child-self">
                <NuxtLink :to="`/categories/${group.category.slug}`" class="text-decoration-none">
                  <div class="child-card h-100">
                    <div class="child-icon d-flex align-center justify-center mx-auto mb-2">
                      <img v-if="group.category.image_url" :src="group.category.image_url" alt="" class="category-thumb" loading="lazy" >
                      <VIcon v-else :icon="group.category.icon ?? 'mdi-shape-outline'" size="20" />
                    </div>
                    <div class="text-caption font-weight-semibold text-center text-on-surface">{{ group.category.name }}</div>
                  </div>
                </NuxtLink>
              </div>
            </div>
          </BaseCard>
        </section>
      </div>
    </VContainer>
  </div>
</template>

<script setup lang="ts">
import type { CategoryNode } from '~/types/catalog'
import type { CategoryTreeEnvelope } from '~/types/catalog'
import { api, mapFetchError } from '~/utils/http'
import { absoluteUrl } from '~/utils/seo'

const { data: tree, pending, error, refresh } = await useAsyncData<CategoryNode[]>(
  'catalog-tree',
  async () => {
    const res = await api<CategoryTreeEnvelope>('/api/v1/categories')
    return res.data
  },
  { lazy: true },
)

const errorCode = computed(() => mapFetchError(error.value).code)
const errorMessage = computed(() => mapFetchError(error.value).message)

const safeTree = computed<CategoryNode[]>(() => tree.value ?? [])

const groupedTree = computed(() =>
  safeTree.value.map((category) => ({
    category,
    children: category.children ?? [],
  })),
)

const topCount = computed(() => safeTree.value.length)

const childCount = computed(() =>
  safeTree.value.reduce((acc, category) => acc + (category.children?.length ?? 0), 0),
)

const siteUrl = useRuntimeConfig().public.siteUrl

useSeoMeta({
  title: 'تصنيفات التسوّق — شبكني',
  description: 'تصفّح كل تصنيفات التسوّق المتوفرة على منصة شبكني.',
  ogTitle: 'تصنيفات التسوّق — شبكني',
  ogDescription: 'تصفّح كل تصنيفات التسوّق المتوفرة على منصة شبكني.',
  ogType: 'website',
})

useHead({
  link: () => [{ rel: 'canonical', href: absoluteUrl('/categories', siteUrl) }],
})
</script>

<style scoped>
/* ─── Hero ─── */
.categories-hero {
  position: relative;
  background: var(--shk-gradient-primary);
  color: #fff;
  padding-block: 3.5rem 3rem;
  overflow: hidden;
}

.categories-hero-inner {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.categories-hero-content {
  max-width: 620px;
}

.categories-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: var(--shk-glass-bg-strong);
  border: 1px solid var(--shk-glass-border-strong);
  color: var(--shk-color-accent-vivid);
  font-size: 0.8125rem;
  font-weight: 600;
  padding: 0.375rem 0.875rem;
  border-radius: var(--shk-radius-full);
  backdrop-filter: blur(8px);
  letter-spacing: 0.02em;
}

.categories-hero-title {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0;
}

.categories-hero-sub {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.7;
}

.categories-hero-stats {
  flex-direction: column;
  gap: 0.875rem;
  flex-shrink: 0;
}

.category-hero-stat {
  background: var(--shk-glass-bg-strong);
  border: 1px solid var(--shk-glass-border);
  backdrop-filter: blur(12px);
  border-radius: var(--shk-radius-xl);
  padding: 1rem 1.5rem;
  text-align: center;
  min-width: 140px;
}

.category-hero-stat .stat-value {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--shk-color-accent-vivid);
  line-height: 1;
  margin-bottom: 0.25rem;
}

.category-hero-stat .stat-label {
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.65);
}

.categories-decor {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}
.categories-decor-1 {
  width: 440px;
  height: 440px;
  top: -180px;
  inset-inline-end: -140px;
  background: radial-gradient(circle, rgba(0, 180, 183, 0.28), transparent 65%);
}
.categories-decor-2 {
  width: 300px;
  height: 300px;
  bottom: -150px;
  inset-inline-start: -60px;
  background: radial-gradient(circle, rgba(0, 160, 187, 0.18), transparent 65%);
}

/* ─── Groups ─── */
.category-group {
  overflow: hidden;
}

.category-group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.875rem;
  background: var(--shk-gradient-surface);
}

.category-group-icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-gradient-primary);
  color: #fff;
  box-shadow: var(--shk-shadow-sm);
}

.category-group-body {
  background: var(--shk-color-surface);
}

.child-self {
  max-width: 280px;
}

.child-card {
  padding: 0.75rem;
  background: var(--shk-color-surface-soft);
  border: 1px solid var(--shk-color-gray-200);
  border-radius: var(--shk-radius-lg);
  transition: box-shadow var(--shk-duration-base) var(--shk-ease-default),
              transform var(--shk-duration-base) var(--shk-ease-default),
              border-color var(--shk-duration-base) ease;
}

.child-card:hover {
  box-shadow: var(--shk-shadow-md);
  transform: translateY(-4px);
  border-color: var(--shk-color-accent-soft);
}

.child-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--shk-radius-full);
  background: var(--shk-gradient-accent);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--shk-duration-base) var(--shk-ease-spring);
}

.child-card:hover .child-icon {
  transform: scale(1.12) rotate(-6deg);
}

.category-group-icon,
.child-icon {
  overflow: hidden;
}

.child-icon:has(.category-thumb) {
  width: 64px;
  height: 64px;
}

.child-card:hover .child-icon:has(.category-thumb) {
  transform: scale(1.06);
}

.category-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>