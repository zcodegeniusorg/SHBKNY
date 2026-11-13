<template>
  <a
    v-if="external && target"
    :href="target"
    :aria-label="`${displayName} - خارجي`"
    rel="noopener"
    class="banner-slide d-block position-relative"
    :style="{ height: `${height}px` }"
  >
    <BannerSlideMedia :banner="banner" :eager="eager" />
    <div class="banner-overlay">
      <span class="banner-offer">عرض</span>
      <div class="banner-title">{{ displayName }}</div>
      <span class="banner-cta">تسوّق الآن</span>
    </div>
  </a>

  <NuxtLink
    v-else
    :to="target ?? '/'"
    :aria-label="displayName"
    class="banner-slide d-block position-relative"
    :style="{ height: `${height}px` }"
  >
    <BannerSlideMedia :banner="banner" :eager="eager" />
    <div class="banner-overlay">
      <span class="banner-offer">عرض</span>
      <div class="banner-title">{{ displayName }}</div>
      <span class="banner-cta">تسوّق الآن</span>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { HomeBanner } from '~/types/home'
import { useDirection } from '~/composables/useDirection'

const props = defineProps<{
  banner: HomeBanner
  height: number
  eager?: boolean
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

.banner-slide { background: #F7F9FA; overflow: hidden; text-decoration: none; }
.banner-offer { flex-shrink: 0; padding: 3px 9px; border-radius: 999px; background: var(--shk-joy-yellow, #FFC23D); color: #00243C; font-size: 12px; font-weight: 700; }
.banner-overlay { position: absolute; inset-inline: 0; bottom: 0; display: flex; align-items: center; gap: 12px; padding: 10px 12px; background: rgba(0,36,60,0.78); z-index: 2; }
.banner-title { font-size: 16px; font-weight: 700; color: white; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; }
.banner-cta { background: white; border-radius: 999px; color: #007F91; font-size: 14px; font-weight: 600; padding: 6px 12px; white-space: nowrap; }

</style>
