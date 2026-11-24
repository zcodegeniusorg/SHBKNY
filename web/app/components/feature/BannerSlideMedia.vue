<template>
  <div class="banner-media position-relative h-100 w-100">
    <VImg
      v-if="desktopImage"
      :src="desktopImage"
      cover
      :eager="eager"
      :loading="eager ? 'eager' : 'lazy'"
      class="banner-img d-none d-md-block"
      :alt="alt"
    />

    <VImg
      v-if="mobileImage"
      :src="mobileImage"
      cover
      :eager="eager"
      :loading="eager ? 'eager' : 'lazy'"
      class="banner-img d-md-none"
      :alt="alt"
    />

    <div
      v-else-if="!desktopImage"
      class="banner-fallback position-absolute inset-0 d-flex align-center justify-center"
    >
      <div class="text-center pa-4">
        <VIcon icon="mdi-image-outline" size="40" class="opacity-60" />
        <div class="text-body-2 font-weight-semibold mt-2">{{ name }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HomeBanner } from '~/types/home'

const props = defineProps<{
  eager?: boolean
  banner: HomeBanner
}>()

const desktopImage = computed(() => props.banner.image_desktop || props.banner.image_mobile)
const mobileImage = computed(() => props.banner.image_mobile || props.banner.image_desktop)

const name = computed(() => props.banner.name_ar || props.banner.name_en || '')

const alt = computed(() => name.value)
</script>

<style scoped>
.banner-img {
  width: 100%;
  height: 100%;
}

.banner-fallback {
  background: #EAF7F9;
  color: var(--shk-color-on-surface);
}

.inset-0 {
  inset: 0;
}
</style>