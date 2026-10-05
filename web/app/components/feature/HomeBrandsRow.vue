<template>
  <HomeSectionBox
    v-if="brands.length"
    :title="title"
    :subtitle="subtitle"
    :to="to"
    :label="label"
  >
    <HorizontalScroller>
      <div
        v-for="(brand, index) in brands"
        :key="brand.id"
        class="home-box-item"
        data-aos="fade-up"
        :data-aos-delay="index * 100"
      >
        <NuxtLink :to="`/products?brand=${brand.slug}`" class="brand-link">
          <BaseCard class="brand-chip">
            <VImg
              v-if="brand.logo_url"
              :src="brand.logo_url"
              :alt="brand.name"
              width="38"
              height="38"
              cover
              class="rounded"
            />
            <span v-else class="brand-fallback">
              <VIcon icon="mdi-tag-heart-outline" size="20" />
            </span>
            <span class="brand-name">{{ brand.name }}</span>
          </BaseCard>
        </NuxtLink>
      </div>
    </HorizontalScroller>
  </HomeSectionBox>
</template>

<script setup lang="ts">
import type { HomeBrand } from '~/types/home'

const props = withDefaults(
  defineProps<{
    brands: HomeBrand[]
    title?: string
    subtitle?: string
    to?: string
    label?: string
  }>(),
  {
    title: 'تسوّق حسب العلامات التجارية',
    subtitle: 'علامات موثوقة من متاجر شبكني',
    to: '/products',
    label: 'كل العلامات',
  },
)

defineOptions({ name: 'HomeBrandsRow' })
</script>

<style scoped>
.brand-link {
  display: block;
  height: 100%;
  text-decoration: none;
}

.brand-chip {
  display: flex;
  align-items: center;
  gap: var(--shk-space-xs);
  padding: var(--shk-space-xs) var(--shk-space-sm);
  border: 1px solid rgba(0, 36, 60, 0.08);
  box-shadow: var(--shk-shadow-sm);
  transition:
    box-shadow var(--shk-duration-base) ease,
    transform var(--shk-duration-base) var(--shk-ease-spring);
}

.brand-chip:hover {
  box-shadow: var(--shk-shadow-md);
  transform: translateY(-2px);
}

.brand-fallback {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: var(--shk-radius-md);
  background: var(--shk-color-surface-soft);
  color: var(--shk-color-ink-soft);
}

.brand-name {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--shk-color-ink);
  white-space: nowrap;
}
</style>
