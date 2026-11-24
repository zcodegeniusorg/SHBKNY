<template>
  <div v-if="banners.length" class="shk-banner-slider" :class="{ 'shk-banner-slider--contained': contained }">
    <component
      :is="contained ? 'div' : 'VContainer'"
      :max-width="contained ? undefined : 'var(--shk-container-max-width)'"
      class="px-md-0"
    >
      <VCarousel
        v-model="activeSlide"
        v-if="visibleBanners.length > 1"
        :show-arrows="!contained || width >= 1024"
        :cycle="true"
        :interval="6000"
        :height="carouselHeight"
        hide-delimiters
        class="rounded-xl overflow-hidden"
        :prev-icon="'mdi-chevron-right'"
        :next-icon="'mdi-chevron-left'"
      >
        <template v-for="(banner, index) in visibleBanners" :key="banner.id">
          <VCarouselItem>
            <BannerSlide :banner="banner" :height="carouselHeight" :eager="index === 0" />
          </VCarouselItem>
        </template>
      </VCarousel>

      <div v-else class="rounded-xl overflow-hidden">
        <BannerSlide :banner="firstBanner" :height="carouselHeight" eager />
      </div>
      <div v-if="visibleBanners.length > 1" class="banner-dots" aria-label="شرائح البانر">
        <button v-for="(banner, index) in visibleBanners" :key="banner.id" type="button" :aria-label="`الشريحة ${index + 1}`" :aria-current="activeSlide === index ? 'true' : undefined" class="banner-dot" :class="{ 'banner-dot--active': activeSlide === index }" @click="activeSlide = index" />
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

const { smAndDown, width } = useDisplay()
const activeSlide = ref(0)
const visibleBanners = computed(() => props.contained && width.value >= 1024 ? props.banners.slice(0, 1) : props.banners)

const carouselHeight = computed(() => props.height ?? (props.contained && width.value < 1024 ? 160 : smAndDown.value ? 220 : 380))

const firstBanner = computed<HomeBanner>(() => props.banners[0] as HomeBanner)
</script>

<style scoped>

.shk-banner-slider { margin-block: 16px 8px; }
.shk-banner-slider--contained { margin: 0; width: 100%; }
.shk-banner-slider--contained .rounded-xl { border-radius: 14px !important; }
.banner-dots { display: flex; align-items: center; justify-content: center; gap: 6px; height: 24px; }
.banner-dot { width: 6px; height: 6px; border-radius: 999px; background: #D8E0E5; border: 0; padding: 0; position: relative; }
.banner-dot::after { content: ''; position: absolute; width: 24px; height: 24px; left: 50%; top: 50%; transform: translate(-50%, -50%); }
.banner-dot--active { width: 16px; background: #007F91; }

</style>
