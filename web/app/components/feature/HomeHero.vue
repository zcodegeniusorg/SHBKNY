<template>
  <section class="home-hero" :dir="direction" aria-label="واجهة شبكني" @mouseenter="hovered = true" @mouseleave="hovered = false" @focusin="focused = true" @focusout="onFocusOut">
    <picture :key="activeBanner?.id ?? 'brand'" class="hero-media" aria-hidden="true">
      <source v-if="mobileImage !== desktopImage" media="(max-width: 599px)" :srcset="mobileImage">
      <img class="hero-bg" :src="desktopImage" alt="" fetchpriority="high" @error="imageFailed = true">
    </picture>
    <div v-if="!activeBanner" class="hero-phone-frame" aria-hidden="true" />
    <div class="hero-overlay" aria-hidden="true" />
    <div v-if="!activeBanner" class="hero-gold-wave" aria-hidden="true" />

    <div class="hero-inner">
      <div class="hero-content">
        <h1 class="hero-title" :class="{ 'hero-title--hidden': activeBanner }">SHBKNY</h1>
        <template v-if="!activeBanner">
          <p class="hero-subtitle">المنصة التجارية الشاملة</p>
          <div class="hero-actions">
            <NuxtLink to="/products" class="hero-action"><VIcon icon="mdi-cart-outline" /> تسوّق</NuxtLink>
            <NuxtLink v-if="canBecomeMerchant" to="/store/create" class="hero-action"><VIcon icon="mdi-store-outline" /> افتح متجرك</NuxtLink>
            <NuxtLink to="/account/influencer" class="hero-action"><VIcon icon="mdi-bullhorn-outline" /> سوّق واربح</NuxtLink>
          </div>
          <NuxtLink to="/products" class="hero-cta">ابدأ الآن</NuxtLink>
        </template>
        <template v-else>
          <h2 class="hero-subtitle">{{ activeBanner.name_ar || activeBanner.name_en }}</h2>
          <NuxtLink v-if="offerLink" :to="offerLink" :external="!offerLink.startsWith('/')" class="hero-cta">تسوّق الآن</NuxtLink>
        </template>
      </div>
    </div>

    <template v-if="slideCount > 1">
      <button type="button" class="hero-arrow hero-arrow--start" aria-label="السابق" @click="selectSlide(current - 1)">
        <VIcon :icon="direction === 'rtl' ? 'mdi-chevron-right' : 'mdi-chevron-left'" />
      </button>
      <button type="button" class="hero-arrow hero-arrow--end" aria-label="التالي" @click="selectSlide(current + 1)">
        <VIcon :icon="direction === 'rtl' ? 'mdi-chevron-left' : 'mdi-chevron-right'" />
      </button>
      <div class="hero-dots">
        <button
          v-for="index in slideCount"
          :key="index"
          type="button"
          class="hero-dot"
          :class="{ 'hero-dot--active': current === index - 1 }"
          :aria-label="'الشريحة ' + index"
          :aria-pressed="current === index - 1"
          @click="selectSlide(index - 1)"
        />
        <button v-if="!reduceMotion" type="button" class="hero-play" :aria-label="paused ? 'تشغيل الشرائح' : 'إيقاف الشرائح مؤقتًا'" @click="paused = !paused">
          <VIcon :icon="paused ? 'mdi-play' : 'mdi-pause'" size="16" />
        </button>
      </div>
    </template>
  </section>
</template>

<script setup lang="ts">
import type { HomeBanner } from '~/types/home'
import { useDirection } from '~/composables/useDirection'
import { publicLink } from '~/utils/public-link'

const props = withDefaults(defineProps<{
  banners?: HomeBanner[]
  canBecomeMerchant?: boolean
}>(), { banners: () => [], canBecomeMerchant: true })

const skyline = '/images/hero-skyline.jpg'
const site = usePublicSettings()
const assetUrl = useAssetUrl()
const { dir: direction } = useDirection()
const current = ref(0)
const paused = ref(false)
const focused = ref(false)
const hovered = ref(false)
const reduceMotion = ref(false)
const imageFailed = ref(false)

const banners = computed(() => props.banners.filter(b => b.is_active && (b.image_desktop || b.image_mobile)))
const slideCount = computed(() => banners.value.length + 1)
const activeBanner = computed(() => banners.value[current.value - 1] ?? null)
const offerLink = computed(() => publicLink(activeBanner.value?.link))
const brandImage = computed(() => assetUrl(site.str('site.hero_background_url')) || skyline)
const desktopImage = computed(() => {
  if (imageFailed.value) return skyline
  const banner = activeBanner.value
  return assetUrl(banner?.image_desktop || banner?.image_mobile) || brandImage.value
})
const mobileImage = computed(() => (!imageFailed.value && assetUrl(activeBanner.value?.image_mobile)) || desktopImage.value)

watch(() => [current.value, activeBanner.value?.id, brandImage.value], () => { imageFailed.value = false })
watch(slideCount, count => { if (current.value >= count) current.value = 0 })

function selectSlide(index: number) {
  current.value = (index + slideCount.value) % slideCount.value
}

function onFocusOut(event: FocusEvent) {
  const root = event.currentTarget as HTMLElement
  focused.value = event.relatedTarget instanceof Node && root.contains(event.relatedTarget)
}

let timer: ReturnType<typeof setInterval> | undefined
let media: MediaQueryList | undefined
function syncMotion() { reduceMotion.value = Boolean(media?.matches) }

