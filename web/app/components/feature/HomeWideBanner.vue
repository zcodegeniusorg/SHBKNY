<template>
  <VContainer
    v-if="banners.length"
    :max-width="'var(--shk-container-max-width)'"
    class="home-wide-banner"
  >
    <BannerSlider :banners="banners" contained :height="height" />
  </VContainer>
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
  padding-top: var(--shk-space-3xl);
  padding-bottom: var(--shk-space-3xl);
}
</style>
