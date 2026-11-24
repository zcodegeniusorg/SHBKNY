<template>
  <div
    v-if="banners.length"
    class="shk-page home-wide-banner"
  >
    <BannerSlider :banners="banners" contained :height="height" />
  </div>
</template>

<script setup lang="ts">
import type { HomeBanner } from '~/types/home'

const props = withDefaults(
  defineProps<{
    /** كل بانرات الصفحة — تُعرض كسلايدر كامل إن وُجد أكثر من بانر. */
    banners: HomeBanner[]
    /** ارتفاع الشريط بالبكسل (يتناسب مع خط أساس البانرات). */
    height?: number
  }>(),
  { height: 200 },
)

defineOptions({ name: 'HomeWideBanner' })
</script>

<style scoped>
.home-wide-banner {
  padding-top: 1.1rem;
  padding-bottom: 1.1rem;
}
</style>