onMounted(() => {
  media = window.matchMedia?.('(prefers-reduced-motion: reduce)')
  syncMotion()
  media?.addEventListener('change', syncMotion)
  timer = setInterval(() => {
    if (slideCount.value > 1 && !paused.value && !focused.value && !hovered.value && !reduceMotion.value) {
      selectSlide(current.value + 1)
    }
  }, 6500)
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
  media?.removeEventListener('change', syncMotion)
})
</script>

<style scoped>
.home-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  align-items: center;
  min-height: clamp(216px, 19.5vw, 272px);
  background: var(--shk-color-navy-950);
  border-block-start: 1px solid var(--shk-color-border-dark);
  color: var(--shk-color-on-primary);
}

.hero-media, .hero-overlay { position: absolute; inset: 0; }
.hero-media { z-index: -4; }
.hero-bg { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 57%; }

.hero-phone-frame {
  position: absolute;
  inset: 0 auto 0 1%;
  width: min(35%, 410px);
  z-index: -3;
  background: url('/images/hero-phone.jpg') center / cover no-repeat;
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 72%, transparent);
}

.hero-overlay {
  z-index: -2;
  background: linear-gradient(270deg, #050f21 3%, #050f21ee 20%, #050f2170 46%, transparent 68%);
}

.hero-gold-wave {
  position: absolute;
  inset: auto -10% -86% auto;
  z-index: -1;
  width: 54%;
  height: 140%;
  border: 14px solid var(--shk-color-gold-200);
  border-radius: 50%;
  box-shadow: 0 -3px 14px var(--shk-color-gold-400), inset 0 3px var(--shk-color-gold-500);
  transform: rotate(-23deg);
  pointer-events: none;
}

.home-hero[dir='ltr'] .hero-phone-frame { inset: 0 1% 0 auto; }
.home-hero[dir='ltr'] .hero-overlay { background: linear-gradient(90deg, #050f21 3%, #050f21ee 20%, #050f2170 46%, transparent 68%); }
.home-hero[dir='ltr'] .hero-gold-wave { inset-inline: -10% auto; transform: rotate(23deg); }

.hero-inner {
  width: min(100%, var(--shk-container-max-width));
  margin-inline: auto;
  padding: 1rem clamp(3rem, 7.5vw, 6rem) 2.3rem;
}

.hero-content { width: fit-content; max-width: 62%; text-align: center; }

.hero-title {
  margin: 0;
  color: inherit;
  font-family: var(--shk-font-family-latin);
  font-size: clamp(2.1rem, 4.7vw, 4.15rem);
  font-weight: var(--shk-font-weight-bold);
  line-height: 1;
}

.hero-title--hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.hero-subtitle {
  margin: .3rem 0 .4rem;
  font-family: var(--shk-font-family-display);
  font-size: clamp(1.3rem, 3vw, 2.7rem);
  font-weight: var(--shk-font-weight-extrabold);
  color: inherit;
  line-height: 1.15;
}

.hero-actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 0 .9rem; margin-block-end: .35rem; }
.hero-action { display: inline-flex; align-items: center; gap: .3rem; min-height: 36px; color: inherit; font-weight: 600; }
.hero-action :deep(.v-icon) { color: var(--shk-color-gold-200); font-size: 1.25rem; }
.hero-action:hover { color: var(--shk-color-gold-200); }

.hero-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 9.5rem;
  min-height: 40px;
  padding-inline: 1rem;
  background: var(--shk-gradient-gold-action);
  border: 1px solid var(--shk-color-gold-200);
  border-radius: var(--shk-radius-md);
  color: var(--shk-color-navy-950);
  font-weight: var(--shk-font-weight-bold);
}

.hero-arrow, .hero-play {
  display: grid;
  place-items: center;
  border: 1px solid var(--shk-color-border-dark);
  border-radius: 50%;
  color: inherit;
  background: rgba(5, 15, 33, 0.55);
  cursor: pointer;
}

.hero-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
}
.hero-arrow--start { inset-inline-start: 1rem; }
.hero-arrow--end { inset-inline-end: 1rem; }

.hero-dots {
  position: absolute;
  inset: auto 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: fit-content;
  margin-inline: auto;
  border-radius: 999px;
  padding-inline: 5px;
  background: rgba(5, 15, 33, 0.45);
}
.hero-dot, .hero-play { width: 26px; height: 28px; display: grid; place-items: center; cursor: pointer; }
.hero-dot { border: 0; padding: 0; background: transparent; }
.hero-dot::before { content: ''; width: 10px; height: 10px; border-radius: 50%; background: white; }
.hero-dot--active::before { background: var(--shk-color-gold-200); }
.hero-play { border: 0; background: transparent; }

@media (max-width: 599px) {
  .home-hero { min-height: 205px; }
  .hero-inner { padding: .85rem 1rem 2.45rem; }
  .hero-content { max-width: 72%; text-align: start; }
  .hero-actions { justify-content: start; column-gap: .5rem; }
  .hero-action { min-height: 32px; font-size: .82rem; }
  .hero-action :deep(.v-icon) { font-size: 1rem; }
  .hero-cta { min-height: 44px; min-width: 7.5rem; }
  .hero-phone-frame { width: 42%; inset-inline-start: auto; }
  .hero-arrow { display: none; }
  .hero-dots { bottom: 0; }
  .hero-dot, .hero-play { width: 34px; height: 34px; }
}
</style>
