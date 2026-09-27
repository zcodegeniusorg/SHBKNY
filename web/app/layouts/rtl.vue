<template>
  <NuxtLayout name="default">
    <slot />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { useDirection } from '~/composables/useDirection'

useDirection().setLanguage('ar')
</script>
