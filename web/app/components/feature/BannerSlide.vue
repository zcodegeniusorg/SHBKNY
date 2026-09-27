<template>
  <a
    v-if="external && target"
    :href="target"
    :aria-label="`${displayName} - خارجي`"
    rel="noopener"
    class="banner-slide d-block position-relative"
    :style="{ height: `${height}px` }"
  >
    <BannerSlideMedia :banner="banner" />
    <div class="banner-overlay">
      <div class="banner-name">{{ displayName }}</div>
    </div>
  </a>

  <NuxtLink
    v-else
    :to="target ?? '/'"
    :aria-label="displayName"
    class="banner-slide d-block position-relative"
    :style="{ height: `${height}px` }"
  >
    <BannerSlideMedia :banner="banner" />
    <div class="banner-overlay">
      <div class="banner-name">{{ displayName }}</div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { HomeBanner } from '~/types/home'
import { useDirection } from '~/composables/useDirection'

const props = defineProps<{
  banner: HomeBanner
  height: number
}>()

const { language } = useDirection()

const displayName = computed(() => {
  const en = props.banner.name_en?.trim()

  return language.value === 'en' && en ? en : props.banner.name_ar
})

const external = computed(() => {
  const link = props.banner.link
  return link !== null && link !== '' && !link.startsWith('/')
})

const target = computed(() => {
  const link = props.banner.link
  return link !== null && link !== '' ? link : undefined
})
</script>

<style scoped>
.banner-slide {
  background: var(--shk-color-surface);
  overflow: hidden;
  text-decoration: none;
}

.banner-overlay {
  position: absolute;
  inset-block-end: 1rem;
  inset-inline-start: 1.5rem;
  z-index: 2;
  pointer-events: none;
}

.banner-name {
  font-size: 0.9375rem;
  font-weight: 700;
  padding: 0.375rem 0.875rem;
  border-radius: var(--shk-radius-full);
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(6px);
  color: var(--shk-color-on-surface);
}
</style>