<template>
  <VApp>
    <VLocaleProvider :locale="language">
      <NuxtLayout>
        <BaseGlobalLoader />
        <NuxtPage :key="$route.fullPath" />
      </NuxtLayout>
    </VLocaleProvider>
  </VApp>
</template>

<script setup lang="ts">
import { useLoadingStore } from '~/stores/loading'

const { language } = useDirection()
const loadingStore = useLoadingStore()

onMounted(() => {
  nextTick(() => {
    loadingStore.setAppReady()
  })
})

useHead({
  htmlAttrs: {
    lang: language,
    dir: computed(() => (language.value === 'en' ? 'ltr' : 'rtl')),
  },
  meta: [
    { name: 'og:site_name', content: 'شبكني — SHBKNY' },
    { name: 'og:locale', content: 'ar_KW' },
    { name: 'og:locale:alternate', content: 'en' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ],
})
</script>