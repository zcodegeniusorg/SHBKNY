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
  box-shadow: var(--shk-shadow-sm);
  transition: box-shadow var(--shk-duration-base) var(--shk-ease-default),
              transform var(--shk-duration-base) var(--shk-ease-default),
              border-color var(--shk-duration-base) ease;
}

.shk-card--hoverable:hover {
  box-shadow: var(--shk-shadow-lg);
  transform: translateY(-3px);
  border-color: var(--shk-color-accent-soft) !important;
}
</style>