<template>
  <div v-if="banners.length" class="shk-banner-slider" :class="{ 'shk-banner-slider--contained': contained }">
    <component
      :is="contained ? 'div' : 'VContainer'"
      :max-width="contained ? undefined : 'var(--shk-container-max-width)'"
      class="px-md-0"
    >
      <VCarousel
        v-if="banners.length > 1"
        :show-arrows="true"
        :cycle="true"
        :interval="6000"
        :height="carouselHeight"
        hide-delimiters
        class="rounded-xl overflow-hidden"
        :prev-icon="'mdi-chevron-right'"
        :next-icon="'mdi-chevron-left'"
      >
        <template v-for="banner in banners" :key="banner.id">
          <VCarouselItem>
            <BannerSlide :banner="banner" :height="carouselHeight" />
          </VCarouselItem>
        </template>
      </VCarousel>

      <div v-else class="rounded-xl overflow-hidden">
        <BannerSlide :banner="firstBanner" :height="carouselHeight" />
      </div>
    </component>
  </div>
</template>

<script setup lang="ts">
import type { HomeBanner } from '~/types/home'
import { useDisplay } from 'vuetify'

const props = withDefaults(
  defineProps<{
    banners: HomeBanner[]
    /** true عندما يكون البانر داخل حاوية بالفعل (الـHero) لتفادي حاوية متداخلة. */
    contained?: boolean
    /** ارتفاع اختياري بالبكسل؛ إن لم يُمرَّر يُستخدم الارتفاع الافتراضي حسب حجم الشاشة. */
    height?: number
  }>(),
  { contained: false },
)

const { smAndDown } = useDisplay()

const carouselHeight = computed(() => props.height ?? (smAndDown.value ? 220 : 380))

const firstBanner = computed<HomeBanner>(() => props.banners[0] as HomeBanner)
</script>

<style scoped>
.shk-banner-slider {
  margin-block: 1rem 0.5rem;
}

.shk-banner-slider--contained {
  margin-block: 0;
  height: 100%;
  width: 100%;
}

.shk-banner-slider--contained > * {
  height: 100%;
}

.shk-banner-slider--contained :deep(.v-carousel),
.shk-banner-slider--contained .rounded-xl {
  height: 100% !important;
}

:deep(.v-carousel__controls) {
  background: rgba(0, 0, 0, 0.15);
}
</style>