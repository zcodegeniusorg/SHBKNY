<template>
  <div class="shk-page">
    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-8">
      <div class="d-flex align-center gap-2 mb-6">
        <div class="store-section-bar" />
        <h1 class="text-h5 font-weight-bold text-ink">المسوقون</h1>
      </div>

      <BaseCard class="pa-8 text-center">
        <VIcon size="64" color="accent" class="mb-4">mdi-rocket-launch-outline</VIcon>
        <h2 class="text-h5 font-weight-bold text-ink mb-2">قريبًا</h2>
        <p class="text-body-1 text-slate-600">
          سيتم تطوير صفحة المسوقين مستقبلاً. ترقّبوا إطلاقها قريبًا!
        </p>
      </BaseCard>
    </VContainer>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'المسوقون — شبكني',
  description: 'صفحة المسوقين على منصة شبكني — سيتم تطويرها مستقبلاً.',
  robots: 'noindex',
})
</script>
