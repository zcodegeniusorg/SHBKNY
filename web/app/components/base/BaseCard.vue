<template>
  <VCard
    :rounded="rounded"
    :border="border"
    :elevation="0"
    :to="to"
    class="shk-card"
    :class="[(hoverable || hover) && 'shk-card--hoverable']"
  >
    <slot />
  </VCard>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    rounded?: 'sm' | 'md' | 'lg' | 'xl' | true
    border?: boolean
    to?: string
    hoverable?: boolean
    hover?: boolean
  }>(),
  {
    rounded: 'xl',
    border: true,
    to: undefined,
    hoverable: false,
    hover: false,
  },
)
</script>

<style scoped>
.shk-card {
  background: var(--shk-gradient-card);
  box-shadow: 0 2px 8px rgba(0, 36, 60, 0.04);
  transition: box-shadow 0.4s ease,
              transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275),
              border-color 0.4s ease;
}

.shk-card--hoverable:hover {
  box-shadow: 0 12px 24px rgba(0, 160, 187, 0.12), 0 4px 8px rgba(0, 36, 60, 0.06);
  transform: translateY(-6px);
  border-color: rgba(0, 160, 187, 0.4) !important;
}
</style>