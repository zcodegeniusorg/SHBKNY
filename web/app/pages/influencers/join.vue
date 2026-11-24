<template>
  <div class="d-flex justify-center align-center" style="min-height: 40vh">
    <VProgressCircular indeterminate color="primary" />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })
await navigateTo('/account/influencer', { replace: true })
</script>