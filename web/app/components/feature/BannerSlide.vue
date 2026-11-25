<template>
  <component
    :is="target ? (external ? 'a' : NuxtLink) : 'div'"
    v-bind="target ? (external ? { href: target, rel: 'noopener', 'aria-label': displayName } : { to: target, 'aria-label': displayName }) : {}"
    class="banner-slide d-block position-relative"
    :style="{ height: `${height}px` }"
  >
    <BannerSlideMedia :banner="banner" :eager="eager" />
    <div class="banner-overlay">
      <span class="banner-offer">عرض</span>
      <div class="banner-title">{{ displayName }}</div>
      <span v-if="target" class="banner-cta">تسوّق الآن</span>
    </div>
  </component>
</template>

<script setup lang="ts">
import type { HomeBanner } from '~/types/home'
import { useDirection } from '~/composables/useDirection'
import { publicLink } from '~/utils/public-link'

const props = defineProps<{
  banner: HomeBanner
  height: number
  eager?: boolean
}>()

const { language } = useDirection()
const NuxtLink = resolveComponent('NuxtLink')

const displayName = computed(() => {
  const en = props.banner.name_en?.trim()

  return language.value === 'en' && en ? en : props.banner.name_ar
})

const target = computed(() => publicLink(props.banner.link))
const external = computed(() => Boolean(target.value && !target.value.startsWith('/')))
</script>

<style scoped>

.banner-slide { background: #F7F9FA; overflow: hidden; text-decoration: none; }
.banner-offer { flex-shrink: 0; padding: 3px 9px; border-radius: 999px; background: var(--shk-joy-yellow, #FFC23D); color: #00243C; font-size: 12px; font-weight: 700; }
.banner-overlay { position: absolute; inset-inline: 0; bottom: 0; display: flex; align-items: center; gap: 12px; padding: 10px 12px; background: rgba(0,36,60,0.78); z-index: 2; }
.banner-title { font-size: 16px; font-weight: 700; color: white; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; }
.banner-cta { background: white; border-radius: 999px; color: #007F91; font-size: 14px; font-weight: 600; padding: 6px 12px; white-space: nowrap; }

</style>
